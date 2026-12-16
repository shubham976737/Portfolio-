import { useRef, useState } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { animateTimelineSection } from '../animations/timelineAnim';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { TimelineItem } from '../components/TimelineItem';
import './ExperienceEducation.css';

const FILTERS = ['All', 'Education', 'Focus'];

export function ExperienceEducation() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const reducedMotion = useReducedMotion();

  const items =
    filter === 'All'
      ? PORTFOLIO_DATA.timeline.items
      : PORTFOLIO_DATA.timeline.items.filter((item) => item.type === filter);

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
      animateTimelineSection(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion, filter]
  );

  const { timeline } = PORTFOLIO_DATA;

  return (
    <section id="timeline" ref={sectionRef} className="section">
      <div className="container">
        <SectionHeader
          index={timeline.index}
          title={timeline.title}
          subtitle={timeline.subtitle}
        />

        <div className="timeline__filters" role="group" aria-label="Filter timeline entries">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`timeline__filter-btn ${filter === tab ? 'timeline__filter-btn--active' : ''}`}
              onClick={() => setFilter(tab)}
              aria-pressed={filter === tab}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="timeline__track" data-timeline-track>
          <span className="timeline__spine-bg" aria-hidden="true" />
          <span className="timeline__spine-fill" data-timeline-spine aria-hidden="true" />
          {items.map((item) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
