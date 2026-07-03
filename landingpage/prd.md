# Product Requirements Document

## Premium Flower Boutique Website

**Product Name:** Premium Buket Boutique  
**Document Version:** 1.0  
**Prepared For:** UI/UX Design, Product, Engineering, and Business Stakeholders  
**Prepared By:** Senior UI/UX Designer & Product Manager  
**Document Purpose:** Menjadi acuan utama untuk desain Figma, pengembangan frontend, backend, integrasi sistem, serta validasi scope produk.

---

## 1. Ringkasan Produk

Website ini adalah platform e-commerce premium untuk penjualan buket bunga dengan estetika **soft pastel, dreamy, cute minimalism, Korean-inspired, modern luxury**, dan nuansa romantis yang hangat. Produk dirancang untuk memberi kesan toko bunga premium yang elegan, personal, dan mudah digunakan di desktop maupun mobile.

Fokus produk:
- Menjual buket bunga untuk wisuda, ulang tahun, anniversary, lamaran, wedding, dan hadiah spesial.
- Menyediakan pengalaman belanja yang emosional, personal, dan visual-first.
- Menggabungkan katalog produk, custom bouquet builder, checkout yang mudah, tracking pesanan, dan layanan customer support cepat via WhatsApp.

Nilai utama:
- Premium feel tanpa terasa kaku.
- Aesthetic, lembut, dan modern.
- Mengutamakan personalisasi hadiah.
- Transaksi cepat, jelas, dan aman.

---

## 2. Product Vision

Membangun website bunga premium yang bukan hanya menjual produk, tetapi juga menciptakan pengalaman memilih hadiah yang terasa romantis, hangat, dan memorable. Website harus membuat pengguna merasa sedang menjelajahi butik bunga eksklusif yang curated dengan detail visual yang cantik.

### Product Goals
- Meningkatkan konversi pembelian buket premium.
- Memudahkan pengguna menemukan produk sesuai momen dan budget.
- Mempercepat proses pemesanan hadiah dengan personalisasi lengkap.
- Membangun brand trust melalui tampilan premium, review, dan layanan responsif.

### Success Metrics
- Conversion rate checkout.
- Add to cart rate.
- Wishlist-to-purchase rate.
- Repeat purchase rate.
- Average order value.
- Search-to-product-view rate.
- WhatsApp inquiry to order conversion.
- Bounce rate pada Home dan Katalog.

---

## 3. Target Pengguna

### Primary Users
- Remaja.
- Mahasiswa.
- Pasangan.
- Orang yang ingin memberikan hadiah.
- Pelanggan yang ingin memesan untuk acara spesial.

### Use Cases Utama
- Membeli buket wisuda secara cepat.
- Memesan buket ulang tahun dengan kartu ucapan.
- Membeli buket anniversary atau lamaran yang premium.
- Membuat custom bouquet sesuai warna, bunga, dan budget.
- Menjadwalkan pengiriman untuk hari dan jam tertentu.

### User Needs
- Tampilan cantik dan meyakinkan.
- Produk mudah dicari berdasarkan kategori dan event.
- Proses checkout cepat dan tidak rumit.
- Opsi personalisasi hadiah lengkap.
- Kejelasan status pesanan.

---

## 4. Product Scope

### In Scope
- Website responsive.
- Katalog produk dan detail produk.
- Custom bouquet builder.
- Best seller, promo, blog, testimoni, FAQ, kontak.
- Checkout dan pembayaran.
- Akun pengguna, riwayat pesanan, wishlist, notifikasi.
- Admin dashboard.

### Out of Scope untuk MVP awal
- Multi-merchant marketplace.
- Subscription bouquet bulanan.
- Loyalty points kompleks.
- Live chat internal di luar WhatsApp.
- AI bouquet recommendation engine tingkat lanjut.

---

## 5. Brand Direction & Visual Concept

### Visual Keywords
- Cozy aesthetic.
- Soft pastel.
- Korean style.
- Pinterest-inspired.
- Cute minimalism.
- Dreamy UI.
- Floral illustration.
- Playful micro animations.
- Elegant luxury.
- Warm and romantic.
- Premium flower boutique.
- Soft gradients.
- Organic shapes.
- Floating flowers.
- Glassmorphism.
- Neumorphism ringan.
- Ribbon decoration.
- Hand-drawn floral elements.
- Sparkle effects.
- Rounded cards.
- Floating CTA.
- Smooth page transitions.

### Brand Personality
- Feminin tetapi tidak childish.
- Premium tetapi tetap hangat.
- Romantis tetapi tidak berlebihan.
- Modern tetapi tetap lembut.
- Cute tetapi elegan.

---

## 6. Design System

### 6.1 Color Palette

| Token | HEX | Usage |
|---|---:|---|
| `--color-cream` | `#FFF8F1` | Background utama yang hangat |
| `--color-beige` | `#F3E8DC` | Surface lembut dan section alt |
| `--color-blush` | `#F8D7DD` | Accent romantis dan highlight |
| `--color-sage` | `#C9D7C4` | Status natural, badge, success soft |
| `--color-lavender` | `#D8D3F2` | Accent dreamy dan secondary |
| `--color-white` | `#FFFFFF` | Card, modal, input |
| `--color-ink` | `#3F3A3A` | Primary text |
| `--color-muted` | `#7A7272` | Secondary text |
| `--color-line` | `#E9DED6` | Border halus |
| `--color-soft-rose` | `#F4C7C3` | CTA subtle / badge sale |
| `--color-gold` | `#D8B878` | Aksen premium |
| `--color-success` | `#AFC8A8` | Status berhasil |
| `--color-warning` | `#F2D28B` | Peringatan lembut |
| `--color-error` | `#E8A6A6` | Error state |

#### Gradient Suggestion
- `linear-gradient(135deg, #FFF8F1 0%, #F8D7DD 100%)`
- `linear-gradient(180deg, rgba(255,248,241,1) 0%, rgba(243,232,220,0.8) 100%)`

### 6.2 Typography

Rekomendasi utama:
- Headline: `Poppins`
- Body: `DM Sans`
- Optional playful alt: `Nunito`

#### Type Scale
| Style | Size | Weight | Usage |
|---|---:|---:|---|
| Display Large | 48-56 | 600-700 | Hero title |
| H1 | 36-40 | 600-700 | Section title besar |
| H2 | 28-32 | 600 | Subsection |
| H3 | 22-24 | 600 | Card title |
| Body Large | 18 | 400-500 | Lead paragraph |
| Body | 16 | 400-500 | Default content |
| Body Small | 14 | 400-500 | Meta / helper text |
| Caption | 12 | 400 | Label kecil |

#### Typography Rules
- Gunakan line-height longgar untuk kesan premium.
- Hindari all caps pada teks panjang.
- Headline boleh sedikit rounded dan dreamy, tetapi tetap terbaca jelas.

### 6.3 Spacing

Gunakan sistem 8px:
- 4, 8, 12, 16, 24, 32, 40, 48, 64, 80

Prinsip:
- Banyak whitespace.
- Jarak antar section besar.
- Grid tidak terlalu padat.

### 6.4 Border Radius

| Token | Value | Usage |
|---|---:|---|
| `--radius-sm` | `12px` | Input, tag, chip |
| `--radius-md` | `16px` | Card kecil |
| `--radius-lg` | `24px` | Card utama |
| `--radius-xl` | `32px` | Hero, modal besar |
| `--radius-pill` | `999px` | Button, badge |

### 6.5 Shadow

Gunakan soft shadow, bukan shadow keras:
- `0 8px 24px rgba(63, 58, 58, 0.08)`
- `0 16px 40px rgba(63, 58, 58, 0.10)`
- `0 4px 12px rgba(63, 58, 58, 0.06)`

### 6.6 Icon Style

- Outline icon dengan stroke halus.
- Sudut membulat.
- Ukuran konsisten 20px/24px.
- Hindari icon terlalu tajam atau teknis.
- Bisa menambahkan icon floral, sparkle, ribbon, heart, delivery, and calendar.

### 6.7 Button Style

#### Primary Button
- Background: blush atau gold soft.
- Teks putih atau ink gelap tergantung kontras.
- Radius pill.
- Hover: naik sedikit, shadow bertambah, glow lembut.

#### Secondary Button
- Outline pastel.
- Background transparan atau putih.
- Hover: fill lembut.

#### Tertiary Button
- Text button dengan underline halus atau icon kecil.

### 6.8 Card Design

- Rounded corner besar.
- Shadow soft.
- Image ratio konsisten.
- Tag kategori kecil di atas image.
- Hover dengan lift 4-6px.
- Border tipis dengan warna line lembut.
- Tambahan ribbon, sparkle, atau floating floral accent pada kartu promo/best seller.

### 6.9 Form Design

- Label jelas.
- Input besar dan nyaman di mobile.
- Placeholder jangan menggantikan label.
- Error message lembut dan informatif.
- Gunakan select, date picker, time picker, dan file upload yang visual.

### 6.10 Animasi

- Page transition: fade + slight translate.
- Card hover: lift, scale 1.02, shadow soft.
- Button press: scale 0.98.
- Icon micro interaction: pulse kecil.
- Floating decorative flowers on hero.
- Scroll reveal bertahap.
- Heart/wishlist animation.
- Checkout progress animation.

Animation guidelines:
- Durasi 180ms-350ms untuk micro interaction.
- Ease-in-out atau cubic-bezier lembut.
- Jangan terlalu ramai agar tetap premium.

---

## 7. Information Architecture

### Main Navigation
- Home
- Katalog Buket
- Best Seller
- Promo
- Custom Bouquet Builder
- Blog
- Testimoni
- FAQ
- Kontak
- Akun

### Utility Navigation
- Search
- Wishlist
- Keranjang
- Notifikasi
- Login/Register

### Secondary Areas
- Detail Produk
- Checkout
- Riwayat Pesanan
- Profil Pengguna
- Admin Dashboard

---

## 8. Sitemap

- `/`
- `/katalog`
- `/katalog/[slug]`
- `/custom-bouquet`
- `/best-seller`
- `/promo`
- `/tentang-kami`
- `/blog`
- `/blog/[slug]`
- `/testimoni`
- `/faq`
- `/kontak`
- `/checkout`
- `/pesanan`
- `/pesanan/[id]`
- `/profil`
- `/login`
- `/register`
- `/wishlist`
- `/keranjang`
- `/admin`
- `/admin/products`
- `/admin/orders`
- `/admin/customers`
- `/admin/promos`
- `/admin/blog`
- `/admin/reviews`
- `/admin/reports`

---

## 9. User Flow

### 9.1 Browse and Buy Flow
1. User masuk ke Home.
2. User melihat hero, best seller, promo, dan kategori.
3. User mencari produk atau memilih kategori.
4. User membuka detail produk.
5. User menambahkan ke wishlist atau keranjang.
6. User memilih custom note, tanggal, jam pengiriman, dan voucher.
7. User checkout.
8. User memilih pembayaran.
9. User menerima notifikasi sukses.
10. User memantau tracking pesanan.

### 9.2 Custom Bouquet Flow
1. User membuka Custom Bouquet Builder.
2. User memilih occasion, warna, bunga, ukuran, wrapper, ribbon, dan kartu ucapan.
3. User mengunggah foto referensi bila perlu.
4. Sistem menampilkan estimasi harga.
5. User menyimpan ke cart atau langsung checkout.

### 9.3 Wishlist to Purchase Flow
1. User menambahkan produk ke wishlist.
2. User melihat daftar wishlist.
3. User memindahkan item ke cart.
4. User checkout.

### 9.4 Order Tracking Flow
1. User login.
2. User membuka Riwayat Pesanan.
3. User memilih detail order.
4. User melihat status, timeline, dan bukti pembayaran bila ada.

---

## 10. Halaman Detail Requirements

## 10.1 Home

### Tujuan Halaman
- Memberikan impresi premium pertama.
- Mengarahkan user ke katalog, best seller, promo, dan custom bouquet.
- Menampilkan brand personality dan trust signals.

### Layout
- Header sticky dengan search, wishlist, cart, dan CTA login.
- Hero section besar dengan ilustrasi bunga floating.
- Section kategori occasion.
- Best seller carousel/grid.
- Promo banner.
- Section custom bouquet highlight.
- Testimoni ringkas.
- Blog preview.
- FAQ teaser.
- Footer lengkap.

### Struktur Komponen
- Top announcement bar.
- Navbar.
- Hero title, subtitle, CTA utama.
- Search bar besar.
- Category chips.
- Product highlight cards.
- Trust badges.
- Review stars.
- Footer links.

### UI Section
- Hero dengan soft gradient, rounded shapes, floral illustration.
- Section produk dengan card premium.
- CTA floating di bawah layar mobile.

### CTA Utama
- `Shop Now`
- `Build Your Bouquet`
- `Explore Catalog`

### UX Flow
User melihat hero -> memilih kategori/CTA -> masuk katalog atau custom builder.

### Empty State
- Jika belum ada konten promo atau produk unggulan, tampilkan curated message dan ilustrasi placeholder yang tetap aesthetic.

### Loading State
- Skeleton untuk hero card, product card, testimonial, dan blog preview.

### Error State
- Tampilkan pesan lembut seperti `Unable to load products at the moment. Please try again.` dengan retry CTA.

### Responsive Behavior
- Desktop: grid 12 kolom, hero split layout.
- Tablet: hero stack lebih rapat, grid 2 kolom.
- Mobile: hero vertikal, CTA sticky bottom, carousel swipeable.

---

## 10.2 Katalog Buket

### Tujuan Halaman
- Menjadi pusat eksplorasi produk.
- Memudahkan pencarian berdasarkan occasion, warna, budget, dan jenis bunga.

### Layout
- Header dengan breadcrumb.
- Search bar.
- Filter panel.
- Sort dropdown.
- Grid produk.
- Pagination atau infinite scroll.

### Struktur Komponen
- Search input.
- Category filter chips.
- Price range slider.
- Occasion filter.
- Color filter.
- Sort by popularity/newest/price.
- Product cards.
- Quick add to cart.
- Wishlist button.

### UI Section
- Sidebar filter desktop.
- Bottom sheet filter mobile.
- Card dengan image, label, rating, price, badge.

### CTA Utama
- `View Details`
- `Add to Cart`
- `Add to Wishlist`

### UX Flow
User search/filter -> compare products visually -> open detail or quick add.

### Empty State
- Tampilkan teks `No bouquet found` dengan saran filter reset.

### Loading State
- Skeleton cards dengan placeholder image.

### Error State
- Pesan gagal memuat data filter atau produk dengan opsi refresh.

### Responsive Behavior
- Desktop: 3-4 kolom.
- Tablet: 2 kolom.
- Mobile: 1-2 kolom, filter jadi drawer.

---

## 10.3 Detail Produk

### Tujuan Halaman
- Memberikan informasi lengkap agar user yakin membeli.
- Menyediakan personalisasi dan CTA pembelian.

### Layout
- Gallery image utama.
- Thumbnail gallery.
- Informasi produk.
- Harga, promo, stok.
- Opsi varian.
- Estimated delivery.
- Review.
- Produk rekomendasi.

### Struktur Komponen
- Product title.
- Rating and reviews count.
- Price block.
- Variant selectors.
- Delivery date and time picker.
- Gift note input.
- Upload reference image.
- Quantity selector.
- Add to cart / buy now.
- Wishlist.
- Share.

### UI Section
- Sticky purchase panel desktop.
- Accordion detail bahan, ukuran, perawatan, dan FAQ.
- Review cards.

### CTA Utama
- `Add to Cart`
- `Buy Now`
- `Customize This Bouquet`

### UX Flow
User melihat detail -> memilih varian -> menambahkan pesan/fitur pengiriman -> checkout.

### Empty State
- Jika review belum ada, tampilkan ajakan `Be the first to review`.

### Loading State
- Image skeleton dan text shimmer.

### Error State
- Jika gambar gagal dimuat, tampilkan placeholder ilustrasi bunga.

### Responsive Behavior
- Desktop: 2 kolom.
- Tablet: stack bertahap.
- Mobile: gallery atas, CTA sticky bottom.

---

## 10.4 Custom Bouquet Builder

### Tujuan Halaman
- Memungkinkan user membuat buket personal sesuai momen dan preferensi.

### Layout
- Step-by-step wizard.
- Preview panel.
- Price summary.
- Save/Checkout CTA.

### Struktur Komponen
- Occasion selector.
- Color palette selector.
- Flower type selector.
- Size selector.
- Wrapper selection.
- Ribbon selection.
- Card message editor.
- Photo upload.
- Accessories add-ons.
- Price estimator.

### UI Section
- Progress stepper.
- Live preview bouquet.
- Floating help tooltip.

### CTA Utama
- `Save Design`
- `Add to Cart`
- `Checkout Custom Bouquet`

### UX Flow
User pilih occasion -> atur komposisi -> lihat preview -> simpan atau checkout.

### Empty State
- Tampilkan contoh template bouquet sebagai starting point.

### Loading State
- Skeleton preview render dan loading material options.

### Error State
- Jika upload gagal, beri pesan ukuran file dan format.

### Responsive Behavior
- Desktop: two-panel builder.
- Mobile: wizard full-width per step.

---

## 10.5 Best Seller

### Tujuan Halaman
- Menampilkan produk paling laris untuk mempercepat keputusan.

### Layout
- Hero singkat.
- Ranking cards.
- Grid produk populer.

### Struktur Komponen
- Badge best seller.
- Social proof.
- Highlight price.

### CTA Utama
- `Buy Best Seller`
- `See Details`

### UX Flow
User melihat produk populer -> klik detail -> checkout cepat.

### Empty State
- Tampilkan curated picks jika data penjualan belum cukup.

### Loading State
- Skeleton ranking cards.

### Error State
- Pesan gagal load produk populer.

### Responsive Behavior
- Grid adaptif, ranking stack di mobile.

---

## 10.6 Promo

### Tujuan Halaman
- Menampilkan diskon, voucher, dan limited offers.

### Layout
- Hero promo.
- Promo banner.
- Voucher cards.
- Countdown timer.

### Struktur Komponen
- Promo badge.
- Terms & conditions.
- Copy voucher button.

### CTA Utama
- `Claim Voucher`
- `Shop Promo`

### UX Flow
User melihat promo -> menyalin voucher -> belanja -> voucher diterapkan di checkout.

### Empty State
- `No active promo right now` dengan CTA ke best seller.

### Loading State
- Skeleton banners.

### Error State
- Promo expired atau invalid ditampilkan jelas.

### Responsive Behavior
- Grid 1 kolom mobile, 2 kolom tablet, 3 kolom desktop.

---

## 10.7 Tentang Kami

### Tujuan Halaman
- Membangun brand trust dan story.

### Layout
- Brand story.
- Mission and values.
- Process overview.
- Team or artisan highlight.
- Gallery.

### Struktur Komponen
- Timeline brand.
- Photo blocks.
- Value cards.
- CTA ke katalog.

### CTA Utama
- `Explore Our Bouquets`

### UX Flow
User memahami brand -> percaya -> lanjut eksplorasi produk.

### Empty State
- Jika foto tidak tersedia, gunakan ilustrasi editorial floral.

### Loading State
- Image lazy loading dan text skeleton.

### Error State
- Placeholder image dan fallback copy.

### Responsive Behavior
- Story sections stack pada mobile.

---

## 10.8 Blog

### Tujuan Halaman
- Mendukung SEO dan edukasi seputar bouquet, gift ideas, dan occasion guide.

### Layout
- Featured article.
- Category tabs.
- Article grid.

### Struktur Komponen
- Thumbnail.
- Reading time.
- Tags.
- Author.

### CTA Utama
- `Read More`

### UX Flow
User baca artikel -> klik produk yang relevan -> masuk katalog/detail.

### Empty State
- Tampilkan curated editorial cards.

### Loading State
- Article skeleton cards.

### Error State
- Pesan artikelnya gagal dimuat.

### Responsive Behavior
- 1 kolom mobile, 2 tablet, 3 desktop.

---

## 10.9 Testimoni

### Tujuan Halaman
- Menunjukkan social proof dan pengalaman pelanggan.

### Layout
- Highlight rating.
- Review cards.
- Photo testimonials.

### Struktur Komponen
- Avatar.
- Star rating.
- Order context.
- Review text.

### CTA Utama
- `Read More Reviews`
- `Write a Review`

### UX Flow
User melihat review -> merasa aman -> melakukan pembelian.

### Empty State
- `No reviews yet` dengan ajakan menjadi yang pertama.

### Loading State
- Skeleton review list.

### Error State
- Retry loading reviews.

### Responsive Behavior
- Cards menjadi stack di mobile.

---

## 10.10 FAQ

### Tujuan Halaman
- Mengurangi keraguan dan beban customer support.

### Layout
- Search FAQ.
- Accordion by category.

### Struktur Komponen
- Accordion.
- Category filter.
- Contact support CTA.

### CTA Utama
- `Contact via WhatsApp`

### UX Flow
User cari jawaban -> jika tidak ditemukan lanjut kontak.

### Empty State
- Tampilkan kategori default.

### Loading State
- Accordion skeleton.

### Error State
- FAQ gagal dimuat, fallback static copy.

### Responsive Behavior
- Full-width accordion pada semua device.

---

## 10.11 Kontak

### Tujuan Halaman
- Menyediakan jalur komunikasi cepat.

### Layout
- Contact form.
- WhatsApp button.
- Address/map.
- Business hours.

### Struktur Komponen
- Form name, email, phone, message.
- WhatsApp CTA.
- Social links.

### CTA Utama
- `Send Message`
- `Chat WhatsApp`

### UX Flow
User kirim pertanyaan -> mendapat konfirmasi -> support follow-up.

### Empty State
- Form kosong dengan helper copy.

### Loading State
- Submit spinner.

### Error State
- Validation errors dan network error message.

### Responsive Behavior
- Form full-width mobile, split layout desktop.

---

## 10.12 Checkout

### Tujuan Halaman
- Menyelesaikan transaksi dengan cepat, aman, dan jelas.

### Layout
- Stepper checkout.
- Data penerima.
- Alamat pengiriman.
- Jadwal pengiriman.
- Metode pembayaran.
- Order summary.

### Struktur Komponen
- Customer info.
- Recipient info.
- Delivery date picker.
- Delivery time picker.
- Gift card note.
- Voucher input.
- Shipping fee.
- Payment method list.
- Confirmation checkbox.

### CTA Utama
- `Pay Now`
- `Place Order`

### UX Flow
User isi data -> apply voucher -> pilih payment -> konfirmasi -> sukses.

### Empty State
- Jika cart kosong, arahkan ke katalog.

### Loading State
- Skeleton summary dan payment options.

### Error State
- Field invalid, voucher gagal, payment error.

### Responsive Behavior
- Desktop: 2 kolom.
- Mobile: step-by-step vertical flow.

---

## 10.13 Riwayat Pesanan

### Tujuan Halaman
- Menampilkan semua pesanan dan status terkini.

### Layout
- Order list.
- Filter status.
- Order detail drawer/page.

### Struktur Komponen
- Order card.
- Status badge.
- Timeline tracking.
- Invoice download.

### CTA Utama
- `View Order`
- `Track Shipment`

### UX Flow
User login -> buka riwayat -> pilih order -> lihat detail dan tracking.

### Empty State
- `You have no orders yet`.

### Loading State
- Skeleton list.

### Error State
- Gagal memuat riwayat.

### Responsive Behavior
- List stack di mobile.

---

## 10.14 Profil Pengguna

### Tujuan Halaman
- Mengelola data pribadi, alamat, notifikasi, dan preferensi.

### Layout
- Sidebar menu desktop.
- Tab menu mobile.
- Profile form.

### Struktur Komponen
- Avatar.
- Profile fields.
- Address book.
- Notification settings.
- Saved preferences.

### CTA Utama
- `Save Changes`

### UX Flow
User update profil -> simpan -> sistem konfirmasi.

### Empty State
- Prompt untuk melengkapi profil.

### Loading State
- Form skeleton.

### Error State
- Validasi form dan server error.

### Responsive Behavior
- Sidebar jadi bottom tabs atau accordion di mobile.

---

## 10.15 Login & Register

### Tujuan Halaman
- Akses akun untuk order history, wishlist, dan tracking.

### Layout
- Split illustration + form desktop.
- Single card mobile.

### Struktur Komponen
- Email/phone input.
- Password input.
- OTP or social login optional.
- Forgot password.

### CTA Utama
- `Login`
- `Create Account`

### UX Flow
User isi data -> verifikasi -> masuk dashboard user.

### Empty State
- Form default dengan helper text.

### Loading State
- Button spinner.

### Error State
- Incorrect credentials, email not verified, password mismatch.

### Responsive Behavior
- Form full-width mobile.

---

## 11. Core Feature Requirements

### 11.1 Pencarian Produk
- Search by name, occasion, flower type, color, and price.
- Autosuggest.
- Recent search.

### 11.2 Filter Kategori
- Occasion.
- Color.
- Budget.
- Size.
- Delivery speed.

### 11.3 Wishlist
- Save product.
- Move to cart.
- Sync across devices when logged in.

### 11.4 Keranjang Belanja
- Update quantity.
- Remove item.
- Save for later.
- Show subtotal and voucher.

### 11.5 Checkout
- Buyer info.
- Recipient info.
- Shipping schedule.
- Note card.
- Payment confirmation.

### 11.6 Pembayaran
- Payment gateway integration.
- Bank transfer.
- E-wallet.
- QRIS.
- Virtual account.

### 11.7 Delivery Scheduling
- Choose date.
- Choose time slot.
- Validate cut-off time.

### 11.8 Gift Note
- Text input with character limit.
- Optional template suggestions.

### 11.9 Upload Reference Photo
- Accept image upload.
- Preview and delete.
- Validate file size and format.

### 11.10 Chat WhatsApp
- Floating CTA.
- Contextual message prefilled by page.

### 11.11 Tracking Pesanan
- Order timeline.
- Status update notifications.

### 11.12 Voucher Diskon
- Apply at checkout.
- Validate active/expired codes.

### 11.13 Review Produk
- Rating.
- Written review.
- Photo review optional.

### 11.14 Rekomendasi Produk
- Related items.
- Frequently bought together.
- Based on occasion.

### 11.15 Produk Favorit
- Popular products curated by sales data.

### 11.16 Notifikasi
- Order status.
- Promo.
- Wishlist alerts.

### 11.17 Akun Pengguna
- Profile management.
- Order history.
- Wishlist.

### 11.18 Admin Dashboard
- Manage products, orders, customers, promo, reviews, and content.

---

## 12. Admin Roles

### User Role
- Browse products.
- Search/filter.
- Manage wishlist and cart.
- Checkout.
- Track order.
- Update profile.
- Submit reviews.

### Admin Role
- Create/edit/delete products.
- Manage stock.
- Manage orders and status.
- Create promo/voucher.
- Moderate reviews.
- Publish blog content.
- View analytics.
- Manage users.
- Configure shipping schedules.

### Optional Sub-Roles
- Super Admin.
- Content Admin.
- Order Admin.
- Customer Support Admin.

---

## 13. Functional Requirements

### Customer Side
- User can register and login.
- User can browse all pages.
- User can filter and search products.
- User can add products to wishlist and cart.
- User can checkout and pay.
- User can choose delivery date and time.
- User can add gift note and reference image.
- User can see order status.
- User can write product reviews.

### Admin Side
- Admin can manage product catalog.
- Admin can manage inventory.
- Admin can manage orders and status.
- Admin can manage promo and vouchers.
- Admin can publish blog posts.
- Admin can moderate reviews.
- Admin can view reports.

---

## 14. Non-Functional Requirements

- Responsive on desktop, tablet, and mobile.
- Page load cepat dengan asset teroptimasi.
- Accessible keyboard navigation.
- Stable performance with low layout shift.
- Secure authentication and payment handling.
- SEO-friendly structure and metadata.
- Consistent design system.
- Scalable architecture.
- Audit log untuk admin actions.
- Backup dan recovery strategy.

---

## 15. Accessibility Requirements

- Kontras warna memenuhi standar minimal.
- Semua image memiliki alt text.
- Button dan input dapat diakses keyboard.
- Focus state terlihat jelas.
- Form error disampaikan dengan teks, bukan hanya warna.
- Heading hierarchy konsisten.
- Motion reducer support untuk pengguna sensitif animasi.
- Touch target minimal 44px di mobile.

---

## 16. SEO Requirements

- Struktur heading yang benar.
- Meta title dan meta description per halaman.
- Open Graph dan Twitter Card.
- Schema markup untuk product, review, blog, dan FAQ.
- URL slug bersih dan deskriptif.
- Optimasi gambar dengan `next/image` atau equivalent.
- Internal linking antar blog, katalog, dan produk.
- Canonical tag.
- Sitemap XML dan robots.txt.

---

## 17. Performance Requirements

- First Contentful Paint cepat.
- LCP optimal dengan image optimization.
- Lazy load untuk gambar bawah fold.
- Code splitting per page.
- Caching untuk catalog data.
- Minimalkan bundle size.
- Prefetch page populer.
- Gunakan skeleton untuk perceived performance.

---

## 18. Security Requirements

- Password hashing yang aman.
- Session/token management aman.
- Role-based access control.
- Validasi input di client dan server.
- Proteksi upload file.
- Rate limit untuk login dan form contact.
- HTTPS wajib.
- Sanitasi data review dan blog.
- Audit trail untuk aktivitas admin.

---

## 19. Database yang Dibutuhkan

### Tabel Utama
- `users`
- `roles`
- `profiles`
- `addresses`
- `products`
- `product_variants`
- `categories`
- `occasions`
- `product_images`
- `carts`
- `cart_items`
- `wishlists`
- `orders`
- `order_items`
- `payments`
- `shipping_schedules`
- `gift_notes`
- `vouchers`
- `reviews`
- `notifications`
- `blogs`
- `blog_categories`
- `faq_categories`
- `faqs`
- `promos`
- `audit_logs`
- `uploads`

### Relasi Penting
- User memiliki banyak order.
- Order memiliki banyak order items.
- Product memiliki kategori, varian, gambar, review.
- Cart memiliki banyak cart items.
- Wishlist terhubung ke user dan product.
- Voucher bisa dipakai pada order tertentu.

---

## 20. API yang Diperlukan

### Public API
- `GET /api/products`
- `GET /api/products/{id}`
- `GET /api/categories`
- `GET /api/occasions`
- `GET /api/promos`
- `GET /api/blogs`
- `GET /api/faqs`
- `GET /api/testimonials`

### Auth API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

### Cart and Checkout
- `POST /api/cart/items`
- `PATCH /api/cart/items/{id}`
- `DELETE /api/cart/items/{id}`
- `POST /api/checkout`
- `POST /api/payments/confirm`
- `POST /api/vouchers/validate`

### User API
- `GET /api/user/orders`
- `GET /api/user/orders/{id}`
- `GET /api/user/wishlist`
- `POST /api/user/reviews`
- `PATCH /api/user/profile`

### Admin API
- `GET /api/admin/dashboard`
- `CRUD /api/admin/products`
- `CRUD /api/admin/orders`
- `CRUD /api/admin/promos`
- `CRUD /api/admin/blogs`
- `GET /api/admin/reports`

---

## 21. UI Component Inventory

- Navbar.
- Announcement bar.
- Hero section.
- Search bar.
- Filter panel.
- Category chips.
- Product card.
- Best seller card.
- Promo card.
- Blog card.
- Testimonial card.
- FAQ accordion.
- Modal.
- Drawer/bottom sheet.
- Breadcrumb.
- Stepper.
- Tabs.
- Badge.
- Tooltip.
- Toast notification.
- Pagination.
- Skeleton loader.
- Empty state illustration.
- Floating WhatsApp button.
- Floating checkout CTA.
- Review stars.
- Image gallery.
- Date picker.
- Time picker.
- File uploader.
- Input, select, textarea, checkbox, radio.

---

## 22. Acceptance Criteria

### Home
- User dapat memahami brand dalam 5 detik.
- User bisa masuk ke katalog, best seller, promo, dan custom builder dari hero.

### Katalog
- User bisa mencari dan memfilter produk tanpa error.
- Hasil filter berubah sesuai input.

### Detail Produk
- User bisa melihat informasi lengkap dan review.
- User bisa menambah ke cart/wishlist dengan satu aksi jelas.

### Custom Bouquet Builder
- User dapat menyusun buket dengan preview dan harga estimasi.
- Upload referensi dapat dilakukan tanpa mengganggu flow.

### Checkout
- User bisa memilih tanggal, jam, voucher, dan payment.
- Order dapat dibuat dan disimpan.

### Tracking
- User dapat melihat status order terbaru.

### Admin
- Admin dapat login, mengelola produk, order, promo, dan konten.

---

## 23. Recommended Tech Stack

### Frontend
- React
- Next.js
- TypeScript
- Tailwind CSS atau CSS Modules
- Framer Motion

### Backend
- Laravel + MySQL
- Alternatif: Next.js API Routes untuk MVP ringan

### Auth
- NextAuth atau Laravel Sanctum/JWT

### Database
- MySQL atau PostgreSQL

### Storage
- S3-compatible object storage

### Payment
- Midtrans / Xendit / Stripe depending target market

### Messaging
- WhatsApp Business API atau click-to-chat

### Analytics
- Google Analytics / PostHog / Meta Pixel

### CMS
- Headless CMS atau built-in admin module

---

## 24. Recommended Folder Structure

### Jika menggunakan Next.js
```txt
src/
  app/
    (public)/
      page.tsx
      katalog/
      promo/
      best-seller/
      custom-bouquet/
      blog/
      testimoni/
      faq/
      kontak/
    (auth)/
      login/
      register/
    (user)/
      checkout/
      pesanan/
      profil/
      wishlist/
    (admin)/
      admin/
  components/
    ui/
    layout/
    sections/
    forms/
    cards/
  features/
    products/
    cart/
    checkout/
    auth/
    orders/
    reviews/
  lib/
  hooks/
  styles/
  types/
  utils/
  assets/
```

### Jika menggunakan Laravel
```txt
app/
  Http/
  Models/
  Services/
  Policies/
resources/
  views/
  js/
  css/
routes/
database/
  migrations/
  seeders/
```

---

## 25. Suggested Timeline Pengembangan

### Phase 1: Discovery and Planning
- Finalisasi requirement.
- Sitemap dan information architecture.
- Benchmark inspirasi visual.
- Wireframe low fidelity.

### Phase 2: UI Design
- Design system.
- High fidelity mockup semua halaman utama.
- Responsive variants.
- Prototype interaksi.

### Phase 3: Frontend Development
- Setup project.
- Implement layout dan komponen.
- Integrasi API dummy/real.
- Responsive behavior.

### Phase 4: Backend Development
- Database schema.
- Auth, catalog, checkout, admin, order tracking.

### Phase 5: QA and Testing
- Functional testing.
- Responsive testing.
- Accessibility checks.
- Performance tuning.

### Phase 6: Launch Preparation
- Content population.
- SEO setup.
- Payment testing.
- Deployment.

### Estimasi Durasi
- Discovery: 1 minggu
- UI/UX Design: 2-3 minggu
- Frontend Development: 3-5 minggu
- Backend Development: 3-5 minggu
- QA and polishing: 1-2 minggu
- Total: 8-12 minggu tergantung tim dan scope final

---

## 26. Detailed UX Principles

- Visual first, tetapi tetap informatif.
- CTA utama selalu jelas dan tidak kompetitif dengan elemen dekoratif.
- Jangan membanjiri halaman dengan terlalu banyak warna.
- Gunakan ilustrasi bunga sebagai aksen, bukan gangguan.
- Buat flow belanja terasa seperti memilih hadiah, bukan sekadar transaksi.
- Pastikan ada rasa premium di setiap state, termasuk error dan empty state.
- Perbanyak affordance visual pada button, card, dan filter.

---

## 27. Content Guidelines

- Tone of voice: hangat, sopan, romantis, dan reassuring.
- Copy harus singkat, manis, dan jelas.
- Hindari bahasa terlalu formal atau terlalu salesy.
- Gunakan microcopy yang membantu, misalnya:
  - `Perfect for graduation moments.`
  - `Add a sweet note for your loved one.`
  - `Choose your preferred delivery time.`

---

## 28. Risks and Mitigation

### Risk: UI terlalu ramai
- Mitigasi: batasi dekorasi pada area hero dan highlight section.

### Risk: Flow checkout terlalu panjang
- Mitigasi: gunakan stepper ringkas dan auto-save.

### Risk: Mobile usability turun
- Mitigasi: prioritaskan sticky CTA, drawer filter, dan single-column flow.

### Risk: Foto produk tidak konsisten
- Mitigasi: tetapkan guideline foto dan ratio gambar.

### Risk: Trust rendah pada first-time buyer
- Mitigasi: tampilkan review, payment trust badges, dan FAQ jelas.

---

## 29. Definition of Done

Produk dianggap siap ketika:
- Semua halaman utama selesai didesain.
- Design system konsisten diterapkan.
- Flow checkout berjalan end-to-end.
- Responsive di desktop, tablet, dan mobile.
- State empty, loading, dan error tersedia.
- SEO dasar dan accessibility terpenuhi.
- Admin dashboard minimum viable selesai.

---

## 30. Closing Statement

Website ini harus terasa seperti **premium flower boutique yang dreamy, modern, dan romantis**, dengan pengalaman user yang lembut namun efisien. Setiap detail visual, interaksi, dan copy harus membantu user merasa bahwa mereka sedang memilih hadiah yang istimewa, bukan sekadar produk biasa.

Dokumen ini dapat digunakan sebagai acuan langsung untuk:
- penyusunan desain Figma,
- pembuatan design system,
- pengembangan frontend,
- implementasi backend,
- dan validasi product scope lintas tim.

---

## 31. Wireframe Lengkap per Halaman

### 31.1 Home

**Layout**
- Header sticky di bagian atas.
- Hero besar full-width.
- Section kategori occasion.
- Section best seller.
- Section promo highlight.
- Section custom bouquet CTA.
- Section testimoni.
- Section blog preview.
- FAQ teaser.
- Footer full menu.

**Navbar**
- Logo kiri.
- Menu utama tengah.
- Icon search, wishlist, cart, dan akun di kanan.
- Navbar sticky dengan efek blur ringan.

**Hero Section**
- Headline besar di kiri.
- Subheadline singkat di bawahnya.
- 2 CTA utama: `Shop Now` dan `Build Your Bouquet`.
- Ilustrasi bunga floating di kanan.
- Search bar besar di bawah CTA.

**Section**
- Occasion chips untuk graduation, birthday, anniversary, wedding.
- Produk unggulan dalam grid card.
- Promo banner dengan badge diskon.
- Testimoni ringkas dalam carousel.

**Footer**
- Kolom About, Shop, Help, Contact.
- Social media icons.
- Newsletter form.
- Copyright dan payment badges.

**CTA**
- `Shop Now`
- `Build Your Bouquet`
- `Explore Catalog`

**Komponen**
- Announcement bar.
- Search bar.
- Category chip.
- Product card.
- Badge.
- Testimonial card.
- FAQ accordion preview.

**Responsive Mobile**
- Hero stack vertikal.
- CTA jadi full-width.
- Product section jadi horizontal scroll.
- Floating cart CTA di bawah layar.

### 31.2 Katalog Buket

**Layout**
- Breadcrumb di atas.
- Header judul kategori.
- Search dan filter area.
- Grid produk.
- Pagination atau load more.

**Navbar**
- Sama seperti Home.
- Search icon lebih menonjol.
- Filter icon sticky di mobile.

**Hero Section**
- Hero kecil berupa title block, bukan hero besar.
- Menampilkan teks kategori dan jumlah produk.

**Section**
- Filter berdasarkan occasion, warna, budget, ukuran, dan delivery.
- Sort dropdown.
- Product grid.
- Related category chips.

**Footer**
- Footer sama seperti Home, tetapi lebih ringkas.

**CTA**
- `View Details`
- `Add to Cart`
- `Save to Wishlist`

**Komponen**
- Search input.
- Filter sidebar.
- Filter chips.
- Product card.
- Empty state illustration.

**Responsive Mobile**
- Filter berubah menjadi bottom sheet.
- Grid 2 kolom atau 1 kolom tergantung lebar layar.
- CTA pada card dibuat lebih ringkas.

### 31.3 Detail Produk

**Layout**
- Gallery gambar di kiri atau atas.
- Informasi produk di kanan atau bawah.
- Sticky buy panel.
- Review dan related products di bawah.

**Navbar**
- Navbar tipis agar fokus ke produk.
- Back button terlihat jelas.

**Hero Section**
- Gallery utama sebagai hero visual.
- Thumbnail gallery di bawah atau samping.

**Section**
- Deskripsi produk.
- Detail bunga dan ukuran.
- Opsi varian.
- Delivery date/time.
- Gift note.
- Review.
- Produk serupa.

**Footer**
- Footer penuh seperti halaman lain.

**CTA**
- `Add to Cart`
- `Buy Now`
- `Customize This Bouquet`

**Komponen**
- Image gallery.
- Variant selector.
- Date picker.
- Time picker.
- Gift note textarea.
- Wishlist icon.
- Review stars.

**Responsive Mobile**
- Gallery di atas.
- Sticky CTA di bawah.
- Accordion untuk detail produk dan FAQ.
- Related products menjadi swipe carousel.

### 31.4 Custom Bouquet Builder

**Layout**
- Two-panel layout desktop.
- Panel kiri untuk konfigurasi.
- Panel kanan untuk preview.
- Price summary fixed di bawah atau sidebar.

**Navbar**
- Minimal dan fokus.
- Back to catalog.
- Save draft icon.

**Hero Section**
- Judul kecil dengan progress stepper.
- Subtext singkat tentang personalisasi buket.

**Section**
- Pilih occasion.
- Pilih warna dominan.
- Pilih bunga.
- Pilih ukuran.
- Pilih wrapper dan ribbon.
- Tambah kartu ucapan.
- Upload foto referensi.
- Review estimasi harga.

**Footer**
- Footer singkat dengan help links dan WhatsApp.

**CTA**
- `Save Design`
- `Add to Cart`
- `Checkout`

**Komponen**
- Stepper.
- Color palette selector.
- Flower chips.
- Upload box.
- Live preview card.
- Price estimator.

**Responsive Mobile**
- Stepper berubah menjadi step-by-step full screen.
- Preview muncul sebagai collapsible card.
- CTA sticky di bawah.

### 31.5 Best Seller

**Layout**
- Ranking highlight di bagian atas.
- Grid produk best seller.
- Section trust signal.

**Navbar**
- Sama seperti katalog.

**Hero Section**
- Banner kecil dengan copy singkat tentang produk paling laris.

**Section**
- Top 3 product highlight.
- Sisanya dalam grid.
- Badge best seller pada card.

**Footer**
- Footer standar.

**CTA**
- `Buy Best Seller`
- `See Details`

**Komponen**
- Ranking badge.
- Sales social proof.
- Product card.

**Responsive Mobile**
- Ranking cards jadi stack.
- Grid menjadi 1-2 kolom.

### 31.6 Promo

**Layout**
- Promo hero.
- Voucher cards.
- Banner diskon.
- Countdown area.

**Navbar**
- Navbar standar dengan promo highlight.

**Hero Section**
- Headline promo besar.
- Badge diskon.
- CTA claim voucher.

**Section**
- List promo aktif.
- Terms and conditions.
- Produk yang eligible.

**Footer**
- Footer dengan contact support.

**CTA**
- `Claim Voucher`
- `Shop Promo`

**Komponen**
- Promo card.
- Countdown timer.
- Copy voucher button.

**Responsive Mobile**
- Promo card stack vertikal.
- Countdown ringkas.
- CTA full-width.

### 31.7 Tentang Kami

**Layout**
- Brand story section.
- Mission section.
- Process section.
- Photo gallery.

**Navbar**
- Navbar standar.

**Hero Section**
- Quote pendek tentang brand.
- Visual editorial floral.

**Section**
- Journey brand.
- Value cards.
- Artisan/team highlight.
- Photo moments.

**Footer**
- Footer lengkap dengan social links.

**CTA**
- `Explore Bouquets`

**Komponen**
- Timeline.
- Image block.
- Value card.

**Responsive Mobile**
- Content stack penuh.
- Gambar dibuat full-width.

### 31.8 Blog

**Layout**
- Featured article di atas.
- Article grid di bawah.
- Sidebar category jika desktop.

**Navbar**
- Navbar sederhana dengan search.

**Hero Section**
- Featured story block dengan image besar.

**Section**
- Article category tabs.
- List artikel.
- Newsletter CTA.

**Footer**
- Footer standar.

**CTA**
- `Read More`
- `Subscribe`

**Komponen**
- Blog card.
- Tag.
- Reading time.
- Author block.

**Responsive Mobile**
- Featured article stack.
- Artikel jadi single column.
- Category tabs jadi horizontal scroll.

### 31.9 Testimoni

**Layout**
- Rating summary di atas.
- Review list di bawah.
- Photo review highlight.

**Navbar**
- Navbar standar.

**Hero Section**
- Total rating dan short trust statement.

**Section**
- Review card.
- Filter rating.
- Customer photo review.

**Footer**
- Footer standar.

**CTA**
- `Write a Review`
- `Read More Reviews`

**Komponen**
- Star rating.
- Avatar.
- Quote block.
- Filter chips.

**Responsive Mobile**
- Review cards stack.
- Filter jadi chip scroll horizontal.

### 31.10 FAQ

**Layout**
- Search FAQ di atas.
- Accordion list di bawah.
- Contact CTA di akhir.

**Navbar**
- Navbar standar.

**Hero Section**
- Title block singkat dengan helper text.

**Section**
- FAQ category tabs.
- Accordion questions.
- WhatsApp support card.

**Footer**
- Footer standar.

**CTA**
- `Contact via WhatsApp`
- `Ask a Question`

**Komponen**
- Search input.
- Accordion.
- Category tabs.
- Support card.

**Responsive Mobile**
- Accordion full-width.
- Tabs jadi horizontal scroll.

### 31.11 Kontak

**Layout**
- Contact form.
- Contact info card.
- WhatsApp CTA.
- Map or address block.

**Navbar**
- Navbar standar.

**Hero Section**
- Short headline dan emotional reassurance.

**Section**
- Form utama.
- Business hours.
- Social links.

**Footer**
- Footer standar.

**CTA**
- `Send Message`
- `Chat WhatsApp`

**Komponen**
- Input form.
- Textarea.
- Button.
- Info cards.

**Responsive Mobile**
- Form stack vertikal.
- WhatsApp button jadi sticky.

### 31.12 Checkout

**Layout**
- Multi-step checkout.
- Form kiri, order summary kanan pada desktop.
- Summary di bawah pada mobile.

**Navbar**
- Minimal checkout navbar.
- Logo kecil dan step indicator.

**Hero Section**
- Step title, misalnya `Checkout`.

**Section**
- Data pembeli.
- Data penerima.
- Alamat.
- Jadwal pengiriman.
- Voucher.
- Payment method.
- Order summary.

**Footer**
- Footer minimal dengan trust badges dan help links.

**CTA**
- `Pay Now`
- `Place Order`

**Komponen**
- Input fields.
- Date picker.
- Time picker.
- Voucher input.
- Payment card.
- Summary card.

**Responsive Mobile**
- Single column flow.
- Summary collapsible.
- CTA sticky di bawah.

### 31.13 Riwayat Pesanan

**Layout**
- Filter status di atas.
- Order list di tengah.
- Detail order di drawer atau halaman detail.

**Navbar**
- Navbar akun.

**Hero Section**
- Title block dengan total order summary.

**Section**
- Order cards.
- Status filter.
- Tracking timeline.

**Footer**
- Footer minimal.

**CTA**
- `View Order`
- `Track Shipment`

**Komponen**
- Order card.
- Status badge.
- Timeline.
- Filter chips.

**Responsive Mobile**
- List menjadi stack.
- Detail order pindah ke full page.

### 31.14 Profil Pengguna

**Layout**
- Sidebar akun.
- Form profil utama.
- Address book.
- Notification settings.

**Navbar**
- Navbar akun dengan avatar.

**Hero Section**
- Profile header dengan avatar dan nama user.

**Section**
- Personal info.
- Address management.
- Wishlist shortcut.
- Notification preferences.

**Footer**
- Footer minimal.

**CTA**
- `Save Changes`
- `Add New Address`

**Komponen**
- Avatar upload.
- Form fields.
- Tabs.
- Toggle switch.

**Responsive Mobile**
- Sidebar menjadi tab bar atau accordion.
- Form full-width.

### 31.15 Login & Register

**Layout**
- Split illustration and form desktop.
- Single card mobile.

**Navbar**
- Minimal top bar atau tanpa navbar penuh.

**Hero Section**
- Brand illustration dan value proposition singkat.

**Section**
- Login form.
- Register form.
- Forgot password link.

**Footer**
- Small footer dengan terms dan privacy.

**CTA**
- `Login`
- `Create Account`
- `Continue with WhatsApp` jika diaktifkan

**Komponen**
- Input email/phone.
- Password input.
- Checkbox remember me.
- Social login buttons optional.

**Responsive Mobile**
- Form full-width.
- Ilustrasi dipindah ke atas atau disembunyikan.
- CTA utama dibuat besar dan jelas.
