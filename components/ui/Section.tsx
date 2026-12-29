export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
      <h2 id={`${id}-h`} className="text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">{title}</h2>
      {intro && <p className="mt-4 text-mute max-w-xl leading-relaxed">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}
