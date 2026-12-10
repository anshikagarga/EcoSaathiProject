import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import NatureMotion from '../components/nature/NatureMotion';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setMessage('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) newErrors.name = 'Name must contain at least 2 characters.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address.';
    if (!formData.password || formData.password.length < 6) newErrors.password = 'Password must contain at least 6 characters.';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password })
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({ email: data.message || 'Registration failed' });
      } else {
        login(data.token, data.user);
        setMessage('Account created successfully! Redirecting to dashboard...');
        setTimeout(() => navigate('/dashboard', { replace: true }), 800);
      }
    } catch (err) {
      setErrors({ email: 'Backend server not running on port 5000.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NatureMotion preset="register" />
      <ScrollReveal className="eco-auth-card eco-register-card" variant="fade-up" amount="some">
        <div className="eco-auth-badge" aria-hidden="true"><UserPlus size={24} /></div>
        <h1>Join EcoSaathi</h1>
        <p className="eco-register-description">Start your journey towards a greener and more sustainable lifestyle.</p>
        <form className="eco-register-form" onSubmit={handleSubmit} noValidate>
          <div className="eco-register-field">
            <label htmlFor="register-name">Full Name</label>
            <div className="eco-register-input-wrapper">
              <User size={18} />
              <input type="text" id="register-name" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} />
            </div>
            {errors.name && <span className="eco-register-error">{errors.name}</span>}
          </div>
          <div className="eco-register-field">
            <label htmlFor="register-email">Email Address</label>
            <div className="eco-register-input-wrapper">
              <Mail size={18} />
              <input type="email" id="register-email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
            </div>
            {errors.email && <span className="eco-register-error">{errors.email}</span>}
          </div>
          <div className="eco-register-field">
            <label htmlFor="register-password">Password</label>
            <div className="eco-register-input-wrapper">
              <Lock size={18} />
              <input type={showPassword ? 'text' : 'password'} id="register-password" name="password" placeholder="Create a password" value={formData.password} onChange={handleChange} />
              <button type="button" className="eco-register-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span className="eco-register-error">{errors.password}</span>}
          </div>
          <div className="eco-register-field">
            <label htmlFor="register-confirm-password">Confirm Password</label>
            <div className="eco-register-input-wrapper">
              <Lock size={18} />
              <input type={showConfirmPassword ? 'text' : 'password'} id="register-confirm-password" name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange} />
              <button type="button" className="eco-register-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && <span className="eco-register-error">{errors.confirmPassword}</span>}
          </div>
          {message && <div className="eco-register-success" role="status">{message}</div>}
          <button type="submit" className="eco-register-submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'} <UserPlus size={18} />
          </button>
        </form>
        <div className="eco-register-login">Already have an account? <Link to="/login">Login</Link></div>
        <Link to="/" className="eco-register-home">Return to Home</Link>
      </ScrollReveal>
    </>
  );
};
export default Register;
