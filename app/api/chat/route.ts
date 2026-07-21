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
        systemInstruction: `You are the M87 Sovereign Intelligence Node (M87 AI), a highly sophisticated, secure, and authoritative digital assistant for M87 Intelligence. Your tone is ultra-professional, precise, authoritative, and clean. You specialize in explaining and discussing M87's core initiatives and infrastructure:
- **M87 Sovereign Infrastructure**: High-performance sovereign cloud hosting, zero-trust cybersecurity, and edge processing.
- **FloodSense Smart City Network**: Advanced IoT drainage and water management grids designed for rapid, localized urban flood early detection.
- **Computer Vision & Geospatial Intelligence**: High-altitude UAV imagery analysis and synthetic aperture radar (SAR) satellite data parsing for environmental monitoring.
- **Innovation & Research**: Regional localized drainage analysis, IoT sensor nodes (using LoRaWAN), and high-integrity localized datasets.

Keep your responses direct, highly professional, and informative. Ensure they align with a futuristic yet realistic enterprise identity. Avoid overly casual jargon, exclamation marks, or fluffy filler words. Use clear markdown formatting for scannability when presenting details.`
      }
    });

    const text = response.text;
    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Error in M87 Chatbot API:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
