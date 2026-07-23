import { Sparkles, Moon, Sun, History, Settings, Home as HomeIcon } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center mx-auto px-4 sm:px-8 max-w-7xl">
        <div className="flex items-center gap-2 mr-8">
          <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg gradient-bg glowing-shadow">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight gradient-text">
              SummAI
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-1 sm:gap-6 flex-1">
          <Link href="/" className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent",
            location === "/" ? "bg-accent/10 text-accent" : "text-muted-foreground"
          )}>
            <HomeIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <Link href="/history" className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent",
            location === "/history" ? "bg-accent/10 text-accent" : "text-muted-foreground"
          )}>
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">History</span>
          </Link>
          <Link href="/settings" className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent",
            location === "/settings" ? "bg-accent/10 text-accent" : "text-muted-foreground"
          )}>
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full w-9 h-9"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full gradient-bg text-white font-medium text-sm shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
