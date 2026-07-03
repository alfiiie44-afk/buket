export default function PlaceholderPanel({ title, subtitle, emoji = '💐' }) {
  return (
    <div className="glass-card rounded-[2rem] p-6">
      <div className="flex min-h-[280px] items-center justify-center rounded-[1.5rem] bg-[linear-gradient(180deg,#FFF9F5,#F7EEF2)]">
        <div className="text-center">
          <div className="text-7xl animate-float">{emoji}</div>
          <p className="mt-4 text-lg font-semibold">{title}</p>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
