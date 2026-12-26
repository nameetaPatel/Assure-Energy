import Link from 'next/link';
import Icon from '@/components/Icon';
import ContactForm from '@/components/ContactForm';
import { SITE, tel } from '@/data/site';
import { ENERGY_BRANDS, ENERGY_PRODUCTS, eimg } from '@/data/energy';

export { SpecTable } from './SpecTable';

// Breadcrumb used inside every energy hero.
export function Crumbs({ title, light = true }) {
  return (
    <nav className={'crumbs' + (light ? '' : ' dark')} aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span><i aria-hidden="true">›</i><Link href="/products">Products</Link></span>
      <span><i aria-hidden="true">›</i><Link href="/products#energy">Inverters &amp; Energy Storage</Link></span>
      <span><i aria-hidden="true">›</i><span aria-current="page">{title}</span></span>
    </nav>
  );
}

// Hero strip at the top of each brand page: same layout as the site's PageBanner,
// tinted in the brand colours over a brand photo.
export function EnergyBanner({ title, tag, img, pos = 'center' }) {
  return (
    <section className="page-banner e-banner" style={{ '--bg': `url(${eimg(img)})`, '--pos': pos }}>
      <div className="wrap">
        <Crumbs title={title} />
        <h1>{title}</h1>
        {tag && <p className="tag">{tag}</p>}
      </div>
    </section>
  );
}

// Section heading in the brand colours of the page.
export function EHead({ kicker, title, text, center = false, light = false }) {
  return (
    <div className={'e-head' + (center ? ' center' : '') + (light ? ' light' : '')}>
      {kicker && <span className="e-kick">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// Two-column spec sheet (label / value) used by Amaron pages.
export function SpecSheet({ rows }) {
  return (
    <dl className="e-sheet">
      {rows.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

export function Ticks({ items, className = '' }) {
  return (
    <ul className={'e-ticks ' + className}>
      {items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
    </ul>
  );
}

// Enquiry section shared by all energy pages.
export function QuoteSection({ title, product, text }) {
  return (
    <section className="sec e-quote" id="enquire">
      <div className="wrap e-quote-grid">
        <div>
          <span className="e-kick">Assure Energy System</span>
          <h2>{title || `Get a quote for ${product}`}</h2>
          <p>{text || 'Tell us your load, roof or site details and budget. Our engineers will recommend the right model and share a price, installation plan and timeline.'}</p>
          <div className="e-quote-lines">
            {SITE.phones.map((p) => <a key={p} href={tel(p)}><Icon name="phone" />{p}</a>)}
            <a href={`mailto:${SITE.email}`}><Icon name="mail" />{SITE.email}</a>
          </div>
        </div>
        <ContactForm compact subject={`Quote for ${product}`} />
      </div>
    </section>
  );
}

// Other brands in Inverters & Energy Storage, shown at the end of a brand page.
export function OtherBrands({ current }) {
  return (
    <section className="sec soft">
      <div className="wrap">
        <EHead center kicker="Inverters & energy storage" title="Explore other brands" />
        <div className="bcards three">
          {ENERGY_BRANDS.filter((b) => b.key !== current).map((b) => <BrandCard key={b.key} b={b} compact />)}
        </div>
      </div>
    </section>
  );
}

// Product photos on transparent backgrounds are shown whole; scenes fill the frame.
const CUTOUT = /gridxcel|solarlink|amaron-(grid|flex|quanta)|gift-cover/;
const THEME = { eastman: 'th-eastman', 'eastman-solar': 'th-eastman', midea: 'th-midea', 'amara-raja': 'th-amaron' };
export const brandTheme = (key) => THEME[key];

// Brand card used on the Products page and at the foot of brand pages.
export function BrandCard({ b, compact = false }) {
  const items = ENERGY_PRODUCTS.filter((p) => p.brandKey === b.key);
  return (
    <Link className={'bcard ' + THEME[b.key] + (compact ? ' compact' : '')} href={`/products/${b.slug}`}>
      <span className={'bcard-pic' + (CUTOUT.test(b.thumb) ? ' cut' : '')}><img src={eimg(b.thumb)} alt="" loading="lazy" /></span>
      <span className="bcard-body">
        <span className="bcard-count">{items.length} {items.length > 1 ? 'products' : 'program'}</span>
        <h3>{b.name}</h3>
        <span className="bcard-tag">{b.tagline}</span>
        {!compact && (
          <ul>{items.map((p) => <li key={p.slug}><Icon name="check" />{p.navTitle}</li>)}</ul>
        )}
        <span className="bcard-more">Explore {b.name} <Icon name="arrow" /></span>
      </span>
    </Link>
  );
}
