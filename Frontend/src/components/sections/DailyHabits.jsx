
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Droplets,
  Lightbulb,
  Recycle,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Sprout,
  TreePine,
} from 'lucide-react';

import { useHabits } from '../../context/HabitsContext';

import {
  ScrollReveal,
  StaggerReveal,
  StaggerItem,
} from '../ui/ScrollReveal';

import FloatingLeaves from '../ui/FloatingLeaves';

import './DailyHabits.css';

const DAILY_HABITS = [
  {
    id: 'segregate-waste',
    title: 'Segregate Your Waste',
    description:
      'Separate wet, dry, and recyclable waste at home to keep landfills cleaner and support efficient composting.',
    tag: 'Waste Care',
    Icon: Recycle,
  },
  {
    id: 'save-water',
    title: 'Save Water',
    description:
      'Turn off taps while brushing, fix dripping pipes early, and reuse kitchen rinse water for houseplants.',
    tag: 'Water Conservation',
    Icon: Droplets,
  },
  {
    id: 'avoid-plastic',
    title: 'Avoid Single-Use Plastic',
    description:
      'Carry reusable cloth bags, steel bottles, and glass containers when shopping or packing meals.',
    tag: 'Plastic Free',
    Icon: ShoppingBag,
  },
  {
    id: 'plant-trees',
    title: 'Plant More Trees',
    description:
      'Nurture native saplings in your balcony, garden, or neighborhood to cool your surroundings and clean the air.',
    tag: 'Green Cover',
    Icon: TreePine,
  },
  {
    id: 'reuse-recycle',
    title: 'Reuse and Recycle',
    description:
      'Repair, repurpose, or donate everyday items before discarding so valuable materials stay in use longer.',
    tag: 'Circular Living',
    Icon: RefreshCw,
  },
  {
    id: 'save-electricity',
    title: 'Save Electricity',
    description:
      'Switch off idle appliances, switch to LED bulbs, and make the most of natural daylight at home.',
    tag: 'Energy Smart',
    Icon: Lightbulb,
  },
];

// Plant growth stages
const getPlantStage = (progressPercent) => {
  if (progressPercent === 0) {
    return {
      level: 0,
      name: 'Dormant Seed',
      message: 'Complete your first daily habit to sprout a seed.',
    };
  }

  if (progressPercent < 34) {
    return {
      level: 1,
      name: 'Tender Sprout',
      message: 'Your first green shoot is breaking through the soil.',
    };
  }

  if (progressPercent < 67) {
    return {
      level: 2,
      name: 'Leafy Sapling',
      message: 'Steady daily actions are helping new leaves unfold.',
    };
  }

  if (progressPercent < 100) {
    return {
      level: 3,
      name: 'Thriving Young Plant',
      message: 'Almost there—your canopy is filling out beautifully.',
    };
  }

  return {
    level: 4,
    name: 'Flourishing Bloom',
    message:
      'All daily habits completed—your eco garden is thriving today.',
  };
};

// Growing Plant Visual
const GrowingPlantVisual = ({
  stageLevel,
  shouldReduceMotion,
}) => {
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] };

  return (
    <svg
      className="plant-svg"
      viewBox="0 0 220 210"
      role="img"
      aria-label={`Plant growth stage: ${stageLevel + 1} of 5`}
    >
      {/* Subtle sunlit halo at full bloom */}
      <motion.circle
        cx="110"
        cy="82"
        r="64"
        fill="rgba(197, 223, 138, 0.16)"
        initial={false}
        animate={{
          opacity:
            stageLevel === 4
              ? 1
              : stageLevel >= 2
                ? 0.35
                : 0,
          scale: stageLevel === 4 ? 1 : 0.85,
        }}
        transition={transition}
      />

      {/* Terracotta / Earth Brown Pot */}
      <path
        d="M72 152 L148 152 L139 194 C138 198 134 200 130 200 L90 200 C86 200 82 198 81 194 Z"
        fill="#806B50"
      />

      <rect
        x="64"
        y="142"
        width="92"
        height="14"
        rx="7"
        fill="#957D5F"
      />

      {/* Rich Soil Mound */}
      <ellipse
        cx="110"
        cy="142"
        rx="40"
        ry="8"
        fill="#4A3B2A"
      />

      {/* Stage 0: Resting Seed */}
      <motion.ellipse
        cx="110"
        cy="139"
        rx="7"
        ry="5"
        fill="#D5E9B4"
        initial={false}
        animate={{
          opacity: stageLevel === 0 ? 1 : 0.45,
          scale: stageLevel === 0 ? 1 : 0.75,
        }}
        transition={transition}
      />

      {/* Stage 1: Main Stem */}
      <motion.path
        d="M110 140 C110 118, 108 98, 110 72"
        fill="none"
        stroke="#A8C3A0"
        strokeWidth="5"
        strokeLinecap="round"
        initial={false}
        animate={{
          pathLength:
            stageLevel === 0
              ? 0
              : stageLevel === 1
                ? 0.42
                : stageLevel === 2
                  ? 0.72
                  : 1,
          opacity: stageLevel >= 1 ? 1 : 0,
        }}
        transition={transition}
      />

      {/* Stage 1: First Pair of Leaves */}
      <motion.g
        initial={false}
        animate={{
          opacity: stageLevel >= 1 ? 1 : 0,
          scale: stageLevel >= 1 ? 1 : 0.4,
        }}
        style={{ transformOrigin: '110px 118px' }}
        transition={transition}
      >
        <path
          d="M109 118 C92 115, 82 104, 88 96 C96 94, 106 105, 109 118 Z"
          fill="#C5DF8A"
        />

        <path
          d="M111 118 C128 115, 138 104, 132 96 C124 94, 114 105, 111 118 Z"
          fill="#A8C3A0"
        />
      </motion.g>

      {/* Stage 2: Mid-level Leaves */}
      <motion.g
        initial={false}
        animate={{
          opacity: stageLevel >= 2 ? 1 : 0,
          scale: stageLevel >= 2 ? 1 : 0.45,
        }}
        style={{ transformOrigin: '110px 96px' }}
        transition={transition}
      >
        <path
          d="M109 98 C84 94, 68 78, 76 66 C90 64, 104 79, 109 98 Z"
          fill="#A8C3A0"
        />

        <path
          d="M111 94 C136 90, 152 74, 144 62 C130 60, 116 75, 111 94 Z"
          fill="#C5DF8A"
        />
      </motion.g>

      {/* Stage 3: Upper Canopy Leaves */}
      <motion.g
        initial={false}
        animate={{
          opacity: stageLevel >= 3 ? 1 : 0,
          scale: stageLevel >= 3 ? 1 : 0.45,
        }}
        style={{ transformOrigin: '110px 76px' }}
        transition={transition}
      >
        <path
          d="M109 78 C88 70, 80 52, 90 42 C102 44, 108 60, 109 78 Z"
          fill="#C5DF8A"
        />

        <path
          d="M111 78 C132 70, 140 52, 130 42 C118 44, 112 60, 111 78 Z"
          fill="#8FB87B"
        />
      </motion.g>

      {/* Stage 4: Flourishing Crown Blossom */}
      <motion.g
        initial={false}
        animate={{
          opacity: stageLevel === 4 ? 1 : 0,
          scale: stageLevel === 4 ? 1 : 0.3,
        }}
        style={{ transformOrigin: '110px 44px' }}
        transition={transition}
      >
        <circle cx="110" cy="34" r="9" fill="#FAFAF5" />
        <circle cx="98" cy="43" r="8" fill="#F4F6E9" />
        <circle cx="122" cy="43" r="8" fill="#F4F6E9" />
        <circle cx="103" cy="54" r="8" fill="#E5F0E5" />
        <circle cx="117" cy="54" r="8" fill="#E5F0E5" />
        <circle cx="110" cy="45" r="7" fill="#C5DF8A" />
      </motion.g>
    </svg>
  );
};

// Daily Habits Component
const DailyHabits = () => {
  const shouldReduceMotion = useReducedMotion();

  // Get habit data from Context
  const {
    completedIds,
    today,
    toggleHabit,
    resetToday,
  } = useHabits();

  // Existing plant progress calculation
  const totalCount = DAILY_HABITS.length;
  const completedCount = completedIds.length;

  const progressPercent = Math.round(
    (completedCount / totalCount) * 100
  );

  const plantStage = getPlantStage(progressPercent);

  return (
    <section
      id="habits"
      className="daily-habits"
      aria-labelledby="daily-habits-heading"
    >
      <FloatingLeaves
        variant="light"
        density="minimal"
        className="habits-leaves"
      />

      <ScrollReveal
        className="habits-header"
        variant="fade-up"
      >
        <span className="habits-eyebrow">DAILY HABITS</span>

        <h2 id="daily-habits-heading">
          Small Daily Habits, Big Environmental Impact
        </h2>

        <p>
          Small actions every day can create a cleaner, greener
          and more sustainable future.
        </p>
      </ScrollReveal>

      <div className="habits-workspace">

        {/* Growing Plant & Progress Sanctuary */}
        <ScrollReveal
          className="garden-panel"
          variant="fade-up"
          delay={0.05}
        >
          <div className="garden-panel-header">
            <span className="garden-badge">
              <Sprout size={15} aria-hidden="true" />
              Today&apos;s Eco Garden
            </span>

            <span className="garden-date">
              {today}
            </span>
          </div>

          <div className="garden-plant-stage">
            <GrowingPlantVisual
              stageLevel={plantStage.level}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>

          <div className="garden-status">
            <div className="garden-status-row">
              <h3>{plantStage.name}</h3>

              <span className="garden-percentage">
                {progressPercent}%
              </span>
            </div>

            <p className="garden-stage-message">
              {plantStage.message}
            </p>

            <div
              className="garden-progress-track"
              role="progressbar"
              aria-label="Daily habits completion progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
            >
              <motion.div
                className="garden-progress-fill"
                initial={false}
                animate={{
                  width: `${progressPercent}%`,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              />
            </div>

            <div className="garden-footer-meta">
              <span className="garden-count">
                <strong>{completedCount}</strong> of{' '}
                <strong>{totalCount}</strong> habits completed
              </span>

              {completedCount > 0 && (
                <button
                  type="button"
                  className="garden-reset-btn"
                  onClick={resetToday}
                  aria-label="Reset today's completed habits"
                >
                  <RotateCcw
                    size={14}
                    aria-hidden="true"
                  />
                  Reset today
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Habit Cards Grid */}
        <StaggerReveal
          className="habits-grid"
          stagger={0.07}
          delayChildren={0.08}
        >
          {DAILY_HABITS.map(
            ({ id, title, description, tag, Icon }) => {
              const isCompleted = completedIds.includes(id);

              return (
                <StaggerItem
                  key={id}
                  className="habit-slot"
                  distance={18}
                >
                  <button
                    type="button"
                    className={`habit-card ${
                      isCompleted
                        ? 'habit-card--completed'
                        : ''
                    }`}
                    onClick={() => toggleHabit(id)}
                    aria-pressed={isCompleted}
                    aria-label={`${title} — ${
                      isCompleted
                        ? 'Completed, click to mark incomplete'
                        : 'Not completed, click to mark complete'
                    }`}
                  >
                    <div className="habit-card-top">
                      <div
                        className="habit-icon"
                        aria-hidden="true"
                      >
                        <Icon
                          size={23}
                          strokeWidth={2}
                        />
                      </div>

                      <div className="habit-status-group">
                        <span className="habit-tag">
                          {tag}
                        </span>

                        <span
                          className={`habit-check ${
                            isCompleted
                              ? 'habit-check--active'
                              : ''
                          }`}
                          aria-hidden="true"
                        >
                          {isCompleted && (
                            <Check
                              size={14}
                              strokeWidth={3}
                            />
                          )}
                        </span>
                      </div>
                    </div>

                    <h3>{title}</h3>

                    <p>{description}</p>

                    <span className="habit-state-label">
                      {isCompleted
                        ? 'Completed today'
                        : 'Tap to complete'}
                    </span>
                  </button>
                </StaggerItem>
              );
            }
          )}
        </StaggerReveal>

      </div>
    </section>
  );
};

export default DailyHabits;
