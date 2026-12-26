'use client';

import { useState } from 'react';
import { SpecTable } from './SpecTable';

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
