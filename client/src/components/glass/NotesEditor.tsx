import { motion } from "framer-motion";
import { Save, FileText, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { GlassButton } from "./GlassButton";

interface NotesEditorProps {
  initialContent?: string;
  onSave?: (content: string) => void;
  isSaving?: boolean;
  lessonTitle?: string;
}

export function NotesEditor({ 
  initialContent = "", 
  onSave, 
  isSaving = false,
  lessonTitle = "Lesson Notes"
}: NotesEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [hasChanges, setHasChanges] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setContent(initialContent);
    setHasChanges(false);
  }, [initialContent]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(200, textareaRef.current.scrollHeight)}px`;
    }
  }, [content]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setHasChanges(e.target.value !== initialContent);
  };

  const handleSave = () => {
    onSave?.(content);
    setHasChanges(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl shadow-glass overflow-hidden"
    >
      <div className="flex items-center justify-between gap-4 p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{lessonTitle}</h3>
            <p className="text-xs text-muted-foreground">
              {hasChanges ? "Unsaved changes" : "All changes saved"}
            </p>
          </div>
        </div>
        
        <GlassButton
          variant={hasChanges ? "primary" : "secondary"}
          size="sm"
          onClick={handleSave}
          disabled={isSaving || !hasChanges}
          data-testid="button-save-notes"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Save
        </GlassButton>
      </div>

      <div className="p-4">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          placeholder="Start taking notes here...

You can write about:
- Key concepts from the lesson
- Questions you want to ask
- Ideas for practice
- Anything else that helps you learn!"
          className="w-full min-h-[200px] bg-transparent text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none font-sans leading-relaxed"
          data-testid="textarea-notes"
        />
      </div>
      
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{content.length} characters</span>
          <span>{content.split(/\s+/).filter(Boolean).length} words</span>
        </div>
      </div>
    </motion.div>
  );
}
