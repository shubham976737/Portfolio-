import { useRef, useState } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '../components/Icons';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import './Contact.css';

export function Contact({ onNotify }) {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const reducedMotion = useReducedMotion();

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion]
  );

  const { brand, contact } = PORTFOLIO_DATA;

  const handleCopyLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(brand.linkedinUrl);
      setCopied(true);
      onNotify?.('LinkedIn profile URL copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.('LinkedIn profile ready in links below');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formattedMessage = `Hi Shubham,\n\nFrom: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      onNotify?.('Message copied! Connect on LinkedIn to send.');
    } catch {
      onNotify?.('Message validated! Reach out via LinkedIn or GitHub.');
    }
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef} className="section">
      <div className="container">
        <SectionHeader
          index={contact.index}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="contact__grid">
          <div className="contact__info" data-reveal>
            <div className="contact__availability">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>{contact.availabilityBadge}</span>
            </div>

            <div className="contact__email-box">
              <div>
                <span className="text-mono" style={{ color: 'var(--text-muted)', display: 'block' }}>
                  LOCATION &amp; UNIVERSITY
                </span>
                <span className="contact__email-val">
                  {brand.location} · SPPU
                </span>
              </div>
              <button
                type="button"
                className="contact__copy-btn"
                onClick={handleCopyLinkedIn}
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'COPIED' : 'COPY LINKEDIN'}</span>
              </button>
            </div>

            <div className="contact__socials">
              {brand.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-link"
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{soc.label}</div>
                    <div className="text-mono" style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                      {soc.handle}
                    </div>
                  </div>
                  <ArrowUpRightIcon size={16} />
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate data-reveal>
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">
                YOUR NAME
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact__input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">
                EMAIL ADDRESS
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact__input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                MESSAGE OR COLLABORATION NOTE
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact__textarea"
                placeholder="Write a note about AI, Data Science, IoT, or Frontend collaboration..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <MagneticButton type="submit" variant="primary">
                <span>Prepare &amp; Copy Message</span>
                <ArrowUpRightIcon size={17} />
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                href={brand.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>Open LinkedIn</span>
                <ArrowUpRightIcon size={16} />
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
