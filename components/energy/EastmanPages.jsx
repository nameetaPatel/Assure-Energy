import Link from 'next/link';
import Icon from '@/components/Icon';
import { EHead, Ticks } from './Blocks';
import { SpecTabs, GiftGrid } from './Interactive';
import { EASTMAN_SPECS, EASTMAN_HYBRID_SPECS, HYBRID_COMPARE, GIFTS, eimg } from '@/data/energy';

const EASTMAN_ASSURE = [
  { t: 'AI-powered voice bot', icon: 'chat', p: ['Instant support anytime, without waiting or follow-ups.', 'Raise requests and check warranty or complaint status in seconds.'], line: '78884 78885', href: 'tel:+917888478885' },
  { t: '24x7 call centre', icon: 'phone', p: ['Expert help is available day or night.', 'Quick, reliable support for installation, service and troubleshooting.'], line: '1800-419-8610', href: 'tel:18004198610' },
  { t: 'Online complaint management', icon: 'search', p: ['Track your complaint in real time with complete visibility.', 'Stay informed at every step until your issue is resolved.'] },
  { t: 'Eastman Assure portal', icon: 'shield', p: ['One place for all your service needs.', 'Manage warranty, complaints and service history with ease.'], line: 'www.eastmanassure.com', href: 'https://www.eastmanassure.com' },
];

// ===================================================================
//  1. Eastman PartnerFirst Rewards: Gift Catalogue
// ===================================================================
export function RewardsPage({ p }) {
  const trips = GIFTS.filter((g) => g.c === 'travel').length;
  return (
    <div className="e-prod" id={p.slug}>
      <section className="rw-hero">
        <div className="wrap rw-hero-grid">
          <div>
            <span className="rw-brand">Eastman · Dealer loyalty program</span>
            <h2 className="sec-h"><span>PartnerFirst</span> Rewards Program</h2>
            <p className="rw-tag">Powering Loyalty. Rewarding Growth.</p>
            <p className="rw-dates"><span>Program duration</span>1st January 2026 to 31st December 2026</p>
            <p className="rw-by">An exclusive dealer loyalty program by <b>Eastman Auto &amp; Power Limited</b>.</p>
            <div className="e-btns">
              <a className="btn e-btn-y" href="#rewards">Browse the gift catalogue</a>
              <a className="btn ghost" href="#enrol">How to enrol</a>
            </div>
          </div>
          <div className="rw-cover"><img src={eimg('gift-cover')} alt="Eastman PartnerFirst Rewards Program gift catalogue cover" /></div>
        </div>
      </section>

      <section className="rw-stats">
        <div className="wrap">
          <div><b>{GIFTS.length}</b><span>rewards to choose from</span></div>
          <div><b>10,001</b><span>points to redeem your first reward</span></div>
          <div><b>{trips}</b><span>international holidays</span></div>
          <div><b>12 months</b><span>to earn: all of 2026</span></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="How it works" title="Earn on every Eastman order, redeem for what you love" />
          <ol className="rw-steps">
            <li><b>1</b><h3>Enrol on the PowerOne App</h3><p>Download the Eastman PowerOne App from Google Play or the App Store and register as a partner.</p></li>
            <li><b>2</b><h3>Earn points</h3><p>Collect points on your Eastman purchases throughout the program year.</p></li>
            <li><b>3</b><h3>Redeem rewards</h3><p>Pick any reward your points cover, or choose Eastman products using your earned points.</p></li>
          </ol>
        </div>
      </section>

      <section className="sec rw-cat" id="rewards">
        <div className="wrap">
          <EHead center kicker="Gift catalogue 2026" title="Choose your reward" text="From a 10,001-point microwave to a 10,00,001-point Maruti Suzuki Baleno. Filter by category to find yours." />
          <GiftGrid />
          <p className="e-note center">*Dealers can choose Eastman products using their earned points. Vehicles are ex-showroom. Rewards and points are as listed in Eastman&apos;s 2026 gift catalogue and may be changed by Eastman.</p>
        </div>
      </section>

      <section className="rw-enrol" id="enrol">
        <div className="wrap rw-enrol-grid">
          <div className="rw-bubble"><h2>Haven&apos;t enrolled yet?</h2></div>
          <div>
            <h3>Download the PowerOne App</h3>
            <span className="rw-pill">Enrol today</span>
            <p>Contact your distributor or Eastman representative to get started. Buying Eastman through Assure Energy System? Our team can help you with enrolment and orders.</p>
            <ul className="rw-contacts">
              <li><Icon name="phone" /><a href="tel:+911244682650">+91-124-4682650</a></li>
              <li><Icon name="wa" /><a href="https://wa.me/917872878728" target="_blank" rel="noopener noreferrer">78728 78728</a></li>
              <li><Icon name="mail" /><a href="mailto:support@eaplworld.com">support@eaplworld.com</a></li>
            </ul>
            <Link className="btn e-btn-y" href="#enquire">Talk to Assure Energy</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  2. Eastman Solar Grid Tie Inverters (GridXcel + SolarLink)
// ===================================================================
const WHY_EASTMAN = [
  ['bolt', 'High efficiency MPPT (up to 98.5%)', 'Delivers maximum solar energy conversion with advanced MPPT technology, ensuring higher generation and faster ROI.'],
  ['rupee', 'Zero electricity bills with net metering', 'Exports excess solar power to the grid and earns credits through net metering, significantly reducing electricity bills.'],
  ['grid', 'Grid synchronisation technology', 'Automatically matches grid voltage, frequency and phase for seamless and safe power transfer to the utility grid.'],
  ['sun', 'Wide input voltage range', 'Operates efficiently even in fluctuating sunlight, ensuring consistent performance throughout the day.'],
  ['tools', 'Compact, lightweight & easy installation', 'Modern transformerless design makes the inverter compact, lightweight and easy to install in homes and commercial spaces.'],
  ['shield', 'Advanced safety (IP65 / anti-islanding)', 'IP65 protection and anti-islanding safety ensure reliable operation even in harsh weather and grid failures.'],
];

export function GridTiePage({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="eg-hero">
        <div className="wrap eg-hero-grid">
          <div>
            <span className="e-kick light">Eastman Solar · #TheWiseChoice</span>
            <h2 className="sec-h">Solar Grid Tie Inverters</h2>
            <p>High-efficiency on-grid inverters from 3 kW to 110 kW for homes and industries. They sync with the utility grid, feed excess power back and bring electricity bills to near zero.</p>
            <ul className="eg-chips">
              <li>Up to 98.75% efficiency</li><li>3 kW – 110 kW</li><li>IP65</li><li>10-year warranty*</li>
            </ul>
            <div className="e-btns">
              <a className="btn e-btn-y" href="#specs">View specifications</a>
              <a className="btn ghost" href="#enquire">Get a quote</a>
            </div>
          </div>
          <div className="eg-hero-pics">
            <img className="a" src={eimg('gridxcel-1p')} alt="Eastman GridXcel single phase solar grid tie inverter" />
            <img className="b" src={eimg('solarlink-3p')} alt="Eastman SolarLink three phase solar grid tie inverter" />
          </div>
        </div>
      </section>

      <section className="eg-subsidy">
        <div className="wrap">
          <div><span>Government subsidy available</span><b>PM Surya Ghar Muft Bijli Yojana</b></div>
          <div className="r"><span>Avail central government subsidy</span><b>₹78,000 + additional state subsidy*</b></div>
        </div>
        <p className="wrap eg-sub-note">*Subsidy is available only for residential rooftop installations. We handle the application with you.</p>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Why choose Eastman" title="Built for higher generation and safer grid export" />
          <div className="eg-why">
            {WHY_EASTMAN.map(([icon, t, d]) => (
              <div key={t}><span><Icon name={icon} /></span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead center kicker="Two series" title="GridXcel and SolarLink" text="Both series are powered by Eastman Intelligence and come with a 10-year warranty*." />
          <div className="eg-series">
            <article>
              <div className="eg-series-pic"><img src={eimg('gridxcel-install')} alt="GridXcel inverter installed on a home wall with ACDB and DCDB" loading="lazy" /><img className="prod" src={eimg('gridxcel-3p')} alt="" loading="lazy" /></div>
              <div className="eg-series-body">
                <h3>Grid<span>X</span>cel</h3>
                <p>For homes, shops and small commercial roofs.</p>
                <ul><li><b>3 – 6 kW</b>Single phase</li><li><b>5 – 20 kW</b>Three phase</li></ul>
                <a href="#specs" className="more">GridXcel specifications →</a>
              </div>
            </article>
            <article>
              <div className="eg-series-pic"><img src={eimg('solarlink-install')} alt="SolarLink inverter installed on a home wall" loading="lazy" /><img className="prod" src={eimg('solarlink-1p')} alt="" loading="lazy" /></div>
              <div className="eg-series-body">
                <h3>Solar<span>Link</span></h3>
                <p>From rooftops to large industrial plants.</p>
                <ul><li><b>3 – 6 kW</b>Single phase</li><li><b>30 – 110 kW</b>Three phase</li></ul>
                <a href="#specs" className="more">SolarLink specifications →</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap eg-two">
          <div className="eg-box">
            <h3><Icon name="shield" />Reliability<small>Life. Uninterrupted.</small></h3>
            <dl>
              <dt>Wide temperature range: −25 °C to +60 °C</dt><dd>Works in hot summers and cold winters; the weather never affects solar system performance.</dd>
              <dt>Type II surge protection on DC &amp; AC sides</dt><dd>Protects the system from lightning and grid spikes on both the solar and grid side, no extra device needed.</dd>
              <dt>EastmanONE App &amp; IoT-enabled system</dt><dd>Monitor generation, faults and alerts from the app. Data is stored on Indian servers.</dd>
            </dl>
          </div>
          <div className="eg-box">
            <h3><Icon name="rupee" />Total cost of ownership<small>A lifetime of value.</small></h3>
            <dl>
              <dt>Low start-up voltage</dt><dd>Starts generating earlier in the morning and continues later in the evening: more free electricity every day.</dd>
              <dt>High DC input voltage</dt><dd>More panels per string, so less cabling, lower installation cost and higher system efficiency.</dd>
              <dt>High AC output current</dt><dd>Runs all your appliances together; nothing slows down even when everything is on.</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="sec soft" id="specs">
        <div className="wrap">
          <EHead kicker="Technical specifications" title="Choose your model" />
          <SpecTabs
            tables={[EASTMAN_SPECS.gridxcel1p, EASTMAN_SPECS.gridxcel3p, EASTMAN_SPECS.solarlink1p, EASTMAN_SPECS.solarlink3p]}
            note="As part of regular product updates, Eastman may revise specifications without prior notice. *T&C apply."
          />
        </div>
      </section>

      <section className="sec eg-app">
        <div className="wrap eg-app-grid">
          <div className="eg-app-pics">
            <img src={eimg('eastman-app')} alt="EastmanONE App dashboard on a phone" loading="lazy" />
            <img src={eimg('eastman-wifi')} alt="Eastman Wi-Fi Stick" loading="lazy" />
          </div>
          <div>
            <EHead kicker="EastmanONE App" title="Smart control in your hands" text="Plug the Eastman Wi-Fi Stick into your inverter and watch your solar plant from your phone, anytime, anywhere." />
            <ol className="eg-app-list">
              <li><b>Eastman Wi-Fi Stick</b>Plug it in to connect the inverter to the app. No wiring, no setup hassle. (GSM stick also supported.)</li>
              <li><b>Real-time monitoring</b>Input/output status, solar generation and load, live on your phone.</li>
              <li><b>Multi-device connectivity</b>Monitor multiple inverters and locations in one app.</li>
              <li><b>Reports with smart alerts</b>Daily, monthly and yearly statistics plus instant fault and maintenance alerts.</li>
              <li><b>Secure data on Indian servers</b>Encrypted cloud storage, compliant with Indian data regulations.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead center kicker="Eastman Assure promise" title="Round-the-clock service" text="Quick resolutions, proactive support and peace of mind, every step of the way." />
          <div className="eg-assure">
            {EASTMAN_ASSURE.map((a) => (
              <div key={a.t}>
                <h3><Icon name={a.icon} />{a.t}</h3>
                <Ticks items={a.p} />
                {a.line && <a className="eg-line" href={a.href} target={a.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{a.line}</a>}
              </div>
            ))}
          </div>
          <p className="eg-247">We are 24x7 available · WhatsApp <a href="https://wa.me/917872878728">+91 78728 78728</a> · Toll free <a href="tel:18004198610">1800 419 8610</a></p>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  3. Eastman Solar Hybrid Inverter IP65 (Low Voltage)
//  Content from brochure EAPL/IP65LV/2026/V1.
const HY_VS = [
  ['shield', 'Grid safe & compliant', 'iTHD < 3%: fully grid compliant', 'iTHD < 15%: risk of grid non-compliance'],
  ['bolt', 'Superior efficiency', '97.6% efficiency: maximum solar harvest', 'Only 85% efficiency: 15% energy lost'],
  ['rupee', 'Subsidy secured', '100% eligible for PM Surya Ghar: up to ₹78,000', 'Risk of losing subsidy, higher upfront cost'],
  ['tools', 'Tough & compact', 'IP65 dust & rain proof: no enclosure, install anywhere', 'No IP rating: needs extra space, no weather protection'],
  ['meter', 'Perfect power factor', 'Power factor 1.0: 100% productive energy', 'Power factor 0.96: less efficient'],
];

const HY_WINS = [
  { t: 'vs. GenSet', p: ['No fuel, no noise, no emissions', 'Instant switchover (< 10 ms)', '10-year TCO up to 60% lower', 'ROI: 4–5 years with solar', 'Modular & easily scalable'] },
  { t: 'vs. IP20 / transformer', p: ['No enclosure or indoor room needed', 'Saves civil & BOS installation costs', 'Higher efficiency (97.6%)', 'Outdoor grade: rain & dust ready', 'Faster deployment, lighter footprint'] },
  { t: 'vs. grid tie inverter', p: ['Stays on during grid outages', 'Native DC battery integration', 'Dual operation: on-grid + off-grid', 'Night-time power from battery', 'Full energy independence path'] },
];

const HY_MODELS = [
  {
    key: '1p', name: 'Single phase', range: '3 kW & 5 kW', models: 'ESHY-3KW-L-1P · ESHY-5KW-L-1P',
    photo: 'ip65-rooftop', img: 'ip65-1p',
    reliability: [
      ['Max. charging / discharging current', 'The battery charges fast and gives back every bit of stored power when you need it.'],
      ['Connect up to 10 units in parallel', 'Need more capacity? Just add inverters; no need to replace what you already have.'],
      ['Type II SPD on AC and DC side', 'Protects the system from lightning and grid spikes on both solar and grid side, no extra device needed.'],
    ],
    tco: [
      ['Full power at low voltage', 'Produces power from early morning to late evening: more hours of free electricity every day.'],
      ['Double MPPT', 'Two independent trackers: shading on one side does not affect the other.'],
      ['Maximum PV input voltage', 'More panels per string: less cabling, lower installation cost, higher efficiency.'],
    ],
  },
  {
    key: '3p', name: 'Three phase', range: '5 kW & 10 kW', models: 'EHY-5KW-3P · EHY-10KW-3P',
    photo: 'ip65-house', img: 'ip65-3p',
    reliability: [
      ['High charging & discharging current', 'Up to 210 A: the battery charges fast and delivers stored power when you need it.'],
      ['IP65 enclosure', 'Install it on your terrace or outside wall; rain, dust and humidity will not affect performance.'],
      ['Peak power surge handling', 'No more tripping when your AC or pump starts: 2× rated power for 10 s off-grid.'],
    ],
    tco: [
      ['Higher efficiency: 97.6%', 'Very little electricity is wasted in conversion, so almost all your solar reaches your home.'],
      ['Maximum DC overloading: 30%', 'Takes in more power from the panels, charges the battery faster and backs you up when it matters.'],
      ['Double MPPT', 'Two independent trackers: shade on one side never hurts the other.'],
    ],
  },
];

export function HybridPage({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="eh-hero">
        <div className="wrap eh-hero-grid">
          <div>
            <span className="e-kick light">Eastman Solar · #TheWiseChoice</span>
            <h2 className="sec-h">Solar Hybrid Inverter <span>IP65</span> <small>(Low Voltage)</small></h2>
            <p>Purpose-built for India&apos;s demanding power environment. It manages solar PV, battery bank and grid (DISCOM) together, cuts bills at peak tariff hours and switches to backup in under 10 ms during power cuts, keeping fans, pumps and refrigerators running.</p>
            <div className="eh-ranges">
              <div><b>3 kW &amp; 5 kW</b>Single phase · low voltage</div>
              <div><b>5 kW &amp; 10 kW</b>Three phase · low voltage</div>
            </div>
            <div className="e-btns">
              <a className="btn e-btn-y" href="#ip65-specs">View specifications</a>
              <a className="btn ghost" href="#enquire">Get a quote</a>
            </div>
          </div>
          <div className="eh-hero-pics">
            <img className="b" src={eimg('ip65-3p')} alt="Eastman OptiGrid three phase solar hybrid inverter IP65" />
            <img className="a" src={eimg('ip65-1p')} alt="Eastman SunBridge single phase solar hybrid inverter IP65" />
          </div>
        </div>
      </section>

      <section className="eh-warranty">
        <div className="wrap">
          <b><span>10</span> years warranty on hybrid inverter*</b>
          <span>10 years of assurance: peace of mind</span>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Why choose Eastman" title="Eastman IP65 vs. a transformer based hybrid inverter" />
          <div className="eh-vs">
            <div className="eh-vs-head" aria-hidden="true"><span /><span>Eastman Solar Hybrid IP65</span><span>Transformer based</span></div>
            {HY_VS.map(([icon, t, a, b]) => (
              <div key={t} className="eh-vs-row">
                <h3><Icon name={icon} />{t}</h3>
                <p className="yes"><Icon name="check" />{a}</p>
                <p className="no">{b}</p>
              </div>
            ))}
          </div>
          <p className="e-note">*Subsidy is available only for residential rooftop installations. *T&amp;C apply.</p>
        </div>
      </section>

      <section className="eh-home">
        <img src={eimg('ip65-home')} alt="Eastman hybrid inverter and lithium battery mounted on the outside wall of a home" loading="lazy" />
        <div className="wrap">
          <div className="eh-home-card">
            <span className="e-kick">Residential solar with storage</span>
            <h3>Making rooftops profitable</h3>
            <p>Mount the inverter and battery on an outside wall. The IP65 enclosure means no cabinet, no indoor room and less civil work.</p>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead center kicker="Two ranges" title="Choose single phase or three phase" text="Both ranges are powered by Eastman Intelligence and monitored through the EastmanONE App." />
          <div className="eh-models">
            {HY_MODELS.map((m) => (
              <article key={m.key}>
                <div className="eg-series-pic"><img src={eimg(m.photo)} alt="" loading="lazy" /><img className="prod" src={eimg(m.img)} alt={`Eastman ${m.name.toLowerCase()} solar hybrid inverter`} loading="lazy" /></div>
                <div className="eh-model-body">
                  <span className="eh-model-tag">{m.name} (LV)</span>
                  <h3>{m.range}</h3>
                  <p className="eh-model-codes">{m.models}</p>
                  <div className="eh-model-cols">
                    <div>
                      <h4><Icon name="shield" />Reliability<small>Life. Uninterrupted.</small></h4>
                      <dl>{m.reliability.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
                    </div>
                    <div>
                      <h4><Icon name="rupee" />Total cost of ownership<small>A lifetime of value.</small></h4>
                      <dl>{m.tco.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Compare" title="Why Solar Hybrid Inverter (IP65) is #TheWiseChoice" />
          <div className="eh-wins">
            {HY_WINS.map((w, i) => (
              <div key={w.t} className={i === 1 ? 'alt' : ''}>
                <h3>{w.t}</h3>
                <Ticks items={w.p} />
              </div>
            ))}
          </div>
          <SpecTabs tables={HYBRID_COMPARE} />
          <p className="eh-discom"><Icon name="check" />100% DISCOM compliant: iTHD &lt; 3% and power factor meet DISCOM requirements, and the inverter is eligible for PM Surya Ghar Yojana subsidy.</p>
        </div>
      </section>

      <section className="sec soft" id="ip65-specs">
        <div className="wrap">
          <EHead kicker="Technical specifications" title="Solar Hybrid Inverter IP65 models" />
          <SpecTabs
            tables={[EASTMAN_HYBRID_SPECS.hy1p, EASTMAN_HYBRID_SPECS.hy3p]}
            note="As part of regular product updates, specifications may be revised without prior notification. *T&C apply. A Wi-Fi stick is supplied by default; the inverter also works with a GSM stick."
          />
        </div>
      </section>
    </div>
  );
}
