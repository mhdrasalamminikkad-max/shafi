import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { BookOpen, Music, Music2, Drama, Palette, Languages } from "lucide-react";
import type { Category } from "@shared/schema";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Drama: Drama,
  Music2: Music2,
  Music: Music,
  BookOpen: BookOpen,
  Languages: Languages,
  Palette: Palette,
};

interface CategoryCardProps {
  category: Category;
  index: number;
  onSelect?: (category: string) => void;
}

export function CategoryCard({ category, index, onSelect }: CategoryCardProps) {
  const [, setLocation] = useLocation();
  const Icon = iconMap[category.icon] || BookOpen;

  const handleClick = () => {
    if (onSelect) {
      onSelect(category.name);
    } else {
      setLocation(`/modules?category=${encodeURIComponent(category.name)}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="relative cursor-pointer group"
      data-testid={`card-category-${category.id}`}
    >
      <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-glass transition-all duration-300">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, -5, 0] }}
          transition={{ duration: 0.5 }}
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: `${category.color}20` }}
        >
          <Icon className="w-7 h-7" style={{ color: category.color }} />
        </motion.div>
        
        <h3 className="font-semibold text-foreground mb-1" data-testid={`text-category-name-${category.id}`}>
          {category.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {category.count} modules
        </p>

        <div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ boxShadow: `0 0 30px ${category.color}30` }}
        />
      </div>
    </motion.div>
  );
}
