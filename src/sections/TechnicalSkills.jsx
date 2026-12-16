import { useEffect, useRef } from 'react';
import { createMarqueeLoop } from '../animations/marqueeAnim';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { TechBadge } from '../components/TechBadge';
import './TechnicalSkills.css';

export function TechnicalSkills() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { technicalSkills } = PORTFOLIO_DATA;

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion]
  );

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return undefined;
    tweenRef.current = createMarqueeLoop(trackRef.current, { duration: 28 });
    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
    };
  }, [reducedMotion]);

  const marqueeItems = reducedMotion
    ? technicalSkills.marqueeItems
    : [...technicalSkills.marqueeItems, ...technicalSkills.marqueeItems];

  return (
    <section id="skills" ref={sectionRef} className="section section--tinted">
      <div className="container">
        <SectionHeader
          index={technicalSkills.index}
          title={technicalSkills.title}
          subtitle={technicalSkills.subtitle}
        />

        <div
          className="skills__marquee-shell"
          onMouseEnter={() => tweenRef.current?.pause()}
          onMouseLeave={() => tweenRef.current?.play()}
        >
          <div
            ref={trackRef}
            className={`skills__marquee-track ${reducedMotion ? 'skills__marquee-track--static' : ''}`}
          >
            {marqueeItems.map((item, idx) => (
              <TechBadge key={`${item}-${idx}`} label={item} />
            ))}
          </div>
        </div>

        <div className="skills__groups">
          {technicalSkills.groups.map((group) => (
            <div key={group.id} className="skills__group-card" data-reveal>
              <span className="text-mono skills__group-title">{group.label}</span>
              <div className="skills__badge-wrap">
                {group.items.map((skill) => (
                  <TechBadge key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
