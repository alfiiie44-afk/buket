export default function SectionBlock({ title, children, className = '' }) {
  return (
    <section className={`section-shell py-20 ${className}`}>
      <h2 className="section-title">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
