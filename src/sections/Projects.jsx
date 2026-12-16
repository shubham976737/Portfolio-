import { useRef, useState } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeader } from '../components/SectionHeader';
import './Projects.css';

export function Projects({ onInspectProject, onNavigate }) {
  const sectionRef = useRef(null);
  const [category, setCategory] = useState('All');
  const reducedMotion = useReducedMotion();

  const { projects } = PORTFOLIO_DATA;
  const filtered =
    category === 'All'
      ? projects.items
      : projects.items.filter((p) => p.category === category);

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion, category]
  );

  return (
    <section id="projects" ref={sectionRef} className="section">
      <div className="container">
        <SectionHeader
          index={projects.index}
          title={projects.title}
          subtitle={projects.subtitle}
        />

        <div className="projects__filters" role="group" aria-label="Filter projects by category">
          {projects.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`projects__filter-btn ${category === cat ? 'projects__filter-btn--active' : ''}`}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={onInspectProject}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
