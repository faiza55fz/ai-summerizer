import { createContext, useContext, useState, type ReactNode } from "react";

export type SummaryStyle = "Detailed Summary" | "Quick Summary" | "Bullet Points" | "Academic Notes";
export type SummaryLanguage = "English" | "Spanish" | "French" | "German";

interface SettingsContextType {
  summaryStyle: SummaryStyle;
  setSummaryStyle: (s: SummaryStyle) => void;
  language: SummaryLanguage;
  setLanguage: (l: SummaryLanguage) => void;
}

const SettingsContext = createContext<SettingsContextType>({
  summaryStyle: "Detailed Summary",
  setSummaryStyle: () => {},
  language: "English",
  setLanguage: () => {},
});

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [summaryStyle, setSummaryStyleState] = useState<SummaryStyle>(() =>
    load("summai-style", "Detailed Summary"),
  );
  const [language, setLanguageState] = useState<SummaryLanguage>(() =>
    load("summai-language", "English"),
  );

  const setSummaryStyle = (s: SummaryStyle) => {
    setSummaryStyleState(s);
    save("summai-style", s);
  };
  const setLanguage = (l: SummaryLanguage) => {
    setLanguageState(l);
    save("summai-language", l);
  };

  return (
    <SettingsContext.Provider value={{ summaryStyle, setSummaryStyle, language, setLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
