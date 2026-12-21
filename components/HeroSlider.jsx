'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

// Designed banner slides. Each slide has a wide image for desktop/tablet and
// a tall image for phones (public/img/hero). The button is part of the image,
// so the whole banner is the link.
const SLIDES = [
  {
    name: 'slide-1',
    href: '/services',
    label: 'View solar solutions',
    alt: 'Assure Energy System: Reliable solar power, built around your needs. On-grid, off-grid and customized solutions.',
  },
  {
    name: 'slide-2',
    href: '/services',
    label: 'Explore residential solar',
    alt: 'Power your home with clean solar energy: lower electricity bills, clean and green energy, long-term savings.',
  },
  {
    name: 'slide-3',
    href: '/contact-us',
    label: 'Talk to our solar experts',
    alt: 'Your trusted partner for smarter solar energy solutions. Powered by Adani Solar, backed by Assure Energy’s commitment.',
  },
];

const DELAY = 6000;

export default function HeroSlider() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = SLIDES.length;
  const go = useCallback((i) => setCur((i + total) % total), [total]);
  const startX = useRef(null);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => !document.hidden && setCur((c) => (c + 1) % total), DELAY);
    return () => clearInterval(t);
  }, [paused, total]);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured solar solutions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current == null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
        startX.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(cur - 1);
        if (e.key === 'ArrowRight') go(cur + 1);
      }}
    >
      <h1 className="sr-only">Assure Energy System, solar power company in Hyderabad</h1>

      {SLIDES.map((s, i) => (
        <article
          key={s.name}
          className={'hero-slide' + (i === cur ? ' active' : '')}
          aria-hidden={i !== cur}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${total}`}
        >
          <Link href={s.href} className="hero-link" aria-label={s.label} tabIndex={i === cur ? 0 : -1} draggable={false}>
            <picture>
              <source media="(max-width: 700px)" srcSet={`/img/hero/${s.name}-mobile.jpg`} />
              <img
                src={`/img/hero/${s.name}-desktop.jpg`}
                alt={s.alt}
                fetchPriority={i === 0 ? 'high' : undefined}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
              />
            </picture>
          </Link>
        </article>
      ))}

      <button type="button" className="arrow prev" aria-label="Previous slide" onClick={() => go(cur - 1)}>
        <svg viewBox="0 0 24 24"><path d="M15 5l-8 7 8 7z" /></svg>
      </button>
      <button type="button" className="arrow next" aria-label="Next slide" onClick={() => go(cur + 1)}>
        <svg viewBox="0 0 24 24"><path d="M9 5l8 7-8 7z" /></svg>
      </button>
      <div className="dots">
        {SLIDES.map((s, i) => (
          <button type="button" key={s.name} aria-label={`Go to slide ${i + 1}`} aria-current={i === cur} onClick={() => go(i)} />
        ))}
      </div>
    </section>
  );
}
