import PageHero from '../../components/ui/PageHero';
import PlaceholderPanel from '../../components/ui/PlaceholderPanel';

export default function GenericPage({ eyebrow, title, description, emoji }) {
  return (
    <section className="section-shell py-14 md:py-20">
      <PageHero eyebrow={eyebrow} title={title} description={description} emoji={emoji} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <PlaceholderPanel title="Premium section" subtitle="Desain layout, empty state, dan micro interaction sesuai brand boutique." emoji={emoji} />
        <div className="glass-card rounded-[2rem] p-6 md:p-8">
          <p className="text-sm font-semibold">Komponen utama</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {['Search bar', 'Filter chips', 'Card grid', 'Sticky CTA', 'Accordion', 'Form field'].map((item) => (
              <div key={item} className="rounded-2xl bg-white/75 p-4 text-sm shadow-sm">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
