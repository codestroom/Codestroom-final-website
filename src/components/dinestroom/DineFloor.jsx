import { useEffect, useRef, useState } from 'react';
import HubIcon from '../services/hub/HubIcon';
import { TABLE_STATES } from '../../data/dinestroom';

/* A simulated Dinestroom Vision screen: a live floor plan whose tables move
   through free → waiting → occupied → dishes left, with the alerts the product
   would raise. Illustrative only — it runs on a timer, not on a camera. */

const START = [
  { id: 1, seats: 2, state: 'occupied', guests: 2 },
  { id: 2, seats: 4, state: 'free', guests: 0 },
  { id: 3, seats: 4, state: 'waiting', guests: 3 },
  { id: 4, seats: 2, state: 'dishes', guests: 0 },
  { id: 5, seats: 6, state: 'occupied', guests: 5 },
  { id: 6, seats: 2, state: 'free', guests: 0 },
  { id: 7, seats: 4, state: 'occupied', guests: 4 },
  { id: 8, seats: 4, state: 'free', guests: 0 },
];

const NEXT = { free: 'waiting', waiting: 'occupied', occupied: 'dishes', dishes: 'free' };

const ALERT_FOR = {
  waiting: (t) => ({ icon: 'users', tone: 'waiting', text: `T${t.id} · ${t.guests} guests seated, waiting for a waiter` }),
  occupied: (t) => ({ icon: 'clock', tone: 'occupied', text: `T${t.id} · first visit after ${1 + (t.id % 3)}m ${10 + t.id * 6}s` }),
  dishes: (t) => ({ icon: 'plate', tone: 'dishes', text: `T${t.id} · dishes left: clear this table` }),
  free: (t) => ({ icon: 'check', tone: 'free', text: `T${t.id} · cleared and ready` }),
};

const EXTRAS = [
  (t) => ({ icon: 'bell', tone: 'hand', text: `T${t.id} · guest raised a hand → WhatsApp sent to waiter` }),
  () => ({ icon: 'plate', tone: 'dishes', text: 'Pickup counter · food waiting 3 min' }),
  () => ({ icon: 'users', tone: 'waiting', text: 'Billing queue · 4 people, 2m 40s wait' }),
];

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function DineFloor({ compact = false }) {
  const [tables, setTables] = useState(START);
  const [alerts, setAlerts] = useState([
    { key: 0, icon: 'bell', tone: 'hand', text: 'T5 · guest raised a hand → WhatsApp sent to waiter' },
    { key: -1, icon: 'plate', tone: 'dishes', text: 'T4 · dishes left: clear this table' },
  ]);
  const [footfall, setFootfall] = useState(148);
  const [live, setLive] = useState(false);
  const ref = useRef(null);
  const tick = useRef(1);
  const tablesRef = useRef(START);

  // only run while on screen, and never for reduced-motion users
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => {
      const n = tick.current++;
      const prev = tablesRef.current;
      // keep the room believable: clear tables when too few are free or too many are dirty
      const count = (st) => prev.filter((x) => x.state === st).length;
      const pick = (st) => prev.findIndex((x, j) => x.state === st && j !== (n - 1) % prev.length);
      let i = (n * 5 + 3) % prev.length;
      if (count('dishes') >= 2 && (count('free') < 2 || n % 2 === 0)) i = pick('dishes');
      else if (count('free') > 3) i = pick('free');
      if (i < 0) i = n % prev.length;
      const t = prev[i];
      const state = NEXT[t.state];
      const guests = state === 'waiting' ? Math.max(1, t.seats - (n % 2)) : state === 'occupied' ? t.guests : 0;
      const updated = { ...t, state, guests };
      const next = prev.map((x, j) => (j === i ? updated : x));
      tablesRef.current = next;
      const alert = n % 4 === 3
        ? EXTRAS[n % EXTRAS.length](next.find((x) => x.state === 'occupied') || updated)
        : ALERT_FOR[state](updated);
      setTables(next);
      setAlerts((a) => [{ ...alert, key: n }, ...a].slice(0, 3));
      if (state === 'waiting') setFootfall((f) => f + guests);
    }, 1900);
    return () => clearInterval(id);
  }, [live]);

  const seated = tables.reduce((s, t) => s + t.guests, 0);
  const free = tables.filter((t) => t.state === 'free').length;

  return (
    <div ref={ref} className={`df ${compact ? 'df--compact' : ''}`} role="img" aria-label="Illustration of the Dinestroom Vision live floor plan, with tables coloured by status and alerts appearing as they happen">
      <div className="df-bar" aria-hidden="true">
        <span className="df-live"><i />LIVE</span>
        <span className="df-title">Ground floor · 4 cameras</span>
        <span className="df-cams"><HubIcon name="camera" size={14} /> 4/4 online</span>
      </div>

      <div className="df-body" aria-hidden="true">
        <div className="df-floor">
          <span className="df-zone df-zone--door">Door</span>
          <span className="df-zone df-zone--counter">Counter</span>
          <span className="df-zone df-zone--kitchen">Kitchen</span>
          <div className="df-tables">
            {tables.map((t) => (
              <span
                key={t.id}
                className={`df-table df-table--s${t.seats} is-${t.state}`}
                style={{ '--c': TABLE_STATES[t.state].color }}
              >
                <b>T{t.id}</b>
                <small>{t.guests ? `${t.guests} 👤` : TABLE_STATES[t.state].label.split(' ')[0]}</small>
              </span>
            ))}
          </div>
        </div>

        <div className="df-side">
          <div className="df-stats">
            <span><b>{footfall}</b><small>in today</small></span>
            <span><b>{seated}</b><small>seated now</small></span>
            <span><b>{free}/{tables.length}</b><small>tables free</small></span>
          </div>
          <ul className="df-alerts">
            {alerts.map((a) => (
              <li key={a.key} className={`df-alert df-alert--${a.tone}`}>
                <span className="df-alert-icon"><HubIcon name={a.icon} size={14} /></span>
                {a.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="df-legend" aria-hidden="true">
        {Object.entries(TABLE_STATES).map(([k, s]) => (
          <span key={k}><i style={{ background: s.color }} />{s.label}</span>
        ))}
      </div>
    </div>
  );
}
