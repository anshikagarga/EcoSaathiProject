
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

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

const getTodayKey = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const readHabitStore = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) return {};

    const parsedData = JSON.parse(savedData);

    if (
      !parsedData ||
      typeof parsedData !== 'object' ||
      Array.isArray(parsedData)
    ) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsedData).map(([date, ids]) => [
        date,
        Array.isArray(ids)
          ? [...new Set(ids.filter((id) => VALID_HABIT_IDS.has(id)))]
          : [],
      ])
    );
  } catch {
    return {};
  }
};

export const HabitsProvider = ({ children }) => {
  const [habitStore, setHabitStore] = useState(readHabitStore);
  const [today, setToday] = useState(getTodayKey);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habitStore));
    } catch (error) {
      console.error('Unable to save habit data:', error);
    }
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

  useEffect(() => {
    const syncStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        setHabitStore(readHabitStore());
      }
    };

    window.addEventListener('storage', syncStorage);

    return () => window.removeEventListener('storage', syncStorage);
  }, []);

  const completedIds = habitStore[today] || [];

  const toggleHabit = useCallback(
    (habitId) => {
      if (!VALID_HABIT_IDS.has(habitId)) return;

      setHabitStore((previous) => {
        const currentIds = previous[today] || [];

        const updatedIds = currentIds.includes(habitId)
          ? currentIds.filter((id) => id !== habitId)
          : [...currentIds, habitId];

        return {
          ...previous,
          [today]: updatedIds,
        };
      });
    },
    [today]
  );

  const resetToday = useCallback(() => {
    setHabitStore((previous) => ({
      ...previous,
      [today]: [],
    }));
  }, [today]);

  const totalCompleted = Object.values(habitStore).reduce(
    (total, ids) => total + ids.length,
    0
  );

  const totalPoints = totalCompleted * POINTS_PER_HABIT;

  const value = useMemo(
    () => ({
      habitStore,
      completedIds,
      today,
      toggleHabit,
      resetToday,
      totalCompleted,
      totalPoints,
      pointsPerHabit: POINTS_PER_HABIT,
    }),
    [
      habitStore,
      completedIds,
      today,
      toggleHabit,
      resetToday,
      totalCompleted,
      totalPoints,
    ]
  );

  return (
    <HabitsContext.Provider value={value}>
      {children}
    </HabitsContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitsContext);

  if (!context) {
    throw new Error('useHabits must be used inside HabitsProvider');
  }

  return context;
};
