import { NATURE_PRESETS } from './naturePresets';
import './NatureMotion.css';

const NatureMotion = ({ preset = 'home', className = '' }) => {
  const config = NATURE_PRESETS[preset] || NATURE_PRESETS.home;

  return (
    <div
      className={`nature-motion nature-motion--${config.type} ${className}`.trim()}
      aria-hidden="true"
    >
      {config.sunlight && <div className="nature-sunlight" />}

      {config.particles.map((p, index) => (
        <span
          key={p.id}
          className={`nature-particle ${index >= 3 ? 'nature-particle--desktop-only' : ''}`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--nm-duration': p.duration,
            '--nm-delay': p.delay,
            '--nm-rotate': `${p.rotate || 0}deg`,
          }}
        >
          {config.type === 'leaves' && (
            <svg viewBox="0 0 32 32" width="100%" height="100%">
              <path
                d="M27 5C16.5 5.2 8.2 11.4 6 22.5c-.2 1.1.7 2 1.8 1.8C19 22.1 25.8 14.8 27 5Z"
                fill="currentColor"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
};

export default NatureMotion;
