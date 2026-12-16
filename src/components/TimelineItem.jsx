import './TimelineItem.css';

export function TimelineItem({ item }) {
  return (
    <article className="timeline-item" data-timeline-item>
      <span className="timeline-item__node" aria-hidden="true" />
      <div className="timeline-item__card">
        <div className="timeline-item__meta">
          <span className="timeline-item__badge">{item.type}</span>
          <span className="timeline-item__period">{item.period}</span>
        </div>

        <h3 className="display-h3">{item.role}</h3>
        <p className="timeline-item__org">
          {item.org} · {item.location}
        </p>
        <p className="timeline-item__desc">{item.description}</p>

        <ul className="timeline-item__highlights">
          {item.highlights.map((hl) => (
            <li key={hl}>{hl}</li>
          ))}
        </ul>

        <div className="timeline-item__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="timeline-item__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
