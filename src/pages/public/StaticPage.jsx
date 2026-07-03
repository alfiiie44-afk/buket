export default function StaticPage({ title, description, emoji = '💐' }) {
  return (
    <section className="section-shell py-14 md:py-20">
      <div className="glass-card rounded-[2rem] p-6 md:p-8 text-center">
        <div className="text-7xl animate-float">{emoji}</div>
        <h1 className="mt-6 text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted leading-8">{description}</p>
      </div>
    </section>
  );
}
