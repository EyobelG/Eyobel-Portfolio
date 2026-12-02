import { Modality } from "@google/genai";
import { getAiClient } from "./_geminiClient.js";
import { GEMINI_LIVE_MODEL, VOICE_SYSTEM_INSTRUCTION } from "./_portfolioContext.js";

export interface LiveTokenResult {
  status: number;
  body: { token: string; model: string; expiresAt: string } | { error: string };
}

export async function handleLiveTokenRequest(): Promise<LiveTokenResult> {
  try {
    const now = Date.now();
    const expireTime = new Date(now + 30 * 60 * 1000).toISOString();
    const newSessionExpireTime = new Date(now + 2 * 60 * 1000).toISOString();

    const ai = getAiClient();
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime,
        newSessionExpireTime,
        httpOptions: { apiVersion: "v1alpha" },
        liveConnectConstraints: {
          model: `models/${GEMINI_LIVE_MODEL}`,
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Charon" },
              },
            },
            systemInstruction: VOICE_SYSTEM_INSTRUCTION,
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
        },
      },
    });

    if (!token?.name) {
      throw new Error("Gemini authTokens.create did not return a token name.");
    }

    return {
      status: 200,
      body: {
        token: token.name,
        model: GEMINI_LIVE_MODEL,
        expiresAt: expireTime,
      },
    };
  } catch (err: any) {
    console.error("Gemini Live token error:", err);
    return {
      status: 500,
      body: { error: err?.message || "Failed to create live voice session token." },
    };
  }
}
