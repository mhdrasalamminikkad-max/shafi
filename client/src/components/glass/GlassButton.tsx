import { motion } from "framer-motion";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  glowing?: boolean;
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = "primary", size = "md", children, glowing = false, ...props }, ref) => {
    const baseStyles = "relative overflow-visible font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2";
    
    const variants = {
      primary: "bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-glass-glow border border-white/20",
      secondary: "backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 text-foreground shadow-glass",
      ghost: "bg-transparent hover:bg-white/10 text-foreground border border-transparent hover:border-white/20",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileHover={{ 
          scale: 1.02, 
          y: -2,
          boxShadow: glowing ? "0 0 40px rgba(139, 92, 246, 0.6)" : undefined,
        }}
        whileTap={{ scale: 0.98, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...props}
      >
        {children}
        {variant === "primary" && (
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-white/0 to-white/20 pointer-events-none" />
        )}
      </motion.button>
    );
  }
);

GlassButton.displayName = "GlassButton";
