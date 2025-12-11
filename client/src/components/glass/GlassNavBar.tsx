import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, Home, FileText, Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/modules", label: "Modules", icon: BookOpen },
  { path: "/notes", label: "Notes", icon: FileText },
];

export function GlassNavBar() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl shadow-glass px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link href="/">
              <motion.div
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-glass-glow">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent hidden sm:block" data-testid="text-logo">
                  LearnSpace
                </span>
              </motion.div>
            </Link>

            <div className="flex items-center gap-1 sm:gap-2">
              {navItems.map((item) => {
                const isActive = location === item.path;
                const Icon = item.icon;
                
                return (
                  <Link key={item.path} href={item.path}>
                    <motion.div
                      className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-foreground/70 hover:text-foreground"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      data-testid={`link-nav-${item.label.toLowerCase()}`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-xl shadow-glass-glow"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <Icon className="w-4 h-4 relative z-10" />
                      <span className="text-sm font-medium relative z-10 hidden sm:block">
                        {item.label}
                      </span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-xl backdrop-blur-sm bg-white/10 dark:bg-white/5 border border-white/20"
              data-testid="button-toggle-theme"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-violet-400" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500" />
                )}
              </motion.div>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
