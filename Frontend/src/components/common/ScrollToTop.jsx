import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores scroll to top on route changes while preserving hash anchor navigation
 * (e.g. #our-mission, #how-it-works, #habits, #community).
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = hash.slice(1);
    const frameId = window.requestAnimationFrame(() => {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const prefersReducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        targetElement.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

