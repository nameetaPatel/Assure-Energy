import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import CtaBand from '@/components/CtaBand';
import { ProductCard } from '@/components/Cards';
import { BrandCard } from '@/components/energy/Blocks';
import { productsByGroup } from '@/data/site';
import { ENERGY_BRANDS } from '@/data/energy';

export const metadata = {
  title: 'Solar Products',
  description: 'Solar street lights, EV charging stations, solar fencing, water heaters, water pumps, solar structures, Eastman, Midea and Amaron inverters and energy storage from Assure Energy System, Hyderabad.',
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner title="Our Products" tag="Clean energy · Smart solutions · Brighter future" img="sky" crumbs={[{ label: 'Products' }]} />

      <section className="sec">
        <div className="wrap">
          <SectionTitle
            kicker="Solar products"
            title="Reliable Solar Products"
            text="Designed for efficient energy solutions across homes, businesses, communities and agriculture."
          />
          <div className="prod-grid">
            {productsByGroup('product').map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="sec soft" id="structures">
        <div className="wrap">
          <SectionTitle
            kicker="Solar structures"
            title="Smart Solar Solutions for Modern Living"
            text="Solar structures that combine renewable energy generation with practical architectural and functional applications."
          />
          <div className="prod-grid">
            {productsByGroup('structure').map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="sec" id="energy">
        <div className="wrap">
          <SectionTitle
            kicker="Inverters & energy storage"
            title="Inverters, Batteries & Energy Storage"
            text="Grid tie and hybrid inverters, home batteries and commercial battery energy storage from Eastman, Midea and Amara Raja."
          />
          <div className="bcards">
            {ENERGY_BRANDS.map((b) => <BrandCard key={b.key} b={b} />)}
          </div>
        </div>
      </section>

      <CtaBand title="Need a quote for a product?" text="Tell us the product, quantity and site location, and we will send a quote." />
    </>
  );
}
