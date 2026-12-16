import { ArrowUpIcon } from '../components/Icons';
import { NAV_LINKS } from '../utils/constants';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import './Footer.css';

export function Footer({ onNavigate }) {
  const { brand } = PORTFOLIO_DATA;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <span className="text-mono" style={{ color: 'var(--accent-secondary)', display: 'block', marginBottom: '0.75rem' }}>
              {brand.location} · {brand.primaryTitle}
            </span>
            <p className="footer__signature">{brand.name}</p>
          </div>

          <button
            type="button"
            className="footer__top-btn"
            onClick={() => onNavigate(0)}
          >
            <ArrowUpIcon size={15} />
            <span>BACK TO TOP</span>
          </button>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {brand.name}. BTech AI &amp; Data Science · SPPU.</span>

          <nav className="footer__links" aria-label="Footer quick links">
            {NAV_LINKS.slice(1, 6).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#${link.id}`);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
