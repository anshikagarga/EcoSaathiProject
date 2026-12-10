import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cloudy,
  Compass,
  Droplets,
  Flame,
  Heart,
  Leaf,
  Recycle,
  Sparkles,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import NatureMotion from '../components/nature/NatureMotion';
import { useHabits } from '../context/HabitsContext';
import { NATURE_CATEGORIES } from '../data/natureCategories';
import { useNatureFavourites } from '../hooks/useNatureFavourites';
import './Dashboard.css';

const HABITS = [
  { id: 'segregate-waste', name: 'Segregate Waste', icon: '♻️' },
  { id: 'save-water', name: 'Save Water', icon: '💧' },
  { id: 'avoid-plastic', name: 'Avoid Plastic', icon: '🌱' },
  { id: 'plant-trees', name: 'Plant Trees', icon: '🌳' },
  { id: 'reuse-recycle', name: 'Reuse & Recycle', icon: '🔄' },
  { id: 'save-electricity', name: 'Save Electricity', icon: '💡' },
];

const LEVEL_SIZE = 50;

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getStoredUserName = () => {
  try {
    const raw = localStorage.getItem('ecosaathi_user');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.name || parsed?.fullName || parsed?.username || null;
  } catch {
    return null;
  }
};

const Dashboard = () => {
  const {
    habitStore,
    completedIds,
    today,
    totalCompleted,
    totalPoints,
    totalHabits: habitCount,
    impactStats,
    impactStatus,
    toggleHabit,
  } = useHabits();

  const { favourites } = useNatureFavourites();
  const userName = useMemo(() => getStoredUserName(), []);

  const progress = habitCount === 0
    ? 0
    : Math.round((completedIds.length / habitCount) * 100);
  const remainingHabits = Math.max(0, habitCount - completedIds.length);
  const level = Math.floor(totalPoints / LEVEL_SIZE) + 1;
  const impactReady = impactStatus === 'ready' && impactStats;

  const ringData = useMemo(
    () => [
      { name: 'Completed', value: completedIds.length },
      { name: 'Remaining', value: remainingHabits },
    ],
    [completedIds.length, remainingHabits]
  );

  const weeklyActivity = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(todayDate);
      date.setDate(todayDate.getDate() - (6 - index));
      const dateKey = getDateKey(date);

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        completed: (habitStore[dateKey] || []).length,
        date: dateKey,
      };
    });
  }, [habitStore, today]);

  const weekTotal = weeklyActivity.reduce((sum, item) => sum + item.completed, 0);
  const activeDaysThisWeek = weeklyActivity.filter((item) => item.completed > 0).length;

  const favouriteCategories = useMemo(
    () => NATURE_CATEGORIES.filter((cat) => favourites.includes(cat.slug)),
    [favourites]
  );

  const natureProgressPct = Math.round(
    (favourites.length / NATURE_CATEGORIES.length) * 100
  );

  const insightMessage =
    completedIds.length === 0
      ? 'Log your first habit today to start building measurable water, carbon, and waste savings.'
      : completedIds.length < habitCount
        ? `You are ${progress}% through today’s routine. ${remainingHabits} more habit${remainingHabits === 1 ? '' : 's'} will complete your daily ring.`
        : 'Daily ring complete! Every habit logged today contributes to your weekly sustainability trend.';

  return (
    <div className="env-dashboard">
      <NatureMotion preset="dashboard" />
      {/* 1. Minimal Welcome Section */}
      <header className="env-welcome">
        <div>
          <Badge variant="success" className="env-eyebrow">
            ENVIRONMENTAL IMPACT ANALYTICS
          </Badge>
          <h1>
            {userName ? `Welcome back, ${userName}` : 'Your Environmental Impact'}
          </h1>
          <p>Grow greener, every day — track real habit-driven sustainability metrics.</p>
        </div>

        <div className="env-welcome-actions">
          <Link to="/daily-habits">
            <Button variant="primary" size="sm">Log Habits</Button>
          </Link>
          <Link to="/rewards">
            <Button variant="outline" size="sm">
              {totalPoints} pts · Level {level}
            </Button>
          </Link>
        </div>
      </header>

      {/* 2. Four Environmental Metric Visualisations */}
      <section className="env-metrics-grid" aria-label="Environmental impact overview">
        <Card padding="md" className="env-metric-card env-metric--water">
          <div className="env-metric-top">
            <span className="env-metric-icon env-icon--water" aria-hidden="true">
              <Droplets size={18} />
            </span>
            <span className="env-metric-label">Water Saved</span>
          </div>
          <p className="env-metric-value">
            {impactReady ? `${impactStats.waterSavedLiters} L` : 'Unavailable'}
          </p>
          <div className="env-bar-track" aria-hidden="true">
            <span
              className="env-bar-fill env-fill--water"
              style={{ width: impactReady ? `${Math.min(100, impactStats.waterSavedLiters)}%` : '0%' }}
            />
          </div>
          <small className="env-metric-note">
            {impactReady ? 'From saved habit completions' : 'Connect backend to calculate'}
          </small>
        </Card>

        <Card padding="md" className="env-metric-card env-metric--carbon">
          <div className="env-metric-top">
            <span className="env-metric-icon env-icon--carbon" aria-hidden="true">
              <Cloudy size={18} />
            </span>
            <span className="env-metric-label">Carbon Reduced</span>
          </div>
          <p className="env-metric-value">
            {impactReady ? `${impactStats.co2SavedKg} kg` : 'Unavailable'}
          </p>
          <div className="env-bar-track" aria-hidden="true">
            <span
              className="env-bar-fill env-fill--carbon"
              style={{ width: impactReady ? `${Math.min(100, impactStats.co2SavedKg * 10)}%` : '0%' }}
            />
          </div>
          <small className="env-metric-note">
            {impactReady ? 'CO₂ equivalent estimate' : 'Connect backend to calculate'}
          </small>
        </Card>

        <Card padding="md" className="env-metric-card env-metric--waste">
          <div className="env-metric-top">
            <span className="env-metric-icon env-icon--waste" aria-hidden="true">
              <Recycle size={18} />
            </span>
            <span className="env-metric-label">Plastic / Waste Cut</span>
          </div>
          <p className="env-metric-value">
            {impactReady ? `${impactStats.plasticSavedGrams} g` : 'Unavailable'}
          </p>
          <div className="env-bar-track" aria-hidden="true">
            <span
              className="env-bar-fill env-fill--waste"
              style={{ width: impactReady ? `${Math.min(100, impactStats.plasticSavedGrams / 5)}%` : '0%' }}
            />
          </div>
          <small className="env-metric-note">
            {impactReady ? 'Single-use plastic avoided' : 'Connect backend to calculate'}
          </small>
        </Card>

        <Card padding="md" className="env-metric-card env-metric--nature">
          <div className="env-metric-top">
            <span className="env-metric-icon env-icon--nature" aria-hidden="true">
              <Compass size={18} />
            </span>
            <span className="env-metric-label">Nature Saved</span>
          </div>
          <p className="env-metric-value">
            {favourites.length} / {NATURE_CATEGORIES.length}
          </p>
          <div className="env-bar-track" aria-hidden="true">
            <span
              className="env-bar-fill env-fill--nature"
              style={{ width: `${natureProgressPct}%` }}
            />
          </div>
          <small className="env-metric-note">
            Bookmarked ecosystems ({totalCompleted} habits total)
          </small>
        </Card>
      </section>

      {/* 3. Visual Analytics: Daily Progress Ring + Weekly Activity Chart */}
      <div className="env-analytics-grid">
        <Card padding="lg" className="env-panel">
          <div className="env-panel-head">
            <div>
              <h2>Daily Habit Ring</h2>
              <p>{completedIds.length} of {habitCount} habits completed today</p>
            </div>
            <Badge variant="neutral">
              <Flame size={13} aria-hidden="true" />
              <span>
                {impactReady ? `${impactStats.currentStreak}d streak` : 'Offline'}
              </span>
            </Badge>
          </div>

          <div className="env-ring-wrap">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={ringData}
                  dataKey="value"
                  innerRadius={62}
                  outerRadius={84}
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                >
                  <Cell fill="#245B42" />
                  <Cell fill="#E5F0E5" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="env-ring-center">
              <strong>{progress}%</strong>
              <span>{remainingHabits} left</span>
            </div>
          </div>

          <div className="env-quick-habits">
            {HABITS.map((habit) => {
              const done = completedIds.includes(habit.id);
              return (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() => toggleHabit(habit.id)}
                  aria-pressed={done}
                  className={`env-habit-chip ${done ? 'is-done' : ''}`}
                >
                  <span aria-hidden="true">{habit.icon}</span>
                  <span>{habit.name}</span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card padding="lg" className="env-panel">
          <div className="env-panel-head">
            <div>
              <h2>Weekly Environmental Activity</h2>
              <p>
                {weekTotal} completions across {activeDaysThisWeek} active day
                {activeDaysThisWeek === 1 ? '' : 's'}
              </p>
            </div>
            <Badge variant="neutral">7 Days</Badge>
          </div>

          {weekTotal === 0 ? (
            <div className="env-empty-box">
              <p>No habit completions recorded in the last 7 days.</p>
              <Link to="/daily-habits">
                <Button variant="secondary" size="sm">Start Today</Button>
              </Link>
            </div>
          ) : (
            <div className="env-chart-wrap">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={weeklyActivity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(36, 91, 66, 0.1)" />
                  <XAxis dataKey="day" tick={{ fill: '#536657', fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#536657', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FAFAF5',
                      borderColor: '#DCE5D8',
                      borderRadius: '12px',
                    }}
                  />
                  <Bar dataKey="completed" name="Habits" fill="#4D9990" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* 4. Compact Sustainability Insights + Bookmarked Nature */}
      <div className="env-bottom-grid">
        <Card padding="lg" className="env-panel">
          <div className="env-panel-head">
            <h2>Sustainability Insights</h2>
            <Sparkles size={18} className="env-insight-spark" aria-hidden="true" />
          </div>
          <div className="env-insight-box">
            <Leaf size={18} aria-hidden="true" />
            <p>{insightMessage}</p>
          </div>
          <Link to="/daily-habits" className="env-inline-link">
            <span>View Full Habit Analytics</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Card>

        <Card padding="lg" className="env-panel">
          <div className="env-panel-head">
            <h2>Bookmarked Ecosystems</h2>
            <Link to="/explore-nature" className="env-inline-link">
              <span>Explore All</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {favouriteCategories.length === 0 ? (
            <div className="env-empty-box">
              <Heart size={20} className="env-empty-heart" aria-hidden="true" />
              <p>No ecosystems bookmarked yet.</p>
              <Link to="/explore-nature">
                <Button variant="outline" size="sm">Browse Nature</Button>
              </Link>
            </div>
          ) : (
            <ul className="env-nature-list">
              {favouriteCategories.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/explore-nature/${cat.slug}`}>
                    <span>{cat.title}</span>
                    <Badge variant="neutral">{cat.group}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
