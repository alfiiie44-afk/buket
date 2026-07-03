import { Link, useParams } from 'react-router-dom';
import { featuredProducts, testimonials } from '../../data/siteData';
import { formatPrice } from '../../lib/utils';
import ProductCard from '../../components/ui/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = featuredProducts.find((item) => String(item.id) === id) ?? featuredProducts[0];

  return (
    <section className="section-shell py-14 md:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] p-5 md:p-6">
          <div className="rounded-[1.75rem] bg-[linear-gradient(180deg,#FFF9F5,#F8EEF2)] p-5">
            <div className="flex items-center justify-between">
              <Link to="/katalog" className="text-sm font-semibold text-muted">← Back to catalog</Link>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm">4.9 ★</span>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[1.5rem] bg-white/70 p-4 shadow-sm">
                <div className="flex min-h-[340px] items-center justify-center rounded-[1.4rem] border border-dashed border-black/10 bg-white/70 text-8xl animate-float">{product.emoji}</div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted">Signature bouquet</p>
                  <h1 className="mt-2 text-3xl font-bold md:text-4xl">{product.name}</h1>
                  <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>
                </div>
                <div className="rounded-[1.5rem] bg-white/70 p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">Price</p>
                  <p className="mt-2 text-3xl font-bold">{formatPrice(product.price)}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input className="soft-input" placeholder="Select delivery date" />
                  <input className="soft-input" placeholder="Select delivery time" />
                </div>
                <textarea className="soft-input min-h-28" placeholder="Gift note for your loved one" />
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button className="pill-btn-primary flex-1">Add to Cart</button>
                  <button className="pill-btn-secondary flex-1">Customize This Bouquet</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass-card rounded-[2rem] p-6">
            <h2 className="text-2xl font-bold">Detail Produk</h2>
            <div className="mt-4 grid gap-3">
              {['Premium wrap', 'Ribbon decor', 'Gift card included', 'Photo reference upload'].map((item) => (
                <div key={item} className="rounded-2xl bg-white/75 p-4 text-sm shadow-sm">{item}</div>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-[2rem] p-6">
            <h2 className="text-2xl font-bold">Review</h2>
            <div className="mt-4 space-y-4">
              {testimonials.slice(0, 2).map((item) => (
                <div key={item.name} className="rounded-2xl bg-white/75 p-4 shadow-sm">
                  <p className="font-semibold">{item.name}</p>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <h2 className="section-title">Rekomendasi Produk</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.filter((item) => item.id !== product.id).slice(0, 3).map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </div>
    </section>
  );
}
