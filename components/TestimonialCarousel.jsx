'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '@/data/site';

// Testimonial carousel: swipe or scroll on touch, arrows and dots on any
// device, and autoplay that pauses on hover, focus or touch. Cards per view
// come from CSS (3 desktop, 2 tablet, 1 phone).
const DELAY = 5000;

export default function TestimonialCarousel() {
  const track = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  // Work out how many "pages" fit and which one is showing.
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    const max = el.scrollWidth - el.clientWidth;
    setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (total - 1)));
  }, []);

  const step = useCallback((dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.fb');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const width = card ? card.offsetWidth + gap : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * width, behavior: 'smooth' });
  }, []);

  const goTo = (i) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages > 1 ? (max * i) / (pages - 1) : 0, behavior: 'smooth' });
  };

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => step(1), DELAY);
    return () => clearInterval(id);
  }, [paused, step]);

  return (
    <div
      className="fb-carousel"
      aria-roledescription="carousel"
      aria-label="Client feedback"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <button type="button" className="fb-arrow prev" aria-label="Previous review" onClick={() => step(-1)}>‹</button>
      <div className="fb-track" ref={track} onScroll={measure}>
        {TESTIMONIALS.map((t, i) => (
          <figure className="fb" key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${TESTIMONIALS.length}`}>
            <div className="fb-pic">
              <img src={`/img/clients/${t.img}`} alt={`Assure Energy client with their ${t.tag.toLowerCase()} installation`} loading="lazy" />
              {t.tag && <span className="fb-tag">{t.tag}</span>}
            </div>
            <figcaption className="fb-body">
              <span className="stars" aria-label="5 out of 5">★★★★★</span>
              <p>{t.x}</p>
              <span className="q" aria-hidden="true">”</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="fb-arrow next" aria-label="Next review" onClick={() => step(1)}>›</button>
      {pages > 1 && (
        <div className="fb-dots">
          {Array.from({ length: pages }, (_, i) => (
            <button
              type="button"
              key={i}
              className={i === page ? 'on' : ''}
              aria-label={`Show reviews page ${i + 1}`}
              aria-current={i === page ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
