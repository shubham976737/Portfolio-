import { gsap } from './gsapSetup';

export function animateTimelineSection(scope, reducedMotion = false) {
  const spineFill = scope.querySelector('[data-timeline-spine]');
  const items = scope.querySelectorAll('[data-timeline-item]');

  if (reducedMotion) {
    if (spineFill) gsap.set(spineFill, { scaleY: 1 });
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }

  if (spineFill) {
    gsap.fromTo(
      spineFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: scope.querySelector('[data-timeline-track]'),
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.5
        }
      }
    );
  }

  items.forEach((item) => {
    gsap.fromTo(
      item,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 84%',
          once: true
        }
      }
    );
  });
}
