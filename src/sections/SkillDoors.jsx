import { useRef } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { SkillDoorCard } from '../components/SkillDoorCard';
import './SkillDoors.css';

export function SkillDoors({ onInspectProject }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion]
  );

  const { skillDoors } = PORTFOLIO_DATA;

  return (
    <section id="skill-doors" ref={sectionRef} className="section section--tinted">
      <div className="container">
        <SectionHeader
          index={skillDoors.index}
          title={skillDoors.title}
          subtitle={skillDoors.subtitle}
        />

        <div className="skill-doors__grid">
          {skillDoors.doors.map((door) => (
            <SkillDoorCard
              key={door.id}
              door={door}
              onInspectProject={onInspectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
