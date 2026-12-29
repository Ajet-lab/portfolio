import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechTag } from "@/components/ui/TechTag";
import { experience } from "@/lib/data";
export function Experience() {
  return (
    <Section id="experience" title="Where I've been working">
      <ol className="relative border-l border-line ml-2">
        {experience.map((e, i) => (
          <li key={e.org} className="pl-8 pb-12 last:pb-0 relative">
            <span className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-ember" : "bg-line"}`} />
            <Reveal>
              <p className="font-mono text-xs text-mute">{e.period} · {e.place}</p>
              <h3 className="mt-1 text-xl font-semibold">{e.role}{"status" in e && <span className="ml-3 align-middle font-mono text-[11px] text-ember border border-ember/50 rounded px-2 py-0.5">{e.status}</span>}</h3>
              <p className="text-ember">{e.org}</p>
              <ul className="mt-4 space-y-2 text-mute max-w-2xl leading-relaxed list-disc pl-5 marker:text-line">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <TechTag key={t} name={t} />)}</div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
