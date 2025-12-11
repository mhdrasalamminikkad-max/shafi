import { motion } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Search, Filter, Grid3X3, List, BookOpen, Loader2 } from "lucide-react";
import { GlassModuleCard } from "@/components/glass/GlassModuleCard";
import { GlassButton } from "@/components/glass/GlassButton";
import { Input } from "@/components/ui/input";
import type { Module, Category } from "@shared/schema";

type ViewMode = "grid" | "list";

export default function Modules() {
  const searchParams = useSearch();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(() => {
    const params = new URLSearchParams(searchParams);
    const categoryParam = params.get("category");
    return categoryParam ? decodeURIComponent(categoryParam) : null;
  });
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const categoryParam = params.get("category");
    setSelectedCategory(categoryParam ? decodeURIComponent(categoryParam) : null);
  }, [searchParams]);

  const { data: modules = [], isLoading: modulesLoading } = useQuery<Module[]>({
    queryKey: selectedCategory 
      ? ["/api/modules", { category: selectedCategory }]
      : ["/api/modules"],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    if (category) {
      setLocation(`/modules?category=${encodeURIComponent(category)}`);
    } else {
      setLocation("/modules");
    }
  };

  const filteredModules = useMemo(() => {
    return modules.filter((module) => {
      const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        module.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [modules, searchQuery]);

  const stats = useMemo(() => {
    const total = modules.length;
    const completed = modules.filter((m) => m.completedLessons === m.totalLessons).length;
    const inProgress = modules.filter((m) => m.completedLessons > 0 && m.completedLessons < m.totalLessons).length;
    return { total, completed, inProgress };
  }, [modules]);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-page-title">
            {selectedCategory ? `${selectedCategory} Modules` : "My Learning Modules"}
          </h1>
          <p className="text-muted-foreground" data-testid="text-page-description">
            {selectedCategory 
              ? `Explore all ${selectedCategory} courses` 
              : "Explore and continue your learning journey"}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 shadow-glass" data-testid="card-stat-total">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="text-total-modules">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Modules</p>
              </div>
            </div>
          </div>
          
          <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 shadow-glass" data-testid="card-stat-completed">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="text-completed-modules">{stats.completed}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </div>
          
          <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 shadow-glass" data-testid="card-stat-inprogress">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="text-inprogress-modules">{stats.inProgress}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 mb-8 shadow-glass"
          data-testid="card-filters"
        >
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search modules..."
                className="pl-12 bg-white/10 dark:bg-white/5 border-white/20 rounded-xl h-12"
                data-testid="input-search-modules"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
              <GlassButton
                variant={selectedCategory === null ? "primary" : "ghost"}
                size="sm"
                onClick={() => handleCategorySelect(null)}
                data-testid="button-filter-all"
              >
                <Filter className="w-4 h-4" />
                All
              </GlassButton>
              {categories.slice(0, 4).map((category) => (
                <GlassButton
                  key={category.id}
                  variant={selectedCategory === category.name ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => handleCategorySelect(category.name)}
                  data-testid={`button-filter-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category.name}
                </GlassButton>
              ))}
            </div>

            <div className="flex items-center gap-1 border-l border-white/10 pl-4">
              <GlassButton
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                data-testid="button-view-grid"
              >
                <Grid3X3 className="w-4 h-4" />
              </GlassButton>
              <GlassButton
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                data-testid="button-view-list"
              >
                <List className="w-4 h-4" />
              </GlassButton>
            </div>
          </div>
        </motion.div>

        {modulesLoading ? (
          <div className="flex items-center justify-center py-20" data-testid="loading-modules">
            <div className="text-center">
              <Loader2 className="w-10 h-10 animate-spin text-violet-500 mx-auto mb-4" />
              <p className="text-muted-foreground">Loading modules...</p>
            </div>
          </div>
        ) : filteredModules.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-12 text-center shadow-glass"
            data-testid="empty-state-no-modules"
          >
            <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-violet-400" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No modules found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <GlassButton
              variant="secondary"
              onClick={() => {
                setSearchQuery("");
                handleCategorySelect(null);
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </GlassButton>
          </motion.div>
        ) : (
          <div 
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
            data-testid="modules-list"
          >
            {filteredModules.map((module, index) => (
              <GlassModuleCard key={module.id} module={module} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
