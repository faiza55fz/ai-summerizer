/**
 * Demo summarization & chat — runs entirely in the browser, no API needed.
 */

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
    .map(s => s.trim())
    .filter(s => s.length > 20 && s.split(' ').length >= 4);
}

function wordFrequency(text: string): Record<string, number> {
  const freq: Record<string, number> = {};
  text
    .toLowerCase()
    .split(/\W+/)
    .filter(w => w.length > 3 && !STOP_WORDS.has(w))
    .forEach(w => { freq[w] = (freq[w] || 0) + 1; });
  return freq;
}

export type SummaryStyle = "Detailed Summary" | "Quick Summary" | "Bullet Points" | "Academic Notes";

/** Extractive summarization: scores sentences by keyword frequency + position. */
export function demoSummarize(text: string, style: SummaryStyle = "Detailed Summary"): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';

  const sentences = splitSentences(cleaned);

  if (sentences.length === 0) {
    return cleaned.slice(0, 300) + (cleaned.length > 300 ? '...' : '');
  }
  if (sentences.length <= 2) return sentences.join(' ');

  const freq = wordFrequency(cleaned);
  const maxFreq = Math.max(...Object.values(freq), 1);

  const scored = sentences.map((sentence, index) => {
    const words = sentence.toLowerCase().split(/\W+/).filter(w => w.length > 3 && !STOP_WORDS.has(w));
    // Normalized TF score
    const score = words.reduce((sum, w) => sum + (freq[w] || 0) / maxFreq, 0) / Math.max(words.length, 1);

    let boost = 1;
    if (index === 0) boost = 1.65;
    else if (index === 1) boost = 1.25;
    else if (index === sentences.length - 1) boost = 1.15;

    const len = sentence.length;
    const lenBoost = len >= 60 && len <= 220 ? 1.15 : len < 30 ? 0.65 : 1;

    return { sentence, score: score * boost * lenBoost, index };
  });

  // Target sentence count based on style
  const targetCount = (() => {
    if (style === "Quick Summary") return Math.min(2, sentences.length);
    if (style === "Bullet Points") return Math.min(5, Math.max(3, Math.ceil(sentences.length * 0.4)));
    if (style === "Academic Notes") return Math.min(6, Math.max(3, Math.ceil(sentences.length * 0.45)));
    return Math.min(4, Math.max(2, Math.ceil(sentences.length * 0.35))); // Detailed Summary
  })();

  const selected = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, targetCount)
    .sort((a, b) => a.index - b.index)
    .map(s => s.sentence);

  // Format based on style
  if (style === "Bullet Points") {
    return selected.map(s => `• ${s}`).join("\n");
  }

  if (style === "Academic Notes") {
    const intro = selected[0] ?? "";
    const body = selected.slice(1, -1);
    const conclusion = selected[selected.length - 1] ?? "";
    const parts: string[] = [];
    if (intro) parts.push(`Introduction: ${intro}`);
    if (body.length > 0) parts.push(`Key Points:\n${body.map(s => `• ${s}`).join("\n")}`);
    if (conclusion && conclusion !== intro) parts.push(`Conclusion: ${conclusion}`);
    return parts.join("\n\n");
  }

  return selected.join(' ');
}

export interface TextInsights {
  mainTopic: string;
  points: string[];
  keywords: string[];
}

/**
 * Extracts the main topic, key bullet points, and top keywords from text.
 */
export function extractInsights(text: string): TextInsights {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return { mainTopic: "Unknown", points: [], keywords: [] };
  }

  const sentences = splitSentences(cleaned);
  const freq = wordFrequency(cleaned);

  // Top keywords by frequency (title-cased)
  const keywords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));

  // Main topic = highest-frequency meaningful word
  const mainTopic = keywords[0] ?? "General";

  // Key points: pick top 3 scoring sentences, keep them short
  const maxFreq = Math.max(...Object.values(freq), 1);
  const scored = sentences.map((s, index) => {
    const words = s.toLowerCase().split(/\W+/).filter(w => w.length > 3 && !STOP_WORDS.has(w));
    const score = words.reduce((sum, w) => sum + (freq[w] || 0) / maxFreq, 0) / Math.max(words.length, 1);
    // Slight boost for early sentences
    const boost = index === 0 ? 1.4 : index === 1 ? 1.15 : 1;
    return { s, score: score * boost };
  });

  const points = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ s }) => {
      // Trim very long sentences to ~120 chars
      return s.length > 120 ? s.slice(0, 117).trimEnd() + '…' : s;
    });

  return { mainTopic, points, keywords };
}

export interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

/** Pattern-based demo chat — searches the text for relevant answers. */
export function demoChat(
  message: string,
  originalText: string,
  summaryText: string,
): string {
  const msg = message.toLowerCase().trim();
  const corpus = originalText || summaryText || '';

  if (!corpus.trim()) {
    return "I don't have any text to work with yet. Summarize some text first, then ask me questions about it!";
  }

  const sentences = splitSentences(corpus);

  const findRelevant = (query: string, topN = 2): string[] => {
    const qWords = query.toLowerCase().split(/\W+/).filter(w => w.length > 3 && !STOP_WORDS.has(w));
    if (qWords.length === 0) return sentences.slice(0, topN);
    return sentences
      .map(s => ({ s, score: qWords.filter(w => s.toLowerCase().includes(w)).length }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topN)
      .map(x => x.s);
  };

  // Key points
  if (/key point|main point|main idea|important|highlight|takeaway|key takeaway|core concept/i.test(msg)) {
    const top = sentences.slice(0, Math.min(4, sentences.length));
    return `Here are the key points from the text:\n\n${top.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
  }

  // Summary / TL;DR
  if (/summar|brief|short version|tldr|tl;dr|overview|gist|recap/i.test(msg)) {
    return summaryText
      ? `Here's the summary:\n\n${summaryText}`
      : `The text covers: ${sentences.slice(0, 2).join(' ')}`;
  }

  // Examples
  if (/example|instance|illustrat|such as|show me|case study/i.test(msg)) {
    const examples = sentences.filter(s =>
      /for example|for instance|such as|including|e\.g\.|namely|like,/i.test(s),
    );
    if (examples.length > 0) return `Here's an example from the text:\n\n"${examples[0]}"`;
    const relevant = findRelevant(msg);
    return relevant.length > 0
      ? `The text mentions:\n\n"${relevant[0]}"`
      : "The text doesn't contain explicit examples on this topic.";
  }

  // Topic
  if (/what is this about|what does this cover|topic|subject|discuss|what is it about/i.test(msg)) {
    return summaryText
      ? `This text is about:\n\n${summaryText}`
      : `The text covers:\n\n${sentences.slice(0, 2).join(' ')}`;
  }

  // Numbers / statistics
  if (/how many|how much|number|count|statistic|percent|figure|\d+/i.test(msg)) {
    const numSentences = sentences.filter(s => /\d+/.test(s));
    return numSentences.length > 0
      ? `According to the text:\n\n"${numSentences[0]}"`
      : "The text doesn't appear to contain specific numbers on this topic.";
  }

  // People / names
  if (/who|author|person|people|name|mention/i.test(msg)) {
    const nameSentences = sentences.filter(s => /[A-Z][a-z]+ [A-Z][a-z]+/.test(s));
    if (nameSentences.length > 0) return `The text mentions:\n\n"${nameSentences[0]}"`;
  }

  // Conclusion / result
  if (/conclusion|result|outcome|finding|therefore|in summary|in conclusion/i.test(msg)) {
    const last = sentences[sentences.length - 1];
    return last ? `The text concludes:\n\n"${last}"` : `Based on the summary:\n\n${summaryText}`;
  }

  // Generic keyword search
  const relevant = findRelevant(msg, 2);
  if (relevant.length > 0) {
    return relevant.length === 1
      ? `Based on the text:\n\n"${relevant[0]}"`
      : `Based on the text:\n\n"${relevant[0]}"\n\nAdditionally: "${relevant[1]}"`;
  }

  // Fallback
  return summaryText
    ? `Based on the summary: ${summaryText}\n\nFeel free to ask about specific topics, key points, or examples from the text!`
    : "Try asking about the main topic, key points, examples, or specific terms from your text!";
}
