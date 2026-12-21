import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import { PostCard } from '@/components/Cards';
import { POSTS } from '@/data/site';

export const metadata = {
  title: 'Blogs',
  description: 'Plain-language solar guides from Assure Energy System: net metering, choosing a system type and panel maintenance.',
};

export default function BlogsPage() {
  return (
    <>
      <PageBanner title="Blogs" tag="Learn solar, the Assure way" img="sunflower" crumbs={[{ label: 'Blogs' }]} />
      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Learn solar" title="Guides From the Assure Team" text="Plain-language answers to the questions we hear most." />
          <div className="news-grid">{POSTS.map((p) => <PostCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
    </>
  );
}
