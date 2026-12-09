
import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import DailyHabitsTracker from '../components/sections/DailyHabits';
import Badge from '../components/ui/Badge';
import SectionHeader from '../components/ui/SectionHeader';
import NatureMotion from '../components/nature/NatureMotion';
import { useHabits } from '../context/HabitsContext';
import './DailyHabits.css';

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const DailyHabits = () => {
  const {
    habitStore,
    completedIds,
    today,
    totalCompleted,
    totalPoints,
    pointsPerHabit,
    habitCount,
    impactStats,
    impactStatus,
  } = useHabits();

  const dailyProgress = habitCount === 0
    ? 0
    : Math.round((completedIds.length / habitCount) * 100);

  const weeklyActivity = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(todayDate);
      date.setDate(todayDate.getDate() - (6 - index));
      const dateKey = getDateKey(date);

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: dateKey,
        completed: (habitStore[dateKey] || []).length,
      };
    });
  }, [habitStore, today]);

  const weekTotal = weeklyActivity.reduce(
    (total, day) => total + day.completed,
    0
  );

  const impactReady = impactStatus === 'ready' && impactStats;

  return (
    <main className="habits-page">
      <NatureMotion preset="habits" />

      {/* Page Introduction */}
      <section className="habits-page-intro">
        <div className="habits-page-intro-content">
          <Badge variant="success" className="habits-page-tag">
            YOUR GREEN JOURNEY
          </Badge>

          <h1>
            Small Habits, <span>Greener Future.</span>
          </h1>

          <p>
            Sustainability begins with everyday choices.
            Track your daily eco-friendly activities, build
            meaningful habits and discover how your small
            actions create a positive environmental impact.
          </p>
        </div>
      </section>

      {/* Daily Habit Tracker */}
      <section className="habits-tracker-section">
        <SectionHeader
          subtitle="DAILY ROUTINE"
          title="Your Daily Habits"
          description="Complete your everyday green activities and make sustainability a part of your lifestyle."
          className="habits-section-heading"
        />

        <DailyHabitsTracker />
      </section>

      {/* Creative Analytics Dashboard */}
      <section
        className="habits-analytics"
        aria-labelledby="habits-analytics-heading"
      >
        <div className="habits-analytics-inner">

          {/* Dashboard Heading */}
          <header className="habits-analytics-header">
            <div>
              <span className="habits-analytics-eyebrow">
                ✦ YOUR IMPACT, YOUR STORY
              </span>

              <h2 id="habits-analytics-heading">
                My Green Journey
              </h2>

              <p>
                Every little action creates a ripple.
                See how far your sustainable journey has grown.
              </p>
            </div>

            <div className="habits-header-decoration" aria-hidden="true">
              <span>✳</span>
              <span>🌿</span>
              <span>✦</span>
            </div>
          </header>

          {/* Today's Progress Feature */}
          <article className="habits-growth-hero">
            <div className="habits-growth-copy">
              <span className="habits-card-kicker">
                TODAY'S GROWTH
              </span>

              <h3>
                {dailyProgress === 100
                  ? 'Beautiful work! You did it.'
                  : dailyProgress >= 50
                    ? 'Your green journey is growing!'
                    : 'Every small step matters.'}
              </h3>

              <p>
                You have completed {completedIds.length} out of{' '}
                {habitCount} habits today. Keep nurturing your
                sustainable routine.
              </p>

              <div className="habits-growth-count">
                <strong>{completedIds.length}</strong>
                <span>of {habitCount} habits completed</span>
              </div>
            </div>

            <div
              className="habits-progress-orbit"
              role="progressbar"
              aria-label="Today's habit progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={dailyProgress}
              style={{
                background: `conic-gradient(#c7e7a9 ${dailyProgress}%, rgba(255,255,255,0.14) ${dailyProgress}%)`,
              }}
            >
              <div className="habits-progress-orbit-inner">
                <strong>{dailyProgress}%</strong>
                <span>GROWN</span>
              </div>
            </div>

            <span className="habits-hero-leaf leaf-one" aria-hidden="true">✿</span>
            <span className="habits-hero-leaf leaf-two" aria-hidden="true">✧</span>
          </article>

          {/* Overview Statistics */}
          <div className="habits-stat-grid">

            <article className="habits-stat-card stat-sage">
              <div className="habits-stat-top">
                <span className="habits-stat-icon">🌱</span>
                <span className="habits-stat-label">TODAY</span>
              </div>

              <h3>Daily Progress</h3>

              <p className="habits-stat-value">
                {completedIds.length}
                <span> / {habitCount}</span>
              </p>

              <div className="habits-mini-progress">
                <span style={{ width: `${dailyProgress}%` }} />
              </div>

              <small>{dailyProgress}% of your daily goals</small>
            </article>

            <article className="habits-stat-card stat-cream">
              <div className="habits-stat-top">
                <span className="habits-stat-icon">🍃</span>
                <span className="habits-stat-label">LIFETIME</span>
              </div>

              <h3>Activities Completed</h3>
              <p className="habits-stat-value">{totalCompleted}</p>
              <small>Every action counts towards a greener world</small>
            </article>

            <article className="habits-stat-card stat-lavender">
              <div className="habits-stat-top">
                <span className="habits-stat-icon">✦</span>
                <span className="habits-stat-label">REWARDS</span>
              </div>

              <h3>Green Points</h3>
              <p className="habits-stat-value">{totalPoints}</p>
              <small>{pointsPerHabit} points for every completed habit</small>
            </article>

            <article className="habits-stat-card stat-peach">
              <div className="habits-stat-top">
                <span className="habits-stat-icon">🔥</span>
                <span className="habits-stat-label">CONSISTENCY</span>
              </div>

              <h3>Current Streak</h3>

              {impactReady ? (
                <>
                  <p className="habits-stat-value">
                    {impactStats.currentStreak}
                    <span>
                      {' '}
                      {impactStats.currentStreak === 1 ? 'day' : 'days'}
                    </span>
                  </p>

                  <small>
                    Longest streak: {impactStats.longestStreak}{' '}
                    {impactStats.longestStreak === 1 ? 'day' : 'days'}
                  </small>
                </>
              ) : (
                <ImpactFallback status={impactStatus} />
              )}
            </article>

          </div>

          {/* Environmental Impact */}
          <section className="habits-impact-section">
            <div className="habits-section-title">
              <div>
                <span>THE DIFFERENCE YOU MAKE</span>
                <h3>Your Environmental Footprint</h3>
                <p>
                  Small choices today, a healthier planet tomorrow.
                </p>
              </div>

              <span className="habits-impact-decoration" aria-hidden="true">
                🌍
              </span>
            </div>

            {impactReady ? (
              <div className="habits-impact-grid">

                <article className="habits-impact-card impact-co2">
                  <span className="impact-visual">☁️</span>
                  <div>
                    <strong>{impactStats.co2SavedKg} <small>kg</small></strong>
                    <span>CO₂ estimated saved</span>
                  </div>
                  <span className="impact-bottom-label">CLEANER AIR</span>
                </article>

                <article className="habits-impact-card impact-water">
                  <span className="impact-visual">💧</span>
                  <div>
                    <strong>{impactStats.waterSavedLiters} <small>L</small></strong>
                    <span>Water estimated saved</span>
                  </div>
                  <span className="impact-bottom-label">SAVE WATER</span>
                </article>

                <article className="habits-impact-card impact-plastic">
                  <span className="impact-visual">♻️</span>
                  <div>
                    <strong>{impactStats.plasticSavedGrams} <small>g</small></strong>
                    <span>Plastic estimated saved</span>
                  </div>
                  <span className="impact-bottom-label">LESS PLASTIC</span>
                </article>

              </div>
            ) : (
              <ImpactFallback status={impactStatus} />
            )}
          </section>

          {/* Weekly Growth */}
          <section className="habits-weekly-section">
            <div className="habits-weekly-heading">
              <div>
                <span>YOUR CONSISTENCY</span>
                <h3>A Week of Green Actions</h3>
                <p>
                  Watch your everyday efforts turn into a growing routine.
                </p>
              </div>

              <div className="habits-week-total">
                <strong>{weekTotal}</strong>
                <span>habits this week</span>
              </div>
            </div>

            {weekTotal === 0 && (
              <p className="habits-empty">
                Your weekly journey is waiting to begin.
                Complete a habit to see your growth here.
              </p>
            )}

            <div
              className="habits-chart"
              role="img"
              aria-label="Bar chart of habits completed over the last seven days"
            >
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={weeklyActivity}
                  margin={{
                    top: 12,
                    right: 12,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    stroke="rgba(49, 92, 59, 0.12)"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#536657', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    domain={[0, Math.max(habitCount, 1)]}
                    tick={{ fill: '#536657', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={28}
                  />

                  <Tooltip
                    cursor={{ fill: 'rgba(168, 195, 160, 0.22)' }}
                    contentStyle={{
                      borderRadius: 14,
                      border: '1px solid rgba(49, 92, 59, 0.12)',
                      background: '#FAFAF5',
                      color: '#315C3B',
                    }}
                    formatter={(value) => [
                      `${value} completed`,
                      'Habits',
                    ]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.date || ''
                    }
                  />

                  <Bar
                    dataKey="completed"
                    fill="#527D58"
                    radius={[12, 12, 4, 4]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="habits-week-insight">
              <span>🌿</span>
              <p>
                Consistency is your superpower. Every habit you
                complete is another step towards a greener future.
              </p>
            </div>
          </section>

          <footer className="habits-analytics-footer">
            <span>✳</span>
            A greener lifestyle grows one habit at a time.
          </footer>

        </div>
      </section>
    </main>
  );
};

const ImpactFallback = ({ status }) => (
  <p className="habits-unavailable">
    {status === 'loading'
      ? 'Checking the impact service…'
      : 'Impact data is unavailable. Your habits are still saved on this device. Streak and environmental totals will appear when the service responds.'}
  </p>
);

export default DailyHabits;
