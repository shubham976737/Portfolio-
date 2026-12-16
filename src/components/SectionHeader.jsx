import './SectionHeader.css';

export function SectionHeader({ index, title, subtitle, align = 'left' }) {
  return (
    <header
      className="section-header"
      style={align === 'center' ? { marginInline: 'auto', textAlign: 'center', alignItems: 'center' } : undefined}
    >
      <span className="text-mono section-header__index" data-reveal>
        {index}
      </span>
      <h2 className="display-h2" data-reveal>
        {title}
      </h2>
      {subtitle && (
        <p className="text-lead section-header__subtitle" data-reveal>
          {subtitle}
        </p>
      )}
    </header>
  );
}
