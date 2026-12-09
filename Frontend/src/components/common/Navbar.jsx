import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Sprout, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Explore Nature', to: '/explore-nature', end: true },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const PRIVATE_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Explore Nature', to: '/explore-nature', end: true },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Daily Habits', to: '/daily-habits' },
  { label: 'Community', to: '/community' },
  { label: 'Rewards', to: '/rewards' },
  { label: 'My Profile', to: '/profile' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = isAuthenticated ? PRIVATE_NAV_LINKS : PUBLIC_NAV_LINKS;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/login');
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={closeMenu}>
        <Sprout className="icon" aria-hidden="true" />
        <span>EcoSaathi</span>
      </Link>

      <nav className={`nav ${menuOpen ? 'active' : ''}`} aria-label="Main navigation">
        <ul className="nav-list">
          {navLinks.map(({ label, to, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Authentication Actions */}
        <div className="mobile-auth-actions">
          {isAuthenticated ? (
            <button type="button" className="mobile-login-link" onClick={handleLogout}>
              <LogOut size={15} aria-hidden="true" />
              <span>Logout</span>
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) => `mobile-login-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Login
              </NavLink>
              <Link to="/register" className="mobile-get-started" onClick={closeMenu}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Desktop Authentication Actions */}
      <div className="header-auth-actions">
        {isAuthenticated ? (
          <button type="button" className="login-link" onClick={handleLogout}>
            <LogOut size={15} aria-hidden="true" />
            <span>Logout</span>
          </button>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) => `login-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Login
            </NavLink>
            <Link to="/register" className="get-started" onClick={closeMenu}>
              Sign Up
            </Link>
          </>
        )}
      </div>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
    </header>
  );
};

export default Navbar;
