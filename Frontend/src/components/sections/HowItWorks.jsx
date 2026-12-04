import { motion, useReducedMotion } from 'framer-motion';
import { Home, Recycle, Sprout, Globe } from 'lucide-react';
import { ScrollReveal, StaggerReveal, StaggerItem } from '../ui/ScrollReveal';
import FloatingLeaves from '../ui/FloatingLeaves';
import './HowItWorks.css';

const JOURNEY_STEPS = [
  {
    number: '01',
    label: 'Step 01',
    title: 'Join Your Community',
    description: 'Connect with your registered society and become part of a greener community.',
    Icon: Home,
  },
  {
    number: '02',
    label: 'Step 02',
    title: 'Segregate Waste',
    description: 'Learn to separate wet, dry and other waste for better waste management.',
    Icon: Recycle,
  },
  {
    number: '03',
    label: 'Step 03',
    title: 'Build Green Habits',
    description: 'Complete simple sustainable activities and make them part of your daily life.',
    Icon: Sprout,
  },
  {
    number: '04',
    label: 'Step 04',
    title: 'Earn Green Points',
    description: 'Get recognition for your contributions towards a cleaner and greener environment.',
    Icon: Globe,
  },
];

const CURVED_PATH_D =
  'M 135 58 C 235 16, 345 100, 445 58 C 545 16, 655 100, 755 58 C 855 16, 965 100, 1065 58';

const HowItWorks = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <FloatingLeaves variant="light" density="minimal" className="how-leaves" />

      <ScrollReveal className="how-header" variant="fade-up">
        <span className="how-eyebrow">HOW IT WORKS</span>
        <h2 id="how-it-works-heading">Your Journey Towards a Greener Tomorrow</h2>
        <p>Small steps, meaningful actions, and a greener community.</p>
      </ScrollReveal>

      <div className="steps-wrapper">
        {/* Organic curved vine connector for desktop 4-step journey */}
        <svg
          className="journey-path-desktop"
          viewBox="0 0 1200 116"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="journey-path-track"
            d={CURVED_PATH_D}
            fill="none"
            stroke="rgba(197, 223, 138, 0.28)"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {shouldReduceMotion ? (
            <path
              d={CURVED_PATH_D}
              fill="none"
              stroke="rgba(197, 223, 138, 0.72)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              d={CURVED_PATH_D}
              fill="none"
              stroke="rgba(197, 223, 138, 0.78)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          {/* Subtle botanical leaf nodes along the curve */}
          {[290, 600, 910].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy={58}
              r="4.5"
              fill="#C5DF8A"
              fillOpacity="0.8"
            />
          ))}
        </svg>

        <StaggerReveal className="steps-container" stagger={0.1} delayChildren={0.08}>
          {JOURNEY_STEPS.map(({ number, label, title, description, Icon }) => (
            <StaggerItem key={number} className="step-slot" distance={22}>
              <article className="step-card">
                <div className="step-card-top">
                  <div className="step-icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <span className="step-number" aria-label={label}>
                    {label}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
};

export default HowItWorks;
