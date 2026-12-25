import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { more } from "@/lib/data";
export function Education() {
  return (
    <Section id="education" title="Education and beyond the terminal">
      <div className="grid md:grid-cols-2 gap-12">
        <Reveal>
          <p className="font-mono text-xs text-mute">2025 – 2030 · Currently enrolled</p>
          <h3 className="mt-1 text-xl font-semibold">B.Sc. Software Engineering</h3>
          <p className="text-ember">Obafemi Awolowo University (OAU)</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-3 text-mute leading-relaxed">{more.map((m) => <li key={m} className="border-l border-line pl-4">{m}</li>)}</ul>
        </Reveal>
      </div>
    </Section>
  );
}
