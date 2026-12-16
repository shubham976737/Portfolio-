import { useRef } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { AbilityCard3D } from '../components/AbilityCard3D';
import { SectionHeader } from '../components/SectionHeader';
import './AbilityCardSection.css';

export function AbilityCardSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion]
  );

  const { abilityCard } = PORTFOLIO_DATA;

  return (
    <section id="ability-card" ref={sectionRef} className="section section--tinted">
      <div className="container ability-section__grid">
        <div>
          <SectionHeader
            index={abilityCard.index}
            title={abilityCard.title}
            subtitle={abilityCard.subtitle}
          />

          <div className="ability-section__points">
            <div className="ability-section__point" data-reveal>
              <h3>AI, ML &amp; Data Science</h3>
              <p>
                Structured data preprocessing, classification modeling, and Python-based problem solving.
              </p>
            </div>
            <div className="ability-section__point" data-reveal>
              <h3>IoT &amp; Frontend Systems</h3>
              <p>
                Sensor-based health monitoring and responsive, interactive web platforms built for real users.
              </p>
            </div>
          </div>
        </div>

        <AbilityCard3D card={abilityCard.card} />
      </div>
    </section>
  );
}
