import { EnergyBanner, QuoteSection, OtherBrands, brandTheme } from './Blocks';
import { RewardsPage, GridTiePage, HybridPage } from './EastmanPages';
import { MideaAioPage, MideaPowerX1Page, MideaBatteryPage, MideaPowerDeckPage, MideaFacts } from './MideaPages';
import { AmaronGridPage, AmaronFlexPage, AmaronQuantaPage, AmaronUses, AmaraRajaBand } from './AmaronPages';
import { ENERGY_PRODUCTS, eimg } from '@/data/energy';

// Section layout for each product (the product's `design` in data/energy.js).
const DESIGNS = {
  rewards: RewardsPage,
  'eastman-gridtie': GridTiePage,
  'eastman-hybrid': HybridPage,
  'midea-aio': MideaAioPage,
  'midea-powerx1': MideaPowerX1Page,
  'midea-battery': MideaBatteryPage,
  'midea-powerdeck': MideaPowerDeckPage,
  'amaron-grid': AmaronGridPage,
  'amaron-flex': AmaronFlexPage,
  'amaron-quanta': AmaronQuantaPage,
};

const QUOTE = {
  eastman: { title: 'Order Eastman products and earn points', text: 'Assure Energy System supplies and installs Eastman solar inverters. Send us your requirement and we will share a quote.' },
  'amara-raja': { text: 'Share your site, connected load and the problem you want to solve (peak shaving, DG abatement, backup or arbitrage). We will work with Amara Raja on sizing and a proposal.' },
};

// Banner photo for each brand page and the part of it to keep in view.
const BANNER = {
  eastman: ['ip65-home', 'center 70%'],
  'eastman-solar': ['eastman-home', 'center 45%'],
  midea: ['midea-ocean', 'center 35%'],
  'amara-raja': ['amaron-hero', 'center 62%'],
};

// One page per brand: intro, product tabs, every product as a section, one enquiry form.
export default function BrandPage({ brand }) {
  const items = ENERGY_PRODUCTS.filter((p) => p.brandKey === brand.key);
  const many = items.length > 1;
  return (
    <div className={'brand-page ' + brandTheme(brand.key)}>
      <EnergyBanner title={brand.name} tag={brand.tagline} img={BANNER[brand.key][0]} pos={BANNER[brand.key][1]} />

      {many && (
      <section className="bi">
        <div className="wrap bi-grid">
          <div>
            <span className="e-kick">Inverters &amp; Energy Storage</span>
            <h2>About {brand.name}</h2>
            <p className="bi-intro">{brand.intro}</p>
            <dl className="bi-stats">
              {brand.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
            </dl>
            {brand.statsNote && <p className="bi-note">{brand.statsNote}</p>}
          </div>
          <nav className="bi-range" aria-label={`${brand.name} products`}>
            <span className="bi-range-h">In this range</span>
            {items.map((p, i) => (
              <a key={p.slug} href={`#${p.slug}`}>
                <img src={eimg(p.thumb)} alt="" />
                <span><b>{String(i + 1).padStart(2, '0')}</b>{p.navTitle}<small>{p.short}</small></span>
              </a>
            ))}
          </nav>
        </div>
      </section>
      )}

      {many && (
        <nav className="bi-tabs" aria-label="Jump to product">
          <div className="wrap">
            {items.map((p) => <a key={p.slug} href={`#${p.slug}`}>{p.navTitle}</a>)}
            <a className="q" href="#enquire">Get a quote</a>
          </div>
        </nav>
      )}

      {items.map((p) => {
        const Section = DESIGNS[p.design];
        return <Section key={p.slug} p={p} />;
      })}

      {brand.key === 'midea' && <MideaFacts />}
      {brand.key === 'amara-raja' && <><AmaronUses /><AmaraRajaBand /></>}
      <QuoteSection product={`${brand.name} products`} {...QUOTE[brand.key]} />
      <OtherBrands current={brand.key} />
    </div>
  );
}
