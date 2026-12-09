import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import NatureMotion from '../components/nature/NatureMotion';
import './Register.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const redirectTo = location.state?.from?.pathname || '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Invalid email or password');
      } else {
        login(data.token, data.user);
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setError('Backend server not running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NatureMotion preset="login" />
      <ScrollReveal className="eco-auth-card eco-register-card" variant="fade-up" amount="some">
      <div className="eco-auth-badge" aria-hidden="true"><LogIn size={24} /></div>
      <h1>Welcome Back</h1>
      <p className="eco-register-description">Sign in to continue tracking your daily green habits.</p>
      <form className="eco-register-form" onSubmit={handleLogin}>
        <div className="eco-register-field">
          <label htmlFor="login-email">Email Address</label>
          <div className="eco-register-input-wrapper">
            <Mail size={18} />
            <input type="email" id="login-email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
        </div>
        <div className="eco-register-field">
          <label htmlFor="login-password">Password</label>
          <div className="eco-register-input-wrapper">
            <Lock size={18} />
            <input type="password" id="login-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
        </div>
        {error && <span className="eco-register-error">{error}</span>}
        <button type="submit" className="eco-register-submit" disabled={loading}>
          {loading ? 'Signing In...' : 'Login'} <LogIn size={18} />
        </button>
      </form>
      <div className="eco-register-login">New to EcoSaathi? <Link to="/register">Create Account</Link></div>
      <Link to="/" className="eco-register-home">Return to Home</Link>
    </ScrollReveal>
    </>
  );
};
export default Login;
