import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array provided." }, { status: 400 });
    }

    // Map frontend messages into @google/genai format
    // Each message must have 'role' and 'parts'.
    // role: 'user' | 'model'
    // Map client's 'assistant' to 'model' for the API.
    const contents = messages.map((msg: { role: string; content: string }) => {
      const role = msg.role === 'assistant' ? 'model' : 'user';
      return {
        role,
        parts: [{ text: msg.content }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `You are the M87 AI Assistant (M87 AI), a helpful, friendly, and easy-to-understand digital assistant for M87 Intelligence. Your tone is professional, clear, simple, and accessible to anyone. You specialize in explaining and discussing M87's initiatives and services:
- **M87 Secure Cloud & Services**: Simple, secure hosting, data privacy, and local computer systems.
- **FloodSense Smart Water System**: Smart water sensors that predict and warn about urban floods 45 minutes before they happen.
- **Smart Cameras & Maps**: Using cameras and satellite pictures to monitor traffic, safety, and the environment.
- **AI & Robotics Education**: Training classes, robotics kits, and coding curriculum for schools.

Keep responses direct, simple, and easy to read. Avoid complicated technical words unless they are explained in plain English. Use clear markdown formatting to make things easy to follow.`
      }
    });

    const text = response.text;
    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Error in M87 Chatbot API:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
