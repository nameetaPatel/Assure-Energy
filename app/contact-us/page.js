import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import { LOCATIONS, SITE, tel, mapsLink } from '@/data/site';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Assure Energy System in Hyderabad, Tirupati and Vijayawada. Call +91 9866244157 or email info@assureenergy.in.',
};


export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" tag="Let's power your next project together" img="rooftop" crumbs={[{ label: 'Contact Us' }]} />

      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Our locations" title="Visit or Call Us" />
          <div className="locs">
            {LOCATIONS.map((l) => (
              <div className="loc" key={l.t}>
                <span className="pin"><Icon name="pin" /></span>
                <h3>{l.t}</h3>
                <p>{l.a}</p>
                <a href={mapsLink(l.a)} target="_blank" rel="noopener noreferrer">Get directions →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap contact-grid">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2>We Reply Within One Working Day</h2>
            <p className="muted">Call, email or send a message. Share your bills and site details for a faster quote.</p>
            <div className="info-list">
              <div className="info"><div className="ic"><Icon name="pin" /></div><div><h3>Office address</h3><a href={mapsLink(SITE.address)} target="_blank" rel="noopener noreferrer">{SITE.address}</a></div></div>
              <div className="info"><div className="ic"><Icon name="mail" /></div><div><h3>Email address</h3>{SITE.emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}</div></div>
              <div className="info"><div className="ic"><Icon name="phone" /></div><div><h3>Phone</h3>{SITE.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</div></div>
              <div className="info"><div className="ic"><Icon name="clock" /></div><div><h3>Working hours</h3><p>{SITE.hours}</p></div></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="map-wrap">
            <iframe
              title="Assure Energy System head office map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
