import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Home, Search, Sparkles } from "lucide-react";
import { GlassButton } from "@/components/glass/GlassButton";
import { FloatingShapes } from "@/components/glass/FloatingShapes";

export default function NotFound() {
  const [, setLocation] = useLocation();
  
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center relative overflow-hidden">
      <FloatingShapes />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center max-w-md mx-auto"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 mb-6 shadow-glass-glow"
        >
          <Search className="w-10 h-10 text-white" />
        </motion.div>
        
        <h1 className="text-6xl font-bold bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent mb-4">
          404
        </h1>
        
        <h2 className="text-2xl font-semibold text-foreground mb-4">
          Oops! Page Not Found
        </h2>
        
        <p className="text-muted-foreground mb-8">
          It seems like you've wandered into unexplored territory. 
          Let's get you back on track!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <GlassButton
            variant="primary"
            onClick={() => setLocation("/")}
            data-testid="button-go-home"
          >
            <Home className="w-4 h-4" />
            Go Home
          </GlassButton>
          
          <GlassButton
            variant="secondary"
            onClick={() => setLocation("/modules")}
            data-testid="button-explore-modules"
          >
            <Sparkles className="w-4 h-4" />
            Explore Modules
          </GlassButton>
        </div>
      </motion.div>
    </div>
  );
}
