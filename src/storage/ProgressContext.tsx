import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { FREE_TIER_LIMITS } from '../billing/featureConfig';
import { useEntitlement } from '../billing/EntitlementContext';
import { getEnabledSyllabuses, isSyllabusEnabled } from '../config/catalog';
import { QuizAttempt, SyllabusId, UserProgressState } from '../types/curriculum';

const PROGRESS_STORAGE_KEY = '@tusenz_academy/progress_v1';

const DEFAULT_SYLLABUS: SyllabusId = getEnabledSyllabuses()[0]?.id ?? 'local_sl';

const DEFAULT_PROGRESS: UserProgressState = {
  preferredSyllabus: DEFAULT_SYLLABUS,
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  quizAttempts: [],
  studyDays: [],
};

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateStreakDays(studyDays: string[]): number {
  if (studyDays.length === 0) return 0;
  const uniqueSet = new Set(studyDays);
  let streak = 0;
  const cursor = new Date();

  const todayStr = getTodayDateString();
  if (!uniqueSet.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if (uniqueSet.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

interface ProgressContextValue {
  progress: UserProgressState;
  streakDays: number;
  setPreferredSyllabus: (syllabus: SyllabusId) => void;
  toggleTopicCompleted: (topicId: string) => void;
  toggleBookmark: (topicId: string) => { allowed: boolean; reason?: 'limit' };
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { canUseFeature, openPaywall } = useEntitlement();
  const [progress, setProgress] = useState<UserProgressState>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(PROGRESS_STORAGE_KEY);
        if (raw && mounted) {
          const parsed = JSON.parse(raw) as Partial<UserProgressState>;
          const hydratedSyllabus =
            parsed.preferredSyllabus && isSyllabusEnabled(parsed.preferredSyllabus)
              ? parsed.preferredSyllabus
              : DEFAULT_SYLLABUS;
          setProgress({
            preferredSyllabus: hydratedSyllabus,
            completedTopicIds: Array.isArray(parsed.completedTopicIds)
              ? parsed.completedTopicIds
              : [],
            bookmarkedTopicIds: Array.isArray(parsed.bookmarkedTopicIds)
              ? parsed.bookmarkedTopicIds
              : [],
            quizAttempts: Array.isArray(parsed.quizAttempts)
              ? parsed.quizAttempts
              : [],
            studyDays: Array.isArray(parsed.studyDays) ? parsed.studyDays : [],
          });
        }
      } catch {
        // Fallback silently to defaults on corrupted storage
      } finally {
        if (mounted) setHydrated(true);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress)).catch(
      () => undefined
    );
  }, [progress, hydrated]);

  const withTodayStamped = (days: string[]): string[] => {
    const today = getTodayDateString();
    return days.includes(today) ? days : [...days, today];
  };

  const setPreferredSyllabus = useCallback((syllabus: SyllabusId) => {
    setProgress((prev) => ({ ...prev, preferredSyllabus: syllabus }));
  }, []);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      const completedTopicIds = exists
        ? prev.completedTopicIds.filter((id) => id !== topicId)
        : [...prev.completedTopicIds, topicId];
      return {
        ...prev,
        completedTopicIds,
        studyDays: exists ? prev.studyDays : withTodayStamped(prev.studyDays),
      };
    });
  }, []);

  const toggleBookmark = useCallback(
    (topicId: string): { allowed: boolean; reason?: 'limit' } => {
      const isBookmarked = progress.bookmarkedTopicIds.includes(topicId);
      if (
        !isBookmarked &&
        !canUseFeature('UNLIMITED_BOOKMARKS') &&
        progress.bookmarkedTopicIds.length >= FREE_TIER_LIMITS.maxBookmarks
      ) {
        openPaywall('UNLIMITED_BOOKMARKS');
        return { allowed: false, reason: 'limit' };
      }

      setProgress((prev) => {
        const exists = prev.bookmarkedTopicIds.includes(topicId);
        return {
          ...prev,
          bookmarkedTopicIds: exists
            ? prev.bookmarkedTopicIds.filter((id) => id !== topicId)
            : [...prev.bookmarkedTopicIds, topicId],
        };
      });
      return { allowed: true };
    },
    [progress.bookmarkedTopicIds, canUseFeature, openPaywall]
  );

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => {
      const fullAttempt: QuizAttempt = {
        ...attempt,
        id: `qa_${Date.now()}`,
        completedAt: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        quizAttempts: [fullAttempt, ...prev.quizAttempts].slice(0, 50),
        studyDays: withTodayStamped(prev.studyDays),
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      preferredSyllabus: prev.preferredSyllabus,
    }));
  }, []);

  const streakDays = useMemo(
    () => calculateStreakDays(progress.studyDays),
    [progress.studyDays]
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      streakDays,
      setPreferredSyllabus,
      toggleTopicCompleted,
      toggleBookmark,
      recordQuizAttempt,
      resetProgress,
    }),
    [
      progress,
      streakDays,
      setPreferredSyllabus,
      toggleTopicCompleted,
      toggleBookmark,
      recordQuizAttempt,
      resetProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
