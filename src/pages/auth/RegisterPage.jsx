export default function RegisterPage() {
  return (
    <section className="section-shell flex min-h-[calc(100vh-88px)] items-center py-14 md:py-20">
      <div className="grid w-full gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Create account</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Daftar untuk wishlist, review, dan order history</h1>
          <p className="mt-4 max-w-lg text-muted leading-8">Buat akun agar semua pesanan, favorit, dan voucher tersimpan rapi di satu tempat.</p>
        </div>
        <form className="glass-card rounded-[2rem] p-6 md:p-8">
          <h2 className="text-2xl font-bold">Register</h2>
          <div className="mt-6 space-y-4">
            <input className="soft-input" placeholder="Nama lengkap" />
            <input className="soft-input" placeholder="Email" />
            <input className="soft-input" placeholder="Nomor HP" />
            <input className="soft-input" placeholder="Password" type="password" />
            <button className="pill-btn-primary w-full">Create Account</button>
          </div>
        </form>
      </div>
    </section>
  );
}
