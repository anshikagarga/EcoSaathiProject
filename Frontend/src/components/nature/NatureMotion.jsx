import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './NatureMotion.css';

const NatureMotion = () => {
  const containerRef = useRef(null);
  const { pathname } = useLocation();

  let scene = 'home';
  if (pathname.startsWith('/explore-nature')) scene = 'snow';
  else if (pathname.startsWith('/community')) scene = 'rain';
  else if (pathname.startsWith('/daily-habits')) scene = 'petals';
  else if (pathname.startsWith('/rewards') || pathname.startsWith('/profile')) scene = 'fireflies';

  useEffect(() => {
    const onMove = (e) => {
      if (!containerRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 35;
      const y = (e.clientY / window.innerHeight - 0.5) * 25;
      containerRef.current.style.setProperty('--mx', x.toFixed(1) + 'px');
      containerRef.current.style.setProperty('--my', y.toFixed(1) + 'px');
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const items = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: ((i * 4.2 + 2) % 96) + '%',
    delay: ((i % 8) * 0.45) + 's',
    dur: scene === 'rain' ? (1.1 + (i % 4) * 0.2) + 's' : (5.5 + (i % 5)) + 's',
    size: scene === 'rain' ? 24 : scene === 'snow' ? 11 + (i % 4) * 2 : 24 + (i % 3) * 5,
    depth: (i % 3) + 1
  }));

  return (
    <div ref={containerRef} className={'eco-3d-stage eco-scene-' + scene} aria-hidden="true">
      {/* 3D Swaying Trees on Left & Right */}
      <div className="eco-3d-trees">
        <svg className="eco-tree eco-tree-left" viewBox="0 0 260 360">
          <path d="M45 360 C50 240, 68 170, 35 90 C80 125, 95 180, 90 360 Z" fill="#1b5e20" opacity="0.32" />
          <circle cx="62" cy="100" r="68" fill="#2e7d32" opacity="0.28" />
          <circle cx="108" cy="142" r="52" fill="#43a047" opacity="0.25" />
          <circle cx="28" cy="160" r="48" fill="#66bb6a" opacity="0.28" />
        </svg>
        <svg className="eco-tree eco-tree-right" viewBox="0 0 260 360">
          <path d="M215 360 C210 240, 192 170, 225 90 C180 125, 165 180, 170 360 Z" fill="#1b5e20" opacity="0.32" />
          <circle cx="198" cy="100" r="68" fill="#2e7d32" opacity="0.28" />
          <circle cx="152" cy="142" r="52" fill="#43a047" opacity="0.25" />
          <circle cx="232" cy="160" r="48" fill="#66bb6a" opacity="0.28" />
        </svg>
      </div>

      {/* Falling / Floating 3D Particles */}
      {items.map((p) => (
        <span
          key={p.id}
          className={'eco-drop eco-d-' + p.depth}
          style={{
            left: p.left,
            width: scene === 'rain' ? '2.5px' : p.size + 'px',
            height: p.size + 'px',
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        >
          {(scene === 'home' || scene === 'petals') && (
            <svg viewBox="0 0 32 32" width="100%" height="100%">
              <path d="M27 5C16.5 5.2 8.2 11.4 6 22.5c-.2 1.1.7 2 1.8 1.8C19 22.1 25.8 14.8 27 5Z" fill={scene === 'petals' ? '#81c784' : '#2e7d32'} />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
};

export default NatureMotion;
