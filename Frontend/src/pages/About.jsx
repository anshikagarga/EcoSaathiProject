import { Link } from 'react-router-dom';
import { Globe, HeartHandshake, Leaf, Target } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import './InfoPages.css';

const PILLARS = [
  {
    title: 'Everyday Action Over Perfection',
    description:
      'Sustainability works best when it fits into normal routines—segregating waste, saving water, and reducing single-use plastic.',
    Icon: Leaf,
  },
  {
    title: 'Nature-Connected Learning',
    description:
      'Understanding mountains, rivers, forests, and local biodiversity helps us see why small daily choices matter.',
    Icon: Globe,
  },
  {
    title: 'Community-Powered Momentum',
    description:
      'Individual habits multiply when shared across families, residential societies, and local neighborhoods.',
    Icon: HeartHandshake,
  },
];

const About = () => {
  return (
    <div className="info-page">
      <header className="info-hero">
        <div className="info-hero-inner">
          <Badge variant="success">ABOUT ECOSAATHI</Badge>
          <h1>Turning Small Daily Choices Into Lasting Environmental Care</h1>
          <p>
            EcoSaathi is a sustainability and nature-awareness platform built to
            help individuals and communities build consistent, eco-friendly habits.
          </p>
          <div className="info-hero-actions">
            <Link to="/register">
              <Button variant="primary" size="lg">
                Join EcoSaathi
              </Button>
            </Link>
            <Link to="/features">
              <Button variant="outline" size="lg">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="info-section container">
        <div className="info-grid-2">
          <Card padding="lg" className="info-card">
            <div className="info-card-icon" aria-hidden="true">
              <Target size={22} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To make waste segregation, resource conservation, and nature
              education approachable, rewarding, and part of everyday life.
            </p>
          </Card>

          <Card padding="lg" className="info-card">
            <div className="info-card-icon" aria-hidden="true">
              <Globe size={22} />
            </div>
            <h3>Our Vision</h3>
            <p>
              A cleaner, greener future where communities actively protect local
              ecosystems and celebrate measurable daily progress together.
            </p>
          </Card>
        </div>
      </section>

      <section className="info-section container">
        <SectionHeader
          subtitle="WHY ECOSAATHI MATTERS"
          title="Our Core Sustainability Objectives"
          description="Simple, practical principles that guide every part of the platform."
        />

        <div className="info-grid-3">
          {PILLARS.map(({ title, description, Icon }) => (
            <Card key={title} hoverable padding="lg" className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
