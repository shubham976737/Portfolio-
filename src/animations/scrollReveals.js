import { gsap } from './gsapSetup';

export function animateSectionReveals(scope, reducedMotion = false) {
  const targets = scope.querySelectorAll('[data-reveal]');
  const imageFrames = scope.querySelectorAll('[data-image-reveal]');
  const parallaxItems = scope.querySelectorAll('[data-parallax]');

  if (reducedMotion) {
    gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform' });
    gsap.set(imageFrames, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    imageFrames.forEach((frame) => {
      const inner = frame.querySelector('[data-image-inner]');
      if (inner) gsap.set(inner, { scale: 1 });
    });
    gsap.set(parallaxItems, { y: 0 });
    return;
  }

  if (targets.length) {
    gsap.fromTo(
      targets,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: scope,
          start: 'top 82%',
          once: true
        }
      }
    );
  }

  // Image / visual frame clip-path & inner scale transition
  imageFrames.forEach((frame) => {
    const inner = frame.querySelector('[data-image-inner]');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: frame,
        start: 'top 85%',
        once: true
      }
    });

    tl.fromTo(
      frame,
      { clipPath: 'inset(10% 0% 10% 0% round 18px)', opacity: 0.35 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 18px)',
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out'
      }
    );

    if (inner) {
      tl.fromTo(
        inner,
        { scale: 1.12 },
        { scale: 1, duration: 1.05, ease: 'power3.out', clearProps: 'transform' },
        '<'
      );
    }
  });

  // Lightweight desktop parallax for subtle depth
  if (parallaxItems.length) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      parallaxItems.forEach((el) => {
        const shift = Number(el.dataset.parallax || -24);
        gsap.fromTo(
          el,
          { y: -shift },
          {
            y: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });
    });
  }
}
