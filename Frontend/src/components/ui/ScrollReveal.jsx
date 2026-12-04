import { motion, useReducedMotion } from 'framer-motion';

const NATURAL_EASE = [0.22, 1, 0.36, 1];

const getInitialOffset = (variant, distance) => {
  switch (variant) {
    case 'fade-down':
      return { opacity: 0, y: -distance };
    case 'fade-left':
      return { opacity: 0, x: distance };
    case 'fade-right':
      return { opacity: 0, x: -distance };
    case 'scale':
      return { opacity: 0, scale: 0.94 };
    case 'fade':
      return { opacity: 0 };
    case 'fade-up':
    default:
      return { opacity: 0, y: distance };
  }
};

/**
 * Reusable scroll-triggered reveal wrapper backed by framer-motion.
 * Automatically disables motion when the user prefers reduced motion.
 */
export const ScrollReveal = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.6,
  distance = 24,
  once = true,
  amount = 0.18,
  className = '',
  style,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={getInitialOffset(variant, distance)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: NATURAL_EASE }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Coordinates staggered entrance animations for groups of cards or list items.
 */
export const StaggerReveal = ({
  children,
  stagger = 0.08,
  delayChildren = 0.05,
  once = true,
  amount = 0.15,
  className = '',
  style,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Child item used inside StaggerReveal to inherit coordinated reveal timing.
 */
export const StaggerItem = ({
  children,
  distance = 20,
  duration = 0.55,
  className = '',
  style,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: NATURAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;

