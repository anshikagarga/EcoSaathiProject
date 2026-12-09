import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import NatureMotion from '../components/nature/NatureMotion';
import { useHabits } from '../context/HabitsContext';
import './Rewards.css';

const LEVEL_SIZE = 50;

const BADGE_GOALS = [
  {
    id: 'eco-beginner',
    title: 'Eco Beginner',
    description: 'Complete your first daily habit',
    measure: 'completions',
    goal: 1,
  },
  {
    id: 'green-streak',
    title: 'Green Streak',
    description: 'Earn 30+ Green Points',
    measure: 'points',
    goal: 30,
  },
  {
    id: 'planet-protector',
    title: 'Planet Protector',
    description: 'Earn 60+ Green Points',
    measure: 'points',
    goal: 60,
  },
];

const Rewards = () => {
  const { habitStore, totalPoints, totalCompleted, pointsPerHabit } = useHabits();
  const level = Math.floor(totalPoints / LEVEL_SIZE) + 1;
  const nextLevelPoints = level * LEVEL_SIZE;
  const pointsIntoLevel = totalPoints - (level - 1) * LEVEL_SIZE;
  const levelProgress = Math.round((pointsIntoLevel / LEVEL_SIZE) * 100);
  const pointsToNext = nextLevelPoints - totalPoints;

  const badges = BADGE_GOALS.map((badge) => {
    const current = badge.measure === 'completions' ? totalCompleted : totalPoints;
    const progress = Math.min(100, Math.round((current / badge.goal) * 100));
    return { ...badge, current, progress, unlocked: current >= badge.goal };
  });

  const earnedDays = Object.entries(habitStore)
    .filter(([, ids]) => Array.isArray(ids) && ids.length > 0)
    .map(([date, ids]) => ({
      date,
      completions: ids.length,
      points: ids.length * pointsPerHabit,
    }))
    .sort((left, right) => right.date.localeCompare(left.date));

  return (
    <div className="rewards-page">
      <NatureMotion preset="rewards" />
      <header className="rewards-header">
        <Badge variant="success" className="rewards-eyebrow">GREEN REWARDS</Badge>
        <h1>Your Eco Rewards</h1>
        <p>
          Points, level, and badges all come from habits saved on this device.
          Each completion is worth {pointsPerHabit} Green Points.
        </p>
      </header>

      <section className="rewards-summary" aria-label="Rewards summary">
        <Card hoverable padding="md" className="rewards-card">
          <h2>Green Points</h2>
          <p className="rewards-value">{totalPoints}</p>
          <span>Calculated from {totalCompleted} saved completions</span>
        </Card>

        <Card hoverable padding="md" className="rewards-card rewards-card--level">
          <div className="rewards-card-top">
            <h2>Level {level}</h2>
            <span>{pointsToNext} pts to next level</span>
          </div>
          <p className="rewards-value">{pointsIntoLevel}<span> / {LEVEL_SIZE}</span></p>
          <div
            className="rewards-track"
            role="progressbar"
            aria-label="Progress toward the next level"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={levelProgress}
          >
            <span style={{ width: `${levelProgress}%` }} />
          </div>
        </Card>

        <Card hoverable padding="md" className="rewards-card">
          <h2>Habits completed</h2>
          <p className="rewards-value">{totalCompleted}</p>
          <span>Same checklist as Home and Daily Habits</span>
        </Card>
      </section>

      <section className="rewards-panel" aria-labelledby="rewards-badges-heading">
        <h2 id="rewards-badges-heading">Achievement badges</h2>
        <ul className="rewards-badges">
          {badges.map((badge) => (
            <li key={badge.id} className={badge.unlocked ? 'is-unlocked' : ''}>
              <div className="rewards-badge-copy">
                <strong>{badge.title}</strong>
                <p>{badge.description}</p>
              </div>
              <div className="rewards-badge-progress">
                <Badge variant={badge.unlocked ? 'success' : 'neutral'}>
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </Badge>
                <div
                  className="rewards-track"
                  role="progressbar"
                  aria-label={`${badge.title} progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={badge.progress}
                >
                  <span style={{ width: `${badge.progress}%` }} />
                </div>
                <small>{Math.min(badge.current, badge.goal)} / {badge.goal}</small>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/daily-habits" className="rewards-link">
          Complete more habits <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section className="rewards-panel" aria-labelledby="rewards-record-heading">
        <h2 id="rewards-record-heading">Points from saved habits</h2>
        <p className="rewards-note">
          There is no separate points transaction history yet. This list is rebuilt from the
          habits already stored under your daily habits data. Nothing here is estimated.
        </p>
        {earnedDays.length === 0 ? (
          <p className="rewards-empty">No completed habits are saved yet, so there is nothing to list.</p>
        ) : (
          <ul className="rewards-record">
            {earnedDays.map((day) => (
              <li key={day.date}>
                <span>{day.date}</span>
                <span>{day.completions} completed</span>
                <strong>+{day.points} pts</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Rewards;
