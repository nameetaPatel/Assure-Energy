import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import StatsBand from '@/components/StatsBand';
import WhyTabs from '@/components/WhyTabs';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import Partners from '@/components/Partners';

export const metadata = {
  title: 'About Us',
  description: 'Assure Energy System: Hyderabad-based renewable energy company since 2013, with operations in Hyderabad, Tirupati and Visakhapatnam.',
};

const CITIES = [
  ['Hyderabad', 'Head office and godown. Residential, commercial and industrial projects across Telangana.'],
  ['Tirupati', 'Operations office serving Rayalaseema and southern Andhra Pradesh.'],
  ['Vijayawada & Visakhapatnam', 'Operations for coastal Andhra Pradesh, including the Gannavaram operation address in Krishna District.'],
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" tag="Economizing renewables since 2013" img="installers" crumbs={[{ label: 'About Us' }]} />

      <section className="sec">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2>Economizing Renewables Since 2013</h2>
            <p>Assure Energy System is a Hyderabad-based renewable energy and material handling company. We specialize in grid-connected and off-grid solar solutions, UPS systems, industrial batteries and motive power services.</p>
            <p>We deliver customized, efficient and economical energy solutions for residential, commercial and industrial requirements, with operations in Hyderabad, Tirupati and Visakhapatnam.</p>
            <p>As an authorized channel partner for MNRE, Telangana and Andhra Pradesh DISCOMs, Adani Solar and Amara Raja Energy &amp; Mobility, we provide reliable products and professional expertise. Our vision, &ldquo;Economizing Renewables&rdquo;, drives our focus on energy optimization, innovation and sustainable power solutions.</p>
            <div className="row-actions"><Link className="btn" href="/services">Our services</Link><Link className="btn outline" href="/contact-us">Contact us</Link></div>
          </div>
          <dl className="facts">
            <div><dt>Established</dt><dd>2013</dd></div>
            <div><dt>Head office</dt><dd>Tirumalagiri, Secunderabad, Telangana</dd></div>
            <div><dt>Operations</dt><dd>Hyderabad, Tirupati, Visakhapatnam</dd></div>
            <div><dt>Focus</dt><dd>On-grid and off-grid solar, UPS, industrial batteries, motive power</dd></div>
            <div><dt>Partners</dt><dd>MNRE, Telangana and AP DISCOMs, Adani Solar, Amara Raja</dd></div>
          </dl>
        </div>
      </section>

      <StatsBand />

      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Vision and approach" title="What Guides Our Work" />
          <div className="mv">
            <div className="mv-card"><img src="/img/field.jpg" alt="Solar panels in a green field" /><div className="body"><h3>Our Vision</h3><p>To economize renewables: make clean power cost less to buy, run and maintain, so more homes, businesses and industries can switch.</p></div></div>
            <div className="mv-card"><img src="/img/installers.jpg" alt="Installation crew at work" /><div className="body"><h3>Our Approach</h3><p>Survey the site, size the system to the load, install to approved standards and stay on for service. One accountable team from first visit to long-term support.</p></div></div>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <SectionTitle align="left" kicker="Why choose us" title="Why Customers Choose Assure" />
          <WhyTabs />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Where we work" title="Three Cities, One Standard" />
          <div className="cities">
            {CITIES.map(([t, d]) => (
              <div className="city" key={t}><span><Icon name="pin" /></span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <Partners />
        </div>
      </section>

      <CtaBand title="Talk to the Assure team" text="Share your site details and we will suggest the right system." />
    </>
  );
}
