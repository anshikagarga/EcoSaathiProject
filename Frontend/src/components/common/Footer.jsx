import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Nature', to: '/explore-nature' },
  { label: 'Daily Habits', to: '/daily-habits' },
  { label: 'Community', to: '/community' },
  { label: 'Rewards', to: '/rewards' },
];

const INFO_LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="eco-footer">
      <div className="eco-footer-inner">
        <div className="eco-footer-brand">
          <Link to="/" className="eco-footer-logo">
            <Sprout size={22} className="eco-footer-logo-icon" aria-hidden="true" />
            <span>EcoSaathi</span>
          </Link>
          <p>
            Turning everyday sustainable habits into simple, rewarding, community-driven care
            for our planet.
          </p>
        </div>

        <nav className="eco-footer-col" aria-label="Platform links">
          <h3>Platform</h3>
          <ul>
            {EXPLORE_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="eco-footer-col" aria-label="Information and account links">
          <h3>Explore &amp; Account</h3>
          <ul>
            {INFO_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="eco-footer-bottom">
        <p>&copy; {currentYear} EcoSaathi. Cultivating greener communities together.</p>
      </div>
    </footer>
  );
};

export default Footer;

