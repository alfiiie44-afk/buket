import { Routes, Route } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import HomePage from '../pages/public/HomePage';
import CatalogPage from '../pages/public/CatalogPage';
import ProductDetailPage from '../pages/public/ProductDetailPage';
import CustomBouquetPage from '../pages/public/CustomBouquetPage';
import BestSellerPage from '../pages/public/BestSellerPage';
import PromoPage from '../pages/public/PromoPage';
import AboutPage from '../pages/public/AboutPage';
import BlogPage from '../pages/public/BlogPage';
import TestimoniPage from '../pages/public/TestimoniPage';
import FAQPage from '../pages/public/FAQPage';
import KontakPage from '../pages/public/KontakPage';
import CheckoutPage from '../pages/public/CheckoutPage';
import OrderHistoryPage from '../pages/public/OrderHistoryPage';
import ProfilePage from '../pages/public/ProfilePage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import WishlistPage from '../pages/public/WishlistPage';
import CartPage from '../pages/public/CartPage';
import GenericPage from '../pages/public/GenericPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';

function WithLayout({ children }) {
  return <AppLayout>{children}</AppLayout>;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<WithLayout><HomePage /></WithLayout>} />
      <Route path="/katalog" element={<WithLayout><CatalogPage /></WithLayout>} />
      <Route path="/katalog/:id" element={<WithLayout><ProductDetailPage /></WithLayout>} />
      <Route path="/custom-bouquet" element={<WithLayout><CustomBouquetPage /></WithLayout>} />
      <Route path="/best-seller" element={<WithLayout><BestSellerPage /></WithLayout>} />
      <Route path="/promo" element={<WithLayout><PromoPage /></WithLayout>} />
      <Route path="/tentang-kami" element={<WithLayout><AboutPage /></WithLayout>} />
      <Route path="/blog" element={<WithLayout><BlogPage /></WithLayout>} />
      <Route path="/blog/:slug" element={<WithLayout><GenericPage eyebrow="Blog Detail" title="Artikel inspiratif seputar bouquet dan gifting" description="Halaman detail artikel dengan editorial layout premium." emoji="📰" /></WithLayout>} />
      <Route path="/testimoni" element={<WithLayout><TestimoniPage /></WithLayout>} />
      <Route path="/faq" element={<WithLayout><FAQPage /></WithLayout>} />
      <Route path="/kontak" element={<WithLayout><KontakPage /></WithLayout>} />
      <Route path="/checkout" element={<WithLayout><CheckoutPage /></WithLayout>} />
      <Route path="/pesanan" element={<WithLayout><OrderHistoryPage /></WithLayout>} />
      <Route path="/pesanan/:id" element={<WithLayout><GenericPage eyebrow="Order Detail" title="Detail pesanan dan tracking status" description="Timeline order, invoice, dan bukti pengiriman." emoji="📮" /></WithLayout>} />
      <Route path="/profil" element={<WithLayout><ProfilePage /></WithLayout>} />
      <Route path="/login" element={<WithLayout><LoginPage /></WithLayout>} />
      <Route path="/register" element={<WithLayout><RegisterPage /></WithLayout>} />
      <Route path="/wishlist" element={<WithLayout><WishlistPage /></WithLayout>} />
      <Route path="/keranjang" element={<WithLayout><CartPage /></WithLayout>} />
      <Route path="/admin" element={<WithLayout><AdminDashboardPage /></WithLayout>} />
      <Route path="/admin/products" element={<WithLayout><GenericPage eyebrow="Admin Products" title="Kelola product catalog" description="CRUD produk, gambar, stok, kategori, dan varian." emoji="🧾" /></WithLayout>} />
      <Route path="/admin/orders" element={<WithLayout><GenericPage eyebrow="Admin Orders" title="Kelola order management" description="Update status pesanan dan tracking pengiriman." emoji="🚚" /></WithLayout>} />
      <Route path="/admin/customers" element={<WithLayout><GenericPage eyebrow="Admin Customers" title="Kelola customer data" description="Lihat profil pelanggan dan histori transaksi." emoji="👥" /></WithLayout>} />
      <Route path="/admin/promos" element={<WithLayout><GenericPage eyebrow="Admin Promos" title="Kelola promo dan voucher" description="Atur voucher, banner, dan campaign seasonal." emoji="🎟️" /></WithLayout>} />
      <Route path="/admin/blog" element={<WithLayout><GenericPage eyebrow="Admin Blog" title="Kelola konten blog" description="Publish artikel editorial dan SEO content." emoji="✍️" /></WithLayout>} />
      <Route path="/admin/reviews" element={<WithLayout><GenericPage eyebrow="Admin Reviews" title="Moderasi review produk" description="Pantau ulasan pelanggan dan feedback visual." emoji="⭐" /></WithLayout>} />
      <Route path="/admin/reports" element={<WithLayout><GenericPage eyebrow="Admin Reports" title="Analytics & reporting" description="Pantau performa penjualan, conversion, dan engagement." emoji="📊" /></WithLayout>} />
      <Route path="*" element={<WithLayout><GenericPage eyebrow="404" title="Page Not Found" description="Halaman yang Anda cari tidak ditemukan." emoji="🌸" /></WithLayout>} />
    </Routes>
  );
}
