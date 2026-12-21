import Link from 'next/link';

// crumbs: [{ label, href? }]  (Home is added automatically)
export default function PageBanner({ title, tag, img = 'aerial', crumbs = [] }) {
  return (
    <section className="page-banner" style={{ '--bg': `url(/img/${img}.jpg)` }}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i aria-hidden="true">›</i>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {tag && <p className="tag">{tag}</p>}
      </div>
    </section>
  );
}
