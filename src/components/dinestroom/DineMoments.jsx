import { useEffect, useRef, useState } from 'react';
import HubIcon from '../services/hub/HubIcon';

/* "Camera sees → Dinestroom tells → your team acts", played through real
   restaurant moments. Illustrative drawings, not real footage: people are
   drawn as anonymous shapes, like the product's privacy promise. */

// brand-coloured shirts, picked from the position so each scene is stable
const SHIRTS = ['#f8228b', '#2e9df4', '#8b3dff', '#ffb547', '#22c3a6'];
const HAIR = ['#3b2418', '#1d1a2b', '#6b3e1f', '#2a2140'];

const Person = ({ x, y, hand, dim }) => {
  const k = Math.round(x / 20 + y / 40);
  const shirt = SHIRTS[k % SHIRTS.length];
  return (
    <g opacity={dim ? 0.6 : 1}>
      <ellipse cx={x} cy={y + 9} rx="15.5" ry="9.5" fill={shirt} />
      <ellipse cx={x} cy={y + 7} rx="11" ry="5" fill="#fff" opacity="0.18" />
      <circle cx={x} cy={y} r="8.5" fill={HAIR[k % HAIR.length]} />
      {hand && (
        <g className="dm-hand">
          <path d={`M${x + 11} ${y + 6} L${x + 24} ${y - 16}`} stroke={shirt} strokeWidth="6" strokeLinecap="round" />
          <circle cx={x + 25} cy={y - 18} r="5" fill="#f2c6a0" />
        </g>
      )}
    </g>
  );
};

const Plate = ({ x, y, dirty }) => (
  <g>
    <circle cx={x} cy={y} r="9.5" fill="#fff" />
    <circle cx={x} cy={y} r="6" fill={dirty ? '#e9e2d6' : '#ffd27a'} />
    {dirty ? (
      <path d={`M${x - 4} ${y} q2 -4 4 0 q2 4 4 0`} stroke="#b0703c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    ) : (
      <><circle cx={x - 2} cy={y - 1} r="2" fill="#ef4444" /><circle cx={x + 2.5} cy={y + 1.5} r="1.8" fill="#22c55e" /></>
    )}
  </g>
);

const Table = ({ x, y, w = 120, h = 70 }) => (
  <g>
    <rect x={x + 3} y={y + 5} width={w} height={h} rx="12" fill="#000" opacity="0.25" />
    <rect x={x} y={y} width={w} height={h} rx="12" fill="#c98b5a" />
    <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="9" fill="#d9a074" />
  </g>
);

const Box = ({ x, y, w, h, label, tone }) => (
  <g className="dm-box" style={{ '--tone': tone }}>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="none" stroke="var(--tone)" strokeWidth="2.5" strokeDasharray="7 4" />
    <rect x={x} y={y - 20} width={label.length * 7 + 16} height="18" rx="4" fill="var(--tone)" />
    <text x={x + 8} y={y - 7} fontSize="11" fontWeight="800" fill="#fff">{label}</text>
  </g>
);

const SCENES = [
  {
    id: 'hand',
    chip: 'Guest needs help',
    icon: 'bell',
    tone: '#f8228b',
    cam: 'CAM 02 · Dining',
    time: '13:42',
    sees: 'A guest at Table 4 raises a hand.',
    alert: { title: 'Table 4 is calling', body: 'A guest raised a hand.' },
    via: 'WhatsApp → Ravi (waiter)',
    act: 'Ravi is on his way',
    draw: (
      <>
        <Table x={140} y={95} />
        <Plate x={175} y={120} /><Plate x={225} y={140} />
        <Person x={160} y={70} /><Person x={220} y={70} hand />
        <Person x={190} y={190} />
        <Box x={196} y={42} w={64} h={54} label="Hand raised" tone="#f8228b" />
      </>
    ),
  },
  {
    id: 'visit',
    chip: 'No waiter yet',
    icon: 'clock',
    tone: '#ea8a00',
    cam: 'CAM 03 · Window side',
    time: '13:47',
    sees: 'Guests sat at Table 7 six minutes ago. No waiter has come.',
    alert: { title: 'Table 7: no visit yet', body: 'Seated 6 min ago, still waiting.' },
    via: 'Staff screen + manager',
    act: 'Manager sends a waiter',
    draw: (
      <>
        <Table x={140} y={95} />
        <Person x={160} y={70} /><Person x={220} y={70} />
        <Person x={160} y={190} /><Person x={220} y={190} />
        <Box x={128} y={52} w={144} h={160} label="Waiting 6:02" tone="#ea8a00" />
      </>
    ),
  },
  {
    id: 'dishes',
    chip: 'Table to clear',
    icon: 'plate',
    tone: '#8b3dff',
    cam: 'CAM 02 · Dining',
    time: '14:05',
    sees: 'Guests left Table 2. Dirty dishes are still on it.',
    alert: { title: 'Clear Table 2', body: 'Dishes left after guests went.' },
    via: 'Cleaning task created',
    act: 'Table ready for the next guests',
    draw: (
      <>
        <Table x={140} y={95} />
        <Plate x={165} y={115} dirty /><Plate x={200} y={145} dirty /><Plate x={235} y={118} dirty />
        <rect x="150" y="60" width="26" height="22" rx="6" fill="#7a4fa8" />
        <rect x="210" y="60" width="26" height="22" rx="6" fill="#7a4fa8" />
        <rect x="150" y="178" width="26" height="22" rx="6" fill="#7a4fa8" />
        <rect x="210" y="178" width="26" height="22" rx="6" fill="#7a4fa8" />
        <Box x={148} y={100} w={104} h={58} label="Dishes left" tone="#8b3dff" />
      </>
    ),
  },
  {
    id: 'queue',
    chip: 'Long queue',
    icon: 'users',
    tone: '#2e9df4',
    cam: 'CAM 01 · Billing counter',
    time: '20:18',
    sees: 'Five people are waiting at the billing counter.',
    alert: { title: 'Billing queue: 5 waiting', body: 'Longest wait so far: 3 min.' },
    via: 'Manager’s screen',
    act: 'A second counter opens',
    draw: (
      <>
        <rect x="40" y="40" width="320" height="34" rx="9" fill="#2e9df4" /><rect x="40" y="40" width="320" height="10" rx="5" fill="#79d2ff" /><text x="200" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" letterSpacing="2">BILLING</text>
        <Person x={200} y={100} /><Person x={200} y={140} /><Person x={200} y={180} />
        <Person x={200} y={220} dim /><Person x={240} y={225} dim />
        <Box x={176} y={86} w={92} h={162} label="Queue: 5" tone="#2e9df4" />
      </>
    ),
  },
  {
    id: 'night',
    chip: 'After hours',
    icon: 'lock',
    tone: '#ef4444',
    cam: 'CAM 04 · Store room',
    time: '01:12',
    night: true,
    sees: 'Someone is in the store room after closing.',
    alert: { title: 'Urgent: movement after closing', body: 'Store room, with a snapshot.' },
    via: 'Owner’s phone',
    act: 'Owner checks the snapshot',
    draw: (
      <>
        <rect x="40" y="40" width="70" height="190" rx="6" fill="#3a2f4f" />
        <rect x="290" y="40" width="70" height="190" rx="6" fill="#3a2f4f" />
        {[60, 100, 140, 180].map((y) => (
          <g key={y}><rect x="48" y={y} width="54" height="16" rx="3" fill="#ffb547" opacity="0.75" /><rect x="298" y={y} width="54" height="16" rx="3" fill="#ffb547" opacity="0.75" /></g>
        ))}
        <Person x={200} y={140} />
        <Box x={176} y={118} w={48} h={52} label="Person" tone="#ef4444" />
      </>
    ),
  },
];

const STEP_MS = 5200;
const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function DineMoments() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef(null);
  const s = SCENES[i];

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = onScreen && !paused;
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % SCENES.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, i]);

  return (
    <div
      ref={ref}
      className={`dm ${playing ? 'is-playing' : ''}`}
      style={{ '--tone': s.tone, '--step': `${STEP_MS}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="dm-tabs" role="tablist" aria-label="Moments Dinestroom catches">
        {SCENES.map((sc, j) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={i === j}
            className={`dm-tab ${i === j ? 'is-on' : ''}`}
            style={{ '--tone': sc.tone }}
            onClick={() => setI(j)}
          >
            <HubIcon name={sc.icon} size={14} />
            {sc.chip}
            {i === j && <i className="dm-tab-bar" key={`${sc.id}-${playing}`} />}
          </button>
        ))}
      </div>

      <div className="dm-flow" key={s.id} role="tabpanel" aria-live="polite">
        {/* 1. camera */}
        <div className="dm-step dm-step--cam">
          <span className="dm-step-label"><b>1</b> Your camera sees</span>
          <div className={`dm-cam ${s.night ? 'is-night' : ''}`}>
            <span className="dm-cam-top"><i />REC · {s.cam}<em>{s.time}</em></span>
            <svg viewBox="30 22 340 221" aria-hidden="true">
              <rect width="400" height="260" fill={s.night ? '#1c1a33' : '#3a2f4f'} />
              <path d="M0 65H400M0 130H400M0 195H400M100 0V260M200 0V260M300 0V260" stroke={s.night ? '#26234a' : '#46395f'} strokeWidth="2" />
              {s.draw}
            </svg>
          </div>
          <p className="dm-caption">{s.sees}</p>
        </div>

        <span className="dm-arrow" aria-hidden="true"><HubIcon name="arrow" size={20} /></span>

        {/* 2 + 3. alert and action */}
        <div className="dm-step dm-step--phone">
          <span className="dm-step-label"><b>2</b> Dinestroom tells your team</span>
          <div className="dm-phone">
            <span className="dm-phone-notch" aria-hidden="true" />
            <span className="dm-phone-time" aria-hidden="true">{s.time}</span>
            <div className="dm-note">
              <span className="dm-note-app"><span className="dm-note-logo">D</span>Dinestroom · now</span>
              <strong>{s.alert.title}</strong>
              <p>{s.alert.body}</p>
              <span className="dm-note-via"><HubIcon name="bell" size={12} /> {s.via}</span>
            </div>
            <span className="dm-step-label dm-step-label--act"><b>3</b> They act</span>
            <div className="dm-done">
              <span><HubIcon name="check" size={14} /></span>
              {s.act}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
