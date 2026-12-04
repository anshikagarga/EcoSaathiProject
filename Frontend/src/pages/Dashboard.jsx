
import { useMemo } from 'react';
import { useHabits } from '../context/HabitsContext';
import './Dashboard.css';

const HABITS = [
  { id: 'segregate-waste', name: 'Segregate Waste', icon: '♻️' },
  { id: 'save-water', name: 'Save Water', icon: '💧' },
  { id: 'avoid-plastic', name: 'Avoid Plastic', icon: '🌱' },
  { id: 'plant-trees', name: 'Plant Trees', icon: '🌳' },
  { id: 'reuse-recycle', name: 'Reuse & Recycle', icon: '🔄' },
  { id: 'save-electricity', name: 'Save Electricity', icon: '💡' },
];

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const Dashboard = () => {
  const {
    habitStore,
    completedIds,
    today,
    totalCompleted,
    totalPoints,
    toggleHabit,
  } = useHabits();

  const progress = Math.round(
    (completedIds.length / HABITS.length) * 100
  );

  const weeklyActivity = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(todayDate);
      date.setDate(todayDate.getDate() - (6 - index));

      const dateKey = getDateKey(date);

      return {
        day: date.toLocaleDateString('en-US', {
          weekday: 'short',
        }),
        completed: (habitStore[dateKey] || []).length,
        date: dateKey,
      };
    });
  }, [habitStore, today]);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">YOUR ECO JOURNEY</p>
          <h1>Welcome to Your Dashboard 🌿</h1>
          <p>Track your progress and celebrate your green habits.</p>
        </div>
      </div>

      <section className="dashboard-stats">
        <article className="dashboard-stat-card">
          <span className="stat-icon">🌱</span>
          <h3>Today's Progress</h3>
          <p>{progress}%</p>
          <span>{completedIds.length} of 6 habits completed</span>
        </article>

        <article className="dashboard-stat-card">
          <span className="stat-icon">✅</span>
          <h3>Total Completed</h3>
          <p>{totalCompleted}</p>
          <span>Habits completed overall</span>
        </article>

        <article className="dashboard-stat-card">
          <span className="stat-icon">⭐</span>
          <h3>Eco Points</h3>
          <p>{totalPoints}</p>
          <span>Points earned so far</span>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <div>
            <h2>Today's Habits</h2>
            <p>Small actions create a greener tomorrow.</p>
          </div>
          <span>{completedIds.length}/6 completed</span>
        </div>

        <div className="dashboard-habits-list">
          {HABITS.map((habit) => {
            const isCompleted = completedIds.includes(habit.id);

            return (
              <button
                key={habit.id}
                type="button"
                className={`dashboard-habit-item ${
                  isCompleted ? 'completed' : ''
                }`}
                onClick={() => toggleHabit(habit.id)}
                aria-pressed={isCompleted}
              >
                <span className="habit-icon">{habit.icon}</span>

                <span className="habit-name">
                  {habit.name}
                </span>

                <span className="habit-status">
                  {isCompleted ? '✓ Completed' : 'Mark Complete'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <div>
            <h2>Weekly Activity</h2>
            <p>Your habit completion over the last seven days.</p>
          </div>
        </div>

        <div className="weekly-activity">
          {weeklyActivity.map((item) => (
            <div className="weekly-day" key={item.date}>
              <div className="weekly-bar-wrapper">
                <div
                  className="weekly-bar"
                  style={{
                    height: `${(item.completed / HABITS.length) * 100}%`,
                  }}
                  title={`${item.completed} habits completed`}
                />
              </div>

              <span className="weekly-count">
                {item.completed}
              </span>
              <span className="weekly-day-label">{item.day}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
