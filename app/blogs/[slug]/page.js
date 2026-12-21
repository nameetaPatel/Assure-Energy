import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageBanner from '@/components/PageBanner';
import CtaBand from '@/components/CtaBand';
import { POSTS } from '@/data/site';

const find = (slug) => POSTS.find((p) => p.slug === slug);

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = find(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== p.slug);
  return (
    <>
      <PageBanner title={p.title} tag={p.summary} img={p.img} crumbs={[{ label: 'Blogs', href: '/blogs' }, { label: p.tag }]} />
      <section className="sec">
        <div className="wrap detail">
          <article className="article">
            <span className="meta">{p.tag}</span>
            <img src={`/img/${p.img}.jpg`} alt="" />
            {p.body.map((t) => <p key={t}>{t}</p>)}
            <Link className="btn outline" href="/blogs">← All articles</Link>
          </article>
          <aside className="aside">
            <div className="side-box">
              <h3>More guides</h3>
              <div className="side-list">
                {others.map((o) => <Link key={o.slug} href={`/blogs/${o.slug}`}>{o.title}</Link>)}
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
