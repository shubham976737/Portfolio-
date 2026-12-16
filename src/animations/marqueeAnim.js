import { gsap } from './gsapSetup';

export function createMarqueeLoop(trackEl, { duration = 26, reversed = false } = {}) {
  if (!trackEl) return null;

  gsap.set(trackEl, { xPercent: reversed ? -50 : 0 });

  const tween = gsap.to(trackEl, {
    xPercent: reversed ? 0 : -50,
    duration,
    ease: 'none',
    repeat: -1
  });

  return tween;
}
