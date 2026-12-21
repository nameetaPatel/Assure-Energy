import Link from 'next/link';
import Icon from './Icon';
import SocialLinks from './SocialLinks';
import { NAV, PRODUCTS, SITE, tel, mapsLink } from '@/data/site';

// Same footer design as the original site: red "Get in Touch" card + dark footer.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="getin-band">
        <div className="wrap">
          <div className="getin">
            <div>
              <h2>Get in Touch with Us</h2>
              <p>
                Connect with our team today for expert solar solutions, project guidance, and reliable customer
                support across Hyderabad, Tirupati and Visakhapatnam.
              </p>
              <div className="acts">
                <Link className="btn" href="/contact-us">Contact Us &rarr;</Link>
                <a className="btn amber" href={tel(SITE.phones[0])}><Icon name="phone" />{SITE.phones[0]}</a>
              </div>
            </div>
            <div className="art">
              <svg viewBox="0 0 300 200" aria-hidden="true">
                <defs>
                  <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#3b5fc4" />
                    <stop offset="1" stopColor="#1f3a8a" />
                  </linearGradient>
                </defs>
                <g transform="skewX(-12) translate(34 0)">
                  <rect x="24" y="24" width="210" height="130" rx="4" fill="#d8dde6" />
                  <g fill="url(#pn)">
                    <rect x="30" y="30" width="62" height="38" /><rect x="96" y="30" width="62" height="38" /><rect x="162" y="30" width="66" height="38" />
                    <rect x="30" y="72" width="62" height="38" /><rect x="96" y="72" width="62" height="38" /><rect x="162" y="72" width="66" height="38" />
                    <rect x="30" y="114" width="62" height="34" /><rect x="96" y="114" width="62" height="34" /><rect x="162" y="114" width="66" height="34" />
                  </g>
                  <g stroke="#ffffff" strokeOpacity=".28" strokeWidth=".8">
                    <path d="M46 30v118M61 30v118M77 30v118M112 30v118M127 30v118M143 30v118M178 30v118M194 30v118M211 30v118" />
                  </g>
                  <path d="M128 154v30M104 184h48" stroke="#9aa1ad" strokeWidth="5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <footer className="site-foot">
        <div className="wrap">
          <div className="foot">
            <div>
              <span className="logo-box"><img src="/img/logo.jpg" alt="Assure Energy System" /></span>
              <p>
                Assure Energy System delivers reliable, customized and cost-effective solar and backup power solutions
                for homes, businesses and industries since 2013.
              </p>
              <h4 className="fsocial-h">Follow Us</h4>
              <SocialLinks className="fsocial" />
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                {NAV.map((l) => (
                  <li key={l.href}><Link href={l.href}><Icon name="check" />{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Our Products</h4>
              <ul>
                {PRODUCTS.filter((p) => p.group === 'product').map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`}><Icon name="check" />{p.title}</Link></li>
                ))}
                <li><Link href="/products#structures"><Icon name="check" />Solar Structures</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact Info</h4>
              <div className="ci"><Icon name="phone" /><div>{SITE.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</div></div>
              <div className="ci"><Icon name="mail" /><div><a href="mailto:info@assureenergy.in">info@assureenergy.in</a><a href="mailto:sales@assureenergy.in">sales@assureenergy.in</a></div></div>
              <div className="ci"><Icon name="clock" /><div>{SITE.hours}</div></div>
              <div className="ci">
                <Icon name="pin" />
                <div>
                  <a href={mapsLink(SITE.address)} target="_blank" rel="noopener noreferrer">{SITE.address}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="copy">
            <span className="copy-text">Copyright © {year} Assure Energy System, All rights reserved.</span>
            <span className="credit">
              Design and Developed by{' '}
              {SITE.credit.url ? (
                <a href={SITE.credit.url} target="_blank" rel="noopener noreferrer">{SITE.credit.name}</a>
              ) : (
                <b>{SITE.credit.name}</b>
              )}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
