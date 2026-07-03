import { Link, NavLink, useLocation } from 'react-router-dom';
import { navItems } from '../../data/siteData';
import { cn } from '../../lib/utils';

export default function AppLayout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-floral text-ink">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/55 backdrop-blur-xl shadow-[0_8px_30px_rgba(63,58,58,0.05)]">
        <div className="section-shell flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft ring-1 ring-white/80">
              <span className="text-xl">🌸</span>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] uppercase text-muted">Premium Buket</p>
              <p className="text-xs text-muted">Flower boutique</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn('text-sm font-medium text-muted transition hover:text-ink', isActive && 'text-ink')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/wishlist" className="hidden pill-btn-secondary md:inline-flex">Wishlist</Link>
            <Link to="/login" className="pill-btn-primary">Login</Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-10 border-t border-white/70 bg-white/50 backdrop-blur-xl">
        <div className="section-shell grid gap-8 py-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-soft">🌸</div>
              <p className="font-bold">Premium Buket Boutique</p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">Soft pastel, Korean aesthetic, premium flower shop, dan desain modern yang terasa dreamy.</p>
          </div>
          <div>
            <p className="font-semibold">Shop</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li><Link to="/katalog">Katalog</Link></li>
              <li><Link to="/best-seller">Best Seller</Link></li>
              <li><Link to="/promo">Promo</Link></li>
              <li><Link to="/custom-bouquet">Custom Bouquet</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Help</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/checkout">Shipping</Link></li>
              <li><Link to="/checkout">Payment</Link></li>
              <li><Link to="/pesanan">Tracking</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li><Link to="/kontak">WhatsApp</Link></li>
              <li><Link to="/kontak">Instagram</Link></li>
              <li><Link to="/kontak">Email</Link></li>
              <li><Link to="/kontak">Store visit</Link></li>
            </ul>
          </div>
        </div>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/70 bg-white/85 px-3 py-2 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-semibold text-muted">
          {[
            ['Home', '/'],
            ['Catalog', '/katalog'],
            ['Custom', '/custom-bouquet'],
            ['Cart', '/keranjang'],
            ['Account', '/profil'],
          ].map(([label, path]) => (
            <Link key={label} to={path} className={cn('rounded-2xl py-2 transition', location.pathname === path && 'bg-cream text-ink')}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
