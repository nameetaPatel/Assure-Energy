import Icon from '@/components/Icon';
import { EHead, Ticks, SpecSheet } from './Blocks';
import { Picker } from './Interactive';
import { AMARON_GRID_SPECS, AMARON_FLEX_SPECS, AMARON_QUANTA_SPECS, AMARA_RAJA_FACTS, AMARON_USES, eimg } from '@/data/energy';

const CERTS = ['IS-17017 (ICAT PMP certified)', 'CE', 'IP69 connectors', 'IP55 cabinet', 'IEC 60309 & IEC 62196 connectors', 'IATF 16949:2016', 'ARAI certified', 'Data protection', 'Made in India'];

export function AmaraRajaBand() {
  return (
    <section className="am-trust">
      <div className="wrap">
        <div className="am-trust-head">
          <span className="e-kick light">Why Amara Raja BESS</span>
          <h2>A name India has trusted since 1991</h2>
          <p>Amara Raja Energy &amp; Mobility pioneered maintenance-free batteries in India. The group, founded in 1985, spans 17 businesses with a 21,000-strong workforce.</p>
        </div>
        <ul className="am-facts">
          {AMARA_RAJA_FACTS.map(([b, t]) => <li key={b}><b>{b}</b>{t}</li>)}
        </ul>
        <div className="am-certs">
          <span>Certified to deliver</span>
          {CERTS.map((c) => <em key={c}>{c}</em>)}
        </div>
      </div>
    </section>
  );
}

export function AmaronUses() {
  return (
    <section className="sec">
      <div className="wrap">
        <EHead center kicker="Across industries. Across applications." title="Where Amaron energy storage works" />
        <div className="am-uses">
          {AMARON_USES.map((u) => (
            <article key={u.t}>
              <img src={eimg(u.img)} alt="" loading="lazy" />
              <div><h3>{u.t}</h3><ul>{u.p.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================================================================
//  Amaron Grid
// ===================================================================
export function AmaronGridPage({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="ag-hero" style={{ '--bg': `url(${eimg('amaron-hero')})` }}>
        <div className="wrap">
          <span className="e-kick light">Amara Raja · Battery Energy Storage System</span>
          <h2 className="sec-h">Amaron <span>Grid</span></h2>
          <p className="ag-big">More power <em>when it is needed.</em><br />Greater stability <em>when it matters.</em></p>
          <p>BESS designed for large-scale commercial &amp; industrial applications.</p>
          <ul className="ag-adv"><li>Fast response</li><li>1500 V architecture</li><li>Modular scalability</li><li>AC &amp; DC configurations</li></ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap ag-intro">
          <div>
            <EHead kicker="For power that's always on" title="Built for demanding power requirements" />
            <p>Large-scale industrial and commercial operations need stable, responsive power for uninterrupted operations. From food, pharma, cement and mining to airports, railways, grid power stations and data centres, Amaron Grid is built for demanding loads.</p>
            <p>Advanced lithium-ion storage and grid-connected power conditioning respond rapidly to dynamic power requirements, supporting a stable load and continuous power supply when it matters most.</p>
          </div>
          <div className="ag-pic">
            <img src={eimg('amaron-grid')} alt="Amaron Grid 20 ft battery energy storage container" />
            <span className="ag-badge">Industry first<b>Large format LFP</b></span>
          </div>
        </div>
      </section>

      <section className="ag-flow" aria-label="How Amaron Grid connects">
        <div className="wrap">
          <span><Icon name="building" />EB sub station</span>
          <i aria-hidden="true">→</i>
          <span><Icon name="grid" />Grid power</span>
          <i aria-hidden="true">→</i>
          <span className="on"><Icon name="bolt" />Amaron Grid</span>
          <i aria-hidden="true">→</i>
          <span><Icon name="tools" />Large industry</span>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead kicker="Specifications" title="Amaron Grid 5 MWh DC block (314 Ah cell)" />
          <img className="ag-front" src={eimg('amaron-grid-front')} alt="Front view of the Amaron Grid container" loading="lazy" />
          <SpecSheet rows={AMARON_GRID_SPECS} />
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead center kicker="Large scale C&I applications" title="Trusted where downtime is not an option" />
          <div className="ag-apps">
            {[['app-manufacturing', 'Large scale manufacturing units'], ['app-airports', 'Airports'], ['app-commercial', 'Large commercial facilities'], ['app-datacentre', 'Data centres'], ['app-railways', 'Railways']].map(([img, t]) => (
              <figure key={t}><img src={eimg(img)} alt="" loading="lazy" /><figcaption>{t}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  Amaron Flex
// ===================================================================
export function AmaronFlexPage({ p }) {
  const scale = [
    [125, 261, 1], [250, 522, 2], [500, 1044, 4], [1000, 2088, 8], [1250, 2610, 10],
  ].map(([kw, kwh, n]) => ({
    key: kw,
    label: `${kw} kW`,
    visual: n,
    stats: [
      ['Power / energy', `${kw.toLocaleString('en-IN')} kW / ${kwh.toLocaleString('en-IN')} kWh`],
      ['Cabinets', `${n} × 125 kW / 261 kWh`],
      ['Connection', n > 1 ? 'Through the AC combiner box' : 'Single all-in-one cabinet'],
      ['Footprint per cabinet', '1350 × 1000 mm'],
    ],
  }));
  return (
    <div className="e-prod" id={p.slug}>
      <section className="af-hero">
        <div className="wrap af-hero-grid">
          <div>
            <span className="e-kick">Amara Raja · Amaron Flex</span>
            <h2 className="sec-h">Energy storage for small &amp; medium-scale C&amp;I</h2>
            <p><b>Built for flexibility. Designed to scale.</b> Amaron Flex is an LFP energy storage system that works with grid power and renewables such as solar, storing and managing energy to stabilise supply and keep production running.</p>
            <div className="e-btns"><a className="btn e-btn-g" href="#scale">Size your system</a><a className="btn outline" href="#enquire">Get a quote</a></div>
          </div>
          <div className="af-pic">
            <img src={eimg('amaron-flex')} alt="Amaron Flex all-in-one battery cabinet" />
            <span className="af-aio">AIO<small>All in one solution</small></span>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="AC & hybrid variants" title="125 kW / 261 kWh, your way" />
          <div className="af-variants">
            <article>
              <span className="af-tag">AC</span>
              <h3>125 kW / 261 kWh</h3>
              <div className="af-line"><span>Grid power</span><i>→</i><span className="on">Amaron Flex</span><i>→</i><span>Medium / small industry</span></div>
              <p>Stores grid power and supplies it during peaks and outages.</p>
            </article>
            <article>
              <span className="af-tag">Hybrid</span>
              <h3>125 kW / 261 kWh</h3>
              <div className="af-line"><span>Grid + solar + DG</span><i>→</i><span className="on">Amaron Flex</span><i>→</i><span>Medium / small industry</span></div>
              <p>The built-in PCS connects solar directly as an input source: no additional solar inverter needed.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec soft" id="scale">
        <div className="wrap md-tower">
          <div>
            <EHead kicker="Flexible & scalable architecture" title="Scale from 125 kW to 1250 kW" text="Add cabinets as your operations expand. Multiple units connect through an AC combiner box." />
            <Ticks items={['Regular or hybrid', 'LFP (lithium ferrophosphate)', 'Renewable-ready', 'Scalable']} />
          </div>
          <Picker title="System size" options={scale} unitLabel="cabinet" visual="cab" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap af-spec">
          <div className="af-open">
            <img src={eimg('amaron-flex-open')} alt="Amaron Flex cabinet with door open showing battery packs and PCS" loading="lazy" />
            <div className="af-pcs">
              <h3>Amaron Flex Power Conditioning System</h3>
              <p>Combines a CCU and inverter. Solar connects directly as an input source, so there is no need for an additional solar inverter. STS optional.</p>
            </div>
          </div>
          <div>
            <EHead kicker="Specifications" title="Amaron Flex 125 kW / 261 kWh AIO cabinet" />
            <SpecSheet rows={AMARON_FLEX_SPECS} />
            <p className="e-note">With STS or hybrid systems, cabinet dimensions vary accordingly.</p>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap">
          <EHead center kicker="Small & medium-scale C&I applications" title="Made for growing businesses" />
          <ul className="af-apps">
            {[['shield', 'Pharma'], ['tools', 'Injection moulding'], ['sun', 'Food processing'], ['bolt', 'Steel'], ['building', 'Commercial facilities']].map(([i, t]) => (
              <li key={t}><Icon name={i} />{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

// ===================================================================
//  Amaron Quanta Solar
// ===================================================================
export function AmaronQuantaPage({ p }) {
  return (
    <div className="e-prod" id={p.slug}>
      <section className="aq-hero">
        <div className="wrap aq-hero-grid">
          <div className="aq-pic"><img src={eimg('amaron-quanta')} alt="Amaron Quanta Solar battery rack with door open" /><span>Solar power<b>Conditioning system</b></span></div>
          <div>
            <span className="e-kick light">Amaron Quanta Solar · Life uninterrupted</span>
            <h2 className="sec-h">Renewable energy storage for everyday business needs</h2>
            <p><b>Solar power. Designed for greater savings.</b> Built for small industries, commercial establishments and offices, Quanta Solar stores surplus solar energy for use when needed, so you use more of the power you generate, rely less on the grid and save on electricity bills.</p>
            <p className="aq-cap">DC, AC &amp; full solar variants: up to 250 kWh @ LV 51.2 V and MV up to 256 V</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Two ways to use it" title="25 kW / 50 kWh building blocks" />
          <div className="aq-variants">
            <article>
              <h3><span>DC / AC</span>25 kW / 50 kWh</h3>
              <div className="aq-diagram"><span><Icon name="sun" />Solar power</span><i>→</i><span className="on"><Icon name="bolt" />Quanta Solar</span></div>
              <p>Stores your rooftop solar and supplies it to your loads.</p>
            </article>
            <article>
              <h3><span>Micro grids</span>25 kW / 50 kWh</h3>
              <div className="aq-diagram"><span><Icon name="sun" />Solar + DG</span><i>→</i><span className="on"><Icon name="bolt" />Quanta Solar</span><i>→</i><span><Icon name="building" />Industry</span></div>
              <p>Runs a site micro grid with solar and diesel generator support.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="wrap aq-spec">
          <div>
            <EHead kicker="Specifications" title="Amaron Solar 50" />
            <div className="aq-adv">
              <h3>Advantages</h3>
              <Ticks items={['Hybrid', 'LFP (lithium ferrophosphate)', 'Renewable-ready', 'Scalable']} />
            </div>
          </div>
          <SpecSheet rows={AMARON_QUANTA_SPECS} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <EHead center kicker="Small-scale C&I applications" title="Right-sized for smaller sites" />
          <ul className="af-apps">
            {[['tools', 'Small-scale production units'], ['rupee', 'Banking outlets'], ['grid', 'MSME enterprises'], ['building', 'Small commercial establishments'], ['meter', 'Large retail outlets']].map(([i, t]) => (
              <li key={t}><Icon name={i} />{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
