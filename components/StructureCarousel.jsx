'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { PRODUCTS } from '@/data/site';

export default function StructureCarousel() {
  const track = useRef(null);
  const items = PRODUCTS.filter((p) => p.group === 'structure');
  const move = (d) => track.current?.scrollBy({ left: d * 280, behavior: 'smooth' });
  return (
    <section className="usps">
      <div className="wrap">
        <div className="usp-head">
          <div>
            <span className="eyebrow">Solar structures</span>
            <h2>Smart Solar Solutions for <em>Modern Living</em></h2>
            <p>Structures that generate clean power and make better use of available space.</p>
          </div>
          <div className="usp-nav">
            <button type="button" aria-label="Previous" onClick={() => move(-1)}>‹</button>
            <button type="button" aria-label="Next" onClick={() => move(1)}>›</button>
          </div>
        </div>
        <div className="usp-track" ref={track}>
          {items.map((s) => (
            <Link key={s.slug} className="usp" href={`/products/${s.slug}`}>
              <img src={`/img/${s.img}.jpg`} alt="" loading="lazy" />
              <span className="go" aria-hidden="true">→</span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
