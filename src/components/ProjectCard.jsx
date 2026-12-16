import { useEffect, useRef } from 'react';
import { setupPerspectiveTilt } from '../animations/abilityCardAnim';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowUpRightIcon } from './Icons';
import './ProjectCard.css';

export function ProjectCard({ project, onInspect, onNavigate }) {
  const cardRef = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!canHover || reducedMotion || !cardRef.current) return undefined;
    return setupPerspectiveTilt(cardRef.current, {
      maxTilt: 8,
      maxRoll: 0.8,
      hoverScale: 1.015
    });
  }, [canHover, reducedMotion]);

  const handleDemoClick = (e) => {
    if (project.demo?.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(project.demo);
    }
  };

  return (
    <article
      ref={cardRef}
      className="project-card"
      style={{ '--project-accent': project.accent }}
      data-reveal
      data-cursor-label="VIEW"
    >
      <div>
        <div className="project-card__media" data-image-reveal>
          <svg
            className="project-card__media-svg"
            data-image-inner
            viewBox="0 0 480 240"
            fill="none"
            aria-hidden="true"
          >
            <rect width="480" height="240" fill="#090b13" />
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              <path d="M0 60H480M0 120H480M0 180H480M120 0V240M240 0V240M360 0V240" />
            </g>
            <circle cx="380" cy="70" r="95" fill={project.accent} fillOpacity="0.15" />
            <path
              d="M36 175 L125 128 L210 148 L305 82 L440 105"
              stroke={project.accent}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="125" cy="128" r="5" fill={project.accent} />
            <circle cx="305" cy="82" r="6" fill="#ffffff" />
            <rect
              x="28"
              y="26"
              width="138"
              height="26"
              rx="13"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="44"
              y="43"
              fill="#a8adbd"
              fontFamily="monospace"
              fontSize="11"
            >
              {project.category.toUpperCase()}
            </text>
          </svg>

          <div className="project-card__media-overlay" aria-hidden="true">
            <span className="project-card__media-arch">
              SYSTEM PREVIEW // {project.stack.slice(0, 3).join(' · ')}
            </span>
          </div>
        </div>

        <div className="project-card__top">
          <span className="project-card__cat">{project.category}</span>
          <span className="project-card__year">{project.year}</span>
        </div>

        <h3 className="display-h3 project-card__title">{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>

        <div className="project-card__metrics">
          {project.metrics.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="project-card__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="project-card__chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <button
            type="button"
            className="project-card__inspect"
            onClick={() => onInspect(project)}
          >
            <span>Architecture Deep Dive</span>
            <ArrowUpRightIcon size={16} />
          </button>

          <div className="project-card__links">
            {project.demo && (
              <a
                href={project.demo}
                onClick={handleDemoClick}
                className="project-card__ext"
              >
                <span>Live Lab</span>
                <ArrowUpRightIcon size={14} />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-card__ext"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
