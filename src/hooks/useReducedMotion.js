import { useEffect, useState } from 'react';
import { getPrefersReducedMotion } from '../utils/a11y';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => getPrefersReducedMotion());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReduced(event.matches);

    setReduced(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
