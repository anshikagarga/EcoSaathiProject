import './FloatingLeaves.css';

const LEAF_PRESETS = [
  { id: 'leaf-1', x: '6%', y: '14%', size: 28, rotate: -18, duration: '11s', delay: '0s' },
  { id: 'leaf-2', x: '88%', y: '18%', size: 34, rotate: 24, duration: '13s', delay: '1.5s' },
  { id: 'leaf-3', x: '14%', y: '74%', size: 24, rotate: 35, duration: '12s', delay: '3s' },
  { id: 'leaf-4', x: '82%', y: '72%', size: 30, rotate: -32, duration: '14s', delay: '2s' },
  { id: 'leaf-5', x: '48%', y: '10%', size: 22, rotate: 12, duration: '10.5s', delay: '4s' },
];

/**
 * Decorative floating SVG botanical leaves for ambient nature atmosphere.
 * Pure CSS transform/opacity animations; automatically pauses under reduced motion.
 */
const FloatingLeaves = ({
  variant = 'light',
  density = 'balanced',
  className = '',
}) => {
  const leaves = density === 'minimal' ? LEAF_PRESETS.slice(0, 3) : LEAF_PRESETS;

  return (
    <div
      className={`floating-leaves floating-leaves--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      {leaves.map((leaf) => (
        <svg
          key={leaf.id}
          className="floating-leaf"
          viewBox="0 0 32 32"
          width={leaf.size}
          height={leaf.size}
          style={{
            left: leaf.x,
            top: leaf.y,
            '--leaf-rotate': `${leaf.rotate}deg`,
            '--leaf-duration': leaf.duration,
            '--leaf-delay': leaf.delay,
          }}
        >
          <path
            d="M27 5C16.5 5.2 8.2 11.4 6 22.5c-.2 1.1.7 2 1.8 1.8C19 22.1 25.8 14.8 27 5Z"
            fill="currentColor"
          />
          <path
            d="M6.5 24.5C11.5 19.5 17.5 14 24.5 8"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ))}
    </div>
  );
};

export default FloatingLeaves;

