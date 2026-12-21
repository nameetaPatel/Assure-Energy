'use client';

import Link from 'next/link';
import { useState } from 'react';
import { WHY } from '@/data/site';

export default function WhyTabs() {
  const [i, setI] = useState(0);
  const w = WHY[i];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Why choose us">
        {WHY.map((x, k) => (
          <button key={x.t} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}>
            {x.t}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel" key={w.t}>
        <div className="tab-pic">
          <img src={`/img/${w.img}.jpg`} alt="" />
          <div className="badge"><b>2k+</b><span>Projects Delivered</span></div>
        </div>
        <div className="tab-text">
          <h3>{w.h}</h3>
          {w.p.map((p) => <p key={p}>{p}</p>)}
          <Link className="btn outline" href="/contact-us">Plan Your System →</Link>
        </div>
      </div>
    </>
  );
}
