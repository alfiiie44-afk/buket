export default function PageHero({ eyebrow, title, description, emoji = '💐' }) {
  return (
    <div className="glass-card rounded-[2rem] p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{eyebrow}</p>
      <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
          {description ? <p className="mt-4 max-w-3xl text-sm leading-7 text-muted md:text-base">{description}</p> : null}
        </div>
        <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white/75 text-4xl shadow-sm">{emoji}</div>
      </div>
    </div>
  );
}
