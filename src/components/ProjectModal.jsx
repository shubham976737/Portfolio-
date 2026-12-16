import { useEffect, useRef } from 'react';
import { handleFocusTrap } from '../utils/a11y';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import { MagneticButton } from './MagneticButton';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose, onNavigateContact }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      handleFocusTrap(e, modalRef.current);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal__header">
          <div>
            <span className="text-mono" style={{ color: project.accent }}>
              {project.category} · {project.year}
            </span>
            <h3 id="project-modal-title" className="display-h2" style={{ marginTop: '0.45rem' }}>
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="project-modal__block">
          <span className="text-mono project-modal__label">Overview</span>
          <p className="project-modal__text">{project.summary}</p>
        </div>

        <div className="project-modal__block">
          <span className="text-mono project-modal__label">System Architecture</span>
          <p className="project-modal__text">{project.architecture}</p>
        </div>

        <div className="project-card__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="project-card__chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-modal__footer">
          <MagneticButton
            variant="primary"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <span>View Source on GitHub</span>
            <ArrowUpRightIcon size={16} />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            onClick={() => {
              onClose();
              onNavigateContact();
            }}
          >
            <span>Discuss Similar System</span>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
