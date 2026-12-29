import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
<<<<<<< HEAD
import { TechTag } from "@/components/ui/TechTag";
=======
import { Tag } from "@/components/ui/Tag";
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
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
<<<<<<< HEAD
              <h3 className="mt-1 text-xl font-semibold">{e.role}{"status" in e && <span className="ml-3 align-middle font-mono text-[11px] text-ember border border-ember/50 rounded px-2 py-0.5">{e.status}</span>}</h3>
=======
              <h3 className="mt-1 text-xl font-semibold">{e.role}</h3>
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
              <p className="text-ember">{e.org}</p>
              <ul className="mt-4 space-y-2 text-mute max-w-2xl leading-relaxed list-disc pl-5 marker:text-line">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
<<<<<<< HEAD
              <div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <TechTag key={t} name={t} />)}</div>
=======
              <div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
