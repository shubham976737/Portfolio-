import { useEffect, useRef, useState } from 'react';
import { gsap } from '../animations/gsapSetup';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { handleFocusTrap } from '../utils/a11y';
import { NAV_LINKS } from '../utils/constants';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { CloseIcon } from '../components/Icons';
import './Navbar.css';

export function Navbar({ isOpen, activeSection, onOpenChange, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeBtnRef.current?.focus();

    if (!reducedMotion && overlayRef.current) {
      const items = overlayRef.current.querySelectorAll('[data-nav-item]');
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out', delay: 0.08 }
      );
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
        menuTriggerRef.current?.focus();
        return;
      }
      handleFocusTrap(e, overlayRef.current);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpenChange, reducedMotion]);

  const handleLinkClick = (id) => {
    onOpenChange(false);
    onNavigate(`#${id}`);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#hero"
            className="navbar__brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#hero');
            }}
          >
            <span className="navbar__monogram">{PORTFOLIO_DATA.brand.monogram}</span>
            <span>{PORTFOLIO_DATA.brand.name}</span>
          </a>

          <nav className="navbar__desktop-links" aria-label="Primary navigation">
            {NAV_LINKS.slice(1, 7).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#${item.id}`);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              ref={menuTriggerRef}
              type="button"
              className="navbar__menu-btn"
              onClick={() => onOpenChange(true)}
              aria-expanded={isOpen}
              aria-controls="fullscreen-nav"
            >
              <span className="navbar__menu-dots" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div
          id="fullscreen-nav"
          ref={overlayRef}
          className="fs-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen navigation"
        >
          <div className="container fs-nav__top">
            <span className="text-mono" style={{ color: 'var(--accent-secondary)' }}>
              {PORTFOLIO_DATA.brand.name} // NAVIGATION
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className="fs-nav__close"
              onClick={() => {
                onOpenChange(false);
                menuTriggerRef.current?.focus();
              }}
            >
              <CloseIcon size={16} />
              <span>CLOSE</span>
            </button>
          </div>

          <div className="container fs-nav__grid">
            <nav aria-label="Full screen sections">
              <ul className="fs-nav__list">
                {NAV_LINKS.map((item) => (
                  <li key={item.id} data-nav-item>
                    <button
                      type="button"
                      className={`fs-nav__item-btn ${activeSection === item.id ? 'fs-nav__item-btn--active' : ''}`}
                      onClick={() => handleLinkClick(item.id)}
                    >
                      <span className="fs-nav__item-idx">{item.index}</span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <aside className="fs-nav__aside" data-nav-item>
              <div>
                <span className="text-mono" style={{ color: 'var(--text-muted)' }}>
                  DISCIPLINES
                </span>
                <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {PORTFOLIO_DATA.brand.roles.join(' · ')}
                </p>
              </div>

              <div>
                <span className="text-mono" style={{ color: 'var(--text-muted)' }}>
                  EDUCATION &amp; LOCATION
                </span>
                <p style={{ marginTop: '0.45rem', fontWeight: 600 }}>
                  {PORTFOLIO_DATA.brand.primaryTitle} (2028)
                </p>
                <p style={{ marginTop: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  {PORTFOLIO_DATA.brand.location}
                </p>
              </div>

              <div>
                <span className="text-mono" style={{ color: 'var(--text-muted)' }}>
                  PROFILES
                </span>
                <div className="fs-nav__socials" style={{ marginTop: '0.65rem' }}>
                  {PORTFOLIO_DATA.brand.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="fs-nav__social-pill"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="container text-mono" style={{ color: 'var(--text-muted)' }}>
            <span>{PORTFOLIO_DATA.brand.availability}</span>
          </div>
        </div>
      )}
    </>
  );
}
