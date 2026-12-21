'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { SITE, tel, waLink } from '@/data/site';

// Always-visible quick contact buttons: call (bottom left) and WhatsApp
// (bottom right). "Back to top" appears above WhatsApp after scrolling.
export default function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <a className="call-fab" href={tel(SITE.phones[0])} aria-label={`Call Assure Energy: ${SITE.phones[0]}`} title="Call us">
        <Icon name="phone" />
      </a>
      <a
        className="wa-fab"
        href={waLink(SITE.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Assure Energy on WhatsApp: ${SITE.whatsapp}`}
        title="Chat on WhatsApp"
      >
        <Icon name="wa" />
      </a>
      <button
        type="button"
        className={'totop' + (show ? ' on' : '')}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  );
}
