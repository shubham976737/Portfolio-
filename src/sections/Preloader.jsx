import { useEffect, useRef } from 'react';
import { runPreloaderTimeline } from '../animations/preloaderAnim';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Preloader.css';

export function Preloader({ onRevealStart, onFinish }) {
  const overlayRef = useRef(null);
  const topCurtainRef = useRef(null);
  const bottomCurtainRef = useRef(null);
  const centerRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const brandRef = useRef(null);
  const stageRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      onRevealStart?.();
      onFinish();
      return undefined;
    }

    let revealed = false;
    let completed = false;

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      onRevealStart?.();
    };

    const finishOnce = () => {
      triggerReveal();
      if (completed) return;
      completed = true;
      onFinish();
    };

    const failsafe = window.setTimeout(finishOnce, 2900);

    const tl = runPreloaderTimeline({
      overlayEl: overlayRef.current,
      topCurtainEl: topCurtainRef.current,
      bottomCurtainEl: bottomCurtainRef.current,
      centerEl: centerRef.current,
      counterEl: counterRef.current,
      barEl: barRef.current,
      brandEl: brandRef.current,
      stageEl: stageRef.current,
      onRevealStart: triggerReveal,
      onComplete: finishOnce
    });

    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, [onFinish, onRevealStart, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Shubham Boraste portfolio"
    >
      <div ref={topCurtainRef} className="preloader__curtain preloader__curtain--top" aria-hidden="true" />
      <div ref={bottomCurtainRef} className="preloader__curtain preloader__curtain--bottom" aria-hidden="true" />

      <div className="preloader__top text-mono">
        <span>SB // SYSTEM BOOT</span>
        <span>NASHIK · AI &amp; DS</span>
      </div>

      <div ref={centerRef} className="preloader__center">
        <p ref={brandRef} className="preloader__brand">
          Shubham Boraste
        </p>
        <div ref={counterRef} className="preloader__counter">
          00%
        </div>
        <div className="preloader__progress-wrap" aria-hidden="true">
          <div ref={barRef} className="preloader__progress-bar" />
        </div>
        <span ref={stageRef} className="text-mono preloader__stage">
          INITIALIZING NEURAL CANVAS
        </span>
      </div>

      <div className="preloader__bottom text-mono">
        <span>PORTFOLIO EXPERIENCE</span>
        <span>2026</span>
      </div>
    </div>
  );
}
