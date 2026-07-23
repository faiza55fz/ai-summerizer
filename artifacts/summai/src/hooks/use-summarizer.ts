import { useState, useCallback, useRef } from "react";

export type SummaryState = "idle" | "processing" | "result";

export function useSummarizer() {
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

    // Animate progress up to 85% while waiting for the API
    let currentProgress = 0;
    intervalRef.current = setInterval(() => {
      currentProgress += 2;
      const capped = Math.min(currentProgress, 85);
      setProgress(capped);
      if (capped >= 20) setCurrentStep(1);
      if (capped >= 45) setCurrentStep(2);
      if (capped >= 70) setCurrentStep(3);
    }, 100);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error ?? `Server error ${response.status}`);
      }

      const data = await response.json();

      // Finish the animation to 100%
      clearInterval(intervalRef.current!);
      setProgress(100);
      setCurrentStep(4);
      setSummaryText(data.summary);

      setTimeout(() => setState("result"), 400);
    } catch (err) {
      clearInterval(intervalRef.current!);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("idle");
    }
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setState("idle");
    setProgress(0);
    setCurrentStep(0);
    setSummaryText("");
    setError(null);
  }, []);

  return {
    state,
    progress,
    currentStep,
    steps,
    summarize,
    reset,
    summaryText,
    error,
  };
}
