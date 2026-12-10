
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

  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');

  return `${y}-${m}-${d}`;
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

  const [loadedFromBackend, setLoadedFromBackend] = useState(false);

  const [backendConnected, setBackendConnected] = useState(false);

  const [impactStatus, setImpactStatus] = useState('loading');

  const [impactStats, setImpactStats] = useState({
    currentStreak: 1,
    longestStreak: 1,
    co2SavedKg: 0,
    waterSavedLiters: 0,
    plasticSavedGrams: 0,
  });

  // Fetch habits from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/habits')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Unable to fetch habits');
        }

        return res.json();
      })
      .then((resData) => {
        setBackendConnected(true);

        if (
          resData?.data &&
          Object.keys(resData.data).length > 0
        ) {
          const backendData = readValidHabitStore(resData.data);

          setHabitStore((prev) => ({
            ...backendData,
            ...prev,
          }));
        }
      })
      .catch(() => {
        setBackendConnected(false);
      })
      .finally(() => {
        setLoadedFromBackend(true);
      });
  }, []);

  // Save habits and sync with backend
  useEffect(() => {
    if (!loadedFromBackend) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(habitStore)
      );
    } catch (error) {
      console.error('Unable to save habit data:', error);
    }

    const totalCompleted = Object.values(habitStore).reduce(
      (total, ids) => total + ids.length,
      0
    );

    const totalPoints = totalCompleted * POINTS_PER_HABIT;

    fetch('http://localhost:5000/api/habits/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        habitStore,
        totalCompleted,
        totalPoints,
      }),
    })
      .then(() => setBackendConnected(true))
      .catch(() => setBackendConnected(false));

    // Calculate environmental impact
    setImpactStatus('loading');

    fetch('http://localhost:5000/api/impact/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ habitStore }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Impact API failed');
        }

        return res.json();
      })
      .then((resData) => {
        if (resData?.data) {
          setImpactStats(resData.data);
          setImpactStatus('ready');
        } else {
          setImpactStatus('error');
        }
      })
      .catch(() => {
        setImpactStatus('error');
      });
  }, [habitStore, loadedFromBackend]);

  // Today's completed habits
  const completedIds = habitStore[today] || [];

  // Toggle habit completion
  const toggleHabit = useCallback((habitId) => {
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
  }, [today]);

  // Reset today's habits
  const resetToday = useCallback(() => {
    setHabitStore((previous) => ({
      ...previous,
      [today]: [],
    }));
  }, [today]);

  // Total completed habits
  const totalCompleted = Object.values(habitStore).reduce(
    (total, ids) => total + ids.length,
    0
  );

  // Total reward points
  const totalPoints = totalCompleted * POINTS_PER_HABIT;

  // Total available habits
  const habitCount = VALID_HABIT_IDS.size;

  // Context values
  const value = useMemo(() => ({
    habitStore,
    completedIds,
    today,

    toggleHabit,
    resetToday,

    totalCompleted,
    totalPoints,

    totalHabits: habitCount,
    habitCount,

    pointsPerHabit: POINTS_PER_HABIT,

    impactStats,
    impactStatus,

    backendConnected,
  }), [
    habitStore,
    completedIds,
    today,
    toggleHabit,
    resetToday,
    totalCompleted,
    totalPoints,
    habitCount,
    impactStats,
    impactStatus,
    backendConnected,
  ]);

  return (
    <HabitsContext.Provider value={value}>
      {children}
    </HabitsContext.Provider>
  );
};

// Validate backend habit data
const readValidHabitStore = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(data).map(([date, ids]) => [
      date,
      Array.isArray(ids)
        ? [...new Set(ids.filter((id) => VALID_HABIT_IDS.has(id)))]
        : [],
    ])
  );
};

// Custom hook
export const useHabits = () => {
  const context = useContext(HabitsContext);

  if (!context) {
    throw new Error(
      'useHabits must be used inside HabitsProvider'
    );
  }

  return context;
};
