import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Compass,
  Sprout,
  Users,
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import './InfoPages.css';

const PLATFORM_FEATURES = [
  {
    title: 'Daily Sustainability Habits',
    description:
      'Track six practical daily eco-actions—from waste segregation to saving water and electricity—with instant progress updates.',
    to: '/daily-habits',
    linkLabel: 'Open Daily Habits',
    Icon: CheckCircle2,
  },
  {
    title: 'Green Rewards & Levels',
    description:
      'Earn 10 Green Points for every completed habit, level up every 50 points, and unlock achievement badges as you stay consistent.',
    to: '/rewards',
    linkLabel: 'View Rewards',
    Icon: Award,
  },
  {
    title: 'Explore Nature & Ecosystems',
    description:
      'Discover 8 curated nature categories including mountains, forests, rivers, oceans, and wildlife, and bookmark your favourites.',
    to: '/explore-nature',
    linkLabel: 'Explore Nature',
    Icon: Compass,
  },
  {
    title: 'Personal Progress Dashboard',
    description:
      'View your 7-day activity chart, daily completion percentage, current streak, and bookmarked ecosystems in one place.',
    to: '/dashboard',
    linkLabel: 'Open Dashboard',
    Icon: BarChart3,
  },
  {
    title: 'Community Engagement',
    description:
      'Connect with neighbors and societies working together on cleaner waste practices and local green initiatives.',
    to: '/community',
    linkLabel: 'Visit Community',
    Icon: Users,
  },
  {
    title: 'Environmental Awareness',
    description:
      'Learn the ecological importance, challenges, and practical conservation tips behind every ecosystem we depend on.',
    to: '/explore-nature',
    linkLabel: 'Start Learning',
    Icon: Sprout,
  },
];

const Features = () => {
  return (
    <div className="info-page">
      <header className="info-hero">
        <div className="info-hero-inner">
          <Badge variant="success">PLATFORM FEATURES</Badge>
          <h1>Everything You Need to Build Greener Daily Habits</h1>
          <p>
            EcoSaathi brings together habit tracking, visual progress analytics,
            nature education, and community action in one clean, beginner-friendly
            platform.
          </p>
          <div className="info-hero-actions">
            <Link to="/daily-habits">
              <Button variant="primary" size="lg">
                Start Tracking Habits
              </Button>
            </Link>
            <Link to="/explore-nature">
              <Button variant="outline" size="lg">
                Explore Nature
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="info-section container">
        <SectionHeader
          subtitle="CORE CAPABILITIES"
          title="Designed for Everyday Impact"
          description="Every feature is built to make sustainable living simple, measurable, and rewarding."
        />

        <div className="info-grid-3">
          {PLATFORM_FEATURES.map(({ title, description, to, linkLabel, Icon }) => (
            <Card key={title} hoverable padding="lg" className="info-card">
              <div className="info-card-icon" aria-hidden="true">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to={to} className="info-card-link">
                <span>{linkLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Features;
