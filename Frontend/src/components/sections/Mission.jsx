import { Recycle, Sprout, Users } from 'lucide-react';
import { ScrollReveal, StaggerReveal, StaggerItem } from '../ui/ScrollReveal';
import FloatingLeaves from '../ui/FloatingLeaves';
import Badge from '../ui/Badge';
import './Mission.css';

const MISSION_HIGHLIGHTS = [
  {
    text: 'Better Waste Segregation',
    Icon: Recycle,
  },
  {
    text: 'Sustainable Daily Habits',
    Icon: Sprout,
  },
  {
    text: 'Stronger Communities',
    Icon: Users,
  },
];

const Mission = () => {
  return (
    <section
      id="our-mission"
      className="mission-container"
      aria-labelledby="mission-heading"
    >
      <FloatingLeaves variant="light" density="minimal" className="mission-leaves" />

      <StaggerReveal className="mission-content" stagger={0.1} delayChildren={0.05}>
        <StaggerItem distance={16}>
          <Badge variant="success" className="mission-label">OUR MISSION</Badge>
        </StaggerItem>

        <StaggerItem distance={20}>
          <h2 id="mission-heading">A Greener Tomorrow Starts With Us.</h2>
        </StaggerItem>

        <StaggerItem distance={18}>
          <p>
            EcoSaathi aims to transform everyday waste management into a simple, rewarding and
            community-driven habit
          </p>
        </StaggerItem>

        <div className="mission-highlights">
          <ul>
            {MISSION_HIGHLIGHTS.map(({ text, Icon }) => (
              <StaggerItem key={text} distance={14}>
                <li className="mission-highlight-item">
                  <span className="mission-highlight-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <span>{text}</span>
                </li>
              </StaggerItem>
            ))}
          </ul>
        </div>
      </StaggerReveal>

      <ScrollReveal variant="scale" delay={0.15} duration={0.7} className="mission-visual">
        <div className="mission-image-frame">
          <img
            src="/images/visual.jpg"
            alt="EcoSaathi robot protecting the Earth"
            loading="lazy"
          />
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Mission;
