import { useRef } from 'react';
import { animateSectionReveals } from '../animations/scrollReveals';
import { useGsapContext } from '../hooks/useGsapContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PORTFOLIO_DATA } from '../utils/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import './About.css';

export function About() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    (scope) => {
      animateSectionReveals(scope, reducedMotion);
    },
    sectionRef,
    [reducedMotion]
  );

  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" ref={sectionRef} className="section">
      <div className="container">
        <SectionHeader index={about.index} title={about.title} />

        <div className="about__grid">
          <div className="about__copy">
            <div className="about__visual-frame" data-image-reveal data-parallax="-18">
              <svg
                className="about__visual-inner"
                data-image-inner
                viewBox="0 0 640 360"
                fill="none"
                role="img"
                aria-label="Abstract neural telemetry and edge hardware topology graphic"
              >
                <defs>
                  <linearGradient id="aboutGrad" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <rect width="640" height="360" fill="#0b0d16" />
                <rect width="640" height="360" fill="url(#aboutGrad)" />
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  <path d="M0 90H640M0 180H640M0 270H640M160 0V360M320 0V360M480 0V360" />
                </g>
                <path
                  d="M40 250 C 140 120, 220 290, 320 170 C 420 50, 500 220, 600 110"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M40 275 C 160 190, 260 110, 360 210 C 450 295, 530 140, 600 165"
                  stroke="#6366f1"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <circle cx="320" cy="170" r="7" fill="#22d3ee" />
                <circle cx="320" cy="170" r="18" stroke="#22d3ee" strokeOpacity="0.35" />
                <circle cx="480" cy="148" r="5" fill="#6366f1" />
                <circle cx="160" cy="196" r="5" fill="#34d399" />
              </svg>
              <span className="about__visual-caption">AI · DATA · IOT · FRONTEND</span>
            </div>

            {about.paragraphs.map((text) => (
              <p key={text} className="about__paragraph" data-reveal>
                {text}
              </p>
            ))}
          </div>

          <div className="about__highlights" data-parallax="14">
            {about.highlights.map((item) => (
              <div key={item.k} className="about__card" data-reveal>
                <span className="text-mono about__card-k">{item.k}</span>
                <p className="about__card-v">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
