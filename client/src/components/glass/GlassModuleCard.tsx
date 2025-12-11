import { motion } from "framer-motion";
import { useState } from "react";
import { useLocation } from "wouter";
import { Play, CheckCircle, BookOpen, Music, Music2, Drama, Palette, Languages } from "lucide-react";
import { GlassButton } from "./GlassButton";
import { Progress } from "@/components/ui/progress";
import type { Module } from "@shared/schema";

interface GlassModuleCardProps {
  module: Module;
  index: number;
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Theatre: Drama,
  Dance: Music2,
  Music: Music,
  Storytelling: BookOpen,
  English: Languages,
  "Art & Craft": Palette,
};

const categoryGradients: Record<string, string> = {
  Theatre: "from-violet-400 to-purple-600",
  Dance: "from-pink-400 to-rose-600",
  Music: "from-indigo-400 to-blue-600",
  Storytelling: "from-teal-400 to-emerald-600",
  English: "from-amber-400 to-orange-600",
  "Art & Craft": "from-red-400 to-rose-600",
};

export function GlassModuleCard({ module, index }: GlassModuleCardProps) {
  const [, setLocation] = useLocation();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const progress = module.totalLessons > 0 
    ? (module.completedLessons / module.totalLessons) * 100 
    : 0;
  const isComplete = progress === 100;
  
  const Icon = categoryIcons[module.category] || BookOpen;
  const gradient = categoryGradients[module.category] || "from-violet-400 to-indigo-600";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    setRotateX(((y - centerY) / centerY) * -10);
    setRotateY(((x - centerX) / centerX) * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer"
      onClick={() => setLocation(`/modules/${module.id}`)}
      data-testid={`card-module-${module.id}`}
    >
      <div 
        className="absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: isHovered ? `0 0 40px ${module.color}50` : "none",
          opacity: isHovered ? 1 : 0,
        }}
      />
      
      <div className="relative backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden shadow-glass">
        <div className={`h-36 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ 
                y: isHovered ? -5 : 0,
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <Icon className="w-16 h-16 text-white/80" />
            </motion.div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          
          {isComplete && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-1"
            >
              <CheckCircle className="w-5 h-5 text-white" />
            </motion.div>
          )}
          
          <div className="absolute bottom-3 left-3">
            <span className="text-xs font-medium text-white/90 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg">
              {module.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1" data-testid={`text-module-title-${module.id}`}>
            {module.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {module.description}
          </p>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">
                {module.completedLessons} of {module.totalLessons} lessons
              </span>
              <span className="text-xs font-medium" style={{ color: module.color }}>
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-2 bg-white/10 dark:bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: module.color }}
              />
            </div>
          </div>

          <GlassButton 
            variant="secondary" 
            size="sm" 
            className="w-full"
            onClick={(e) => {
              e.stopPropagation();
              setLocation(`/modules/${module.id}`);
            }}
            data-testid={`button-open-module-${module.id}`}
          >
            <Play className="w-4 h-4" />
            {isComplete ? "Review Module" : "Continue Learning"}
          </GlassButton>
        </div>
      </div>
    </motion.div>
  );
}
