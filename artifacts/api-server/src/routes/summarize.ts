import { Router, type IRouter } from "express";

const router: IRouter = Router();

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'be',
  'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will',
  'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that',
  'these', 'those', 'it', 'its', 'they', 'them', 'their', 'we', 'our',
  'you', 'your', 'he', 'she', 'his', 'her', 'who', 'which', 'what',
  'when', 'where', 'how', 'not', 'no', 'so', 'if', 'then', 'than',
  'also', 'more', 'very', 'just', 'some', 'such', 'about', 'after',
  'before', 'between', 'into', 'through', 'during', 'while', 'since',
  'each', 'other', 'only', 'over', 'same', 'still', 'here', 'there',
]);

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z"'])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20 && s.split(' ').length >= 4);
}

function summarizeText(text: string): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';

  const sentences = splitSentences(cleaned);
  if (sentences.length === 0) return cleaned.slice(0, 300) + (cleaned.length > 300 ? '...' : '');
  if (sentences.length <= 2) return sentences.join(' ');

  const freq: Record<string, number> = {};
  cleaned.toLowerCase().split(/\W+/)
    .filter((w) => w.length > 3 && !STOP_WORDS.has(w))
    .forEach((w) => { freq[w] = (freq[w] || 0) + 1; });

  const maxFreq = Math.max(...Object.values(freq), 1);

  const scored = sentences.map((sentence, index) => {
    const words = sentence.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP_WORDS.has(w));
    const score = words.reduce((sum, w) => sum + (freq[w] || 0) / maxFreq, 0) / Math.max(words.length, 1);

    let boost = index === 0 ? 1.65 : index === 1 ? 1.25 : index === sentences.length - 1 ? 1.15 : 1;
    const len = sentence.length;
    const lenBoost = len >= 60 && len <= 220 ? 1.15 : len < 30 ? 0.65 : 1;

    return { sentence, score: score * boost * lenBoost, index };
  });

  const targetCount = Math.min(4, Math.max(2, Math.ceil(sentences.length * 0.35)));
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, targetCount)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.sentence)
    .join(' ');
}

router.post("/summarize", (req, res) => {
  const { text } = req.body as { text?: string };

  if (!text?.trim()) {
    res.status(400).json({ error: "Text is required" });
    return;
  }

  // Simulate a short processing delay for realism
  setTimeout(() => {
    const summary = summarizeText(text);
    res.json({ summary });
  }, 300);
});

export default router;
