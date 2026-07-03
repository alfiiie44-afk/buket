import { Link } from 'react-router-dom';
import { categories, featuredProducts, blogPosts, testimonials } from '../../data/siteData';
import SectionHeader from '../../components/ui/SectionHeader';
import ProductCard from '../../components/ui/ProductCard';
import { PrimaryButton, SecondaryButton } from '../../components/ui/Buttons';
import { formatPrice } from '../../lib/utils';

export default function HomePage() {
  return (
    <div>
      <section className="section-shell pt-10 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-8 animate-fadeUp">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted shadow-sm backdrop-blur">
              Dreamy • Cute • Premium
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                Premium flower boutique
                <span className="bg-gradient-to-r from-[#D8AAB8] via-[#CFA9D7] to-[#B9CDB2] bg-clip-text text-transparent"> yang lembut, modern, dan elegan.</span>
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted md:text-lg">
                Website ini dirancang seperti toko bunga kurasi Pinterest dengan nuansa Korea, pastel hangat, glassmorphism ringan, dan detail mewah.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/katalog" className="pill-btn-primary">Shop Now</Link>
              <Link to="/custom-bouquet" className="pill-btn-secondary">Build Your Bouquet</Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {['Wisuda, anniversary, birthday', 'Pilih tanggal & jam kirim', 'Kartu ucapan & referensi foto'].map((item) => (
                <div key={item} className="glass-card rounded-3xl p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">Feature</p>
                  <p className="mt-2 text-sm font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-6 top-12 hidden animate-drift rounded-full bg-white/80 px-4 py-2 text-xs font-semibold shadow-soft backdrop-blur md:block">Fresh arrangements</div>
            <div className="absolute -right-4 bottom-12 hidden animate-float rounded-full bg-white/80 px-4 py-2 text-xs font-semibold shadow-soft backdrop-blur md:block">Best seller</div>
            <div className="glass-card rounded-[2rem] p-4">
              <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#FFF7F2] via-[#F8E4EA] to-[#E7E4F7] p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-muted">Signature bouquet</p>
                    <h2 className="mt-2 text-2xl font-bold">Blush Serenade</h2>
                  </div>
                  <div className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold shadow-sm">4.9 ★</div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[1.7rem] bg-white/75 p-4 shadow-sm">
                    <div className="flex h-64 items-center justify-center rounded-[1.4rem] border border-dashed border-[#E8D9DB] bg-[radial-gradient(circle_at_top,rgba(248,215,221,0.35),transparent_45%),linear-gradient(180deg,#fff,#fbf0f3)]">
                      <div className="text-center">
                        <div className="animate-float text-6xl">💐</div>
                        <p className="mt-3 text-sm text-muted">Floating floral illustration</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-[1.4rem] bg-white/75 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted">Starting from</p>
                      <p className="mt-2 text-3xl font-bold">{formatPrice(285000)}</p>
                    </div>
                    <div className="rounded-[1.4rem] bg-white/75 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted">Includes</p>
                      <ul className="mt-3 space-y-2 text-sm text-ink">
                        <li>• Premium wrap</li>
                        <li>• Ribbon decor</li>
                        <li>• Gift card note</li>
                        <li>• Delivery tracking</li>
                      </ul>
                    </div>
                    <Link to="/katalog/1" className="pill-btn-primary w-full">Order this style</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-24">
        <SectionHeader eyebrow="Kategori" title="Pilihan buket yang curated dan premium" description="Cocok untuk wisuda, birthday, anniversary, wedding, atau hadiah spontan yang manis." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <div key={category.name} className="glass-card rounded-[1.75rem] p-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-glow">
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-3xl ${category.color} text-2xl`}>{category.emoji}</div>
              <p className="mt-4 font-semibold">{category.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <SectionHeader eyebrow="Best Seller" title="Produk paling disukai pelanggan" action={<Link to="/best-seller" className="pill-btn-secondary">View all</Link>} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <div className="glass-card rounded-[2rem] p-6 md:p-8">
            <SectionHeader eyebrow="Custom Bouquet Builder" title="Rancang buket yang benar-benar personal" description="Pilih occasion, warna, bunga, wrapper, ribbon, dan kartu ucapan dengan live preview yang cantik." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Occasion', 'Color Palette', 'Gift Card', 'Reference Upload'].map((item) => (
                <div key={item} className="rounded-[1.5rem] bg-white/75 p-4 shadow-sm">
                  <p className="text-sm font-semibold">{item}</p>
                  <p className="mt-2 text-sm text-muted">Step personalisasi untuk hasil yang lebih premium.</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/custom-bouquet" className="pill-btn-primary">Save Design</Link>
              <Link to="/custom-bouquet" className="pill-btn-secondary">Checkout Custom Bouquet</Link>
            </div>
          </div>
          <div className="glass-card rounded-[2rem] p-6 md:p-8">
            <p className="text-sm font-semibold">Live Preview</p>
            <div className="mt-5 flex min-h-[360px] items-center justify-center rounded-[1.5rem] border border-white/80 bg-[linear-gradient(180deg,#FFF9F5,#F8EEF2)]">
              <div className="text-center">
                <div className="animate-float text-7xl">💐</div>
                <p className="mt-4 text-sm text-muted">Bouquet preview with smooth transitions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="glass-card rounded-[2rem] p-6 lg:col-span-2">
            <SectionHeader eyebrow="Promo" title="Limited-time offers for the sweetest moments" description="Voucher diskon, promo bundle, dan seasonal drop dibuat dengan card yang mewah dan mudah dipindai." />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {blogPosts.map((post) => (
                <div key={post.title} className="rounded-[1.5rem] bg-white/75 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">{post.tag}</p>
                  <p className="mt-3 text-sm font-semibold">{post.title}</p>
                  <p className="mt-2 text-xs text-muted">{post.readTime}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="glass-card rounded-[2rem] p-6">
            <p className="text-sm font-semibold">Countdown</p>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {['02', '18', '44', '12'].map((value, index) => (
                <div key={index} className="rounded-2xl bg-cream p-3">
                  <div className="text-xl font-bold">{value}</div>
                  <div className="text-[10px] text-muted">{['Days', 'Hrs', 'Min', 'Sec'][index]}</div>
                </div>
              ))}
            </div>
            <Link to="/promo" className="pill-btn-primary mt-5 w-full">Claim Voucher</Link>
          </article>
        </div>
      </section>

      <section className="section-shell py-24">
        <SectionHeader eyebrow="Testimoni" title="Social proof dari pelanggan yang puas" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="glass-card rounded-[2rem] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                </div>
                <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm">{item.rating} ★</div>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted">“{item.text}”</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
