'use client';

import { useState } from 'react';
import { SpecTable } from './SpecTable';
import { GIFTS, GIFT_FILTERS, eimg } from '@/data/energy';

// Tabs that switch between several spec tables.
export function SpecTabs({ tables, note }) {
  const [i, setI] = useState(0);
  return (
    <div className="e-tabs">
      <div className="e-tab-row" role="tablist" aria-label="Model range">
        {tables.map((t, k) => (
          <button key={t.label} type="button" role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setI(k)}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        <SpecTable table={tables[i]} />
      </div>
      {note && <p className="e-note">{note}</p>}
    </div>
  );
}

// Eastman PartnerFirst gift grid with category filter.
export function GiftGrid() {
  const [f, setF] = useState('all');
  const list = f === 'all' ? GIFTS : GIFTS.filter((g) => g.c === f);
  return (
    <>
      <div className="gift-filters" role="group" aria-label="Filter rewards">
        {GIFT_FILTERS.map(([k, label]) => {
          const n = k === 'all' ? GIFTS.length : GIFTS.filter((g) => g.c === k).length;
          return (
            <button key={k} type="button" aria-pressed={f === k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>
              {label} <span>{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="gift-grid">
        {list.map((g) => (
          <li key={g.img} className="gift">
            <span className="gift-pic"><img src={eimg('gifts/' + g.img)} alt="" loading="lazy" /></span>
            <span className="gift-pts"><b>{g.pts.toLocaleString('en-IN')}</b> points</span>
            <h3>{g.t}</h3>
          </li>
        ))}
      </ul>
    </>
  );
}

// Pick an option (capacity, number of modules...) and see its figures.
// options: [{ key, label, stats: [[label, value]], visual?: number }]
export function Picker({ title, options, unitLabel = 'module', start = 0, visual = 'stack' }) {
  const [i, setI] = useState(start);
  const o = options[i];
  return (
    <div className="e-picker">
      <div className="e-pick-row" role="group" aria-label={title}>
        {options.map((op, k) => (
          <button key={op.key} type="button" aria-pressed={i === k} className={i === k ? 'on' : ''} onClick={() => setI(k)}>{op.label}</button>
        ))}
      </div>
      <div className="e-pick-body">
        <div className={'e-pick-vis ' + visual} aria-hidden="true">
          {Array.from({ length: o.visual || 1 }).map((_, k) => <span key={k} />)}
          <em>{o.visual || 1} {unitLabel}{(o.visual || 1) > 1 ? 's' : ''}</em>
        </div>
        <dl className="e-pick-stats">
          {o.stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </div>
  );
}
