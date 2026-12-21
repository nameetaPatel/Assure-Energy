import Link from 'next/link';
import Icon from './Icon';
import { SITE, tel } from '@/data/site';

// Sticky sidebar for service and product detail pages.
// groups: [{ title?, items: [{ slug, title }] }]
export default function DetailAside({ heading, base, groups, current }) {
  return (
    <aside className="aside">
      <div className="side-box">
        <h3>{heading}</h3>
        <div className="side-list">
          {groups.map((g) => (
            <div key={g.title || 'all'} style={{ display: 'contents' }}>
              {g.title && <span className="side-group">{g.title}</span>}
              {g.items.map((it) => (
                <Link key={it.slug} href={`${base}/${it.slug}`} aria-current={it.slug === current ? 'page' : undefined}>
                  {it.title}
                  <Icon name="arrow" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="side-cta">
        <h3>Need a solar expert?</h3>
        <p>Talk to our engineers about your site, bills and budget. Free consultation.</p>
        {SITE.phones.map((p) => (
          <a key={p} className="line" href={tel(p)}><Icon name="phone" />{p}</a>
        ))}
        <a className="line" href={`mailto:${SITE.email}`}><Icon name="mail" />{SITE.email}</a>
        <Link className="btn light" href="/contact-us">Get a Free Quote</Link>
      </div>
    </aside>
  );
}
