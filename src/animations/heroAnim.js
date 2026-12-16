import { gsap } from './gsapSetup';

export function createHeroTimeline(scope, reducedMotion = false) {
  const words = scope.querySelectorAll('[data-hero-word]');
  const fadeItems = scope.querySelectorAll('[data-hero-fade]');
  const metricItems = scope.querySelectorAll('[data-hero-metric]');
  const accentLine = scope.querySelector('[data-hero-accent-line]');
  const parallaxLayers = scope.querySelectorAll('[data-hero-parallax]');

  if (reducedMotion) {
    gsap.set([words, fadeItems, metricItems], { opacity: 1, y: 0, yPercent: 0, scale: 1 });
    if (accentLine) gsap.set(accentLine, { scaleX: 1 });
    return null;
  }

  const tl = gsap.timeline({ delay: 0.06 });

  tl.fromTo(
    words,
    { yPercent: 115, opacity: 0, rotateX: -18 },
    {
      yPercent: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.92,
      stagger: 0.09,
      ease: 'power4.out'
    }
  )
    .fromTo(
      accentLine,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.7, ease: 'power3.inOut' },
      '-=0.55'
    )
    .fromTo(
      fadeItems,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.72, stagger: 0.09, ease: 'power3.out' },
      '-=0.45'
    )
    .fromTo(
      metricItems,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.58, stagger: 0.08, ease: 'power3.out' },
      '-=0.4'
    );

  // Subtle scroll parallax across hero depth layers on tablet/desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.heroParallax || 0.2);
      gsap.to(layer, {
        y: () => speed * 140,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  });

  return tl;
}

export function setupHeroMouseEffects(heroEl, orbEl) {
  if (!heroEl) return () => {};

  const orbX = orbEl ? gsap.quickTo(orbEl, 'x', { duration: 0.65, ease: 'power3.out' }) : null;
  const orbY = orbEl ? gsap.quickTo(orbEl, 'y', { duration: 0.65, ease: 'power3.out' }) : null;

  const onMove = (event) => {
    const rect = heroEl.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1);

    heroEl.style.setProperty('--hero-mx', `${(nx * 100).toFixed(1)}%`);
    heroEl.style.setProperty('--hero-my', `${(ny * 100).toFixed(1)}%`);

    if (orbX && orbY) {
      orbX((nx - 0.5) * 44);
      orbY((ny - 0.5) * 32);
    }
  };

  const onLeave = () => {
    heroEl.style.setProperty('--hero-mx', '65%');
    heroEl.style.setProperty('--hero-my', '35%');
    if (orbX && orbY) {
      orbX(0);
      orbY(0);
    }
  };

  heroEl.addEventListener('pointermove', onMove, { passive: true });
  heroEl.addEventListener('pointerleave', onLeave);

  return () => {
    heroEl.removeEventListener('pointermove', onMove);
    heroEl.removeEventListener('pointerleave', onLeave);
  };
}
