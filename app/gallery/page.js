import PageBanner from '@/components/PageBanner';
import SectionTitle from '@/components/SectionTitle';
import ProjectGrid from '@/components/ProjectGrid';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'Gallery',
  description: 'Solar projects by Assure Energy System, from rooftops and ground-mount plants to pergolas and carports.',
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" tag="Solar projects, from rooftops to open fields" img="aerial" crumbs={[{ label: 'Gallery' }]} />
      <section className="sec">
        <div className="wrap">
          <SectionTitle kicker="Our work" title="Project Gallery" text="Tap any photo to view it larger." />
          <ProjectGrid masonry />
        </div>
      </section>
      <CtaBand title="Want a system like these?" />
    </>
  );
}
