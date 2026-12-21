'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Animates page sections into view as you scroll, on every page.
// Rules: CSS selector -> how it moves in. "stagger" rules animate the
// children of a grid one after another. Nothing is hidden until this script
// runs, so the site still shows everything without JavaScript, and visitors
// who ask their device for reduced motion get no animation.
const RULES = [
  // headings and intros
  ['.title-line, .usp-head, .achieve h2, .achieve .bar, .prod-band .kick, .prod-band h2, .prod-band p', 'up'],
  // two-column blocks: text from one side, picture from the other
  ['.about > div:first-child, .about-grid > :first-child, .faq > div, .contact-grid > :first-child, .detail-main', 'left'],
  ['.about-pics, .about-grid > :last-child, .faq > img, .contact-grid > :last-child, .aside', 'right'],
  ['.exp-badge', 'zoom'],
  // grids and rows of cards: one after another
  ['.svc-grid > *, .prod-grid > *, .news-grid > *, .steps > *, .stats > *, .prod-icons > *, .feature-grid > *, .related > *, .mv > *, .cities > *, .locs > *, .pgrid > *, .fb-track > *, .usp-track > *, .feat-chips > *, .foot > *', 'up', true],
  // single blocks
  ['.tabs, .tab-panel, .getin, .partners, .row-item, .faq-list, .map-wrap', 'up'],
];

const STEP = 90; // ms between cards in a row
const MAX_STAGGER = 6;

export default function ScrollReveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const done = (el) => {
      // Once in place, drop the helper classes so hover effects work as normal.
      el.classList.remove('rv', 'rv-up', 'rv-left', 'rv-right', 'rv-zoom', 'in');
      el.style.removeProperty('--rv-delay');
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          io.unobserve(el);
          el.classList.add('in');
          const delay = parseFloat(el.style.getPropertyValue('--rv-delay')) || 0;
          setTimeout(() => done(el), delay + 1500);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    // Wait a frame so the new page is in the DOM after a route change.
    const raf = requestAnimationFrame(() => {
      const seen = new Set();
      RULES.forEach(([sel, kind, stagger]) => {
        document.querySelectorAll(sel).forEach((el) => {
          if (seen.has(el) || el.closest('.hero')) return;
          seen.add(el);
          el.classList.add('rv', `rv-${kind}`);
          if (stagger) {
            const i = Array.prototype.indexOf.call(el.parentElement.children, el) % MAX_STAGGER;
            el.style.setProperty('--rv-delay', `${i * STEP}ms`);
          }
          io.observe(el);
        });
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.querySelectorAll('.rv').forEach(done);
    };
  }, [path]);

  return null;
}
