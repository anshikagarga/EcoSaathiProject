import { Link } from 'react-router-dom';
import { Award, Sprout, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useHabits } from '../context/HabitsContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import './Dashboard.css';

const Rewards = () => {
  const { totalPoints, totalCompleted } = useHabits();
  const level = Math.floor(totalPoints / 50) + 1;
  const nextLevelPoints = level * 50;

  const badges = [
    { id: 1, title: 'Eco Beginner', desc: 'Complete your first daily habit', unlocked: totalCompleted >= 1 },
    { id: 2, title: 'Green Streak', desc: 'Earn 30+ Green Points', unlocked: totalPoints >= 30 },
    { id: 3, title: 'Planet Protector', desc: 'Earn 60+ Green Points', unlocked: totalPoints >= 60 },
  ];

  return (
    <div className="eco-dashboard-page" style={{ paddingTop: '110px', minHeight: '85vh' }}>
      <div className="eco-dashboard-container">
        <ScrollReveal variant="fade-up" amount="some">
          <span className="eco-dashboard-eyebrow">GREEN REWARDS & ACHIEVEMENTS</span>
          <h1 className="eco-dashboard-title">Your Eco Rewards <Sparkles size={28} style={{ display: 'inline' }} /></h1>
          <p className="eco-dashboard-subtitle">Earn Green Points for every sustainable habit and unlock nature milestones.</p>

          <div className="eco-stats-grid" style={{ marginTop: '24px' }}>
            <div className="eco-stat-card">
              <div className="eco-stat-icon"><Award size={22} /></div>
              <span className="eco-stat-label">Total Green Points</span>
              <strong className="eco-stat-value">{totalPoints} pts</strong>
              <span className="eco-stat-hint">Synced with EcoSaathi Backend</span>
            </div>
            <div className="eco-stat-card">
              <div className="eco-stat-icon"><Sprout size={22} /></div>
              <span className="eco-stat-label">Eco Level</span>
              <strong className="eco-stat-value">Level {level}</strong>
              <span className="eco-stat-hint">{nextLevelPoints - totalPoints} pts to next level</span>
            </div>
            <div className="eco-stat-card">
              <div className="eco-stat-icon"><ShieldCheck size={22} /></div>
              <span className="eco-stat-label">Habits Completed</span>
              <strong className="eco-stat-value">{totalCompleted}</strong>
              <span className="eco-stat-hint">Keep building your daily streak!</span>
            </div>
          </div>

          <div className="eco-habits-section" style={{ marginTop: '28px' }}>
            <h2>Achievement Badges</h2>
            <div className="eco-habits-grid" style={{ marginTop: '16px' }}>
              {badges.map((b) => (
                <div key={b.id} className="eco-habit-row" style={{ opacity: b.unlocked ? 1 : 0.55 }}>
                  <div>
                    <strong>{b.title}</strong>
                    <p style={{ margin: '4px 0 0', fontSize: '0.9rem' }}>{b.desc}</p>
                  </div>
                  <span style={{ fontWeight: 600 }}>{b.unlocked ? 'Unlocked ✅' : 'Locked 🔒'}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '24px' }}>
              <Link to="/daily-habits" className="eco-register-submit" style={{ display: 'inline-flex', textDecoration: 'none' }}>
                Complete More Habits <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
export default Rewards;
