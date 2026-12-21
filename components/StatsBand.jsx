'use client';

import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/data/site';

function Stat({ value, label }) {
  const m = /^(\d+)(.*)$/.exec(value);
  const end = m ? +m[1] : 0;
  const suffix = m ? m[2] : value;
  const [n, setN] = useState(end);
  const ref = useRef(null);

  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let t0;
      const step = (t) => {
        t0 ??= t;
        const p = Math.min(1, (t - t0) / 1400);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="stat" ref={ref}>
      <b>{(m ? n + suffix : value).replace(/\+$/, ' +')}</b>
      <span>{label}</span>
    </div>
  );
}

export default function StatsBand({ title = 'Achievements' }) {
  return (
    <section className="achieve">
      <div className="wrap">
        <h2>{title}</h2>
        <span className="bar" aria-hidden="true" />
        <div className="stats">
          {STATS.map(([v, l]) => <Stat key={l} value={v} label={l} />)}
        </div>
      </div>
    </section>
  );
}
