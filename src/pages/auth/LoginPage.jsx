export default function LoginPage() {
  return (
    <section className="section-shell flex min-h-[calc(100vh-88px)] items-center py-14 md:py-20">
      <div className="grid w-full gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-card rounded-[2rem] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Welcome back</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Login untuk wishlist, checkout, dan tracking pesanan</h1>
          <p className="mt-4 max-w-lg text-muted leading-8">Masuk agar pengalaman belanja buket terasa lebih personal, cepat, dan aman.</p>
        </div>
        <form className="glass-card rounded-[2rem] p-6 md:p-8">
          <h2 className="text-2xl font-bold">Login</h2>
          <div className="mt-6 space-y-4">
            <input className="soft-input" placeholder="Email atau nomor HP" />
            <input className="soft-input" placeholder="Password" type="password" />
            <button className="pill-btn-primary w-full">Login</button>
            <button className="pill-btn-secondary w-full">Create Account</button>
          </div>
        </form>
      </div>
    </section>
  );
}
