import { getAiClient } from "./_geminiClient.js";
import { TEXT_SYSTEM_INSTRUCTION } from "./_portfolioContext.js";

export interface ChatResult {
  status: number;
  body: { reply: string } | { error: string };
}

export async function handleChatRequest(messages: unknown): Promise<ChatResult> {
  if (!messages || !Array.isArray(messages)) {
    return { status: 400, body: { error: "Invalid request. 'messages' array is required in the body." } };
  }

  try {
    const contents = messages.map((m: any) => {
      const role = m.role === "assistant" ? "model" : "user";
      return {
        role,
        parts: [{ text: m.content }],
      };
    });

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: TEXT_SYSTEM_INSTRUCTION,
        temperature: 0.6,
      },
    });

    const reply = response.text || "I apologize, I could not generate a response. Please try again.";
    return { status: 200, body: { reply } };
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return { status: 500, body: { error: err.message || "Internal server error" } };
  }
}
