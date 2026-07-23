import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-background pt-[80px] pb-[60px] lg:pt-[120px] lg:pb-[100px]">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl opacity-50 dark:opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl opacity-50 dark:opacity-30 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      
      <div className="container relative z-10 mx-auto px-4 sm:px-8 max-w-7xl flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>SummAI Engine v2.1 is live</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6">
          Transform long paragraphs into <span className="gradient-text">smart summaries</span> using AI
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
          SummAI uses advanced artificial intelligence to summarize documents, extract key insights, and save your reading time. Precise, fast, and surprisingly delightful.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button 
            size="lg" 
            variant="gradient"
            className="text-lg px-8 h-14 rounded-xl font-medium"
            onClick={onStart}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Start Summarizing
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 h-14 rounded-xl font-medium border-border hover:bg-secondary"
            onClick={() => {
              const el = document.getElementById("dashboard");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Dashboard
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
