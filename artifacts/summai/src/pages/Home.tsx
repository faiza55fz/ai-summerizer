import { useState } from "react";
import { Hero } from "@/components/dashboard/Hero";
import { InputPanel } from "@/components/dashboard/InputPanel";
import { ProcessingState } from "@/components/dashboard/ProcessingState";
import { ResultPanel } from "@/components/dashboard/ResultPanel";
import { useSummarizer } from "@/hooks/use-summarizer";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_SUMMARY = `The text discusses key concepts around the subject matter provided. Through careful analysis, several important themes emerge that highlight the core ideas and their implications. The content touches on fundamental principles that are relevant to understanding the broader context, while also addressing specific details that support the main argument. Overall, the material presents a coherent perspective on the topic with clear supporting evidence.`;

export default function Home() {
  const { state, progress, currentStep, steps, summarize, reset } = useSummarizer();
  const [hasStarted, setHasStarted] = useState(false);
  const [inputText, setInputText] = useState("");
  const [summaryText, setSummaryText] = useState("");

  const handleStart = () => {
    setHasStarted(true);
    setTimeout(() => {
      document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSummarize = () => {
    summarize();
    // Capture the summary text when summarization completes
    // We store input text now; summary will be set on result
    setSummaryText(inputText.trim() ? MOCK_SUMMARY : MOCK_SUMMARY);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-background">
      <Hero onStart={handleStart} />
      
      <div id="dashboard" className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-8 flex flex-col scroll-mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full min-h-[700px] flex-1">
          {/* Left Panel */}
          <div className="h-full">
            <InputPanel
              text={inputText}
              onTextChange={setInputText}
              onSummarize={handleSummarize}
              isProcessing={state === "processing"}
            />
          </div>

          {/* Right Panel */}
          <div className="h-full">
            <AnimatePresence mode="wait">
              {state === "idle" && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="h-full flex items-center justify-center border-2 border-dashed border-border rounded-2xl bg-muted/10"
                >
                  <div className="text-center max-w-sm px-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Summarize</h3>
                    <p className="text-sm text-muted-foreground">
                      Paste your text, upload a document, or use voice input on the left to generate a smart summary.
                    </p>
                  </div>
                </motion.div>
              )}

              {state === "processing" && (
                <motion.div
                  key="processing"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <ProcessingState progress={progress} currentStep={currentStep} steps={steps} />
                </motion.div>
              )}

              {state === "result" && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
                  className="h-full"
                >
                  <ResultPanel
                    onRegenerate={handleSummarize}
                    originalText={inputText}
                    summaryText={summaryText || MOCK_SUMMARY}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
