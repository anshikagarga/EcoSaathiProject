import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import FloatingLeaves from '../components/ui/FloatingLeaves';
import './PlaceholderPage.css';

const PlaceholderPage = ({
  eyebrow = 'ECOSAATHI PLATFORM',
  title,
  description,
  primaryAction = { label: 'Back to Home', to: '/' },
  secondaryAction,
}) => {
  return (
    <section className="eco-placeholder-section">
      <FloatingLeaves variant="dark" density="minimal" className="eco-placeholder-leaves" />

      <ScrollReveal className="eco-placeholder-card" variant="fade-up" amount="some">
        <span className="eco-placeholder-eyebrow">
          <Compass size={14} aria-hidden="true" />
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="eco-placeholder-actions">
          <Link to={primaryAction.to} className="eco-placeholder-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            {primaryAction.label}
          </Link>

          {secondaryAction && (
            <Link to={secondaryAction.to} className="eco-placeholder-btn-secondary">
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
};

export default PlaceholderPage;

