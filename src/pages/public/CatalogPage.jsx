import { featuredProducts, categories } from '../../data/siteData';
import SectionHeader from '../../components/ui/SectionHeader';
import ProductCard from '../../components/ui/ProductCard';

export default function CatalogPage() {
  return (
    <section className="section-shell py-14 md:py-20">
      <div className="glass-card rounded-[2rem] p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Katalog Buket</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">Temukan buket yang paling cocok untuk momen spesial</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted md:text-base">Filter berdasarkan occasion, warna, budget, dan gaya untuk menemukan bouquet premium yang aesthetic dan effortless.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="glass-card rounded-[2rem] p-5">
          <p className="font-semibold">Search & Filter</p>
          <input className="soft-input mt-4" placeholder="Search bouquet..." />
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm font-semibold">Occasion</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.slice(0, 4).map((item) => (
                  <span key={item.name} className="rounded-full bg-white px-3 py-2 text-xs font-semibold shadow-sm">{item.name}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Budget</p>
              <div className="mt-3 h-2 rounded-full bg-beige">
                <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-blush to-lavender"></div>
              </div>
              <p className="mt-2 text-xs text-muted">Rp 150k - Rp 750k</p>
            </div>
          </div>
        </aside>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
