import { useEffect, useRef, useState } from 'react';
import { setupAbilityCardTilt } from '../animations/abilityCardAnim';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FlipIcon } from './Icons';
import './AbilityCard3D.css';

export function AbilityCard3D({ card }) {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!canHover || reducedMotion || !cardRef.current) return undefined;
    return setupAbilityCardTilt(cardRef.current);
  }, [canHover, reducedMotion]);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div className="ability-card-wrap" data-reveal>
      <div
        ref={cardRef}
        className={`ability-card ${flipped ? 'ability-card--flipped' : ''}`}
        data-cursor-label="3D TILT · FLIP"
        onClick={toggleFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
          }
        }}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${card.name} 3D developer card. Activate to flip between stats and technical skills.`}
      >
        <div className="ability-card__flipper">
          {/* Front Face */}
          <div className="ability-card__face" aria-hidden={flipped}>
            <div>
              <div className="ability-card__top ability-card__layer-top">
                <span className="ability-card__serial">{card.serial}</span>
                <span className="ability-card__tier">{card.tier}</span>
              </div>

              <div className="ability-card__identity">
                <div className="ability-card__emblem">{card.avatarInitials}</div>
                <div>
                  <h3 className="display-h3">{card.name}</h3>
                  <p className="ability-card__archetype">{card.archetype}</p>
                </div>
              </div>

              <div className="ability-card__stats">
                {card.stats.map((stat) => (
                  <div key={stat.label} className="ability-card__stat-row">
                    <div className="ability-card__stat-meta">
                      <span>{stat.label}</span>
                      <span>{stat.tag}</span>
                    </div>
                    <div className="ability-card__bar">
                      <div
                        className="ability-card__bar-fill"
                        style={{ width: `${stat.fill}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ability-card__footer">
              <span className="ability-card__pulse" aria-hidden="true" />
              <span>{card.footerNote}</span>
            </div>
          </div>

          {/* Back Face */}
          <div className="ability-card__face ability-card__face--back" aria-hidden={!flipped}>
            <div className="ability-card__layer-mid">
              <div className="ability-card__top">
                <span className="ability-card__serial">ARCHITECTURE &amp; STACK</span>
                <span className="ability-card__tier">VERIFIED</span>
              </div>

              <div className="ability-card__traits">
                {card.backTraits.map((trait) => (
                  <div key={trait.title} className="ability-card__trait">
                    <h4>{trait.title}</h4>
                    <p>{trait.detail}</p>
                  </div>
                ))}
              </div>

              {card.backSkills && (
                <div>
                  <span className="ability-card__serial">CORE TECHNICAL SKILLS</span>
                  <div className="ability-card__back-skills">
                    {card.backSkills.map((skill) => (
                      <span key={skill} className="ability-card__skill-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="ability-card__footer">
              <span className="ability-card__pulse" aria-hidden="true" />
              <span>CLICK CARD OR BUTTON TO RETURN</span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="ability-card__flip-btn"
        onClick={toggleFlip}
        aria-pressed={flipped}
      >
        <FlipIcon size={15} />
        <span>{flipped ? 'Show Front Stats' : 'Flip Card for Skills & Traits'}</span>
      </button>
    </div>
  );
}
