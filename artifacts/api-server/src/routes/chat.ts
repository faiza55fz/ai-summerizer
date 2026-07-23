import { Router, type IRouter } from "express";
import OpenAI from "openai";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

router.post("/chat", async (req, res) => {
  try {
    const { message, summaryText, originalText, history = [] } = req.body as {
      message: string;
      summaryText?: string;
      originalText?: string;
      history?: ChatMessage[];
    };

    if (!message?.trim()) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const contextParts: string[] = [];
    if (originalText?.trim()) {
      contextParts.push(`ORIGINAL TEXT:\n${originalText.trim()}`);
    }
    if (summaryText?.trim()) {
      contextParts.push(`AI SUMMARY:\n${summaryText.trim()}`);
    }

    const systemPrompt = contextParts.length > 0
      ? `You are a helpful AI assistant embedded inside SummAI, a document summarization tool. The user has summarized a document and wants to ask questions about it.

${contextParts.join("\n\n")}

Answer questions based on the content above. Be concise (2-4 sentences) and directly helpful. If asked for examples, extract them from the text. If asked to explain a point, clarify it in simple language.`
      : `You are a helpful AI assistant inside SummAI, a document summarization tool. Answer the user's questions helpfully and concisely.`;

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      ...history.map((h) => ({ role: h.role, content: h.content } as OpenAI.Chat.ChatCompletionMessageParam)),
      { role: "user", content: message },
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 350,
    });

    const reply = completion.choices[0]?.message?.content ?? "Sorry, I couldn't generate a response. Please try again.";
    res.json({ reply });
  } catch (err) {
    req.log.error({ err }, "Chat completion failed");
    res.status(500).json({ error: "Failed to generate response" });
  }
});

export default router;
