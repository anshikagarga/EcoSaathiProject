import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Sprout, X } from 'lucide-react';
import './Navbar.css';

const PRIMARY_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Explore Nature', to: '/explore-nature' },
  { label: 'Daily Habits', to: '/daily-habits' },
  { label: 'Community', to: '/community' },
  { label: 'Rewards', to: '/rewards' },
];

const SECONDARY_NAV_LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  const isSecondaryActive = SECONDARY_NAV_LINKS.some((item) => item.to === pathname);

  const closeAllMenus = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={closeAllMenus}>
        <Sprout className="icon" aria-hidden="true" />
        <span>EcoSaathi</span>
      </Link>

      <nav className={`nav ${menuOpen ? 'active' : ''}`} aria-label="Main navigation">
        <ul className="nav-list">
          {PRIMARY_NAV_LINKS.map(({ label, to, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeAllMenus}
              >
                {label}
              </NavLink>
            </li>
          ))}

          {/* Desktop Secondary Dropdown */}
          <li className="nav-more" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-more-trigger ${isSecondaryActive ? 'active' : ''}`}
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              <span>More</span>
              <ChevronDown
                size={15}
                className={`nav-more-chevron ${moreOpen ? 'open' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div className="nav-dropdown" role="menu">
                {SECONDARY_NAV_LINKS.map(({ label, to }) => (
                  <NavLink
                    key={to}
                    to={to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `nav-dropdown-link ${isActive ? 'active' : ''}`
                    }
                    onClick={closeAllMenus}
                  >
                    {label}
                  </NavLink>
                ))}
              </div>
            )}
          </li>

          {/* Mobile Secondary Links */}
          {SECONDARY_NAV_LINKS.map(({ label, to }) => (
            <li key={`mobile-${to}`} className="nav-mobile-secondary">
              <NavLink
                to={to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeAllMenus}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Authentication Actions */}
        <div className="mobile-auth-actions">
          <NavLink
            to="/login"
            className={({ isActive }) => `mobile-login-link ${isActive ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Login
          </NavLink>
          <Link to="/register" className="mobile-get-started" onClick={closeAllMenus}>
            Register
          </Link>
        </div>
      </nav>

      {/* Desktop Authentication Actions */}
      <div className="header-auth-actions">
        <NavLink
          to="/login"
          className={({ isActive }) => `login-link ${isActive ? 'active' : ''}`}
          onClick={closeAllMenus}
        >
          Login
        </NavLink>
        <Link to="/register" className="get-started" onClick={closeAllMenus}>
          Register
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
};

export default Navbar;
