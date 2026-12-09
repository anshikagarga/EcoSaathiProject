import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const HabitsContext = createContext(null);
const STORAGE_KEY = 'ecosathi_daily_habits';
const POINTS_PER_HABIT = 10;

const VALID_HABIT_IDS = new Set([
  'segregate-waste',
  'save-water',
  'avoid-plastic',
  'plant-trees',
  'reuse-recycle',
  'save-electricity',
]);

const IMPACT_FIELDS = ['currentStreak', 'longestStreak', 'co2SavedKg', 'waterSavedLiters', 'plasticSavedGrams'];

const getTodayKey = () => {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
};

const isImpactData = (data) => (
  Boolean(data)
  && typeof data === 'object'
  && IMPACT_FIELDS.every((field) => typeof data[field] === 'number' && Number.isFinite(data[field]))
);

const readHabitStore = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) return {};
    const parsedData = JSON.parse(savedData);
    if (!parsedData || typeof parsedData !== 'object' || Array.isArray(parsedData)) return {};
    return Object.fromEntries(
      Object.entries(parsedData).map(([date, ids]) => [
        date,
        Array.isArray(ids) ? [...new Set(ids.filter((id) => VALID_HABIT_IDS.has(id)))] : [],
      ])
    );
  } catch {
    return {};
  }
};

export const HabitsProvider = ({ children }) => {
  const [habitStore, setHabitStore] = useState(readHabitStore);
  const [today, setToday] = useState(getTodayKey);
  const [impactStats, setImpactStats] = useState(null);
  const [impactStatus, setImpactStatus] = useState('loading');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habitStore));
    } catch (error) {
      console.error('Unable to save habit data:', error);
    }

    const totalCompleted = Object.values(habitStore).reduce((total, ids) => total + ids.length, 0);
    const totalPoints = totalCompleted * POINTS_PER_HABIT;

    fetch('http://localhost:5000/api/habits/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ habitStore, totalCompleted, totalPoints }),
    }).catch(() => {});

    const controller = new AbortController();
    let ignore = false;

    fetch('http://localhost:5000/api/impact/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ habitStore }),
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Impact response was not ok');
        return res.json();
      })
      .then((resData) => {
        if (ignore) return;
        if (!isImpactData(resData?.data)) throw new Error('Impact response was incomplete');
        setImpactStats(resData.data);
        setImpactStatus('ready');
      })
      .catch((error) => {
        if (ignore || error.name === 'AbortError') return;
        setImpactStats(null);
        setImpactStatus('unavailable');
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [habitStore]);

  useEffect(() => {
    const updateToday = () => setToday(getTodayKey());
    window.addEventListener('focus', updateToday);
    document.addEventListener('visibilitychange', updateToday);
    return () => {
      window.removeEventListener('focus', updateToday);
      document.removeEventListener('visibilitychange', updateToday);
    };
  }, []);

  const completedIds = useMemo(() => habitStore[today] || [], [habitStore, today]);

  const toggleHabit = useCallback((habitId) => {
    if (!VALID_HABIT_IDS.has(habitId)) return;
    setHabitStore((previous) => {
      const currentIds = previous[today] || [];
      const updatedIds = currentIds.includes(habitId)
        ? currentIds.filter((id) => id !== habitId)
        : [...currentIds, habitId];
      return { ...previous, [today]: updatedIds };
    });
  }, [today]);

  const resetToday = useCallback(() => {
    setHabitStore((previous) => ({ ...previous, [today]: [] }));
  }, [today]);

  const totalCompleted = Object.values(habitStore).reduce((total, ids) => total + ids.length, 0);
  const totalPoints = totalCompleted * POINTS_PER_HABIT;

  const value = useMemo(() => ({
    habitStore,
    completedIds,
    today,
    toggleHabit,
    resetToday,
    totalCompleted,
    totalPoints,
    pointsPerHabit: POINTS_PER_HABIT,
    habitCount: VALID_HABIT_IDS.size,
    impactStats,
    impactStatus,
  }), [habitStore, completedIds, today, toggleHabit, resetToday, totalCompleted, totalPoints, impactStats, impactStatus]);

  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
};

export const useHabits = () => {
  const context = useContext(HabitsContext);
  if (!context) throw new Error('useHabits must be used inside HabitsProvider');
  return context;
};
