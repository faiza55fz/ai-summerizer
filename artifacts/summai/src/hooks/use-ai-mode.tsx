import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type AIMode = "demo" | "real";

interface AIModeContextType {
  mode: AIMode;
  setMode: (mode: AIMode) => void;
}

const AIModeContext = createContext<AIModeContextType>({
  mode: "demo",
  setMode: () => {},
});

const STORAGE_KEY = "summai-ai-mode";

export function AIModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<AIMode>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === "real" ? "real" : "demo";
    } catch {
      return "demo";
    }
  });

  const setMode = (newMode: AIMode) => {
    setModeState(newMode);
    try {
      localStorage.setItem(STORAGE_KEY, newMode);
    } catch {}
  };

  return (
    <AIModeContext.Provider value={{ mode, setMode }}>
      {children}
    </AIModeContext.Provider>
  );
}

export function useAIMode() {
  return useContext(AIModeContext);
}
