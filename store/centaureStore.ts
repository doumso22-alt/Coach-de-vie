import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FoodEntry, WorkoutSession, ChatMessage, ModuleKey } from '@/types';

// --- State Interface ---
interface CentaureState {
  // Navigation
  activeModule: ModuleKey;
  setActiveModule: (module: ModuleKey) => void;

  // Calories & Nutrition (synchronized between Fuel & Forge)
  basalCalories: number;
  sportCaloriesToday: number;
  currentCalories: number;
  foodEntries: FoodEntry[];

  setBasalCalories: (cal: number) => void;
  setSportCaloriesToday: (cal: number) => void;
  addFoodEntry: (entry: FoodEntry) => void;
  removeFoodEntry: (id: string) => void;

  // Derived
  totalBudget: () => number;
  remainingCalories: () => number;

  // Sport / La Forge
  workoutSessions: WorkoutSession[];
  addWorkoutSession: (session: WorkoutSession) => void;

  // Chat history per module
  chatHistories: Record<ModuleKey, ChatMessage[]>;
  addChatMessage: (module: ModuleKey, message: ChatMessage) => void;
  clearChatHistory: (module: ModuleKey) => void;

  // UI state
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

// --- Mock Initial Data ---
const mockFoodEntries: FoodEntry[] = [
  {
    id: '1',
    name: 'Omelette 3 oeufs',
    calories: 320,
    proteins: 24,
    carbs: 2,
    fats: 22,
    timestamp: new Date(),
    source: 'manual',
  },
  {
    id: '2',
    name: 'Flocons d\'avoine + whey',
    calories: 450,
    proteins: 35,
    carbs: 58,
    fats: 8,
    timestamp: new Date(),
    source: 'manual',
  },
  {
    id: '3',
    name: 'Poulet grillé + riz',
    calories: 680,
    proteins: 52,
    carbs: 78,
    fats: 14,
    timestamp: new Date(),
    source: 'vision',
  },
];

const mockWorkoutSessions: WorkoutSession[] = [
  {
    id: 'ws1',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    name: 'Push Day A',
    durationMinutes: 65,
    caloriesBurned: 420,
    exercises: [
      {
        id: 'e1',
        name: 'Développé Couché',
        isProgressing: true,
        sets: [
          { setNumber: 1, weight: 80, reps: 8 },
          { setNumber: 2, weight: 80, reps: 7 },
          { setNumber: 3, weight: 80, reps: 6 },
        ],
        previousSession: [
          { setNumber: 1, weight: 77.5, reps: 8 },
          { setNumber: 2, weight: 77.5, reps: 8 },
          { setNumber: 3, weight: 77.5, reps: 7 },
        ],
      },
      {
        id: 'e2',
        name: 'Overhead Press',
        isProgressing: false,
        sets: [
          { setNumber: 1, weight: 60, reps: 8 },
          { setNumber: 2, weight: 60, reps: 8 },
          { setNumber: 3, weight: 60, reps: 7 },
        ],
        previousSession: [
          { setNumber: 1, weight: 60, reps: 8 },
          { setNumber: 2, weight: 60, reps: 8 },
          { setNumber: 3, weight: 60, reps: 7 },
        ],
      },
    ],
    notes: 'Bonne séance. Bench en progression.',
  },
];

// --- Store ---
export const useCentaureStore = create<CentaureState>()(
  persist(
    (set, get) => ({
      // Navigation
      activeModule: 'dashboard',
      setActiveModule: (module) => set({ activeModule: module }),

      // Calories
      basalCalories: 2400,
      sportCaloriesToday: 420,
      currentCalories: 1450, // sum of mock entries
      foodEntries: mockFoodEntries,

      setBasalCalories: (cal) => set({ basalCalories: cal }),
      setSportCaloriesToday: (cal) => set({ sportCaloriesToday: cal }),

      addFoodEntry: (entry) =>
        set((state) => ({
          foodEntries: [...state.foodEntries, entry],
          currentCalories: state.currentCalories + entry.calories,
        })),

      removeFoodEntry: (id) =>
        set((state) => {
          const entry = state.foodEntries.find((e) => e.id === id);
          return {
            foodEntries: state.foodEntries.filter((e) => e.id !== id),
            currentCalories: state.currentCalories - (entry?.calories ?? 0),
          };
        }),

      totalBudget: () => {
        const { basalCalories, sportCaloriesToday } = get();
        return basalCalories + sportCaloriesToday;
      },

      remainingCalories: () => {
        const { currentCalories } = get();
        const total = get().totalBudget();
        return total - currentCalories;
      },

      // Sport
      workoutSessions: mockWorkoutSessions,
      addWorkoutSession: (session) =>
        set((state) => ({
          workoutSessions: [...state.workoutSessions, session],
          sportCaloriesToday: session.caloriesBurned ?? state.sportCaloriesToday,
        })),

      // Chat
      chatHistories: {
        dashboard: [],
        fuel: [],
        atelier: [],
        forge: [],
        pulse: [],
        logic: [],
      },
      addChatMessage: (module, message) =>
        set((state) => ({
          chatHistories: {
            ...state.chatHistories,
            [module]: [...state.chatHistories[module], message],
          },
        })),
      clearChatHistory: (module) =>
        set((state) => ({
          chatHistories: {
            ...state.chatHistories,
            [module]: [],
          },
        })),

      // UI
      isSidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
    }),
    {
      name: 'centaure-os-store',
      partialize: (state) => ({
        basalCalories: state.basalCalories,
        foodEntries: state.foodEntries,
        workoutSessions: state.workoutSessions,
        chatHistories: state.chatHistories,
        isSidebarCollapsed: state.isSidebarCollapsed,
      }),
    }
  )
);
