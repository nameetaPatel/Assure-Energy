import Link from 'next/link';
import { SITE, tel } from '@/data/site';

export default function CtaBand({ title = 'Not sure where to start?', text = 'Share your site details and monthly power use. We will come back with a plan and a quote.' }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="row">
          <Link className="btn light" href="/contact-us">Get a Free Quote</Link>
          <a className="btn ghost" href={tel(SITE.phones[0])}>Call {SITE.phones[0]}</a>
        </div>
      </div>
    </section>
  );
}
