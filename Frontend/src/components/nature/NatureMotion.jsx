import { useEffect, useRef } from 'react';
import { NATURE_PRESETS } from './naturePresets';
import './NatureMotion.css';

const NatureMotion = ({ preset = 'home', className = '' }) => {
  const containerRef = useRef(null);
  const config = NATURE_PRESETS[preset] || NATURE_PRESETS.home;

  useEffect(() => {
    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        if (containerRef.current) {
          const x = (e.clientX / window.innerWidth - 0.5) * 24;
          const y = (e.clientY / window.innerHeight - 0.5) * 18;
          containerRef.current.style.setProperty('--mouse-x', x.toFixed(1) + 'px');
          containerRef.current.style.setProperty('--mouse-y', y.toFixed(1) + 'px');
        }
        rafId = null;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={('nature-motion nature-motion--' + config.type + ' ' + className).trim()}
      aria-hidden="true"
    >
      {config.sunlight && <div className="nature-sunlight" />}

      {config.trees && (
        <div className="nature-3d-canopy">
          <svg className="nature-tree nature-tree--left" viewBox="0 0 240 320" fill="none">
            <path d="M40 320 C45 220, 60 160, 30 90 C70 120, 85 170, 80 320 Z" fill="rgba(46, 125, 50, 0.14)" />
            <circle cx="55" cy="95" r="58" fill="rgba(76, 175, 80, 0.12)" />
            <circle cx="95" cy="130" r="46" fill="rgba(56, 142, 60, 0.11)" />
            <circle cx="25" cy="145" r="42" fill="rgba(102, 187, 106, 0.12)" />
          </svg>
          <svg className="nature-tree nature-tree--right" viewBox="0 0 240 320" fill="none">
            <path d="M200 320 C195 210, 180 150, 210 85 C170 115, 155 165, 160 320 Z" fill="rgba(46, 125, 50, 0.14)" />
            <circle cx="185" cy="90" r="62" fill="rgba(76, 175, 80, 0.12)" />
            <circle cx="145" cy="135" r="48" fill="rgba(56, 142, 60, 0.11)" />
            <circle cx="210" cy="150" r="44" fill="rgba(102, 187, 106, 0.12)" />
          </svg>
        </div>
      )}

      {config.particles.map((p) => (
        <span
          key={p.id}
          className={'nature-particle nature-depth-' + (p.depth || 1)}
          style={{
            left: p.left,
            top: p.top,
            width: config.type === 'rain' ? '2px' : p.size + 'px',
            height: p.size + 'px',
            '--nm-duration': p.duration,
            '--nm-delay': p.delay,
            '--nm-rotate': (p.rotate || 0) + 'deg',
          }}
        >
          {(config.type === 'leaves' || config.type === 'petals') && (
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
