import { useCallback, useEffect, useRef, useState } from "react";
import { GoogleGenAI, Modality, type LiveServerMessage, type Session } from "@google/genai";

export type LiveVoiceStatus = "idle" | "connecting" | "listening" | "speaking";

interface UseGeminiLiveAudioOptions {
  onTranscript?: (role: "user" | "assistant", text: string) => void;
  onError?: (message: string) => void;
}

function float32ToBase64Pcm16(samples: Float32Array, inputSampleRate: number): string {
  const targetRate = 16000;
  let resampled = samples;

  if (inputSampleRate !== targetRate) {
    const ratio = inputSampleRate / targetRate;
    const newLength = Math.max(1, Math.floor(samples.length / ratio));
    const downsampled = new Float32Array(newLength);
    for (let i = 0; i < newLength; i++) {
      downsampled[i] = samples[Math.min(samples.length - 1, Math.floor(i * ratio))];
    }
    resampled = downsampled;
  }

  const pcm16 = new Int16Array(resampled.length);
  for (let i = 0; i < resampled.length; i++) {
    const s = Math.max(-1, Math.min(1, resampled[i]));
    pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }

  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const pcm16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(pcm16.length);
  for (let i = 0; i < pcm16.length; i++) {
    float32[i] = pcm16[i] / 0x8000;
  }
  return float32;
}

export function useGeminiLiveAudio({ onTranscript, onError }: UseGeminiLiveAudioOptions = {}) {
  const [status, setStatus] = useState<LiveVoiceStatus>("idle");
  const [isMuted, setIsMuted] = useState(false);

  const sessionRef = useRef<Session | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isMutedRef = useRef(false);
  const isClosingRef = useRef(false);

  const userTranscriptBufRef = useRef("");
  const modelTranscriptBufRef = useRef("");

  const stopPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // Ignore already-stopped nodes.
      }
    }
    activeSourcesRef.current.clear();
    if (playbackCtxRef.current) {
      nextPlayTimeRef.current = playbackCtxRef.current.currentTime;
    } else {
      nextPlayTimeRef.current = 0;
    }
  }, []);

  const flushTranscripts = useCallback(() => {
    const userText = userTranscriptBufRef.current.trim();
    if (userText) {
      onTranscript?.("user", userText);
      userTranscriptBufRef.current = "";
    }
    const modelText = modelTranscriptBufRef.current.trim();
    if (modelText) {
      onTranscript?.("assistant", modelText);
      modelTranscriptBufRef.current = "";
    }
  }, [onTranscript]);

  const stop = useCallback(() => {
    isClosingRef.current = true;
    flushTranscripts();
    stopPlayback();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors.
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (captureCtxRef.current) {
      captureCtxRef.current.close().catch(() => {});
      captureCtxRef.current = null;
    }

    if (playbackCtxRef.current) {
      playbackCtxRef.current.close().catch(() => {});
      playbackCtxRef.current = null;
    }

    if (sessionRef.current) {
      try {
        sessionRef.current.close();
      } catch {
        // Ignore close errors.
      }
      sessionRef.current = null;
    }

    isMutedRef.current = false;
    setIsMuted(false);
    setStatus("idle");
  }, [flushTranscripts, stopPlayback]);

  const scheduleAudioChunk = useCallback((base64Data: string) => {
    const ctx = playbackCtxRef.current;
    if (!ctx) return;

    const float32 = base64Pcm16ToFloat32(base64Data);
    if (float32.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const startTime = Math.max(ctx.currentTime, nextPlayTimeRef.current);
    nextPlayTimeRef.current = startTime + audioBuffer.duration;
    activeSourcesRef.current.add(source);
    setStatus("speaking");

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0 && !isClosingRef.current) {
        setStatus((prev) => (prev === "idle" ? "idle" : "listening"));
      }
    };

    source.start(startTime);
  }, []);

  const handleServerMessage = useCallback(
    (message: LiveServerMessage) => {
      const serverContent = message.serverContent;
      if (!serverContent) return;

      if (serverContent.interrupted) {
        stopPlayback();
        flushTranscripts();
        if (!isClosingRef.current) setStatus("listening");
      }

      if (serverContent.inputTranscription?.text) {
        userTranscriptBufRef.current += serverContent.inputTranscription.text;
      }

      if (serverContent.outputTranscription?.text) {
        modelTranscriptBufRef.current += serverContent.outputTranscription.text;
      }

      const parts = serverContent.modelTurn?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData?.data && part.inlineData.mimeType?.startsWith("audio/pcm")) {
            scheduleAudioChunk(part.inlineData.data);
          }
        }
      }

      if (serverContent.turnComplete) {
        flushTranscripts();
      }
    },
    [flushTranscripts, scheduleAudioChunk, stopPlayback]
  );

  const start = useCallback(async () => {
    if (status !== "idle") return;
    isClosingRef.current = false;
    setStatus("connecting");

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Microphone access is not supported in this browser.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const tokenRes = await fetch("/api/live-token", { method: "POST" });
      const tokenData = await tokenRes.json().catch(() => ({}));
      if (!tokenRes.ok || !tokenData.token) {
        throw new Error(tokenData.error || "Could not initialize live voice session.");
      }

      const playbackCtx = new AudioContext({ sampleRate: 24000 });
      await playbackCtx.resume();
      playbackCtxRef.current = playbackCtx;
      nextPlayTimeRef.current = playbackCtx.currentTime;

      const ai = new GoogleGenAI({
        apiKey: tokenData.token,
        httpOptions: { apiVersion: "v1alpha" },
      });

      const session = await ai.live.connect({
        model: tokenData.model,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Charon" },
            },
          },
        },
        callbacks: {
          onopen: () => {
            if (!isClosingRef.current) setStatus("listening");
          },
          onmessage: handleServerMessage,
          onerror: (err) => {
            console.error("Gemini Live WebSocket error:", err);
            if (!isClosingRef.current) {
              onError?.("Live voice connection encountered an error.");
              stop();
            }
          },
          onclose: () => {
            if (!isClosingRef.current) {
              stop();
            }
          },
        },
      });

      sessionRef.current = session;

      const captureCtx = new AudioContext({ sampleRate: 16000 });
      await captureCtx.resume();
      captureCtxRef.current = captureCtx;

      const source = captureCtx.createMediaStreamSource(stream);
      const processor = captureCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (event) => {
        if (isMutedRef.current || isClosingRef.current || !sessionRef.current) return;
        const input = event.inputBuffer.getChannelData(0);
        const base64Pcm = float32ToBase64Pcm16(input, captureCtx.sampleRate);
        try {
          sessionRef.current.sendRealtimeInput({
            audio: {
              data: base64Pcm,
              mimeType: "audio/pcm;rate=16000",
            },
          });
        } catch {
          // Ignore send errors if socket closed mid-frame.
        }
      };

      source.connect(processor);
      processor.connect(captureCtx.destination);
    } catch (err: any) {
      console.error("Failed to start Gemini Live session:", err);
      onError?.(err?.message || "Could not start live voice assistant.");
      stop();
    }
  }, [handleServerMessage, onError, status, stop]);

  const toggleMute = useCallback(() => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    status,
    isMuted,
    start,
    stop,
    toggleMute,
  };
}
