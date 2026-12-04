import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, Sprout } from 'lucide-react';
import FloatingLeaves from '../components/ui/FloatingLeaves';
import './AuthLayout.css';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <FloatingLeaves variant="dark" density="minimal" className="auth-layout-leaves" />

      <header className="auth-layout-header">
        <Link to="/" className="auth-layout-logo">
          <Sprout size={22} className="auth-layout-logo-icon" aria-hidden="true" />
          <span>EcoSaathi</span>
        </Link>

        <Link to="/" className="auth-layout-back">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="auth-layout-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;

