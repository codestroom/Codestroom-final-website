import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import HubIcon from '../services/hub/HubIcon';
import DineMoments from './DineMoments';
import { DINE } from '../../data/dinestroom';
import '../../styles/dinestroom.css';

/* Home / restaurants page: launch teaser for Dinestroom Vision.
   One idea, shown not told: camera sees → Dinestroom alerts → staff act. */

const SIZES = ['Up to 10', '10–25', '25–50', '50+'];
const TRUST = [
  { icon: 'camera', text: 'Uses the CCTV you already have' },
  { icon: 'bell', text: 'Alerts on staff screens & WhatsApp' },
  { icon: 'eye', text: 'No face recognition' },
];

const demoLink = (size) => {
  const msg = `Hi Codestroom team,\n\nI'd like a demo of Dinestroom Vision for my restaurant${size ? ` (${size} tables)` : ''}.`;
  return `/contact?service=dinestroom&message=${encodeURIComponent(msg)}`;
};

export default function DinestroomHook() {
  const [size, setSize] = useState('');

  return (
    <section className="dh" aria-labelledby="dh-title">
      <div className="wrap">
        <Reveal className="dh-head">
          <span className="dine-badge"><i />New · Built by Codestroom for restaurants</span>
          <h2 id="dh-title">
            Your cameras see it. <span>Dinestroom tells your team.</span>
          </h2>
          <p className="dh-lead">
            <strong>{DINE.product}</strong> turns the CCTV you already have into instant alerts:
            a guest waiting, a table to clear, a long queue. Your staff fix it before anyone complains.
          </p>
          <ul className="dh-trust">
            {TRUST.map((t) => (
              <li key={t.text}><span><HubIcon name={t.icon} size={14} /></span>{t.text}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="dh-demo" delay={120}>
          <DineMoments />
        </Reveal>

        <Reveal className="dh-action" delay={180}>
          <div className="dh-picker">
            <p id="dh-size-label">How many tables do you have?</p>
            <div className="dh-sizes" role="radiogroup" aria-labelledby="dh-size-label">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  className={size === s ? 'is-on' : ''}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="dh-ctas">
            <Link to={demoLink(size)} className="btn btn-gradient dh-cta-main">
              {size ? `Book a demo · ${size} tables →` : 'Book a demo →'}
            </Link>
            <Link to={DINE.path} className="dh-more">See everything it does <HubIcon name="arrow" size={15} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
