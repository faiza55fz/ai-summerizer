import { Router, type IRouter } from "express";

const router: IRouter = Router();

const LANGUAGE_CODES: Record<string, string> = {
  Spanish: "es",
  French: "fr",
  German: "de",
  English: "en",
};

router.post("/translate", async (req, res) => {
  const { text, language } = req.body as { text?: string; language?: string };

  if (!text?.trim()) {
    res.status(400).json({ error: "Text is required" });
    return;
  }

  const targetCode = language ? LANGUAGE_CODES[language] : null;
  if (!targetCode || targetCode === "en") {
    res.json({ translated: text });
    return;
  }

  try {
    // MyMemory free translation API — no key required, 1000 words/day free
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetCode}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Translation API error ${response.status}`);

    const data = await response.json() as {
      responseStatus: number;
      responseData: { translatedText: string };
    };

    if (data.responseStatus !== 200) throw new Error("Translation failed");

    res.json({ translated: data.responseData.translatedText });
  } catch (err) {
    req.log.error({ err }, "Translation failed, returning original");
    // Fallback: return the original text so summarization still works
    res.json({ translated: text });
  }
});

export default router;
