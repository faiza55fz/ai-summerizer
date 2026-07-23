import { useRef } from "react";
import { X, Upload, Mic, Settings2, Sparkles, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState } from "react";

interface InputPanelProps {
  text: string;
  onTextChange: (text: string) => void;
  onSummarize: () => void;
  isProcessing: boolean;
}

const STYLES = ["Quick Summary", "Detailed Summary", "Bullet Points", "Academic Notes", "Professional"];
const LANGUAGES = ["English", "Spanish", "French", "German", "Hindi"];

export function InputPanel({ text, onTextChange, onSummarize, isProcessing }: InputPanelProps) {
  const [activeStyle, setActiveStyle] = useState(STYLES[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleMicClick = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      onTextChange(text + (text ? " " : "") + "This is a simulated voice input transcription. ");
    }, 2000);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden border-border bg-card shadow-lg dark:shadow-none">
      <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-muted-foreground" />
          Input Source
        </h2>
      </div>

      <div className="flex-1 flex flex-col p-4 gap-4 overflow-y-auto">
        {/* Text Editor Area */}
        <div className="relative flex-1 min-h-[200px] flex flex-col group">
          <textarea
            className="flex-1 w-full p-4 rounded-xl border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground/60"
            placeholder="Paste your paragraph here, or type something new..."
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
          />
          {text && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 h-8 w-8 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm"
              onClick={() => onTextChange("")}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          <div className="absolute bottom-4 right-4 text-xs font-medium text-muted-foreground bg-background/80 backdrop-blur-sm px-2 py-1 rounded-md border border-border">
            {charCount.toLocaleString()} chars · {wordCount.toLocaleString()} words
          </div>
        </div>

        {/* Input Tools */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div
            className="flex-1 border-2 border-dashed border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-center hover:border-primary/50 transition-colors bg-muted/10 relative overflow-hidden"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
          >
            {file ? (
              <div className="flex items-center gap-2 bg-background border border-border px-3 py-1.5 rounded-lg z-10">
                <span className="text-sm font-medium truncate max-w-[150px]">{file.name}</span>
                <button onClick={() => setFile(null)} className="text-muted-foreground hover:text-destructive transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                <p className="text-sm text-muted-foreground font-medium">
                  Drag & drop TXT, PDF, DOCX
                </p>
              </>
            )}
          </div>

          <Button
            variant="outline"
            className={`flex-1 h-auto py-4 rounded-xl flex-col gap-2 ${isRecording ? 'border-red-500 bg-red-500/10 text-red-500 hover:bg-red-500/20' : ''}`}
            onClick={handleMicClick}
          >
            {isRecording ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <div className="w-6 h-6 rounded-full bg-red-500" />
              </motion.div>
            ) : (
              <Mic className="w-6 h-6 text-muted-foreground" />
            )}
            <span className={isRecording ? "text-red-500" : "text-muted-foreground"}>
              {isRecording ? "Listening..." : "Voice Input"}
            </span>
          </Button>
        </div>

        {/* AI Controls */}
        <div className="space-y-4 pt-4 border-t border-border">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Summary Style</label>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((style) => (
                <button
                  key={style}
                  onClick={() => setActiveStyle(style)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all relative ${
                    activeStyle === style
                      ? "text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80"
                  }`}
                >
                  {activeStyle === style && (
                    <motion.div
                      layoutId="active-style"
                      className="absolute inset-0 bg-primary rounded-full -z-10"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Language</label>
              <div className="relative">
                <select className="w-full appearance-none bg-background border border-input text-foreground rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  {LANGUAGES.map(lang => <option key={lang}>{lang}</option>)}
                </select>
                <Languages className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Length: <span className="text-muted-foreground font-normal">Medium</span></label>
              <input type="range" className="w-full accent-primary h-2 bg-muted rounded-lg appearance-none cursor-pointer" min="1" max="100" defaultValue="50" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border bg-muted/30">
        <Button
          variant="gradient"
          className="w-full h-12 text-base font-semibold group"
          onClick={onSummarize}
          disabled={(!text && !file) || isProcessing}
        >
          <Sparkles className="w-5 h-5 mr-2 group-hover:animate-pulse" />
          Summarize with AI
        </Button>
      </div>
    </Card>
  );
}
