import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="sec notfound">
      <div className="wrap">
        <span className="eyebrow">Page not found</span>
        <h1>We could not find that page</h1>
        <p>The page may have moved. Try one of these instead.</p>
        <div className="row">
          <Link className="btn" href="/">Go to home</Link>
          <Link className="btn outline" href="/services">Our services</Link>
          <Link className="btn outline" href="/products">Our products</Link>
        </div>
      </div>
    </section>
  );
}
