
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

import { ArrowRight, Leaf } from 'lucide-react';

import {
  ScrollReveal,
  StaggerReveal,
  StaggerItem,
} from '../ui/ScrollReveal';

import FloatingLeaves from '../ui/FloatingLeaves';
import heroImage from '../../assets/hero.png';

import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section ref={heroRef} className="hero">

      {/* Background */}
      <motion.div
        className="hero-bg"
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: bgY }}
      />

      <div className="hero-overlay" aria-hidden="true" />

      <FloatingLeaves
        variant="light"
        density="balanced"
        className="hero-leaves"
      />

      {/* Left Content */}
      <StaggerReveal
        className="hero-content"
        stagger={0.09}
        delayChildren={0.05}
        amount="some"
      >

        <StaggerItem distance={16}>
          <span className="hero-label">
            <Leaf size={16} />
            A Greener Tomorrow Starts Today
          </span>
        </StaggerItem>

        <StaggerItem distance={22}>
          <h1>
            Where Nature
            <span> Meets Tomorrow.</span>
          </h1>
        </StaggerItem>

        <StaggerItem distance={20}>
          <p className="hero-description">

            <span className="hero-tagline">
              Segregate Better.
            </span>

            <span className="hero-tagline">
              Waste Less.
            </span>

            <span className="hero-tagline">
              Build a Cleaner India.
            </span>

            <span className="hero-supporting-text">
              Join a community that turns everyday sustainable habits
              into meaningful impact.
            </span>

          </p>
        </StaggerItem>

        <StaggerItem distance={18}>
          <div className="hero-actions">

            <Link to="/register" className="hero-primary">
              Get Started
              <ArrowRight size={18} />
            </Link>

            <a href="#our-mission" className="hero-secondary">
              Explore More
            </a>

          </div>
        </StaggerItem>

        <StaggerItem distance={14}>
          <p className="hero-note">
            Small habits. Beautiful changes. A better planet
          </p>
        </StaggerItem>

      </StaggerReveal>

      {/* Right Side Hero Image */}
      <motion.div
        className="hero-visual-parallax"
        style={shouldReduceMotion ? undefined : { y: visualY }}
      >

        <ScrollReveal
          variant="scale"
          delay={0.2}
          amount="some"
          className="hero-visual"
        >

          {/* Decorative Orbits */}
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          {/* Actual Hero Image */}
          <img
            src={heroImage}
            alt="EcoSaathi eco-friendly companion"
            className="hero-robot-image"
            loading="eager"
            fetchPriority="high"
          />

        </ScrollReveal>

      </motion.div>

    </section>
  );
};

export default Hero;

