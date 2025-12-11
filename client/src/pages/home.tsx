import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, ArrowRight, Play, Star, Users, BookOpen, Loader2 } from "lucide-react";
import { GlassButton } from "@/components/glass/GlassButton";
import { GlassModuleCard } from "@/components/glass/GlassModuleCard";
import { CategoryCard } from "@/components/glass/CategoryCard";
import { FloatingShapes } from "@/components/glass/FloatingShapes";
import type { Module, Category } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  
  const { data: modules = [], isLoading: modulesLoading } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const latestModules = modules.slice(0, 3);

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
        <FloatingShapes />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-foreground/80">Your magical learning journey awaits</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-foreground">Welcome to Your</span>
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-indigo-500 to-teal-500 bg-clip-text text-transparent">
              Learning Space
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Explore exciting courses in Theatre, Dance, Music, Storytelling, and more.
            Learn at your own pace with fun videos and interactive lessons!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <GlassButton
              variant="primary"
              size="lg"
              glowing
              onClick={() => setLocation("/modules")}
              data-testid="button-start-learning"
            >
              <Play className="w-5 h-5" />
              Start Learning
            </GlassButton>
            
            <GlassButton
              variant="secondary"
              size="lg"
              onClick={() => setLocation("/modules")}
              data-testid="button-explore-courses"
            >
              Explore Courses
              <ArrowRight className="w-5 h-5" />
            </GlassButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 mt-16"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-violet-400" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Fun Courses</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-foreground">1000+</p>
                <p className="text-sm text-muted-foreground">Happy Students</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-teal-400" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-foreground">4.9</p>
                <p className="text-sm text-muted-foreground">Star Rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Categories
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover amazing courses across different creative categories
            </p>
          </motion.div>

          {categoriesLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Latest Modules
              </h2>
              <p className="text-muted-foreground">
                Continue where you left off or start something new
              </p>
            </div>
            
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => setLocation("/modules")}
              data-testid="button-view-all-modules"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </motion.div>

          {modulesLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestModules.map((module, index) => (
                <GlassModuleCard key={module.id} module={module} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative backdrop-blur-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-white/20 rounded-3xl p-8 md:p-12 text-center overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/30 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/30 rounded-full blur-[80px]" />
            
            <div className="relative z-10">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 mb-6 shadow-glass-glow"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Ready to start your learning adventure?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of young learners discovering their creative potential through our engaging courses.
              </p>
              
              <GlassButton
                variant="primary"
                size="lg"
                glowing
                onClick={() => setLocation("/modules")}
                data-testid="button-get-started"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </GlassButton>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            Made with love for young learners everywhere
          </p>
        </div>
      </footer>
    </div>
  );
}
