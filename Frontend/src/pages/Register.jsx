
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserPlus,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
} from 'lucide-react';

import { ScrollReveal } from '../components/ui/ScrollReveal';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setMessage('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must contain at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Please enter a password.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must contain at least 6 characters.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setMessage(
        'Form validation successful! Account creation will be connected later.'
      );
    }
  };

  return (
    <ScrollReveal
      className="eco-auth-card eco-register-card"
      variant="fade-up"
      amount="some"
    >
      <div className="eco-auth-badge" aria-hidden="true">
        <UserPlus size={24} />
      </div>

      <h1>Join EcoSaathi</h1>

      <p className="eco-register-description">
        Start your journey towards a greener and more sustainable lifestyle.
      </p>

      <form className="eco-register-form" onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="eco-register-field">
          <label htmlFor="register-name">Full Name</label>

          <div className="eco-register-input-wrapper">
            <User size={18} aria-hidden="true" />

            <input
              type="text"
              id="register-name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          {errors.name && (
            <span className="eco-register-error">{errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div className="eco-register-field">
          <label htmlFor="register-email">Email Address</label>

          <div className="eco-register-input-wrapper">
            <Mail size={18} aria-hidden="true" />

            <input
              type="email"
              id="register-email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          {errors.email && (
            <span className="eco-register-error">{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div className="eco-register-field">
          <label htmlFor="register-password">Password</label>

          <div className="eco-register-input-wrapper">
            <Lock size={18} aria-hidden="true" />

            <input
              type={showPassword ? 'text' : 'password'}
              id="register-password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
            />

            <button
              type="button"
              className="eco-register-toggle"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password && (
            <span className="eco-register-error">{errors.password}</span>
          )}
        </div>

        {/* Confirm Password */}
        <div className="eco-register-field">
          <label htmlFor="register-confirm-password">
            Confirm Password
          </label>

          <div className="eco-register-input-wrapper">
            <Lock size={18} aria-hidden="true" />

            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="register-confirm-password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />

            <button
              type="button"
              className="eco-register-toggle"
              onClick={() =>
                setShowConfirmPassword((previous) => !previous)
              }
              aria-label={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {errors.confirmPassword && (
            <span className="eco-register-error">
              {errors.confirmPassword}
            </span>
          )}
        </div>

        {message && (
          <div className="eco-register-success" role="status">
            {message}
          </div>
        )}

        <button type="submit" className="eco-register-submit">
          Create Account
          <UserPlus size={18} />
        </button>
      </form>

      <div className="eco-register-login">
        Already have an account? <Link to="/login">Login</Link>
      </div>

      <Link to="/" className="eco-register-home">
        Return to Home
      </Link>
    </ScrollReveal>
  );
};

export default Register;
