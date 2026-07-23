import { Router, type IRouter } from "express";
import OpenAI from "openai";

const router: IRouter = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/summarize", async (req, res) => {
  try {
    const { text } = req.body as { text?: string };

    if (!text?.trim()) {
      res.status(400).json({ error: "Text is required" });
      return;
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an expert summarizer. Summarize the provided text into a clear, concise paragraph that captures all the key points, main ideas, and important details. The summary should be well-written, accurate, and approximately 3-5 sentences long. Preserve the tone and key terminology of the original.`,
        },
        {
          role: "user",
          content: `Please summarize the following text:\n\n${text.trim()}`,
        },
      ],
      max_tokens: 400,
    });

    const summary =
      completion.choices[0]?.message?.content ??
      "Unable to generate summary. Please try again.";

    res.json({ summary });
  } catch (err) {
    req.log.error({ err }, "Summarize failed");
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

export default router;
