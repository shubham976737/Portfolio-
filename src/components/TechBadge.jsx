import './TechBadge.css';

export function TechBadge({ label }) {
  return (
    <span className="tech-badge">
      <span className="tech-badge__dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
