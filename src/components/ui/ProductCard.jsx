import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/utils';

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white/60 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className={`h-60 ${product.tone} p-4`}>
        <div className="flex h-full items-center justify-center rounded-[1.5rem] border border-dashed border-black/10 bg-white/55">
          <span className="text-7xl animate-float">{product.emoji}</span>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{product.name}</h3>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm">{product.badge}</span>
        </div>
        <p className="text-sm leading-6 text-muted">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <p className="text-base font-bold">{formatPrice(product.price)}</p>
          <Link to={`/katalog/${product.id}`} className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition group-hover:-translate-y-0.5">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
