import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Edit3,
  Flame,
  LogOut,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import NatureMotion from '../components/nature/NatureMotion';
import { useAuth } from '../context/AuthContext';
import { useHabits } from '../context/HabitsContext';
import { NATURE_CATEGORIES } from '../data/natureCategories';
import { useNatureFavourites } from '../hooks/useNatureFavourites';
import './Profile.css';

const API_BASE = 'http://localhost:5000/api/profile';
const LEVEL_SIZE = 50;

const getStoredAuth = () => {
  try {
    const token = localStorage.getItem('ecosaathi_token');
    const rawUser = localStorage.getItem('ecosaathi_user');
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
};

const getDateKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const Profile = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { token, user: storedUser } = useMemo(() => getStoredAuth(), []);
  const {
    habitStore,
    today,
    totalCompleted,
    totalPoints,
    impactStats,
    impactStatus,
  } = useHabits();
  const { favourites } = useNatureFavourites();

  const [profile, setProfile] = useState(storedUser);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: storedUser?.name || '',
    city: storedUser?.city || '',
    bio: storedUser?.bio || '',
    ecoGoal: storedUser?.ecoGoal || '',
  });
  const [profileStatus, setProfileStatus] = useState('');

  const [learnings, setLearnings] = useState([]);
  const [learningForm, setLearningForm] = useState({ title: '', category: 'Nature', notes: '' });

  const [natureLogs, setNatureLogs] = useState([]);
  const [natureForm, setNatureForm] = useState({ activityType: '', minutes: '30', reflection: '' });

  const [goals, setGoals] = useState([]);
  const [goalForm, setGoalForm] = useState({ title: '', target: '5' });

  const authHeaders = useMemo(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchProfileData = useCallback(async () => {
    if (!token) return;
    try {
      const [profRes, learnRes, timeRes, goalRes] = await Promise.all([
        fetch(API_BASE, { headers: authHeaders }),
        fetch(`${API_BASE}/learnings`, { headers: authHeaders }),
        fetch(`${API_BASE}/nature-time`, { headers: authHeaders }),
        fetch(`${API_BASE}/goals`, { headers: authHeaders }),
      ]);

      if (profRes.ok) {
        const profJson = await profRes.json();
        if (profJson.data) {
          setProfile(profJson.data);
          setEditForm({
            name: profJson.data.name || '',
            city: profJson.data.city || '',
            bio: profJson.data.bio || '',
            ecoGoal: profJson.data.ecoGoal || '',
          });
        }
      }
      if (learnRes.ok) {
        const j = await learnRes.json();
        setLearnings(j.data || []);
      }
      if (timeRes.ok) {
        const j = await timeRes.json();
        setNatureLogs(j.data || []);
      }
      if (goalRes.ok) {
        const j = await goalRes.json();
        setGoals(j.data || []);
      }
    } catch {
      // Backend offline; keep local user info gracefully
    }
  }, [token, authHeaders]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editForm.name.trim()) {
      setProfileStatus('Name cannot be empty.');
      return;
    }
    if (!token) {
      setProfileStatus('Please sign in to save profile changes to the server.');
      return;
    }
    try {
      const res = await fetch(API_BASE, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify(editForm),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Update failed');
      setProfile(json.data);
      localStorage.setItem('ecosaathi_user', JSON.stringify(json.data));
      setEditing(false);
      setProfileStatus('Profile updated successfully.');
    } catch (err) {
      setProfileStatus(err.message || 'Could not update profile.');
    }
  };

  const handleAddLearning = async (e) => {
    e.preventDefault();
    if (!learningForm.title.trim() || !token) return;
    const res = await fetch(`${API_BASE}/learnings`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify(learningForm),
    });
    if (res.ok) {
      const json = await res.json();
      setLearnings((prev) => [json.data, ...prev]);
      setLearningForm({ title: '', category: 'Nature', notes: '' });
    }
  };

  const handleDeleteLearning = async (id) => {
    if (!token) return;
    const res = await fetch(`${API_BASE}/learnings/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      setLearnings((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const handleAddNatureLog = async (e) => {
    e.preventDefault();
    if (!natureForm.activityType.trim() || !token) return;
    const res = await fetch(`${API_BASE}/nature-time`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        ...natureForm,
        minutes: Number(natureForm.minutes),
      }),
    });
    if (res.ok) {
      const json = await res.json();
      setNatureLogs((prev) => [json.data, ...prev]);
      setNatureForm({ activityType: '', minutes: '30', reflection: '' });
    }
  };

  const handleDeleteNatureLog = async (id) => {
    if (!token) return;
    const res = await fetch(`${API_BASE}/nature-time/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      setNatureLogs((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    if (!goalForm.title.trim() || !token) return;
    const res = await fetch(`${API_BASE}/goals`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        title: goalForm.title,
        target: Number(goalForm.target),
      }),
    });
    if (res.ok) {
      const json = await res.json();
      setGoals((prev) => [json.data, ...prev]);
      setGoalForm({ title: '', target: '5' });
    }
  };

  const handleToggleGoal = async (goal) => {
    if (!token) return;
    const res = await fetch(`${API_BASE}/goals/${goal._id}`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ completed: !goal.completed }),
    });
    if (res.ok) {
      const json = await res.json();
      setGoals((prev) => prev.map((g) => (g._id === goal._id ? json.data : g)));
    }
  };

  const handleDeleteGoal = async (id) => {
    if (!token) return;
    const res = await fetch(`${API_BASE}/goals/${id}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    if (res.ok) {
      setGoals((prev) => prev.filter((g) => g._id !== id));
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const level = Math.floor(totalPoints / LEVEL_SIZE) + 1;
  const activeDays = Object.values(habitStore).filter(
    (ids) => Array.isArray(ids) && ids.length > 0
  ).length;
  const impactReady = impactStatus === 'ready' && impactStats;
  const totalNatureMinutes = natureLogs.reduce((sum, item) => sum + (item.minutes || 0), 0);

  const weeklyActivity = useMemo(() => {
    const todayDate = new Date(`${today}T00:00:00`);
    return Array.from({ length: 7 }, (_, idx) => {
      const d = new Date(todayDate);
      d.setDate(todayDate.getDate() - (6 - idx));
      const key = getDateKey(d);
      return {
        day: d.toLocaleDateString('en-US', { weekday: 'short' }),
        completed: (habitStore[key] || []).length,
      };
    });
  }, [habitStore, today]);

  const achievements = [
    {
      title: 'Eco Beginner',
      condition: 'Complete 1 daily habit',
      unlocked: totalCompleted >= 1,
      progress: Math.min(100, totalCompleted * 100),
    },
    {
      title: 'Green Streak',
      condition: 'Earn 30+ Green Points',
      unlocked: totalPoints >= 30,
      progress: Math.min(100, Math.round((totalPoints / 30) * 100)),
    },
    {
      title: 'Planet Protector',
      condition: 'Earn 60+ Green Points',
      unlocked: totalPoints >= 60,
      progress: Math.min(100, Math.round((totalPoints / 60) * 100)),
    },
    {
      title: 'Nature Explorer',
      condition: 'Bookmark 2+ nature categories',
      unlocked: favourites.length >= 2,
      progress: Math.min(100, Math.round((favourites.length / 2) * 100)),
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const initials = (profile?.name || 'EcoSaathi Member')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="profile-page">
      <NatureMotion preset="profile" />
      {/* 1. Profile Overview */}
      <Card padding="lg" className="profile-hero-card">
        <div className="profile-hero-main">
          <div className="profile-avatar" aria-hidden="true">{initials}</div>
          <div className="profile-identity">
            <div className="profile-name-row">
              <h1>{profile?.name || 'EcoSaathi Guest'}</h1>
              <Badge variant="success">Level {level}</Badge>
            </div>
            <p className="profile-email">{profile?.email || 'Sign in to sync your account'}</p>
            {profile?.bio && <p className="profile-bio">{profile.bio}</p>}
            <div className="profile-meta-row">
              {profile?.city && <span>{profile.city}</span>}
              {profile?.createdAt && (
                <span>
                  <Calendar size={14} aria-hidden="true" />
                  Member since {new Date(profile.createdAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="profile-hero-actions">
          <Button variant="outline" size="sm" onClick={() => setEditing((v) => !v)}>
            <Edit3 size={15} aria-hidden="true" />
            <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
          </Button>
          {token ? (
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut size={15} aria-hidden="true" />
              <span>Logout</span>
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="primary" size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </Card>

      {editing && (
        <Card padding="lg" className="profile-edit-card">
          <h2>Edit Personal Information</h2>
          <form className="profile-edit-form" onSubmit={handleSaveProfile}>
            <div className="profile-form-grid">
              <label>
                Full Name
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </label>
              <label>
                City
                <input
                  type="text"
                  value={editForm.city}
                  onChange={(e) => setEditForm((p) => ({ ...p, city: e.target.value }))}
                  placeholder="e.g., Patna, India"
                />
              </label>
            </div>
            <label>
              Bio
              <textarea
                rows={2}
                value={editForm.bio}
                onChange={(e) => setEditForm((p) => ({ ...p, bio: e.target.value }))}
                placeholder="Share your sustainability journey..."
              />
            </label>
            <label>
              Primary Eco Goal
              <input
                type="text"
                value={editForm.ecoGoal}
                onChange={(e) => setEditForm((p) => ({ ...p, ecoGoal: e.target.value }))}
                placeholder="e.g., Reduce single-use plastic"
              />
            </label>
            {profileStatus && <p className="profile-status-msg">{profileStatus}</p>}
            <Button type="submit" variant="primary">Save Changes</Button>
          </form>
        </Card>
      )}

      {/* 2. Personal Sustainability Statistics */}
      <section className="profile-stats-grid" aria-label="Personal sustainability statistics">
        <Card padding="md" className="profile-stat">
          <Award size={18} aria-hidden="true" />
          <strong>{totalPoints}</strong>
          <span>Green Points</span>
        </Card>
        <Card padding="md" className="profile-stat">
          <CheckCircle2 size={18} aria-hidden="true" />
          <strong>{totalCompleted}</strong>
          <span>Habits Completed</span>
        </Card>
        <Card padding="md" className="profile-stat">
          <Flame size={18} aria-hidden="true" />
          <strong>{impactReady ? `${impactStats.currentStreak}d` : 'Unavailable'}</strong>
          <span>Current Streak</span>
        </Card>
        <Card padding="md" className="profile-stat">
          <Compass size={18} aria-hidden="true" />
          <strong>{favourites.length} / {NATURE_CATEGORIES.length}</strong>
          <span>Nature Saved</span>
        </Card>
        <Card padding="md" className="profile-stat">
          <Award size={18} aria-hidden="true" />
          <strong>{unlockedCount} / {achievements.length}</strong>
          <span>Achievements</span>
        </Card>
        <Card padding="md" className="profile-stat">
          <Calendar size={18} aria-hidden="true" />
          <strong>{activeDays}</strong>
          <span>Active Days</span>
        </Card>
      </section>

      {/* 3. Analytics + Achievements */}
      <div className="profile-two-col">
        <Card padding="lg" className="profile-panel">
          <h2>Weekly Habit Activity</h2>
          <div className="profile-chart-wrap">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyActivity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(36, 91, 66, 0.1)" />
                <XAxis dataKey="day" tick={{ fill: '#536657', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: '#536657', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="completed" name="Habits" fill="#4D9990" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="lg" className="profile-panel">
          <h2>Achievements &amp; Badges</h2>
          <ul className="profile-badges-list">
            {achievements.map((item) => (
              <li key={item.title}>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.condition}</small>
                </div>
                <Badge variant={item.unlocked ? 'success' : 'neutral'}>
                  {item.unlocked ? 'Unlocked' : `${item.progress}%`}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* 4. Learning Journey, Time in Nature, & Personal Goals */}
      {!token ? (
        <Card padding="lg" className="profile-auth-notice">
          <p>
            Sign in to record and sync your personal <strong>Learning Journey</strong>,{' '}
            <strong>Time Spent in Nature</strong>, and <strong>Sustainability Goals</strong>.
          </p>
          <Link to="/login">
            <Button variant="primary" size="sm">Sign In Now</Button>
          </Link>
        </Card>
      ) : (
        <div className="profile-three-col">
          {/* My Learning Journey */}
          <Card padding="lg" className="profile-panel">
            <div className="profile-panel-title">
              <BookOpen size={18} aria-hidden="true" />
              <h2>My Learning Journey</h2>
            </div>
            <form className="profile-mini-form" onSubmit={handleAddLearning}>
              <input
                type="text"
                placeholder="What did you learn?"
                value={learningForm.title}
                onChange={(e) => setLearningForm((p) => ({ ...p, title: e.target.value }))}
                required
              />
              <Button type="submit" variant="primary" size="sm">
                <Plus size={14} aria-hidden="true" /> Add
              </Button>
            </form>
            <ul className="profile-entry-list">
              {learnings.length === 0 ? (
                <li className="profile-empty-item">No learning notes yet.</li>
              ) : (
                learnings.map((item) => (
                  <li key={item._id}>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.date}</small>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLearning(item._id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </Card>

          {/* Time Spent in Nature */}
          <Card padding="lg" className="profile-panel">
            <div className="profile-panel-title">
              <Clock size={18} aria-hidden="true" />
              <h2>Time in Nature ({totalNatureMinutes}m)</h2>
            </div>
            <form className="profile-mini-form" onSubmit={handleAddNatureLog}>
              <input
                type="text"
                placeholder="Activity (e.g., Park walk)"
                value={natureForm.activityType}
                onChange={(e) => setNatureForm((p) => ({ ...p, activityType: e.target.value }))}
                required
              />
              <input
                type="number"
                min="1"
                max="1440"
                className="profile-num-input"
                value={natureForm.minutes}
                onChange={(e) => setNatureForm((p) => ({ ...p, minutes: e.target.value }))}
                aria-label="Minutes"
                required
              />
              <Button type="submit" variant="primary" size="sm">
                <Plus size={14} aria-hidden="true" /> Log
              </Button>
            </form>
            <ul className="profile-entry-list">
              {natureLogs.length === 0 ? (
                <li className="profile-empty-item">No outdoor time logged yet.</li>
              ) : (
                natureLogs.map((log) => (
                  <li key={log._id}>
                    <div>
                      <strong>{log.activityType}</strong>
                      <small>{log.minutes} min · {log.date}</small>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNatureLog(log._id)}
                      aria-label={`Delete ${log.activityType}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </Card>

          {/* Personal Goals */}
          <Card padding="lg" className="profile-panel">
            <div className="profile-panel-title">
              <Target size={18} aria-hidden="true" />
              <h2>Personal Goals</h2>
            </div>
            <form className="profile-mini-form" onSubmit={handleAddGoal}>
              <input
                type="text"
                placeholder="New sustainability goal"
                value={goalForm.title}
                onChange={(e) => setGoalForm((p) => ({ ...p, title: e.target.value }))}
                required
              />
              <Button type="submit" variant="primary" size="sm">
                <Plus size={14} aria-hidden="true" /> Add
              </Button>
            </form>
            <ul className="profile-entry-list">
              {goals.length === 0 ? (
                <li className="profile-empty-item">No personal goals set yet.</li>
              ) : (
                goals.map((goal) => (
                  <li key={goal._id}>
                    <button
                      type="button"
                      className={`profile-goal-toggle ${goal.completed ? 'is-done' : ''}`}
                      onClick={() => handleToggleGoal(goal)}
                    >
                      {goal.completed ? '✓ ' : ''}{goal.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGoal(goal._id)}
                      aria-label={`Delete ${goal.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Profile;
