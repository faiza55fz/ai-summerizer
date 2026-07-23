import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ProcessingStateProps {
  progress: number;
  currentStep: number;
  steps: string[];
}

export function ProcessingState({ progress, currentStep, steps }: ProcessingStateProps) {
  return (
    <Card className="flex flex-col h-full items-center justify-center p-8 bg-card relative overflow-hidden shadow-lg border-primary/20">
      {/* Animated background blobs */}
      <motion.div 
        className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"
        animate={{ 
          x: [-100, 100, -100], 
          y: [-100, 100, -100],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none mix-blend-screen"
        animate={{ 
          x: [100, -100, 100], 
          y: [100, -100, 100],
          scale: [1.2, 1, 1.2] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="z-10 w-full max-w-sm flex flex-col items-center">
        <div className="w-20 h-20 mb-8 relative flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-muted/30"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress / 100 }}
              transition={{ ease: "linear", duration: 0.15 }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-xl font-bold text-foreground">{Math.round(progress)}%</span>
        </div>
        
        <h3 className="text-2xl font-bold mb-8 text-foreground">AI is analyzing your content...</h3>
        
        <div className="w-full space-y-4">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            
            return (
              <motion.div
                key={step}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                  isCurrent 
                    ? "bg-card border-primary/30 shadow-[0_0_15px_rgba(91,110,245,0.1)]" 
                    : isCompleted
                      ? "bg-muted/20 border-border/50 opacity-70"
                      : "bg-transparent border-transparent opacity-40"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: index <= currentStep ? (isCurrent ? 1 : 0.7) : 0.4, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    type="spring"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </motion.div>
                ) : isCurrent ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <CircleDashed className="w-5 h-5 text-primary" />
                  </motion.div>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                )}
                <span className={`font-medium ${isCurrent ? "text-foreground" : isCompleted ? "text-muted-foreground" : "text-muted-foreground/60"}`}>
                  {step}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
