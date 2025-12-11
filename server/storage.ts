import { 
  type User, 
  type InsertUser, 
  type Module, 
  type InsertModule,
  type Lesson,
  type InsertLesson,
  type Note,
  type InsertNote,
  type Category
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getModules(): Promise<Module[]>;
  getModule(id: string): Promise<Module | undefined>;
  getModulesByCategory(category: string): Promise<Module[]>;
  createModule(module: InsertModule): Promise<Module>;
  updateModuleProgress(id: string, completedLessons: number): Promise<Module | undefined>;
  
  getLessonsByModule(moduleId: string): Promise<Lesson[]>;
  getLesson(id: string): Promise<Lesson | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;
  markLessonComplete(id: string, completed: boolean): Promise<Lesson | undefined>;
  
  getNoteByLesson(lessonId: string): Promise<Note | undefined>;
  createOrUpdateNote(note: InsertNote): Promise<Note>;
  getAllNotes(): Promise<Note[]>;
  
  getCategories(): Promise<Category[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private modules: Map<string, Module>;
  private lessons: Map<string, Lesson>;
  private notes: Map<string, Note>;
  private categories: Category[];

  constructor() {
    this.users = new Map();
    this.modules = new Map();
    this.lessons = new Map();
    this.notes = new Map();
    
    this.categories = [
      { id: "1", name: "Theatre", icon: "Drama", color: "#8B5CF6", count: 12 },
      { id: "2", name: "Dance", icon: "Music2", color: "#EC4899", count: 8 },
      { id: "3", name: "Music", icon: "Music", color: "#6366F1", count: 15 },
      { id: "4", name: "Storytelling", icon: "BookOpen", color: "#14B8A6", count: 10 },
      { id: "5", name: "English", icon: "Languages", color: "#F59E0B", count: 20 },
      { id: "6", name: "Art & Craft", icon: "Palette", color: "#EF4444", count: 14 },
    ];
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleModules: InsertModule[] = [
      {
        title: "Introduction to Theatre",
        description: "Learn the basics of acting, stage presence, and dramatic expression through fun exercises and games.",
        category: "Theatre",
        thumbnail: "theatre",
        totalLessons: 4,
        completedLessons: 2,
        color: "#8B5CF6",
      },
      {
        title: "Creative Dance Moves",
        description: "Express yourself through movement! Learn basic dance steps and create your own choreography.",
        category: "Dance",
        thumbnail: "dance",
        totalLessons: 4,
        completedLessons: 1,
        color: "#EC4899",
      },
      {
        title: "Musical Instruments",
        description: "Discover the wonderful world of musical instruments and learn to play simple melodies.",
        category: "Music",
        thumbnail: "music",
        totalLessons: 4,
        completedLessons: 3,
        color: "#6366F1",
      },
      {
        title: "Storytelling Magic",
        description: "Unleash your imagination and learn how to tell captivating stories that bring characters to life.",
        category: "Storytelling",
        thumbnail: "storytelling",
        totalLessons: 4,
        completedLessons: 0,
        color: "#14B8A6",
      },
      {
        title: "Fun with English",
        description: "Make learning English exciting with interactive games, songs, and creative activities.",
        category: "English",
        thumbnail: "english",
        totalLessons: 4,
        completedLessons: 4,
        color: "#F59E0B",
      },
      {
        title: "Art & Craft Adventures",
        description: "Create beautiful artworks using various materials and techniques in this hands-on creative course.",
        category: "Art & Craft",
        thumbnail: "art",
        totalLessons: 4,
        completedLessons: 1,
        color: "#EF4444",
      },
    ];

    sampleModules.forEach((mod, idx) => {
      const id = `${idx + 1}`;
      this.modules.set(id, { ...mod, id });
    });

    const lessonData: Record<string, { title: string; description: string; completed: boolean }[]> = {
      "1": [
        { title: "What is Theatre?", description: "An introduction to the magical world of theatre and its history.", completed: true },
        { title: "Stage Presence Basics", description: "Learn how to command the stage with confidence and presence.", completed: true },
        { title: "Voice Projection", description: "Master the art of projecting your voice to reach every corner of the audience.", completed: false },
        { title: "Character Building", description: "Create memorable characters by exploring emotions and motivations.", completed: false },
      ],
      "2": [
        { title: "Basic Dance Steps", description: "Learn fundamental dance movements that form the foundation of all dance styles.", completed: true },
        { title: "Rhythm and Timing", description: "Understand how to move in sync with music and maintain perfect timing.", completed: false },
        { title: "Creative Expression", description: "Express your emotions and tell stories through dance movements.", completed: false },
        { title: "Your First Choreography", description: "Create your own dance routine using what you've learned.", completed: false },
      ],
      "3": [
        { title: "Meet the Instruments", description: "Explore different musical instruments and their unique sounds.", completed: true },
        { title: "Reading Music Notes", description: "Learn to read basic musical notation and understand rhythm.", completed: true },
        { title: "Playing Simple Melodies", description: "Practice playing your first simple melodies on a keyboard.", completed: true },
        { title: "Making Music Together", description: "Learn about harmony and playing music with others.", completed: false },
      ],
      "4": [
        { title: "The Art of Storytelling", description: "Discover what makes a great story and how to captivate your audience.", completed: false },
        { title: "Creating Characters", description: "Learn to create memorable characters that your audience will love.", completed: false },
        { title: "Building Exciting Plots", description: "Understand story structure and how to create exciting adventures.", completed: false },
        { title: "Tell Your Story", description: "Present your own original story using all the techniques you've learned.", completed: false },
      ],
      "5": [
        { title: "Fun with Phonics", description: "Learn sounds and letters through interactive games and songs.", completed: true },
        { title: "Building Vocabulary", description: "Expand your word knowledge with exciting themed lessons.", completed: true },
        { title: "Simple Sentences", description: "Learn to construct sentences and express your thoughts clearly.", completed: true },
        { title: "Reading Adventures", description: "Practice reading with fun stories and comprehension activities.", completed: true },
      ],
      "6": [
        { title: "Colors and Shapes", description: "Explore the world of colors and basic shapes in art.", completed: true },
        { title: "Paper Crafts", description: "Create amazing things using paper, scissors, and glue.", completed: false },
        { title: "Painting Techniques", description: "Learn various painting techniques to express your creativity.", completed: false },
        { title: "Your Art Gallery", description: "Create a final masterpiece for your personal art collection.", completed: false },
      ],
    };

    const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
    const durations = ["5:30", "7:15", "6:45", "8:20"];

    for (const [moduleId, lessonList] of Object.entries(lessonData)) {
      lessonList.forEach((lesson, idx) => {
        const id = `${moduleId}-${idx + 1}`;
        this.lessons.set(id, {
          id,
          moduleId,
          title: lesson.title,
          description: lesson.description,
          videoUrl,
          duration: durations[idx],
          order: idx + 1,
          completed: lesson.completed,
        });
      });
    }

    const sampleNotes = [
      { lessonId: "1-1", content: "Theatre is a collaborative form of performing art that uses live performers to present experiences.\n\nKey points:\n- Theatre combines acting, directing, design, and production\n- It has been a part of human culture for thousands of years\n- Theatre can make us laugh, cry, and think about important ideas" },
      { lessonId: "1-2", content: "Stage presence is how you carry yourself on stage.\n\nTips for great stage presence:\n- Stand tall with good posture\n- Make eye contact with the audience\n- Move with purpose and confidence\n- Use your whole body to express emotions" },
      { lessonId: "3-1", content: "Musical instruments are tools used to create music.\n\nCategories of instruments:\n- String instruments (guitar, violin)\n- Wind instruments (flute, trumpet)\n- Percussion (drums, xylophone)\n- Keyboard instruments (piano)\n\nEach instrument has its unique sound and character!" },
    ];

    sampleNotes.forEach((note, idx) => {
      const id = `n-${idx + 1}`;
      this.notes.set(note.lessonId, { id, lessonId: note.lessonId, content: note.content });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getModules(): Promise<Module[]> {
    return Array.from(this.modules.values());
  }

  async getModule(id: string): Promise<Module | undefined> {
    return this.modules.get(id);
  }

  async getModulesByCategory(category: string): Promise<Module[]> {
    return Array.from(this.modules.values()).filter(
      (module) => module.category === category
    );
  }

  async createModule(insertModule: InsertModule): Promise<Module> {
    const id = randomUUID();
    const module: Module = { ...insertModule, id };
    this.modules.set(id, module);
    return module;
  }

  async updateModuleProgress(id: string, completedLessons: number): Promise<Module | undefined> {
    const module = this.modules.get(id);
    if (module) {
      module.completedLessons = completedLessons;
      this.modules.set(id, module);
    }
    return module;
  }

  async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
    return Array.from(this.lessons.values())
      .filter((lesson) => lesson.moduleId === moduleId)
      .sort((a, b) => a.order - b.order);
  }

  async getLesson(id: string): Promise<Lesson | undefined> {
    return this.lessons.get(id);
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const id = randomUUID();
    const lesson: Lesson = { ...insertLesson, id };
    this.lessons.set(id, lesson);
    return lesson;
  }

  async markLessonComplete(id: string, completed: boolean): Promise<Lesson | undefined> {
    const lesson = this.lessons.get(id);
    if (lesson) {
      lesson.completed = completed;
      this.lessons.set(id, lesson);
      
      const moduleId = lesson.moduleId;
      const moduleLessons = await this.getLessonsByModule(moduleId);
      const completedCount = moduleLessons.filter((l) => l.completed).length;
      await this.updateModuleProgress(moduleId, completedCount);
    }
    return lesson;
  }

  async getNoteByLesson(lessonId: string): Promise<Note | undefined> {
    return this.notes.get(lessonId);
  }

  async createOrUpdateNote(insertNote: InsertNote): Promise<Note> {
    const existing = this.notes.get(insertNote.lessonId);
    if (existing) {
      existing.content = insertNote.content;
      this.notes.set(insertNote.lessonId, existing);
      return existing;
    }
    
    const id = randomUUID();
    const note: Note = { ...insertNote, id };
    this.notes.set(insertNote.lessonId, note);
    return note;
  }

  async getAllNotes(): Promise<Note[]> {
    return Array.from(this.notes.values());
  }

  async getAllNotesWithContext(): Promise<Array<Note & { lessonTitle?: string; moduleTitle?: string; moduleColor?: string; moduleId?: string }>> {
    const notes = Array.from(this.notes.values());
    const result = [];
    
    for (const note of notes) {
      const lesson = this.lessons.get(note.lessonId);
      let moduleInfo = null;
      if (lesson) {
        moduleInfo = this.modules.get(lesson.moduleId);
      }
      
      result.push({
        ...note,
        lessonTitle: lesson?.title,
        moduleTitle: moduleInfo?.title,
        moduleColor: moduleInfo?.color,
        moduleId: moduleInfo?.id,
      });
    }
    
    return result;
  }

  async getCategories(): Promise<Category[]> {
    return this.categories;
  }
}

export const storage = new MemStorage();
