'use client';

import { useEffect, useState } from 'react';
import { GALLERY, GALLERY_FILTERS } from '@/data/site';

export default function ProjectGrid({ limit, masonry = false }) {
  const [f, setF] = useState('all');
  const [open, setOpen] = useState(null);
  let items = GALLERY.filter((g) => f === 'all' || g.k === f);
  if (limit) items = items.slice(0, limit);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className="pfilters" role="group" aria-label="Filter projects">
        {GALLERY_FILTERS.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={k === f} onClick={() => setF(k)}>{label}</button>
        ))}
      </div>
      <div className={masonry ? 'gallery' : 'pgrid'}>
        {items.map((g) => (
          <figure key={g.img} tabIndex={0} onClick={() => setOpen(g)} onKeyDown={(e) => e.key === 'Enter' && setOpen(g)}>
            <img src={`/img/${g.img}.jpg`} alt={g.c} loading="lazy" />
            <figcaption>{g.c}</figcaption>
          </figure>
        ))}
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button aria-label="Close" onClick={() => setOpen(null)} autoFocus>×</button>
          <figure>
            <img src={`/img/${open.img}.jpg`} alt={open.c} />
            <figcaption>{open.c}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
