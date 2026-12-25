import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { journey } from "@/lib/data";
export function Journey() {
  return (
    <Section id="journey" title="How I got here">
      <ol className="grid sm:grid-cols-5 gap-6">
        {journey.map(([y, t], i) => (
          <li key={y}>
            <Reveal delay={i * 0.08}>
              <p className={`font-mono text-2xl ${y === "Next" ? "text-ember" : "text-paper"}`}>{y}</p>
              <div className={`my-3 h-px ${y === "Next" ? "bg-ember" : "bg-line"}`} />
              <p className="text-mute text-sm leading-relaxed">{t}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
