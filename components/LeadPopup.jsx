'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, waLink } from '@/data/site';

// "Free solar consultation" popup.
// Opens when:
//  - any element calls openLeadPopup() (the header "Get Started" button), or
//  - a visitor scrolls to the end of the home page (once per visit).
// Leads go to Assure's WhatsApp (SITE.whatsapp in data/site.js): on submit,
// WhatsApp opens with the visitor's details already typed in.

const EVENT = 'open-lead-popup';
const SEEN_KEY = 'assure-lead-popup-auto-v2';

export const openLeadPopup = () => window.dispatchEvent(new Event(EVENT));

const NEEDS = ['Home', 'Business', 'Industry', 'Agriculture'];
const LOCATIONS = ['Hyderabad', 'Secunderabad', 'Tirupati', 'Vijayawada', 'Visakhapatnam', 'Other'];

export default function LeadPopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [need, setNeed] = useState(NEEDS[0]);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null);
  const dialog = useRef(null);
  const lastFocus = useRef(null);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement;
    setSent(null);
    setError('');
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Open from the "Get Started" button (or anything else that fires the event).
  useEffect(() => {
    window.addEventListener(EVENT, show);
    return () => window.removeEventListener(EVENT, show);
  }, [show]);

  // Home page: open once per visit when the visitor reaches the end of the
  // page (the red "Get in Touch" band above the footer comes into view).
  // Opening it from "Get Started" does not count, so this still happens.
  useEffect(() => {
    if (path !== '/' || sessionStorage.getItem(SEEN_KEY)) return;
    let fired = false;
    const fire = () => {
      if (fired || sessionStorage.getItem(SEEN_KEY)) return;
      fired = true;
      sessionStorage.setItem(SEEN_KEY, '1');
      show();
    };
    // Main trigger: the end-of-page band is on screen, after the visitor has scrolled.
    const target = document.querySelector('.getin-band') || document.querySelector('footer');
    const io = target && 'IntersectionObserver' in window
      ? new IntersectionObserver(([e]) => { if (e.isIntersecting && window.scrollY > 400) fire(); }, { threshold: 0.25 })
      : null;
    if (io) io.observe(target);
    // Backup: within 250px of the bottom of the page.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 250) fire();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [path, show]);

  // While open: lock page scroll, close on Escape, keep Tab inside the popup.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = dialog.current?.querySelector('button, input, select');
    first?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab' || !dialog.current) return;
      const items = dialog.current.querySelectorAll('button, input, select, a[href]');
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const submit = (e) => {
    e.preventDefault();
    const el = (n) => e.currentTarget.elements.namedItem(n);
    const data = {
      need,
      location: el('location').value,
      name: el('name').value.trim(),
      phone: el('phone').value,
      updates: el('updates').checked,
    };
    if (!data.location) return setError('Please choose your location.');
    if (!data.name) return setError('Please enter your name.');
    if (!/^[0-9]{10}$/.test(data.phone)) return setError('Please enter a valid 10-digit mobile number.');
    setError('');
    // Send the lead to Assure's WhatsApp: opens WhatsApp with the details typed in.
    window.open(waMessage(data), '_blank', 'noopener');
    setSent(data);
  };

  const waMessage = (d) =>
    `${waLink(SITE.whatsapp)}?text=` +
    encodeURIComponent(
      `Hi Assure Energy, I would like a free solar consultation.\n` +
      `Solar for: ${d.need}\nLocation: ${d.location}\nName: ${d.name}\nMobile: +91 ${d.phone}` +
      (d.updates ? '\nYes, send me updates on WhatsApp.' : '')
    );

  if (!open) return null;

  return (
    <div className="lead-overlay" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="lead-pop" role="dialog" aria-modal="true" aria-labelledby="lead-title" ref={dialog}>
        <button type="button" className="lead-x" aria-label="Close" onClick={close}>×</button>
        <img className="lead-logo" src="/img/logo.jpg" alt="Assure Energy System" />

        {sent ? (
          <div className="lead-done">
            <span className="lead-tick" aria-hidden="true">✓</span>
            <h2 id="lead-title">Thank you, {sent.name}!</h2>
            <p>WhatsApp has opened with your details. Tap <b>Send</b> there and our solar expert will contact you on +91 {sent.phone}.</p>
            <a className="lead-btn wa" href={waMessage(sent)} target="_blank" rel="noopener noreferrer">WhatsApp didn’t open? Tap here →</a>
            <button type="button" className="lead-link" onClick={close}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="lead-title">Get a free solar consultation</h2>

            <fieldset className="lead-chips">
              <legend>Solar for</legend>
              {NEEDS.map((n) => (
                <button type="button" key={n} className={n === need ? 'on' : ''} aria-pressed={n === need} onClick={() => setNeed(n)}>
                  {n}
                </button>
              ))}
            </fieldset>

            <label className="sr-only" htmlFor="lead-location">Location</label>
            <select id="lead-location" name="location" defaultValue="" required>
              <option value="" disabled>Your location</option>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>

            <label className="sr-only" htmlFor="lead-name">Name</label>
            <input id="lead-name" name="name" placeholder="Name" autoComplete="name" required />

            <div className="lead-phone">
              <span aria-hidden="true">+91</span>
              <label className="sr-only" htmlFor="lead-phone">Mobile number</label>
              <input
                id="lead-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="Mobile number"
                maxLength={10}
                pattern="[0-9]{10}"
                required
                onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, 10); }}
              />
            </div>

            <label className="lead-check">
              <input type="checkbox" name="updates" defaultChecked />
              Yes, send me updates on WhatsApp
            </label>

            {error && <p className="lead-error" role="alert">{error}</p>}

            <button type="submit" className="lead-btn">Book a Free Consultation →</button>
            <p className="lead-note">Your details are sent to us on WhatsApp. By submitting, you agree to be contacted by Assure Energy System.</p>
          </form>
        )}
      </div>
    </div>
  );
}
