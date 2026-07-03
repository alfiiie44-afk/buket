export default function AdminDashboardPage() {
  const stats = [
    ['Orders Today', '128'],
    ['Revenue', 'Rp 24.8 JT'],
    ['Products', '64'],
    ['Reviews', '1.2K'],
  ];

  return (
    <section className="section-shell py-14 md:py-20">
      <div className="glass-card rounded-[2rem] p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Admin Dashboard</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">Manage products, orders, promos, and content</h1>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="glass-card rounded-[1.75rem] p-5">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
