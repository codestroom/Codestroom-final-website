import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import Reveal from '../components/Reveal';
import HubIcon from '../components/services/hub/HubIcon';
import DineFloor from '../components/dinestroom/DineFloor';
import { DINE, STEPS, FEATURE_GROUPS, FEATURE_COUNT, ROLES, TABLE_STATES } from '../data/dinestroom';
import '../styles/dinestroom.css';

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: DINE.product,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Restaurant operations & video analytics',
  operatingSystem: 'Desktop app, Web',
  description: DINE.pitch,
  url: `https://codestroom.com${DINE.path}`,
  featureList: FEATURE_GROUPS.flatMap((g) => g.items.map((i) => i.name)),
  publisher: { '@id': 'https://codestroom.com/#organization' },
};

const PRIVACY = [
  { icon: 'eye', title: 'No face recognition', text: 'It sees what happened, never who it was.' },
  { icon: 'user', title: 'Blur people in snapshots', text: 'Saved evidence can hide everyone in it.' },
  { icon: 'lock', title: '2-step remote login', text: 'A 6-digit code from a phone app for every remote login.' },
  { icon: 'server', title: 'Runs at your restaurant', text: 'One computer on site; remote access goes through a secure relay.' },
];

export default function DinestroomPage() {
  return (
    <div className="dp">
      <SEOHead
        title="Dinestroom Vision — AI CCTV Analytics for Restaurants | Codestroom"
        description="Dinestroom Vision turns your restaurant's existing CCTV into a live floor plan, waiter alerts, footfall, queue times, kitchen hygiene checks, security alerts and daily reports."
        canonicalPath={DINE.path}
        schemas={[productSchema]}
      />

      {/* ---- hero ---- */}
      <section className="dp-hero">
        <div className="wrap dp-hero-grid">
          <Reveal className="dp-hero-copy" immediate>
            <span className="dine-badge"><i />New from Codestroom</span>
            <p className="dp-product">{DINE.product}</p>
            <h1>Your CCTV, now your <span>sharpest floor manager.</span></h1>
            <p className="dp-lead">{DINE.pitch}</p>
            <p className="dp-runs"><HubIcon name="server" size={16} /> {DINE.runs}</p>
            <div className="dh-ctas">
              <Link to={DINE.demo} className="btn btn-gradient">Book a demo →</Link>
              <a href="#features" className="btn dine-btn-ghost">See all {FEATURE_COUNT} features</a>
            </div>
          </Reveal>
          <Reveal className="dp-hero-screen" variant="right" immediate delay={150}>
            <DineFloor />
          </Reveal>
        </div>
      </section>

      {/* ---- table colours ---- */}
      <section className="dp-colors">
        <div className="wrap">
          <Reveal className="dp-colors-row">
            <p>Every table, one glance:</p>
            {Object.entries(TABLE_STATES).map(([k, s]) => (
              <span key={k} className="dp-color" style={{ '--c': s.color }}><i />{s.label}</span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- how it works ---- */}
      <section className="dp-steps">
        <div className="wrap">
          <Reveal className="dp-head">
            <span className="kicker">How it works</span>
            <h2>No new cameras. <span>Three steps.</span></h2>
          </Reveal>
          <ol className="dp-steps-list">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="dp-step">
                <span className="dp-step-num">0{i + 1}</span>
                <span className="dp-step-icon"><HubIcon name={s.icon} size={22} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- features ---- */}
      <section id="features" className="dp-features">
        <div className="wrap">
          <Reveal className="dp-head">
            <span className="kicker">Everything it does</span>
            <h2>{FEATURE_COUNT} features. <span>Each with a clear output.</span></h2>
            <p>For every feature: what it notices, and what you get.</p>
          </Reveal>

          <div className="dp-feat-layout">
            <nav className="dp-feat-nav" aria-label="Feature groups">
              {FEATURE_GROUPS.map((g) => (
                <a key={g.id} href={`#${g.id}`}>
                  <HubIcon name={g.icon} size={16} /> {g.label}
                  <small>{g.items.length}</small>
                </a>
              ))}
            </nav>

            <div className="dp-feat-groups">
              {FEATURE_GROUPS.map((g) => (
                <Reveal key={g.id} id={g.id} className="dp-group">
                  <h3><span className="dp-group-icon"><HubIcon name={g.icon} size={18} /></span>{g.label}</h3>
                  <ul>
                    {g.items.map((f) => (
                      <li key={f.name} className="dp-feat">
                        <strong>{f.name}</strong>
                        <p>{f.does}</p>
                        <p className="dp-out"><span>Output</span>{f.output}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- privacy & access ---- */}
      <section className="dp-privacy">
        <div className="wrap">
          <Reveal className="dp-head dp-head--light">
            <span className="kicker">Privacy & safety</span>
            <h2>Shows what happened. <span>Not who.</span></h2>
          </Reveal>
          <div className="dp-privacy-grid">
            {PRIVACY.map((p, i) => (
              <Reveal key={p.title} className="dp-privacy-card" delay={i * 80}>
                <HubIcon name={p.icon} size={22} />
                <strong>{p.title}</strong>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="dp-roles">
            <h3>Everyone sees only what they need</h3>
            <div className="dp-roles-grid">
              {ROLES.map((r) => (
                <div key={r.role} className="dp-role">
                  <span><HubIcon name={r.icon} size={16} /></span>
                  <strong>{r.role}</strong>
                  <p>{r.sees}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- cta ---- */}
      <section className="dp-cta">
        <div className="wrap">
          <Reveal className="dp-cta-card">
            <h2>See it on <span>your own cameras.</span></h2>
            <p>Tell us about your restaurant: floors, tables and cameras. We’ll walk you through how Dinestroom Vision would work in your space.</p>
            <div className="dh-ctas">
              <Link to={DINE.demo} className="btn btn-gradient">Book a demo →</Link>
              <Link to="/services" className="btn dine-btn-ghost">Other Codestroom services</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
