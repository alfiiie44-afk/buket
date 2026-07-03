export default function SectionHeader({ eyebrow, title, description, align = 'left', action }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : ''}>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{eyebrow}</p>
      <div className={`mt-3 flex items-end justify-between gap-4 ${align === 'center' ? 'flex-col' : 'flex-row'}`}>
        <div>
          <h2 className="section-title">{title}</h2>
          {description ? <p className="mt-3 max-w-2xl text-sm leading-7 text-muted md:text-base">{description}</p> : null}
        </div>
        {action}
      </div>
    </div>
  );
}
