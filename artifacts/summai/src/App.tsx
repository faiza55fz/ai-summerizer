import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ThemeProvider } from '@/hooks/use-theme';
import { AIModeProvider } from '@/hooks/use-ai-mode';
import { SettingsProvider } from '@/hooks/use-settings';
import { Navbar } from '@/components/layout/Navbar';
import Home from '@/pages/Home';
import History from '@/pages/History';
import Settings from '@/pages/Settings';

const queryClient = new QueryClient();

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-foreground mb-2">Page Not Found</h2>
      <p className="text-muted-foreground mb-8">The page you are looking for doesn't exist or has been moved.</p>
      <a href="/" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
        Go back home
      </a>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/history" component={History} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="summai-theme">
      <AIModeProvider>
        <SettingsProvider>
          <QueryClientProvider client={queryClient}>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
                <Navbar />
                <main className="flex-1 w-full">
                  <Router />
                </main>
              </div>
            </WouterRouter>
          </QueryClientProvider>
        </SettingsProvider>
      </AIModeProvider>
    </ThemeProvider>
  );
}

export default App;
