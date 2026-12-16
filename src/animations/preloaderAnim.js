import { gsap } from './gsapSetup';

const BOOT_STAGES = [
  'INITIALIZING NEURAL CANVAS',
  'CALIBRATING MOTION ENGINE',
  'SYNCING TELEMETRY LAYER',
  'READY FOR LAUNCH'
];

export function runPreloaderTimeline({
  overlayEl,
  topCurtainEl,
  bottomCurtainEl,
  centerEl,
  counterEl,
  barEl,
  brandEl,
  stageEl,
  onRevealStart,
  onComplete
}) {
  const progress = { value: 0 };

  const tl = gsap.timeline({
    onComplete: () => {
      onComplete?.();
    }
  });

  tl.fromTo(
    brandEl,
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
  )
    .to(
      progress,
      {
        value: 100,
        duration: 1.35,
        ease: 'power2.inOut',
        onUpdate: () => {
          const rounded = Math.round(progress.value);
          if (counterEl) {
            counterEl.textContent = `${String(rounded).padStart(2, '0')}%`;
          }
          if (barEl) {
            barEl.style.transform = `scaleX(${progress.value / 100})`;
          }
          if (stageEl) {
            const idx = Math.min(
              BOOT_STAGES.length - 1,
              Math.floor((rounded / 100) * BOOT_STAGES.length)
            );
            stageEl.textContent = BOOT_STAGES[idx];
          }
        }
      },
      '-=0.15'
    )
    .to(
      centerEl,
      {
        y: -26,
        opacity: 0,
        scale: 0.96,
        duration: 0.38,
        ease: 'power2.in'
      },
      '+=0.08'
    )
    .call(() => {
      onRevealStart?.();
    })
    .to(
      topCurtainEl,
      {
        yPercent: -100,
        duration: 0.72,
        ease: 'power4.inOut'
      },
      '<0.05'
    )
    .to(
      bottomCurtainEl,
      {
        yPercent: 100,
        duration: 0.72,
        ease: 'power4.inOut'
      },
      '<'
    )
    .set(overlayEl, { display: 'none' });

  return tl;
}
