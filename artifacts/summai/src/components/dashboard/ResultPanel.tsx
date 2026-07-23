import { useState } from "react";
import { Copy, Download, Share2, Sparkles, RefreshCw, FileText, BotMessageSquare, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { mockInsights, mockAIResponse } from "@/lib/mockData";

interface ResultPanelProps {
  onRegenerate: () => void;
}

export function ResultPanel({ onRegenerate }: ResultPanelProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "original">("summary");
  const [copied, setCopied] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{role: 'user'|'ai', content: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChatSubmit = (e?: React.FormEvent, suggestion?: string) => {
    if (e) e.preventDefault();
    const text = suggestion || chatInput;
    if (!text.trim()) return;

    setChatMessages(prev => [...prev, { role: 'user', content: text }]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setChatMessages(prev => [...prev, { role: 'ai', content: mockAIResponse }]);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Card className="flex flex-col h-full border-border bg-card shadow-lg dark:shadow-none overflow-hidden">
      {/* Header / Tabs */}
      <div className="flex items-center justify-between p-2 border-b border-border bg-muted/30">
        <div className="flex bg-muted p-1 rounded-lg">
          <button
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              activeTab === "summary" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("summary")}
          >
            AI Summary
          </button>
          <button
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              activeTab === "original" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setActiveTab("original")}
          >
            Original Text
          </button>
        </div>
        
        <div className="flex gap-2 px-2">
          <Button variant="ghost" size="icon" onClick={handleCopy} title="Copy Summary">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="icon" title="Export">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" title="Share">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
        
        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === "summary" ? (
            <motion.div 
              key="summary"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.1 } }}
              className="space-y-8"
            >
              {/* Summary Text */}
              <motion.div variants={itemVariants} className="prose dark:prose-invert max-w-none">
                <h3 className="flex items-center gap-2 text-xl font-semibold mb-4 text-foreground">
                  <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  Generated Summary
                </h3>
                <div className="text-foreground/90 leading-relaxed space-y-4">
                  <p>
                    Artificial Intelligence (AI) is fundamentally transforming the healthcare industry. By leveraging machine learning algorithms and vast amounts of medical data, AI systems can now detect diseases such as cancer with high accuracy, often outperforming human specialists. 
                  </p>
                  <p>
                    Furthermore, AI assists in tailoring personalized medicine, ensuring patients receive treatments optimized for their genetic profiles. Beyond clinical applications, AI streamlines hospital administration, reducing costs and freeing up medical professionals to focus more on patient care. However, the integration of AI in healthcare also raises significant challenges, including data privacy concerns and the need for rigorous regulatory frameworks.
                  </p>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Original", value: "1,450 words", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
                  { label: "Summary", value: "210 words", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
                  { label: "Compression", value: "85%", color: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
                  { label: "Time Saved", value: "5 mins", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
                ].map((stat, i) => (
                  <div key={i} className="bg-muted/40 rounded-xl p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-medium mb-1">{stat.label}</p>
                    <p className={`text-lg font-bold ${stat.color.split(' ')[1]} ${stat.color.split(' ')[2] || ''}`}>{stat.value}</p>
                  </div>
                ))}
              </motion.div>

              {/* Quality & Insights */}
              <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Quality Analysis</h4>
                  <div className="space-y-3">
                    {[
                      { label: "Accuracy", value: 95 },
                      { label: "Coverage", value: 88 },
                      { label: "Readability", value: 92 }
                    ].map((metric) => (
                      <div key={metric.label}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-foreground">{metric.label}</span>
                          <span className="text-muted-foreground">{metric.value}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-primary rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.value}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Key Insights</h4>
                  <div className="space-y-2">
                    <Badge variant="soft" className="mb-2">{mockInsights.mainTopic}</Badge>
                    <ul className="space-y-2">
                      {mockInsights.points.map((point, i) => (
                         <li key={i} className="flex gap-2 text-sm text-foreground/90">
                           <span className="text-primary">•</span>
                           <span>{point}</span>
                         </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="pt-4 border-t border-border flex justify-end gap-3">
                 <Button variant="outline" onClick={onRegenerate}>
                   <RefreshCw className="w-4 h-4 mr-2" />
                   Regenerate
                 </Button>
                 <Button className="bg-primary text-primary-foreground">
                   <Download className="w-4 h-4 mr-2" />
                   Export Document
                 </Button>
              </motion.div>

            </motion.div>
          ) : (
            <motion.div
              key="original"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="prose dark:prose-invert max-w-none"
            >
              <h3 className="flex items-center gap-2 text-xl font-semibold mb-4 text-foreground">
                  <div className="p-1.5 rounded-md bg-secondary text-secondary-foreground">
                    <FileText className="w-5 h-5" />
                  </div>
                  Original Content
                </h3>
                <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {`Artificial Intelligence (AI) is fundamentally transforming the healthcare industry. By leveraging machine learning algorithms and vast amounts of medical data, AI systems can now detect diseases such as cancer with high accuracy, often outperforming human specialists. 

Furthermore, AI assists in tailoring personalized medicine, ensuring patients receive treatments optimized for their genetic profiles. Beyond clinical applications, AI streamlines hospital administration, reducing costs and freeing up medical professionals to focus more on patient care. 

However, the integration of AI in healthcare also raises significant challenges, including data privacy concerns and the need for rigorous regulatory frameworks. The transition to AI-driven systems requires not just technological upgrades, but also a shift in the operational paradigms of medical institutions globally.`}
                </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Widget Panel */}
      <div className="border-t border-border bg-muted/20 p-4">
        <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-foreground">
          <BotMessageSquare className="w-4 h-4 text-primary" />
          Chat with Summary
        </div>
        
        {chatMessages.length > 0 && (
          <div className="max-h-40 overflow-y-auto mb-4 space-y-3 pr-2">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`text-sm px-3 py-2 rounded-2xl max-w-[85%] ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-br-sm' 
                    : 'bg-muted border border-border text-foreground rounded-bl-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted border border-border px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1 items-center">
                  <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, delay: 0 }} />
                  <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, delay: 0.15 }} />
                  <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, delay: 0.3 }} />
                </div>
              </div>
            )}
          </div>
        )}

        {chatMessages.length === 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {["What are the main ideas?", "Explain point 2", "Give examples"].map(chip => (
              <button 
                key={chip}
                onClick={() => handleChatSubmit(undefined, chip)}
                className="text-xs bg-background border border-border px-2.5 py-1 rounded-full text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleChatSubmit} className="relative">
          <input
            type="text"
            placeholder="Ask questions about this summary..."
            className="w-full bg-background border border-input rounded-full pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground placeholder:text-muted-foreground/60"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
          />
          <button 
            type="submit" 
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            disabled={!chatInput.trim() && !isTyping}
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>

    </Card>
  );
}
