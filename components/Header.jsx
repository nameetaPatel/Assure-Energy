'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import SocialLinks from './SocialLinks';
import { openLeadPopup } from './LeadPopup';
import { NAV, SERVICES, PRODUCTS, SITE, tel, mapsLink } from '@/data/site';
import { ENERGY_BRANDS } from '@/data/energy';

function MenuList({ menu, onPick }) {
  if (menu === 'services') {
    return (
      <div className="drop">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} onClick={onPick}>
            <Icon name="check" />
            {s.title}
          </Link>
        ))}
        <Link href="/services" className="drop-all" onClick={onPick}>View all services →</Link>
      </div>
    );
  }
  const products = PRODUCTS.filter((p) => p.group === 'product');
  const structures = PRODUCTS.filter((p) => p.group === 'structure');
  return (
    <div className="drop drop-wide">
      <div>
        <span className="drop-h">Solar Products</span>
        {products.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} onClick={onPick}>
            <Icon name="check" />
            {p.title}
          </Link>
        ))}
      </div>
      <div>
        <span className="drop-h">Solar Structures</span>
        {structures.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} onClick={onPick}>
            <Icon name="check" />
            {p.title}
          </Link>
        ))}
      </div>
      <div className="drop-energy">
        <Link href="/products#energy" className="drop-h" onClick={onPick}>Inverters &amp; Energy Storage</Link>
        {ENERGY_BRANDS.map((b) => (
          <Link key={b.key} href={`/products/${b.slug}`} className="drop-brand" onClick={onPick}>
            <img src={`/img/energy/${b.thumb}.webp`} alt="" loading="lazy" />
            <span>
              <b>{b.name}</b>
              <small>{b.tagline}</small>
            </span>
          </Link>
        ))}
      </div>
      <Link href="/products" className="drop-all" onClick={onPick}>View all products →</Link>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [path]);

  const isActive = (href) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'));
  const close = () => {
    setOpen(false);
    setSub(null);
  };

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div className="tb-contacts">
            <a href={`mailto:${SITE.email}`}><Icon name="mail" />{SITE.email}</a>
            <a href={tel(SITE.phones[0])}><Icon name="phone" />{SITE.phones[0]}</a>
            <span className="tb-hours"><Icon name="clock" />{SITE.hours}</span>
            <a className="tb-addr" href={mapsLink(SITE.address)} target="_blank" rel="noopener noreferrer" title={SITE.address}><Icon name="pin" />{SITE.addressShort}</a>
          </div>
          <SocialLinks className="tb-social" />
        </div>
      </div>

      <header className={'nav' + (stuck ? ' stuck' : '')}>
        <div className="wrap">
          <Link className="brand" href="/" aria-label="Assure Energy System, home">
            <img src="/img/logo.jpg" alt="Assure Energy System" width="210" height="60" />
          </Link>

          <nav className={'menu' + (open ? ' open' : '')} id="main-menu" aria-label="Main">
            <ul>
              {NAV.map((item) => (
                <li key={item.href} className={item.menu ? 'has-drop' + (sub === item.menu ? ' sub-open' : '') : ''}>
                  <Link
                    className="top"
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.menu && (
                    <>
                      <button
                        type="button"
                        className="sub-toggle"
                        aria-label={`Show ${item.label} menu`}
                        aria-expanded={sub === item.menu}
                        onClick={() => setSub(sub === item.menu ? null : item.menu)}
                      >
                        <Icon name="caret" />
                      </button>
                      <MenuList menu={item.menu} onPick={close} />
                    </>
                  )}
                </li>
              ))}
            </ul>
            <button type="button" className="btn menu-cta" onClick={() => { close(); openLeadPopup(); }}>Get Started</button>
            <div className="menu-social">
              <span>Follow us</span>
              <SocialLinks className="tb-social" />
            </div>
          </nav>

          <button type="button" className="btn nav-cta" onClick={openLeadPopup}>Get Started</button>
          <button
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </header>
    </>
  );
}
