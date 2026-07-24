import { useState, useCallback, useRef } from "react";
import { demoSummarize } from "@/lib/demoSummarizer";

export type SummaryState = "idle" | "processing" | "result";

const STEP_THRESHOLDS = [20, 45, 70];

export function useSummarizer(mode: "demo" | "real" = "demo") {
  const [state, setState] = useState<SummaryState>("idle");
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [summaryText, setSummaryText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const steps = [
    "Understanding context",
    "Identifying important information",
    "Extracting key points",
    "Generating smart summary",
  ];

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const summarize = useCallback(async (text: string) => {
    if (!text.trim()) return;

    setState("processing");
    setProgress(0);
    setCurrentStep(0);
    setSummaryText("");
    setError(null);

    // Animate progress bar
    let currentProgress = 0;
    const targetProgress = mode === "demo" ? 95 : 85;
    intervalRef.current = setInterval(() => {
      currentProgress += mode === "demo" ? 4 : 2;
      const capped = Math.min(currentProgress, targetProgress);
      setProgress(capped);
      if (capped >= STEP_THRESHOLDS[0]) setCurrentStep(1);
      if (capped >= STEP_THRESHOLDS[1]) setCurrentStep(2);
      if (capped >= STEP_THRESHOLDS[2]) setCurrentStep(3);
    }, 80);

    try {
      let summary: string;

      if (mode === "demo") {
        // Run entirely in the browser — no API call
        await new Promise(r => setTimeout(r, 1200)); // realistic feel
        summary = demoSummarize(text);
      } else {
        // Real AI mode: call backend (requires valid OpenAI key)
        const response = await fetch("/api/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        if (!response.ok) {
          const data = await response.json().catch(() => ({})) as { error?: string };
          throw new Error(data.error ?? `Server error ${response.status}`);
        }
        const data = await response.json() as { summary: string };
        summary = data.summary;
      }

      clearInterval(intervalRef.current!);
      setProgress(100);
      setCurrentStep(4);
      setSummaryText(summary);
      setTimeout(() => setState("result"), 350);
    } catch (err) {
      clearInterval(intervalRef.current!);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("idle");
    }
  }, [mode]);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setState("idle");
    setProgress(0);
    setCurrentStep(0);
    setSummaryText("");
    setError(null);
  }, []);

  return { state, progress, currentStep, steps, summarize, reset, summaryText, error };
}
