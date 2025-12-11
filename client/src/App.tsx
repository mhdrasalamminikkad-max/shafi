import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { GlassNavBar } from "@/components/glass/GlassNavBar";
import Home from "@/pages/home";
import Modules from "@/pages/modules";
import VideoClass from "@/pages/video-class";
import Notes from "@/pages/notes";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/modules" component={Modules} />
      <Route path="/modules/:moduleId" component={VideoClass} />
      <Route path="/modules/:moduleId/:lessonId" component={VideoClass} />
      <Route path="/notes" component={Notes} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="light">
          <div className="min-h-screen bg-gradient-to-br from-violet-50 via-indigo-50 to-teal-50 dark:from-gray-950 dark:via-violet-950/20 dark:to-indigo-950/20 transition-colors duration-300">
            <GlassNavBar />
            <Router />
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
