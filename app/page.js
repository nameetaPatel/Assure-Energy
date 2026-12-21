import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import StatsBand from '@/components/StatsBand';
import SectionTitle from '@/components/SectionTitle';
import WhyTabs from '@/components/WhyTabs';
import ProjectGrid from '@/components/ProjectGrid';
import StructureCarousel from '@/components/StructureCarousel';
import FaqList from '@/components/FaqList';
import Icon from '@/components/Icon';
import Partners from '@/components/Partners';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { ServiceCard, PostCard } from '@/components/Cards';
import { SERVICES, PRODUCTS, STEPS, POSTS, FAQS } from '@/data/site';

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* About */}
      <section className="sec">
        <div className="wrap about">
          <div>
            <span className="eyebrow">About Us</span>
            <h2>Simplicity, Efficiency, Energy</h2>
            <p>
              Assure Energy System is a Hyderabad-based renewable energy and material handling company established in
              2013. We specialize in grid-connected and off-grid solar solutions, UPS systems, industrial batteries, and
              motive power services. With operations in Hyderabad, Tirupati, and Visakhapatnam, we deliver customized,
              efficient, and economical energy solutions for residential, commercial, and industrial requirements.
            </p>
            <p style={{ marginTop: '1rem' }}>
              As an authorized channel partner for MNRE, Telangana and Andhra Pradesh DISCOMs, Adani Solar, and Amara
              Raja Energy &amp; Mobility, we provide reliable products and professional expertise, driven by our vision
              of &ldquo;Economizing Renewables&rdquo;.
            </p>
            <div className="feat-chips">
              <span><Icon name="sun" />On-grid &amp; off-grid</span>
              <span><Icon name="shield" />Tier-1 products</span>
              <span><Icon name="bolt" />UPS &amp; batteries</span>
            </div>
            <Link className="btn" href="/about-us">Read more</Link>
          </div>
          <div className="about-pics">
            <img className="big" src="/img/installers.jpg" alt="Installers fitting solar panels" />
            <img className="small" src="/img/sunflower.jpg" alt="Solar array at sunrise with sunflowers" />
            <div className="exp-badge"><b>2013</b><span>Serving since</span></div>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* Products */}
      <section className="prod-band">
        <div className="wrap">
          <span className="kick">Solar Products</span>
          <h2>Quality Products for Sustainable Energy</h2>
          <p>Explore reliable solar products designed for efficiency, durability, and long-term energy savings.</p>
          <div className="prod-icons">
            {PRODUCTS.filter((p) => p.group === 'product').map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`}>
                <span className="ic-wrap"><Icon name={p.icon} /></span>
                <span>{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sec soft">
        <div className="wrap">
          <SectionTitle
            kicker="What we do"
            title="Our Services"
            text="Tailored solar services that simplify every step, from planning and financial guidance to installation support and efficient energy management."
          />
          <div className="svc-grid">
            {SERVICES.map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      {/* Process */}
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

      {/* Why choose */}
      <section className="sec">
        <div className="wrap">
          <SectionTitle
            align="left"
            kicker="Why choose us"
            title="Why Choose Assure Energy"
            text="Survey, design, installation and service handled by one accountable team. Pick any point to see what it means for your project."
          />
          <WhyTabs />
        </div>
      </section>

      <StructureCarousel />

      {/* Projects */}
      <section className="sec">
        <div className="wrap">
          <SectionTitle
            kicker="Featured projects"
            title="Recent Projects"
            text="From rooftops and open fields to pergolas and carports, here are some of the solar systems we have designed and built."
          />
          <ProjectGrid limit={6} />
          <div style={{ textAlign: 'center', marginTop: '2.2rem' }}>
            <Link className="btn outline" href="/gallery">View full gallery</Link>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="sec tint">
        <div className="wrap">
          <SectionTitle kicker="Learn solar" title="Latest News & Guides" />
          <div className="news-grid">
            {POSTS.map((p) => <PostCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Feedback + partners */}
      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Testimonials" title="Client's Feedback" />
          <TestimonialCarousel />
          <Partners />
        </div>
      </section>

      {/* FAQ */}
      <section className="sec soft">
        <div className="wrap faq">
          <img src="/img/aerial.jpg" alt="Rows of solar panels seen from above" loading="lazy" />
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 style={{ marginTop: '.6rem' }}>Frequently Asked Questions</h2>
            <p className="muted" style={{ marginBottom: '.8rem' }}>Quick answers to what homeowners and businesses ask us most.</p>
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
