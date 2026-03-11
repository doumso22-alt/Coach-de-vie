// ============================================================
// CENTAURE OS — Global Type Definitions
// ============================================================

// --- Vision API ---
export interface VisionMacros {
  calories: number;
  proteins: number; // grams
  carbs: number;    // grams
  fats: number;     // grams
  confidence: number; // 0-1
  dishName: string;
  ingredients?: string[];
}

export interface VisionExerciseLog {
  exerciseName: string;
  sets: ExerciseSet[];
  confidence: number;
}

export interface ExerciseSet {
  setNumber: number;
  weight: number;   // kg
  reps: number;
  rir?: number;     // Reps in Reserve
}

export interface VisionOCRResult {
  rawText: string;
  markdownText: string;
  confidence: number;
  language?: string;
}

// --- Chat / AI API ---
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  module?: ModuleKey;
}

export interface AIResponse {
  content: string;
  tokensUsed?: number;
  model?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ContentSummary {
  title: string;
  keyPoints: string[];
  summary: string;
  quiz: QuizQuestion[];
  sourceUrl?: string;
}

export interface LogicAnalysis {
  originalText: string;
  biasesDetected: LogicBias[];
  suggestions: string[];
  clarityScore: number; // 0-10
  revisedText?: string;
}

export interface LogicBias {
  type: string;
  excerpt: string;
  explanation: string;
}

// --- Sport ---
export interface WorkoutSession {
  id: string;
  date: Date;
  name: string;
  exercises: ExerciseLog[];
  durationMinutes?: number;
  caloriesBurned?: number;
  notes?: string;
}

export interface ExerciseLog {
  id: string;
  name: string;
  sets: ExerciseSet[];
  previousSession?: ExerciseSet[]; // For progressive overload check
  isProgressing: boolean;
}

export interface ProgressiveFeedback {
  exerciseName: string;
  status: 'progressing' | 'stagnating' | 'deloading';
  message: string;
  suggestion?: string;
}

// --- Nutrition ---
export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  proteins: number;
  carbs: number;
  fats: number;
  timestamp: Date;
  source: 'manual' | 'vision' | 'barcode';
  imageUrl?: string;
}

export interface DailyNutrition {
  date: Date;
  entries: FoodEntry[];
  totalCalories: number;
  totalProteins: number;
  totalCarbs: number;
  totalFats: number;
  budgetCalories: number;
  remainingCalories: number;
}

// --- Navigation ---
export type ModuleKey = 'fuel' | 'atelier' | 'forge' | 'pulse' | 'logic' | 'dashboard';

export interface NavItem {
  key: ModuleKey;
  label: string;
  icon: string;
  description: string;
  color: string;
}
