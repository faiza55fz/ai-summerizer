import { useState } from "react";
import { Search, Calendar, Trash2, FileText, ArrowRight, X } from "lucide-react";
import { mockHistory } from "@/lib/mockData";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export default function History() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [history, setHistory] = useState(mockHistory);
  const [selectedItem, setSelectedItem] = useState<typeof mockHistory[0] | null>(null);

  const filteredHistory = history.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.preview.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(confirm("Are you sure you want to delete this summary?")) {
      setHistory(history.filter(h => h.id !== id));
      if(selectedItem?.id === id) setSelectedItem(null);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8 min-h-[calc(100vh-4rem)] flex flex-col">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">History</h1>
          <p className="text-muted-foreground">View and manage your past summaries.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search summaries..."
              className="w-full bg-card border border-input rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex bg-muted p-1 rounded-lg">
            {["all", "week", "month"].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                  filter === tab ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "all" ? "All Time" : `This ${tab}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        {filteredHistory.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 mb-6 rounded-full bg-muted/50 flex items-center justify-center">
              <FileText className="w-10 h-10 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No summaries found</h3>
            <p className="text-muted-foreground max-w-sm">
              {search ? "Try adjusting your search terms." : "You haven't generated any summaries yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredHistory.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                >
                  <Card 
                    className="h-full flex flex-col cursor-pointer group hover:border-primary/50 transition-colors overflow-hidden"
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <h3 className="font-semibold text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => handleDelete(item.id, e)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4 mt-auto">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5 mr-1.5" />
                          {item.date}
                        </div>
                        <Badge variant="soft" className="text-[10px] px-2 py-0">
                          {item.originalWords} <ArrowRight className="w-3 h-3 inline mx-0.5" /> {item.summaryWords} words
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.preview}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Modal/Drawer Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-xl bg-card border-l shadow-2xl z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-semibold text-foreground truncate pr-4">Summary View</h2>
                <Button variant="ghost" size="icon" onClick={() => setSelectedItem(null)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 prose dark:prose-invert">
                <h1 className="text-2xl font-bold mb-4">{selectedItem.title}</h1>
                <div className="flex items-center gap-4 mb-8 text-sm text-muted-foreground">
                  <span>{selectedItem.date}</span>
                  <span>•</span>
                  <span>Original: {selectedItem.originalWords} words</span>
                  <span>•</span>
                  <span>Summary: {selectedItem.summaryWords} words</span>
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-primary">Summary</h3>
                <p className="text-foreground/90 leading-relaxed bg-muted/30 p-6 rounded-xl border border-border/50">
                  {selectedItem.content}
                </p>
              </div>
              <div className="p-6 border-t bg-muted/10 flex justify-end gap-3">
                <Button variant="outline" onClick={() => handleDelete(selectedItem.id, {} as any)}>
                  Delete
                </Button>
                <Button variant="default">
                  Open in Editor
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
