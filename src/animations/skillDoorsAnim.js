import { gsap } from './gsapSetup';

export function playDoorOpen(
  { leftPanel, rightPanel, frontCover, interiorItems },
  reducedMotion = false
) {
  if (!leftPanel || !rightPanel || !frontCover) return null;

  gsap.killTweensOf([leftPanel, rightPanel, frontCover, interiorItems]);

  if (reducedMotion) {
    gsap.set([leftPanel, rightPanel], { opacity: 0 });
    gsap.set(frontCover, { opacity: 0, pointerEvents: 'none' });
    gsap.set(interiorItems, { opacity: 1, y: 0 });
    return null;
  }

  const tl = gsap.timeline();

  tl.to(frontCover, {
    opacity: 0,
    scale: 0.96,
    duration: 0.28,
    ease: 'power2.out',
    onStart: () => {
      frontCover.style.pointerEvents = 'none';
    }
  })
    .to(
      leftPanel,
      {
        rotateY: -108,
        duration: 0.72,
        ease: 'power3.inOut'
      },
      '<0.05'
    )
    .to(
      rightPanel,
      {
        rotateY: 108,
        duration: 0.72,
        ease: 'power3.inOut'
      },
      '<'
    )
    .fromTo(
      interiorItems,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power3.out'
      },
      '-=0.38'
    );

  return tl;
}

export function playDoorClose(
  { leftPanel, rightPanel, frontCover },
  reducedMotion = false
) {
  if (!leftPanel || !rightPanel || !frontCover) return null;

  gsap.killTweensOf([leftPanel, rightPanel, frontCover]);

  if (reducedMotion) {
    gsap.set([leftPanel, rightPanel], { opacity: 1, rotateY: 0 });
    gsap.set(frontCover, { opacity: 1, scale: 1, pointerEvents: 'auto' });
    return null;
  }

  const tl = gsap.timeline();

  tl.to([leftPanel, rightPanel], {
    rotateY: 0,
    duration: 0.62,
    ease: 'power3.inOut'
  }).to(
    frontCover,
    {
      opacity: 1,
      scale: 1,
      duration: 0.34,
      ease: 'power2.out',
      onComplete: () => {
        frontCover.style.pointerEvents = 'auto';
      }
    },
    '-=0.28'
  );

  return tl;
}
