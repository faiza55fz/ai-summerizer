import { useState, useCallback, useRef } from "react";

export type SummaryState = "idle" | "processing" | "result";

export function useSummarizer() {
  const [state, setState] = useState<SummaryState>("idle");
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Understanding context",
    "Identifying important information",
    "Extracting key points",
    "Generating smart summary"
  ];

  const processTimer = useRef<NodeJS.Timeout | null>(null);

  const summarize = useCallback(() => {
    setState("processing");
    setProgress(0);
    setCurrentStep(0);

    let currentProgress = 0;
    let step = 0;

    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(Math.min(currentProgress, 100));

      if (currentProgress === 25) step = 1;
      if (currentProgress === 50) step = 2;
      if (currentProgress === 75) step = 3;
      if (currentProgress === 100) step = 4;
      
      setCurrentStep(step);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setState("result");
        }, 500);
      }
    }, 150); // 150 * 20 = 3000ms

    processTimer.current = interval;
  }, []);

  const reset = useCallback(() => {
    if (processTimer.current) clearInterval(processTimer.current);
    setState("idle");
    setProgress(0);
    setCurrentStep(0);
  }, []);

  return {
    state,
    progress,
    currentStep,
    steps,
    summarize,
    reset
  };
}
