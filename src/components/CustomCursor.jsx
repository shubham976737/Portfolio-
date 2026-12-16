import { useEffect, useRef, useState } from 'react';
import { gsap } from '../animations/gsapSetup';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('');
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!canHover || reducedMotion || !cursorRef.current) return undefined;

    const el = cursorRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.26, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.26, ease: 'power3.out' });

    const onMove = (e) => {
      el.style.opacity = '1';
      xTo(e.clientX);
      yTo(e.clientY);

      const labeledTarget = e.target.closest('[data-cursor-label]');
      const interactive = e.target.closest('a, button, [data-cursor="expand"]');
      setLabel(labeledTarget ? labeledTarget.getAttribute('data-cursor-label') || '' : '');
      setActive(Boolean(interactive));
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [canHover, reducedMotion]);

  if (!canHover || reducedMotion) return null;

  const classes = [
    'custom-cursor',
    active ? 'custom-cursor--active' : '',
    label ? 'custom-cursor--labeled' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={cursorRef} aria-hidden="true" className={classes}>
      {label && <span className="custom-cursor__label">{label}</span>}
    </div>
  );
}
