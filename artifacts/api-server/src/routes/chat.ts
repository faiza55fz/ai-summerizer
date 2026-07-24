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
]);

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z"'])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
}

function findRelevant(sentences: string[], query: string, topN = 2): string[] {
  const qWords = query.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP_WORDS.has(w));
  if (qWords.length === 0) return sentences.slice(0, topN);
  return sentences
    .map((s) => ({ s, score: qWords.filter((w) => s.toLowerCase().includes(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map((x) => x.s);
}

function demoChat(message: string, originalText: string, summaryText: string): string {
  const msg = message.toLowerCase().trim();
  const corpus = originalText || summaryText || '';

  if (!corpus.trim()) {
    return "I don't have any text context to work with. Please summarize some text first!";
  }

  const sentences = splitSentences(corpus);

  if (/key point|main point|main idea|important|highlight|takeaway|core concept/i.test(msg)) {
    const top = sentences.slice(0, Math.min(4, sentences.length));
    return `Here are the key points from the text:\n\n${top.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
  }

  if (/summar|brief|short version|tldr|overview|gist|recap/i.test(msg)) {
    return summaryText ? `Here's the summary:\n\n${summaryText}` : `The text covers: ${sentences.slice(0, 2).join(' ')}`;
  }

  if (/example|instance|illustrat|such as|show me|case study/i.test(msg)) {
    const examples = sentences.filter((s) =>
      /for example|for instance|such as|including|e\.g\.|namely|like,/i.test(s),
    );
    if (examples.length > 0) return `Here's an example from the text:\n\n"${examples[0]}"`;
    const relevant = findRelevant(sentences, msg);
    return relevant.length > 0 ? `The text mentions:\n\n"${relevant[0]}"` : "The text doesn't contain explicit examples on this topic.";
  }

  if (/what is this about|topic|subject|discuss|what is it about/i.test(msg)) {
    return summaryText ? `This text is about:\n\n${summaryText}` : `The text covers:\n\n${sentences.slice(0, 2).join(' ')}`;
  }

  if (/how many|how much|number|count|statistic|percent|\d+/i.test(msg)) {
    const numSentences = sentences.filter((s) => /\d+/.test(s));
    return numSentences.length > 0
      ? `According to the text:\n\n"${numSentences[0]}"`
      : "The text doesn't appear to contain specific numbers on this topic.";
  }

  if (/conclusion|result|outcome|finding|therefore|in summary|in conclusion/i.test(msg)) {
    const last = sentences[sentences.length - 1];
    return last ? `The text concludes:\n\n"${last}"` : `Based on the summary:\n\n${summaryText}`;
  }

  const relevant = findRelevant(sentences, msg, 2);
  if (relevant.length > 0) {
    return relevant.length === 1
      ? `Based on the text:\n\n"${relevant[0]}"`
      : `Based on the text:\n\n"${relevant[0]}"\n\nAdditionally: "${relevant[1]}"`;
  }

  return summaryText
    ? `Based on the summary: ${summaryText}\n\nFeel free to ask about specific topics, key points, or examples!`
    : "Try asking about the main topic, key points, examples, or specific terms from your text!";
}

router.post("/chat", (req, res) => {
  const { message, summaryText = "", originalText = "" } = req.body as {
    message: string;
    summaryText?: string;
    originalText?: string;
    history?: ChatMessage[];
  };

  if (!message?.trim()) {
    res.status(400).json({ error: "Message is required" });
    return;
  }

  setTimeout(() => {
    const reply = demoChat(message, originalText, summaryText);
    res.json({ reply });
  }, 400);
});

export default router;
