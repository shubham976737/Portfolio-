import { useEffect, useRef, useState } from 'react';
import { playDoorClose, playDoorOpen } from '../animations/skillDoorsAnim';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { ArrowUpRightIcon } from './Icons';
import './SkillDoorCard.css';

export function SkillDoorCard({ door, onInspectProject }) {
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const suppressHoverRef = useRef(false);

  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const frontCoverRef = useRef(null);
  const interiorRef = useRef(null);
  const activeTlRef = useRef(null);

  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  const isOpen = pinnedOpen || (canHover && hovered);
  const linkedProject = PORTFOLIO_DATA.projects.items.find(
    (p) => p.id === door.featuredProjectId
  );

  useEffect(() => {
    const interiorItems = interiorRef.current
      ? interiorRef.current.querySelectorAll('[data-door-stagger]')
      : [];

    activeTlRef.current?.kill();

    if (isOpen) {
      activeTlRef.current = playDoorOpen(
        {
          leftPanel: leftPanelRef.current,
          rightPanel: rightPanelRef.current,
          frontCover: frontCoverRef.current,
          interiorItems
        },
        reducedMotion
      );
    } else {
      activeTlRef.current = playDoorClose(
        {
          leftPanel: leftPanelRef.current,
          rightPanel: rightPanelRef.current,
          frontCover: frontCoverRef.current
        },
        reducedMotion
      );
    }

    return () => {
      activeTlRef.current?.kill();
    };
  }, [isOpen, reducedMotion]);

  const handleCloseDoor = () => {
    setPinnedOpen(false);
    setHovered(false);
    suppressHoverRef.current = true;
  };

  return (
    <article
      className={`door-card door-card--${door.variant || 'vault'} ${isOpen ? 'door-card--open' : ''}`}
      style={{ '--door-accent': door.accent }}
      data-reveal
      data-cursor-label={isOpen ? 'OPENED' : 'OPEN DOOR'}
      onPointerEnter={() => {
        if (canHover && !suppressHoverRef.current) setHovered(true);
      }}
      onPointerLeave={() => {
        suppressHoverRef.current = false;
        if (canHover) setHovered(false);
      }}
    >
      {/* Interior content revealed behind the 3D doors */}
      <div ref={interiorRef} className="door-card__interior" id={`door-panel-${door.id}`}>
        <div>
          <div className="door-card__header" data-door-stagger>
            <span className="text-mono door-card__tag">{door.tag}</span>
            <button
              type="button"
              className="door-card__close-btn"
              onClick={pinnedOpen ? handleCloseDoor : () => setPinnedOpen(true)}
              aria-expanded={isOpen}
              aria-controls={`door-panel-${door.id}`}
            >
              {pinnedOpen ? 'Close Door' : 'Pin Open'}
            </button>
          </div>

          <h3
            className="display-h3"
            style={{ marginTop: '0.55rem', marginBottom: '0.75rem' }}
            data-door-stagger
          >
            {door.title}
          </h3>

          <ul className="door-card__list" data-door-stagger>
            {door.capabilities.map((cap) => (
              <li key={cap}>{cap}</li>
            ))}
          </ul>
        </div>

        {linkedProject && (
          <div className="door-card__project-preview" data-door-stagger>
            <div className="door-card__preview-meta">
              <span className="door-card__preview-label">Featured Build</span>
              <span className="door-card__preview-title">{linkedProject.title}</span>
            </div>
            <button
              type="button"
              className="door-card__preview-btn"
              onClick={() => onInspectProject?.(linkedProject)}
            >
              <span>Preview</span>
              <ArrowUpRightIcon size={13} />
            </button>
          </div>
        )}

        <div className="door-card__stack" data-door-stagger>
          {door.stack.map((tech) => (
            <span key={tech} className="door-card__chip">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Twin 3D Architectural Hinged Doors */}
      <div className="door-card__doors" aria-hidden="true">
        <div ref={leftPanelRef} className="door-card__panel door-card__panel--left" />
        <div ref={rightPanelRef} className="door-card__panel door-card__panel--right" />
      </div>

      {/* Accessible Interactive Door Trigger */}
      <button
        ref={frontCoverRef}
        type="button"
        className="door-card__front"
        onClick={() => setPinnedOpen(true)}
        aria-expanded={isOpen}
        aria-controls={`door-panel-${door.id}`}
      >
        <span className="door-card__seal" aria-hidden="true">
          {door.number}
        </span>

        <div className="door-card__front-top">
          <span className="door-card__num">{door.number} // {door.variant?.toUpperCase()}</span>
          <span className="door-card__hint">{canHover ? 'Hover / Click' : 'Tap to Open'}</span>
        </div>

        <div>
          <h3 className="door-card__front-title">{door.title}</h3>
          <p className="door-card__front-desc">{door.summary}</p>
        </div>
      </button>
    </article>
  );
}
