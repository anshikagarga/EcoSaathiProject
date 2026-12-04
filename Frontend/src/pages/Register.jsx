import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import './PlaceholderPage.css';

const Register = () => {
  return (
    <ScrollReveal className="eco-auth-card" variant="fade-up" amount="some">
      <div className="eco-auth-badge" aria-hidden="true">
        <UserPlus size={24} />
      </div>
      <h1>Join EcoSaathi</h1>
      <p>
        Account registration will be built in a dedicated authentication stage. You can already
        explore our daily sustainability habits and nature sections.
      </p>

      <div className="eco-auth-actions">
        <Link to="/login" className="eco-placeholder-btn-primary">
          Already have an account? Login
        </Link>
        <Link to="/" className="eco-placeholder-btn-secondary">
          Return to Home
        </Link>
      </div>
    </ScrollReveal>
  );
};

export default Register;

