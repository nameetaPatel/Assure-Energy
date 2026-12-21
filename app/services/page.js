import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import { SERVICES, STEPS } from '@/data/site';

export const metadata = {
  title: 'Solar Services',
  description: 'Solar net metering, consultation, tracking, planning and design, financial services and installation by Assure Energy System, Hyderabad.',
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Our Services" tag="Powering progress through solar innovation" img="field" crumbs={[{ label: 'Services' }]} />

      <section className="sec">
        <div className="wrap">
          <SectionTitle
            kicker="What we do"
            title="Six Services, From First Visit to Commissioning"
            text="Tailored solar services that simplify every step, from planning and financial guidance to installation support and efficient energy management."
          />
          <div className="rows">
            {SERVICES.map((s, i) => (
              <article className="row-item" key={s.slug} id={s.slug}>
                <div className="pic">
                  <img src={`/img/${s.img}.jpg`} alt={s.title} loading="lazy" />
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <span className="eyebrow">Service</span>
                  <h2>{s.title}</h2>
                  <p>{s.short}</p>
                  <ul className="ticks two">
                    {s.features.slice(0, 4).map((f) => <li key={f}><Icon name="check" />{f}</li>)}
                  </ul>
                  <div className="row-actions">
                    <Link className="btn" href={`/services/${s.slug}`}>View details</Link>
                    <Link className="btn outline" href="/contact-us">Enquire now</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <SectionTitle kicker="How we work" title="Our Work Process" light />
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step" key={s.t}>
                <span className="circ"><span className="num">{i + 1}</span><Icon name={s.icon} /></span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
