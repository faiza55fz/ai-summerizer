import { useState } from "react";
import { User, Palette, BrainCircuit, Bell, Save, ShieldCheck, Zap, Bot } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { useAIMode } from "@/hooks/use-ai-mode";
import { useSettings, type SummaryStyle, type SummaryLanguage } from "@/hooks/use-settings";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { mode, setMode } = useAIMode();
  const { summaryStyle, setSummaryStyle, language, setLanguage } = useSettings();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 min-h-[calc(100vh-4rem)]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and AI settings.</p>
      </div>

      <div className="grid gap-8">
        
        {/* Account Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <CardTitle>Account Profile</CardTitle>
            </div>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center text-2xl font-bold text-white shadow-lg">
              JD
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-lg font-semibold text-foreground">Jordan Doe</h3>
              <p className="text-sm text-muted-foreground">jordan@example.com</p>
              <p className="text-xs text-primary font-medium mt-2">Pro Plan • Active</p>
            </div>
            <Button variant="outline">Edit Profile</Button>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              <CardTitle>Appearance</CardTitle>
            </div>
            <CardDescription>Customize how SummAI looks on your device.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium">Theme Preference</label>
              <div className="flex flex-wrap gap-4">
                {[
                  { id: "light", label: "Light Mode", icon: "☀️" },
                  { id: "dark", label: "Dark Mode", icon: "🌙" },
                  { id: "system", label: "System Default", icon: "💻" }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id as "light" | "dark" | "system")}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${
                      theme === t.id 
                        ? "border-primary bg-primary/5 shadow-sm" 
                        : "border-border hover:border-primary/40 bg-card"
                    }`}
                  >
                    <span className="text-lg">{t.icon}</span>
                    <span className={`font-medium ${theme === t.id ? "text-primary" : "text-foreground"}`}>
                      {t.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Preferences */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <CardTitle>AI Preferences</CardTitle>
            </div>
            <CardDescription>Configure default behaviors for the AI summarizer.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">

            {/* AI Mode Toggle */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Summarization Mode</label>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setMode("demo")}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    mode === "demo"
                      ? "border-amber-400 bg-amber-50 dark:bg-amber-950/20"
                      : "border-border hover:border-amber-300 bg-card"
                  }`}
                >
                  <div className={`p-2 rounded-lg mt-0.5 ${mode === "demo" ? "bg-amber-100 dark:bg-amber-900/40" : "bg-muted"}`}>
                    <Zap className={`w-4 h-4 ${mode === "demo" ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${mode === "demo" ? "text-amber-700 dark:text-amber-400" : "text-foreground"}`}>
                      Demo Mode
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Fast, offline summarization using intelligent text extraction. No API key needed.
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setMode("real")}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    mode === "real"
                      ? "border-green-400 bg-green-50 dark:bg-green-950/20"
                      : "border-border hover:border-green-300 bg-card"
                  }`}
                >
                  <div className={`p-2 rounded-lg mt-0.5 ${mode === "real" ? "bg-green-100 dark:bg-green-900/40" : "bg-muted"}`}>
                    <Bot className={`w-4 h-4 ${mode === "real" ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${mode === "real" ? "text-green-700 dark:text-green-400" : "text-foreground"}`}>
                      Real AI Mode
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Uses GPT-4o mini for high-quality summaries. Requires a valid OpenAI API key.
                    </p>
                  </div>
                </button>
              </div>
              {mode === "real" && (
                <p className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                  ⚠️ Real AI Mode requires an OpenAI API key with available credits. Switch to Demo Mode if you don't have one.
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-border">
              <div className="space-y-2">
                <label className="text-sm font-medium">Summary Length / Style</label>
                <select
                  value={summaryStyle}
                  onChange={e => setSummaryStyle(e.target.value as SummaryStyle)}
                  className="w-full bg-background border border-input rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                >
                  <option>Detailed Summary</option>
                  <option>Quick Summary</option>
                  <option>Bullet Points</option>
                  <option>Academic Notes</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Output Language</label>
                <select
                  value={language}
                  onChange={e => setLanguage(e.target.value as SummaryLanguage)}
                  className="w-full bg-background border border-input rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <h4 className="font-medium text-foreground">Auto-save summaries</h4>
                <p className="text-sm text-muted-foreground">Automatically save generated summaries to history.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Engine Info */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-primary flex items-center gap-2 mb-1">
                <ShieldCheck className="w-5 h-5" />
                Powered by SummAI Engine v2.1
              </h3>
              <p className="text-sm text-muted-foreground">
                {mode === "demo" ? "Running in Demo Mode — offline extractive summarization." : "Running in Real AI Mode — GPT-4o mini."}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2.5 py-1 rounded-full bg-background text-xs font-medium border text-foreground">NLP Engine</span>
                <span className="px-2.5 py-1 rounded-full bg-background text-xs font-medium border text-foreground">
                  {mode === "demo" ? "Extractive AI" : "GPT-4o mini"}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-background text-xs font-medium border text-foreground">Context Understanding</span>
              </div>
            </div>
            <Button variant="outline" className="shrink-0 bg-background hover:bg-background/80">
              View Changelog
            </Button>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button 
            size="lg" 
            variant="default"
            className="w-full sm:w-auto"
            onClick={handleSave}
          >
            <Save className="w-4 h-4 mr-2" />
            {saved ? "Settings Saved!" : "Save Changes"}
          </Button>
        </div>

      </div>
    </div>
  );
}
