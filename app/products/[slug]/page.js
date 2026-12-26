import { notFound } from 'next/navigation';
import PageBanner from '@/components/PageBanner';
import DetailAside from '@/components/DetailAside';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import { ProductCard } from '@/components/Cards';
import BrandPage from '@/components/energy/EnergyPage';
import { PRODUCTS, productsByGroup } from '@/data/site';
import { ENERGY_BRANDS, findBrand, eimg } from '@/data/energy';

const find = (slug) => PRODUCTS.find((p) => p.slug === slug);

// Builds one static page per product at build time.
export function generateStaticParams() {
  return [...PRODUCTS, ...ENERGY_BRANDS].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = findBrand(slug);
  if (b) return { title: `${b.name} ${b.tagline}`, description: b.intro, openGraph: { images: [eimg(b.thumb)] } };
  const p = find(slug);
  if (!p) return {};
  return { title: p.title, description: p.short, openGraph: { images: [`/img/${p.img}.jpg`] } };
}

export default async function ProductDetail({ params }) {
  const { slug } = await params;
  const b = findBrand(slug);
  if (b) return <BrandPage brand={b} />;
  const p = find(slug);
  if (!p) notFound();
  const isStructure = p.group === 'structure';
  const related = PRODUCTS.filter((x) => x.group === p.group && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageBanner
        title={p.title}
        tag={p.short}
        img={p.img}
        crumbs={[{ label: 'Products', href: '/products' }, { label: p.title }]}
      />

      <section className="sec">
        <div className="wrap detail">
          <div className="detail-main">
            {isStructure ? (
              <div className="detail-hero"><img src={`/img/${p.img}.jpg`} alt={p.title} /></div>
            ) : (
              <div className="big-icon" role="img" aria-label={p.title}><Icon name={p.icon} /></div>
            )}

            <div className="lead">
              <span className="eyebrow">{isStructure ? 'Solar structure' : 'Solar product'}</span>
              <h2 style={{ marginTop: '.5rem' }}>About {p.title}</h2>
              {p.intro.map((t) => <p key={t}>{t}</p>)}
            </div>

            <div>
              <h2>Key features</h2>
              <div className="feature-grid">
                {p.features.map((f) => (
                  <div className="feature" key={f}><span><Icon name="check" /></span>{f}</div>
                ))}
              </div>
            </div>

            <div>
              <h2>Where it is used</h2>
              <div className="ideal">{p.applications.map((x) => <span key={x}>{x}</span>)}</div>
            </div>

            <div>
              <h2>Frequently asked questions</h2>
              <FaqList items={p.faqs} />
            </div>

            <div>
              <h2>Request a quote</h2>
              <ContactForm compact subject={`Quote for ${p.title}`} />
            </div>
          </div>

          <DetailAside
            heading="All Products"
            base="/products"
            current={p.slug}
            groups={[
              { title: 'Solar Products', items: productsByGroup('product') },
              { title: 'Solar Structures', items: productsByGroup('structure') },
              { title: 'Inverters & Energy Storage', items: ENERGY_BRANDS.map((x) => ({ slug: x.slug, title: x.name })) },
            ]}
          />
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <SectionTitle kicker="Explore more" title={isStructure ? 'More Solar Structures' : 'More Solar Products'} />
          <div className="related">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </div>
      </section>

      <CtaBand title={`Interested in ${p.title}?`} />
    </>
  );
}
