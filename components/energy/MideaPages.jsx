import Link from 'next/link';
import Icon from '@/components/Icon';
import { EHead, Ticks, SpecSheet } from './Blocks';
import { SpecTabs, Picker } from './Interactive';
import { MIDEA_SPECS, MIDEA_TOWER, eimg } from '@/data/energy';

// Company strip shown on every Midea page.
export function MideaFacts() {
  return (
    <section className="md-facts">
      <div className="wrap">
        <div className="md-facts-intro">
          <span className="e-kick light">About Midea · &ldquo;Energy Links All&rdquo;</span>
          <p>Midea Hiconics, Midea Group&apos;s energy business since 2003, brings 20+ years of power electronics expertise to residential storage, drives and PV.</p>
        </div>
        <ul>
          <li><b>1968</b>Midea Group founded</li>
          <li><b>$56.82 B</b>Revenue 2024</li>
          <li><b>190 K</b>Employees</li>
          <li><b>#246</b>Fortune Global 500, 2025</li>
          <li><b>200+</b>Countries and regions</li>
        </ul>
      </div>
    </section>
  );
}

function Pillars({ items }) {
  return (
    <div className="md-pillars">
      {items.map(([icon, t, list]) => (
        <div key={t} className="md-pillar">
          <h3><Icon name={icon} />{t}</h3>
          <Ticks items={list} />
        </div>
      ))}
    </div>
  );
}

// ===================================================================
//  Midea All-in-One System (PowerInfi G2 + HiEnergy)
// ===================================================================
export function MideaAioPage({ p }) {
  const tower = MIDEA_TOWER.map((t) => ({
    key: t.kwh,
    label: `${t.kwh} kWh`,
    visual: t.modules,
    stats: [
      ['Rated / usable capacity', `${t.rated} / ${t.kwh} kWh`],
      ['Battery modules (MH-BAT5.0-HPE)', `${t.modules} × 5 kWh · ${t.stacks}`],
      ['Charge / discharge power', t.power],
      ['Battery weight', `${t.weight} kg`],
      ['Cell & cycle life', 'LFP · 6000 cycles @ 70% SOH'],
    ],
  }));
  return (
    <div className="e-prod" id={p.slug}>
      <section className="md-bleed" style={{ '--bg': `url(${eimg('midea-powerinfi')})` }}>
        <div className="wrap">
          <span className="e-kick light">Midea · Residential energy storage</span>
          <h2 className="sec-h">All-in-One<br />Energy Storage System</h2>
          <p>Inverter and LFP battery in one stackable tower. Choose the PowerInfi G2 or HiEnergy series, from 3 kW to 15 kW and 5 kWh to 40 kWh.</p>
          <div className="md-ranges">
            <div><b>3–8 kW / 5–40 kWh</b>Single phase</div>
            <div><b>5–15 kW / 5–40 kWh</b>Three phase</div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="PowerInfi series G2" title="Powerful, smart, flexible and reliable" />
          <Pillars items={[
            ['bolt', 'Powerful', ['20A PV input, compatible with all residential modules', '3 MPPTs for flexible arrays', '200% DC/AC ratio for more power', '200% EPS peak output for 10 s']],
            ['chat', 'Smart', ['10 ms on/off-grid transition', 'Smart fault detection, maximum output', 'Supports TOU and VPP', 'Unbalanced three-phase output']],
            ['grid', 'Flexible', ['Seamless integration with Midea heat pumps', 'DC-DC supports mixed batteries', 'Up to 6 inverters in parallel', '15-min install, 10-min OTA upgrade']],
            ['shield', 'Reliable', ['8-level battery protection', 'Meets global safety standards', 'Module AFCI, IP66 rated', 'Insulation and leakage protection']],
          ]} />
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap md-tower">
          <div>
            <EHead kicker="Build your stack" title="Pick a battery capacity" text="PowerInfi G2 grows in 5 kWh modules, from one module to two stacks of four. Tap a size to see what you get." />
          </div>
          <Picker title="Battery capacity" options={tower} start={1} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap md-alt">
          <div className="md-alt-pic"><img src={eimg('midea-hienergy')} alt="Midea HiEnergy all-in-one storage unit beside a modern home" loading="lazy" /></div>
          <div>
            <EHead kicker="Also available · HiEnergy series" title="Slim all-in-one for modern homes" text="3.68–6 kW / 5–30 kWh single phase and 8–15 kW / 5–40 kWh three phase." />
            <div className="md-mini">
              <div><h3>Ultimate safety</h3><p>5-level cell protection, advanced thermal management, system function safety, cyber security for operation and data.</p></div>
              <div><h3>Easy installation</h3><p>Stackable modular design, quick plug with no extra wiring, installation under 20 min, 5-min commissioning.</p></div>
              <div><h3>Residential integration</h3><p>IP65, −20 to 55 °C operation, home appliance power integration, super slim and silent.</p></div>
              <div><h3>Smart control</h3><p>Third-party EMS compatible, TOU with 6 time schedules, VPP ready, seamless on/off-grid transition.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead kicker="Technical specifications" title="PowerInfi G2 and HiEnergy models" />
          <SpecTabs tables={[MIDEA_SPECS.powerinfi1p, MIDEA_SPECS.powerinfi3p, MIDEA_SPECS.hienergy1p, MIDEA_SPECS.hienergy3p]} note="Battery warranty: 10 years or cell cycle life, whichever is reached first. Specifications are subject to change without notice." />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Where clean energy meets smart living" title="One system for the whole home" />
          <div className="md-arch">
            <div><Icon name="grid" /><h3>Integrated &amp; scalable</h3><p>Up to 6 units in parallel, hybrid integration with diesel generators and AC-coupled PV systems, and flexible expansion.</p></div>
            <div><Icon name="bolt" /><h3>Intelligent orchestration</h3><p>Optimises heat pumps, EV charging and household loads in real time based on solar, battery state, tariffs and usage.</p></div>
            <div><Icon name="chat" /><h3>App &amp; cloud monitoring</h3><p>Wi-Fi to cloud with the HiEco app and web portal: generation, battery and faults from anywhere.</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  Midea PowerX1 Hybrid Inverter
// ===================================================================
export function MideaPowerX1Page({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="mx-hero">
        <div className="wrap mx-hero-grid">
          <div>
            <span className="e-kick">Midea · PowerX1 series</span>
            <h2 className="sec-h">Hybrid Inverter</h2>
            <p>A hybrid inverter that works with your own batteries: high-power modules, AC coupling, diesel generators and Midea heat pumps.</p>
            <div className="md-ranges dark">
              <div><b>3–6 kW / 5–20 kWh</b>Single phase</div>
              <div><b>20–30 kW / 20–120 kWh</b>Three phase</div>
            </div>
            <div className="e-btns"><a className="btn e-btn-b" href="#specs">View specifications</a><a className="btn outline" href="#enquire">Get a quote</a></div>
          </div>
          <div className="mx-pic"><img src={eimg('midea-powerx1')} alt="Midea PowerX1 hybrid inverter with battery on a terrace" /></div>
        </div>
      </section>

      <section className="mx-stats">
        <div className="wrap">
          <div><b>18A</b>PV input for high-power modules</div>
          <div><b>200%</b>DC/AC ratio, max out your roof</div>
          <div><b>200%</b>EPS peak output</div>
          <div><b>10 ms</b>on/off-grid transition</div>
          <div><b>×6</b>inverters in parallel</div>
          <div><b>120–800 V</b>battery voltage range</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Why PowerX1" title="Powerful, flexible and smart" />
          <div className="mx-cols">
            <div><span>01</span><h3>Powerful</h3><Ticks items={['18A PV input for high-power modules', '200% DC/AC ratio', '200% EPS peak output', 'Supports dual battery stacks for bigger backup']} /></div>
            <div><span>02</span><h3>Flexible</h3><Ticks items={['AC coupling and diesel generator ready', 'Midea heat pump integration', 'Up to 6 inverters in parallel', 'Works with Midea and third-party batteries']} /></div>
            <div><span>03</span><h3>Smart</h3><Ticks items={['10 ms on/off-grid transition', 'TOU, VPP, peak shaving, dynamic control', '100% three-phase unbalanced output', 'Smart Home App monitoring']} /></div>
          </div>
        </div>
      </section>

      <section className="sec soft" id="specs">
        <div className="wrap">
          <EHead kicker="Technical specifications" title="PowerX1 models" />
          <SpecTabs tables={[MIDEA_SPECS.powerx1p, MIDEA_SPECS.powerx3p]} note="Specifications are subject to change without notice." />
        </div>
      </section>

      <section className="sec">
        <div className="wrap md-alt rev">
          <div className="md-alt-pic"><img src={eimg('midea-ocean')} alt="Home energy system overlooking the sea" loading="lazy" /></div>
          <div>
            <EHead kicker="Pair it with" title="Midea home batteries" text="The single-phase PowerX1 runs on 40–60 V lithium or lead-acid batteries, such as the Midea 51.2 V stackable and rack-mount packs. The three-phase models take high-voltage batteries from 160 to 750 V." />
            <Link className="btn e-btn-b" href="#midea-home-battery">See Midea Home Battery</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  Midea Home Battery (stackable + rack-mount)
// ===================================================================
export function MideaBatteryPage({ p }) {
  const sizes = MIDEA_SPECS.stackable.cols.map((_, i) => {
    const r = (label) => MIDEA_SPECS.stackable.rows.find((x) => x[0].startsWith(label))[i + 1];
    return {
      key: i,
      label: `${r('Nominal')} kWh`,
      visual: i + 1,
      stats: [
        ['Nominal / usable energy', `${r('Nominal')} / ${r('Usable')} kWh`],
        ['Max. charge / discharge power', `${r('Max. charge')} kW`],
        ['Continuous / peak current', `${r('Max. continuous')} A / ${r('Peak')} A`],
        ['Stackable size · weight', `${r('Size')} mm · ${r('Weight')} kg`],
        ['Models', `${MIDEA_SPECS.stackable.cols[i]} · ${MIDEA_SPECS.rack.cols[i]}`],
      ],
    };
  });
  return (
    <div className="e-prod" id={p.slug}>
      <section className="mb-hero" style={{ '--bg': `url(${eimg('midea-stack-battery')})` }}>
        <div className="wrap">
          <span className="e-kick light">Midea · Low voltage home battery</span>
          <h2 className="sec-h">Home Battery</h2>
          <p>51.2 V LiFePO₄ batteries for your home, in a stackable design for walls and floors or a rack-mount design for cabinets. 5.1 kWh to 20.4 kWh.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap mb-two">
          <article>
            <img src={eimg('midea-stack-battery')} alt="Midea stackable home battery mounted outside a house at night" loading="lazy" />
            <div>
              <span className="e-kick">MH-BATS-LST</span>
              <h2>Stackable battery</h2>
              <ul className="mb-tags"><li>IP65</li><li>Floor or wall</li><li>10-year warranty*</li></ul>
              <Ticks items={['No internal wiring, plug-and-play design', 'Set up by a single person', 'Built-in heating, −20 °C to 55 °C', 'Expandable to 4 units (20.4 kWh)']} />
            </div>
          </article>
          <article>
            <img src={eimg('midea-rack-battery')} alt="Midea rack-mount home battery powering a reading tent" loading="lazy" />
            <div>
              <span className="e-kick">MH-BATS-LRA</span>
              <h2>Rack-mount battery</h2>
              <ul className="mb-tags"><li>IP20</li><li>Floor mounted</li><li>5-year warranty*</li></ul>
              <Ticks items={['Standard rack pack, 440 × 133 × 570 mm', 'LiFePO₄ cells for safety and long life', '100A peak discharge', 'Expandable to 4 units (20.4 kWh)']} />
            </div>
          </article>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap md-tower">
          <div>
            <EHead kicker="Size it" title="How many packs do you need?" text="Each pack adds 5.1 kWh. Two or more packs double the charge and discharge power." />
            <Ticks items={['Smart BMS with remote monitoring', 'Auto networking between packs', '6000 cycles at 0.5C/0.5C @ 70% SOH', 'Eco-friendly, non-toxic materials']} />
          </div>
          <Picker title="Number of battery packs" options={sizes} unitLabel="pack" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead kicker="Technical specifications" title="Battery system models" />
          <SpecTabs tables={[MIDEA_SPECS.stackable, MIDEA_SPECS.rack]} note="*Warranty is valid for the warranty period or the cell cycle life, whichever is reached first." />
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  Midea PowerDeck Balcony Solar
// ===================================================================
const MICRO_SPECS = [
  ['Model', 'MH-MCIV0.8-SN microinverter'],
  ['Max. / nominal output power', '800 W'],
  ['MPPT voltage range', '32–45 Vdc'],
  ['Number of MPPT', '2 (1 string each)'],
  ['Max. DC input current', '14 / 14 A'],
  ['Max. short-circuit current', '25 / 25 A'],
  ['Max. / nominal output current', '3.5 A'],
  ['Rated grid voltage', '~230 V, L/N/PE (187–253 V)'],
  ['Max. MPPT efficiency', '99.8%'],
  ['Enclosure', 'IP67, natural convection'],
  ['Protections', 'Anti-islanding, AC over/under voltage, AC over-current & short circuit, surge, PV reverse polarity, PV insulation detection'],
  ['Operating temperature', '−40 to +65 °C'],
  ['Size · weight', '246 × 235.5 × 40.5 mm · 3.6 kg'],
  ['Communication', 'Wi-Fi'],
  ['Warranty', '12 years'],
  ['In the box', 'MC4 PV connectors, 5 m AC cable, 2 × 1 m PV extension cables'],
];

export function MideaPowerDeckPage({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="pd-hero">
        <div className="wrap pd-hero-grid">
          <div>
            <span className="e-kick light">Midea · PowerDeck series</span>
            <h2 className="sec-h">Balcony PV System</h2>
            <p>Turn a balcony railing into a small solar plant. Two panels, one microinverter, plug in and start saving.</p>
            <ul className="pd-feats">
              <li><b>Up to 880 VA</b>Flexible reactive power control</li>
              <li><b>2 MPPTs in one</b>Max yield gain</li>
              <li><b>IP67</b>Highest ingress protection</li>
              <li><b>Wi-Fi mesh</b>Built-in communication</li>
            </ul>
          </div>
          <div className="pd-pic"><img src={eimg('midea-balcony')} alt="Midea PowerDeck solar panels mounted on a balcony railing" /></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Choose your panels" title="Solid or flexible modules" />
          <div className="pd-mods">
            <article>
              <img src={eimg('midea-solid-module')} alt="" loading="lazy" />
              <h3>Solid module</h3>
              <dl>
                <div><dt>In the kit</dt><dd>2 modules</dd></div>
                <div><dt>Power</dt><dd>430–440 W each</dd></div>
                <div><dt>Size</dt><dd>1762 × 1134 × 30 mm</dd></div>
                <div><dt>Weight</dt><dd>21 kg each</dd></div>
                <div><dt>Cell</dt><dd>N-type mono, 108 cells</dd></div>
                <div><dt>Warranty</dt><dd>25 years</dd></div>
              </dl>
            </article>
            <article>
              <img src={eimg('midea-flex-module')} alt="" loading="lazy" />
              <h3>Flex module</h3>
              <dl>
                <div><dt>In the kit</dt><dd>4 modules</dd></div>
                <div><dt>Power</dt><dd>200–210 W each</dd></div>
                <div><dt>Size</dt><dd>1083 × 1104 × 2.5 mm</dd></div>
                <div><dt>Weight</dt><dd>4.5 kg each</dd></div>
                <div><dt>Cell</dt><dd>Mono half-cell, frameless</dd></div>
                <div><dt>Warranty</dt><dd>12 years</dd></div>
              </dl>
            </article>
            <article className="pd-bracket">
              <img src={eimg('midea-bracket')} alt="" loading="lazy" />
              <h3>Balcony bracket</h3>
              <Ticks items={['Adjustable angle: 30° to 42°', 'Anodized 6005-T5 aluminium alloy', 'Mounting bracket included with the solid kit']} />
            </article>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap pd-spec">
          <div>
            <EHead kicker="Microinverter" title="MH-MCIV0.8-SN specifications" />
            <p className="muted">Certified to IEC 62109-1/-2, IEC 61000, CE-RED, EN 50549-1/-10, VDE-AR-N 4105 and EU NC RfG.</p>
          </div>
          <SpecSheet rows={MICRO_SPECS} />
        </div>
      </section>

      <section className="pd-gan">
        <div className="wrap pd-gan-grid">
          <div>
            <span className="e-kick light">PowerDeck series</span>
            <h2>Full GaN microinverter</h2>
            <ul>
              <li><b>97.6%</b>efficiency with full GaN architecture</li>
              <li><b>650 W/L</b>power density, compact and light</li>
              <li><b>16 V</b>MPPT start for wide module compatibility</li>
              <li><b>PLC</b>communication, no antenna needed</li>
              <li><b>25 yrs</b>extended warranty</li>
            </ul>
            <p>Advanced resonant control supports off-grid and reverse operation.</p>
          </div>
          <img src={eimg('midea-microinverter')} alt="Midea full GaN microinverter" loading="lazy" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap md-alt">
          <div className="pd-app"><img src={eimg('midea-hieco-app')} alt="HiEco app login screen" loading="lazy" /></div>
          <div>
            <EHead kicker="HiEco app" title="Digital driven energy, HiEco links all" text="A monitoring system for your solar and storage, on Google Play and the App Store." />
            <div className="md-mini">
              <div><h3>Flexible &amp; user-friendly</h3><p>Your own dashboard, clear and simple. Make the most of every ray.</p></div>
              <div><h3>Simple &amp; efficient</h3><p>Deploy fast, spot and solve faults in real time, updates on the go.</p></div>
              <div><h3>Safe &amp; reliable</h3><p>Secure access for every user, protected data and weather alerts.</p></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
