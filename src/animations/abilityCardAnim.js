import { gsap } from './gsapSetup';

export function setupPerspectiveTilt(
  cardEl,
  { maxTilt = 16, maxRoll = 2.5, hoverScale = 1.02 } = {}
) {
  if (!cardEl) return () => {};

  const rotateX = gsap.quickTo(cardEl, 'rotationX', { duration: 0.42, ease: 'power3.out' });
  const rotateY = gsap.quickTo(cardEl, 'rotationY', { duration: 0.42, ease: 'power3.out' });
  const rotateZ = gsap.quickTo(cardEl, 'rotationZ', { duration: 0.45, ease: 'power3.out' });
  const scale = gsap.quickTo(cardEl, 'scale', { duration: 0.35, ease: 'power3.out' });

  const handlePointerMove = (event) => {
    const rect = cardEl.getBoundingClientRect();
    const px = (event.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (event.clientY - rect.top) / Math.max(rect.height, 1);

    const tiltY = (px - 0.5) * maxTilt;
    const tiltX = (0.5 - py) * maxTilt;
    const roll = (px - 0.5) * maxRoll;
    const angle = Math.atan2(py - 0.5, px - 0.5) * (180 / Math.PI) + 90;

    rotateX(tiltX);
    rotateY(tiltY);
    rotateZ(roll);
    scale(hoverScale);

    cardEl.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    cardEl.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    cardEl.style.setProperty('--glare-angle', `${angle.toFixed(1)}deg`);
  };

  const handlePointerLeave = () => {
    rotateX(0);
    rotateY(0);
    rotateZ(0);
    scale(1);
    cardEl.style.setProperty('--mx', '50%');
    cardEl.style.setProperty('--my', '50%');
    cardEl.style.setProperty('--glare-angle', '135deg');
  };

  cardEl.addEventListener('pointermove', handlePointerMove);
  cardEl.addEventListener('pointerleave', handlePointerLeave);

  return () => {
    cardEl.removeEventListener('pointermove', handlePointerMove);
    cardEl.removeEventListener('pointerleave', handlePointerLeave);
  };
}

export function setupAbilityCardTilt(cardEl) {
  return setupPerspectiveTilt(cardEl, { maxTilt: 20, maxRoll: 3, hoverScale: 1.025 });
}
