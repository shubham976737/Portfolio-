import { lazy, Suspense, useEffect, useRef } from 'react';
import { createHeroTimeline, setupHeroMouseEffects } from '../animations/heroAnim';
import { useGsapContext } from '../hooks/useGsapContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';
import { MagneticButton } from '../components/MagneticButton';
import './Hero.css';

const WebGLBackdrop = lazy(() => import('../components/WebGLBackdrop'));

export function Hero({ ready, onNavigate }) {
  const heroRef = useRef(null);
  const orbRef = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  useGsapContext(
    (scope) => {
      if (!ready) return;
      createHeroTimeline(scope, reducedMotion);
    },
    heroRef,
    [ready, reducedMotion]
  );

  useEffect(() => {
    if (!canHover || reducedMotion || !heroRef.current) return undefined;
    return setupHeroMouseEffects(heroRef.current, orbRef.current);
  }, [canHover, reducedMotion]);

  const { hero, brand } = PORTFOLIO_DATA;

  return (
    <section id="hero" ref={heroRef} className="hero">
      {!reducedMotion && (
        <div data-hero-parallax="-0.22" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <Suspense fallback={null}>
            <WebGLBackdrop active={ready} />
          </Suspense>
        </div>
      )}

      <div ref={orbRef} className="hero__orb" aria-hidden="true" />

      <div className="container hero__content" data-hero-parallax="0.16">
        <div className="hero__status" data-hero-fade>
          <span className="hero__status-dot" aria-hidden="true" />
          <span className="text-mono" style={{ color: 'var(--text-primary)' }}>
            {brand.name} · {brand.availability}
          </span>
        </div>

        <h1 className="display-hero hero__headline">
          <span className="split-line-mask">
            <span className="split-word" data-hero-word>
              {hero.headlineLine1}
            </span>
          </span>{' '}
          <span className="split-line-mask">
            <span className="split-word text-gradient" data-hero-word>
              {hero.headlineLine2}
            </span>
          </span>{' '}
          <span className="split-line-mask">
            <span className="split-word" data-hero-word>
              {hero.headlineLine3}
            </span>
          </span>
        </h1>

        <span className="hero__accent-line" data-hero-accent-line aria-hidden="true" />

        <div className="hero__roles" data-hero-fade>
          {brand.roles.map((role) => (
            <span key={role} className="hero__role-pill">
              {role}
            </span>
          ))}
        </div>

        <p className="text-lead hero__subtitle" data-hero-fade>
          {hero.subtitle}
        </p>

        <div className="hero__ctas" data-hero-fade>
          <MagneticButton
            variant="primary"
            onClick={() => onNavigate(hero.primaryCta.target)}
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowUpRightIcon size={17} />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            onClick={() => onNavigate(hero.secondaryCta.target)}
          >
            <span>{hero.secondaryCta.label}</span>
          </MagneticButton>
        </div>

        <div className="hero__metrics">
          {hero.metrics.map((m) => (
            <div key={m.label} data-hero-metric>
              <div className="hero__metric-val">{m.value}</div>
              <div className="hero__metric-lbl">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
