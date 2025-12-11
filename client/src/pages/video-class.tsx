import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  CheckCircle, 
  Circle,
  ArrowLeft,
  Clock,
  Play,
  Loader2
} from "lucide-react";
import { GlassVideoPlayer } from "@/components/glass/GlassVideoPlayer";
import { NotesEditor } from "@/components/glass/NotesEditor";
import { GlassButton } from "@/components/glass/GlassButton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Module, Lesson, Note } from "@shared/schema";

export default function VideoClass() {
  const { moduleId, lessonId } = useParams();
  const [, setLocation] = useLocation();
  const [showSidebar, setShowSidebar] = useState(true);
  const [notesOpen, setNotesOpen] = useState(false);

  const { data: module, isLoading: moduleLoading } = useQuery<Module>({
    queryKey: ["/api/modules", moduleId],
    enabled: !!moduleId,
  });

  const { data: lessons = [], isLoading: lessonsLoading } = useQuery<Lesson[]>({
    queryKey: ["/api/modules", moduleId, "lessons"],
    enabled: !!moduleId,
  });

  const currentLesson = lessonId 
    ? lessons.find((l) => l.id === lessonId) 
    : lessons[0];

  const { data: noteData } = useQuery<Note>({
    queryKey: ["/api/notes", currentLesson?.id],
    enabled: !!currentLesson?.id,
  });

  const saveMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("POST", "/api/notes", {
        lessonId: currentLesson?.id,
        content,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
    },
  });

  const markCompleteMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      return apiRequest("PATCH", `/api/lessons/${id}/complete`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/modules", moduleId, "lessons"] });
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
    },
  });

  const currentIndex = lessons.findIndex((l) => l.id === currentLesson?.id);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const progress = lessons.length > 0
    ? (lessons.filter((l) => l.completed).length / lessons.length) * 100
    : 0;

  const isLoading = moduleLoading || lessonsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center" data-testid="loading-video-class">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-violet-500 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!module || !currentLesson) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center" data-testid="error-lesson-not-found">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Lesson not found</h2>
          <GlassButton onClick={() => setLocation("/modules")} data-testid="button-back-to-modules">
            Back to Modules
          </GlassButton>
        </div>
      </div>
    );
  }

  const navigateToLesson = (lesson: Lesson) => {
    setLocation(`/modules/${moduleId}/${lesson.id}`);
  };

  const handleVideoComplete = () => {
    if (currentLesson && !currentLesson.completed) {
      markCompleteMutation.mutate({ id: currentLesson.id, completed: true });
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-24" data-testid="page-video-class">
      <div className="flex h-[calc(100vh-11rem)]">
        <AnimatePresence mode="wait">
          {showSidebar && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-72 lg:w-80 flex-shrink-0 border-r border-white/10 overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-white/10">
                <GlassButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocation(`/modules`)}
                  className="mb-4"
                  data-testid="button-back-to-modules-sidebar"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Modules
                </GlassButton>
                
                <h2 className="font-semibold text-foreground line-clamp-2" data-testid="text-module-title">
                  {module.title}
                </h2>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium" style={{ color: module.color }}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: module.color }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Lessons ({lessons.length})
                </h3>
                <div className="space-y-2">
                  {lessons.map((lesson, index) => {
                    const isActive = lesson.id === currentLesson.id;
                    return (
                      <motion.button
                        key={lesson.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => navigateToLesson(lesson)}
                        className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all ${
                          isActive 
                            ? "bg-violet-500/20 border border-violet-500/30" 
                            : "hover:bg-white/5 border border-transparent"
                        }`}
                        data-testid={`button-lesson-${lesson.id}`}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          {lesson.completed ? (
                            <CheckCircle className="w-5 h-5 text-teal-400" />
                          ) : isActive ? (
                            <Play className="w-5 h-5 text-violet-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium line-clamp-1 ${
                            isActive ? "text-foreground" : "text-muted-foreground"
                          }`}>
                            {lesson.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 lg:p-6">
            <div className="max-w-5xl mx-auto">
              <GlassVideoPlayer
                videoUrl={currentLesson.videoUrl}
                title={currentLesson.title}
                onComplete={handleVideoComplete}
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-glass"
              >
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h2 className="text-xl font-semibold text-foreground" data-testid="text-lesson-title">
                    {currentLesson.title}
                  </h2>
                  {currentLesson.completed ? (
                    <span className="flex items-center gap-1 text-sm text-teal-400">
                      <CheckCircle className="w-4 h-4" />
                      Completed
                    </span>
                  ) : (
                    <GlassButton
                      variant="secondary"
                      size="sm"
                      onClick={() => markCompleteMutation.mutate({ id: currentLesson.id, completed: true })}
                      disabled={markCompleteMutation.isPending}
                      data-testid="button-mark-complete"
                    >
                      {markCompleteMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                      Mark Complete
                    </GlassButton>
                  )}
                </div>
                <p className="text-muted-foreground">
                  {currentLesson.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 lg:hidden"
              >
                <NotesEditor
                  initialContent={noteData?.content || ""}
                  lessonTitle={`Notes: ${currentLesson.title}`}
                  onSave={(content) => saveMutation.mutate(content)}
                  isSaving={saveMutation.isPending}
                />
              </motion.div>
            </div>
          </div>
        </main>

        <aside className="hidden lg:flex w-80 xl:w-96 flex-shrink-0 border-l border-white/10 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4">
            <NotesEditor
              initialContent={noteData?.content || ""}
              lessonTitle={`Notes: ${currentLesson.title}`}
              onSave={(content) => saveMutation.mutate(content)}
              isSaving={saveMutation.isPending}
            />
          </div>
        </aside>
      </div>

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/10 dark:bg-black/30 border-t border-white/20 px-4 py-3 z-40"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GlassButton
              variant="ghost"
              size="sm"
              onClick={() => setShowSidebar(!showSidebar)}
              className="hidden lg:flex"
              data-testid="button-toggle-sidebar"
            >
              {showSidebar ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              {showSidebar ? "Hide" : "Show"} Lessons
            </GlassButton>
          </div>

          <div className="flex items-center gap-3">
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => prevLesson && navigateToLesson(prevLesson)}
              disabled={!prevLesson}
              data-testid="button-prev-lesson"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </GlassButton>

            <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
              <DialogTrigger asChild>
                <GlassButton
                  variant="primary"
                  size="sm"
                  className="lg:hidden"
                  data-testid="button-take-notes-mobile"
                >
                  <FileText className="w-4 h-4" />
                  Notes
                </GlassButton>
              </DialogTrigger>
              <DialogContent className="backdrop-blur-xl bg-white/10 dark:bg-black/30 border-white/20 max-w-lg">
                <DialogHeader>
                  <DialogTitle>Lesson Notes</DialogTitle>
                </DialogHeader>
                <NotesEditor
                  initialContent={noteData?.content || ""}
                  lessonTitle={currentLesson.title}
                  onSave={(content) => {
                    saveMutation.mutate(content);
                    setNotesOpen(false);
                  }}
                  isSaving={saveMutation.isPending}
                />
              </DialogContent>
            </Dialog>

            <GlassButton
              variant="secondary"
              size="sm"
              onClick={() => nextLesson && navigateToLesson(nextLesson)}
              disabled={!nextLesson}
              data-testid="button-next-lesson"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </GlassButton>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
            <span>Lesson {currentIndex + 1} of {lessons.length}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
