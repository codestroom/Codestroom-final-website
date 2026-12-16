import { Link } from 'react-router-dom';
import Reveal from '../../Reveal';
import HubIcon from './HubIcon';
import DineFloor from '../../dinestroom/DineFloor';
import { DINE, HIGHLIGHTS, FEATURE_GROUPS, FEATURE_COUNT } from '../../../data/dinestroom';
import '../../../styles/dinestroom.css';

/* Services hub: our own product, Dinestroom Vision. */
export default function DinestroomShowcase() {
  return (
    <section id="dinestroom" className="dsx" aria-labelledby="dsx-title">
      <div className="wrap">
        <Reveal className="dsx-head">
          <span className="dine-badge"><i />Our own product · New</span>
          <h2 id="dsx-title">
            {DINE.product}: <span>AI for restaurants.</span>
          </h2>
          <p>{DINE.pitch} {DINE.runs}</p>
        </Reveal>

        <div className="dsx-grid">
          <Reveal className="dsx-screen" variant="left">
            <DineFloor />
          </Reveal>

          <div className="dsx-cards">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} className="dsx-card" delay={i * 70}>
                <span className="dsx-card-icon"><HubIcon name={h.icon} size={18} /></span>
                <strong>{h.title}</strong>
                <p>{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="dsx-foot">
          <div className="dsx-chips" aria-label="What Dinestroom covers">
            {FEATURE_GROUPS.map((g) => (
              <Link key={g.id} to={`${DINE.path}#${g.id}`} className="dsx-chip">
                <HubIcon name={g.icon} size={14} /> {g.label}
              </Link>
            ))}
          </div>
          <div className="dsx-ctas">
            <Link to={DINE.path} className="btn btn-gradient">See all {FEATURE_COUNT} features →</Link>
            <Link to={DINE.demo} className="btn btn-ghost">Book a demo</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
