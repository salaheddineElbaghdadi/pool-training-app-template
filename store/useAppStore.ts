import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  UserProgress, 
  Drill, 
  DrillSession, 
  SkillAssessmentResult, 
  SkillLevel,
  Theme
} from '../types';
import { storage } from '../utils/storage';

interface AppState {
  userProgress: UserProgress;
  currentDrill: Drill | null;
  currentSession: DrillSession | null;
  assessmentResult: SkillAssessmentResult | null;
  theme: Theme;
  
  actions: {
    initialize: () => Promise<void>;
    updateProgress: (progress: Partial<UserProgress>) => void;
    setCurrentDrill: (drill: Drill | null) => void;
    startSession: (drill: Drill) => void;
    updateSession: (updates: Partial<DrillSession>) => void;
    completeSession: (session: DrillSession) => Promise<void>;
    setAssessmentResult: (result: SkillAssessmentResult) => void;
    setTheme: (theme: Theme) => void;
  };
}

const initialState: UserProgress = {
  skillLevel: 1,
  totalSessions: 0,
  totalMadeShots: 0,
  totalShots: 0,
  accuracy: 0,
  bestStreak: 0,
  recentSessions: [],
  unlockedDrills: [],
  achievements: []
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      userProgress: initialState,
      currentDrill: null,
      currentSession: null,
      assessmentResult: null,
      theme: 'light',
      
      actions: {
        initialize: async () => {
          try {
            const storedProgress = await storage.loadProgress();
            const recentSessions = await storage.getRecentSessions(7);
            
            const progress = storedProgress || {
              ...initialState,
              recentSessions
            };
            
            set({
              userProgress: progress
            });
          } catch (error) {
            console.error('Error initializing store:', error);
          }
        },
        
        updateProgress: (updates) => {
          set((state) => ({
            userProgress: {
              ...state.userProgress,
              ...updates,
              recentSessions: updates.recentSessions || state.userProgress.recentSessions
            }
          }));
        },
        
        setCurrentDrill: (drill) => {
          set({ currentDrill: drill });
        },
        
        startSession: (drill) => {
          const now = new Date().toISOString();
          const newSession: DrillSession = {
            drillId: drill.id,
            drillTitle: drill.title,
            startTime: now,
            shots: drill.shots,
            madeShots: 0,
            totalShots: drill.shots,
            accuracy: 0,
            bestStreak: 0,
            streaks: []
          };
          
          set({
            currentDrill: drill,
            currentSession: newSession
          });
        },
        
        updateSession: (updates) => {
          set((state) => ({
            currentSession: state.currentSession ? {
              ...state.currentSession,
              ...updates,
              streaks: updates.streaks || state.currentSession.streaks
            } : null
          }));
        },
        
        completeSession: async (session) => {
          try {
            const { userProgress } = get();
            const updatedProgress = {
              ...userProgress,
              totalSessions: userProgress.totalSessions + 1,
              totalMadeShots: userProgress.totalMadeShots + session.madeShots,
              totalShots: userProgress.totalShots + session.totalShots,
              recentSessions: [session, ...userProgress.recentSessions].slice(0, 10),
              bestStreak: Math.max(userProgress.bestStreak, session.bestStreak)
            };
            
            set({
              userProgress: updatedProgress,
              currentSession: null,
              currentDrill: null
            });
            
            await storage.saveSession(session);
            await storage.saveProgress(updatedProgress);
          } catch (error) {
            console.error('Error completing session:', error);
          }
        },
        
        setAssessmentResult: (result) => {
          set({ assessmentResult: result });
        },
        
        setTheme: (theme) => {
          set({ theme });
        }
      }
    }),
    {
      name: 'pool-training-storage',
      partialize: (state) => ({
        userProgress: state.userProgress,
        theme: state.theme
      })
    }
  )
);

export const useProgress = () => useAppStore((state) => state.userProgress);
export const useSession = () => useAppStore((state) => state.currentSession);
export const useCurrentDrill = () => useAppStore((state) => state.currentDrill);
export const useAssessment = () => useAppStore((state) => state.assessmentResult);
export const useTheme = () => useAppStore((state) => state.theme);
export const useActions = () => useAppStore((state) => state.actions);
