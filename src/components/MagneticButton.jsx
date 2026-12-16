import { useRef } from 'react';
import { gsap } from '../animations/gsapSetup';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './MagneticButton.css';

export function MagneticButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  target,
  rel,
  ariaLabel
}) {
  const btnRef = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  const handlePointerMove = (e) => {
    if (!canHover || reducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
    const mx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const my = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    btnRef.current.style.setProperty('--btn-mx', `${mx.toFixed(1)}%`);
    btnRef.current.style.setProperty('--btn-my', `${my.toFixed(1)}%`);
    gsap.to(btnRef.current, { x, y, duration: 0.35, ease: 'power3.out' });
  };

  const handlePointerLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
  };

  const classes = `magnetic-btn magnetic-btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span className="magnetic-btn__inner">{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="magnetic-btn__inner">{children}</span>
    </button>
  );
}
