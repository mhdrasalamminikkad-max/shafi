import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { FileText, Search, BookOpen, ArrowRight, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { NotesEditor } from "@/components/glass/NotesEditor";
import { GlassButton } from "@/components/glass/GlassButton";
import { GlassCard } from "@/components/glass/GlassCard";
import { Input } from "@/components/ui/input";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface NoteWithContext {
  id: string;
  lessonId: string;
  content: string;
  lessonTitle?: string;
  moduleTitle?: string;
  moduleColor?: string;
  moduleId?: string;
}

export default function Notes() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<string | null>(null);

  const { data: notes = [], isLoading } = useQuery<NoteWithContext[]>({
    queryKey: ["/api/notes", { withContext: "true" }],
  });

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch = 
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (note.lessonTitle || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (note.moduleTitle || '').toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [notes, searchQuery]);

  const selectedNoteData = selectedNote 
    ? notes.find((n) => n.id === selectedNote) 
    : null;

  const saveMutation = useMutation({
    mutationFn: async ({ lessonId, content }: { lessonId: string; content: string }) => {
      return apiRequest("POST", "/api/notes", { lessonId, content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
    },
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-notes-title">
            My Notes
          </h1>
          <p className="text-muted-foreground" data-testid="text-notes-description">
            Review and organize your learning notes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl shadow-glass overflow-hidden" data-testid="card-notes-list">
              <div className="p-4 border-b border-white/10">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes..."
                    className="pl-10 bg-white/10 dark:bg-white/5 border-white/20 rounded-xl"
                    data-testid="input-search-notes"
                  />
                </div>
              </div>

              <div className="max-h-[60vh] overflow-y-auto">
                {isLoading ? (
                  <div className="p-8 text-center" data-testid="loading-notes">
                    <Loader2 className="w-8 h-8 animate-spin text-violet-500 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">Loading notes...</p>
                  </div>
                ) : filteredNotes.length === 0 ? (
                  <div className="p-8 text-center" data-testid="empty-state-no-notes">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mx-auto mb-3">
                      <FileText className="w-6 h-6 text-violet-400" />
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {searchQuery ? "No notes match your search" : "No notes yet"}
                    </p>
                  </div>
                ) : (
                  <div className="p-2" data-testid="notes-items-list">
                    {filteredNotes.map((note, index) => (
                      <motion.button
                        key={note.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setSelectedNote(note.id)}
                        className={`w-full text-left p-4 rounded-xl mb-2 transition-all ${
                          selectedNote === note.id
                            ? "bg-violet-500/20 border border-violet-500/30"
                            : "hover:bg-white/5 border border-transparent"
                        }`}
                        data-testid={`button-note-${note.id}`}
                      >
                        <div className="flex items-start gap-3">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${note.moduleColor || '#8B5CF6'}20` }}
                          >
                            <FileText 
                              className="w-5 h-5" 
                              style={{ color: note.moduleColor || '#8B5CF6' }} 
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground line-clamp-1" data-testid={`text-note-lesson-${note.id}`}>
                              {note.lessonTitle || 'Lesson'}
                            </p>
                            <p className="text-sm text-muted-foreground line-clamp-1" data-testid={`text-note-module-${note.id}`}>
                              {note.moduleTitle || 'Module'}
                            </p>
                            <p className="text-xs text-muted-foreground/70 mt-1 line-clamp-2">
                              {note.content.slice(0, 80)}...
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            {selectedNoteData ? (
              <div className="space-y-4">
                <GlassCard className="p-4" data-testid="card-selected-note-header">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${selectedNoteData.moduleColor || '#8B5CF6'}20` }}
                      >
                        <BookOpen 
                          className="w-6 h-6" 
                          style={{ color: selectedNoteData.moduleColor || '#8B5CF6' }} 
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground" data-testid="text-selected-note-title">
                          {selectedNoteData.lessonTitle || 'Lesson'}
                        </h3>
                        <p className="text-sm text-muted-foreground" data-testid="text-selected-note-module">
                          {selectedNoteData.moduleTitle || 'Module'}
                        </p>
                      </div>
                    </div>
                    
                    {selectedNoteData.moduleId && (
                      <GlassButton
                        variant="secondary"
                        size="sm"
                        onClick={() => setLocation(`/modules/${selectedNoteData.moduleId}/${selectedNoteData.lessonId}`)}
                        data-testid="button-go-to-lesson"
                      >
                        Go to Lesson
                        <ArrowRight className="w-4 h-4" />
                      </GlassButton>
                    )}
                  </div>
                </GlassCard>

                <NotesEditor
                  initialContent={selectedNoteData.content}
                  lessonTitle={selectedNoteData.lessonTitle || 'Lesson'}
                  onSave={(content) => saveMutation.mutate({ lessonId: selectedNoteData.lessonId, content })}
                  isSaving={saveMutation.isPending}
                />
              </div>
            ) : (
              <div className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl shadow-glass p-12 text-center" data-testid="empty-state-select-note">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center mx-auto mb-4 shadow-glass-glow"
                >
                  <FileText className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Select a Note
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Choose a note from the list to view and edit it. Your notes help you remember what you've learned!
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {notes.length === 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 backdrop-blur-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-white/20 rounded-2xl p-8 text-center"
            data-testid="empty-state-start-notes"
          >
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Start Taking Notes!
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Watch video lessons and take notes to help you remember what you've learned.
            </p>
            <GlassButton
              variant="primary"
              onClick={() => setLocation("/modules")}
              data-testid="button-start-learning-notes"
            >
              Browse Modules
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
