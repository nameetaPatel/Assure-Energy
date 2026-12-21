import { notFound } from 'next/navigation';
import PageBanner from '@/components/PageBanner';
import DetailAside from '@/components/DetailAside';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import SectionTitle from '@/components/SectionTitle';
import Icon from '@/components/Icon';
import { ServiceCard } from '@/components/Cards';
import { SERVICES } from '@/data/site';

const find = (slug) => SERVICES.find((s) => s.slug === slug);

// Builds one static page per service at build time.
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  return { title: s.title, description: s.short, openGraph: { images: [`/img/${s.img}.jpg`] } };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();
  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageBanner title={s.title} tag={s.short} img={s.img} crumbs={[{ label: 'Services', href: '/services' }, { label: s.title }]} />

      <section className="sec">
        <div className="wrap detail">
          <div className="detail-main">
            <div className="detail-hero">
              <img src={`/img/${s.img}.jpg`} alt={s.title} />
            </div>

            <div className="lead">
              <h2>Overview</h2>
              {s.intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <div>
              <h2>What&apos;s included</h2>
              <div className="feature-grid">
                {s.features.map((f) => (
                  <div className="feature" key={f}><span><Icon name="check" /></span>{f}</div>
                ))}
              </div>
            </div>

            <div>
              <h2>Benefits</h2>
              <div className="benefits">
                {s.benefits.map(([t, d]) => (
                  <div className="benefit" key={t}><h3>{t}</h3><p>{d}</p></div>
                ))}
              </div>
            </div>

            <div>
              <h2>How it works</h2>
              <div className="mini-steps">
                {s.process.map(([t, d], i) => (
                  <div className="mini-step" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>
                ))}
              </div>
            </div>

            <div>
              <h2>Ideal for</h2>
              <div className="ideal">{s.idealFor.map((x) => <span key={x}>{x}</span>)}</div>
            </div>

            <div>
              <h2>Frequently asked questions</h2>
              <FaqList items={s.faqs} />
            </div>
          </div>

          <DetailAside
            heading="All Services"
            base="/services"
            current={s.slug}
            groups={[{ items: SERVICES }]}
          />
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <SectionTitle kicker="Explore more" title="Related Services" />
          <div className="related">{related.map((r) => <ServiceCard key={r.slug} s={r} />)}</div>
        </div>
      </section>

      <CtaBand title={`Interested in ${s.title}?`} />
    </>
  );
}
