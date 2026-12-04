import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import './PlaceholderPage.css';

const Login = () => {
  return (
    <ScrollReveal className="eco-auth-card" variant="fade-up" amount="some">
      <div className="eco-auth-badge" aria-hidden="true">
        <LogIn size={24} />
      </div>
      <h1>Welcome Back</h1>
      <p>
        Member sign-in will be connected in a later stage. In the meantime, explore EcoSaathi
        or preview the registration route.
      </p>

      <div className="eco-auth-actions">
        <Link to="/register" className="eco-placeholder-btn-primary">
          Go to Register
        </Link>
        <Link to="/" className="eco-placeholder-btn-secondary">
          Return to Home
        </Link>
      </div>
    </ScrollReveal>
  );
};

export default Login;

