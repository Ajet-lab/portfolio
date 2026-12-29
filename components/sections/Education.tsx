import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
<<<<<<< HEAD
import { more, fellowship } from "@/lib/data";
=======
import { more } from "@/lib/data";
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
export function Education() {
  return (
    <Section id="education" title="Education and beyond the terminal">
      <div className="grid md:grid-cols-2 gap-12">
        <Reveal>
          <p className="font-mono text-xs text-mute">2025 – 2030 · Currently enrolled</p>
          <h3 className="mt-1 text-xl font-semibold">B.Sc. Software Engineering</h3>
          <p className="text-ember">Obafemi Awolowo University (OAU)</p>
<<<<<<< HEAD
          <div className="mt-8 rounded-lg border border-line bg-panel/60 p-5 hover:border-ember/50 transition-colors">
            <p className="font-mono text-xs text-mute">{fellowship.date}</p>
            <h3 className="mt-1 text-lg font-semibold">Cloud & DevOps Fellowship graduate</h3>
            <p className="text-ember text-sm">{fellowship.title}</p>
            <p className="mt-2 text-sm text-mute leading-relaxed">{fellowship.org}. {fellowship.detail}.</p>
            <a href={fellowship.file} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm border border-line hover:border-ember rounded px-3 py-1.5 transition-colors">View certificate (PDF)</a>
          </div>
=======
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-3 text-mute leading-relaxed">{more.map((m) => <li key={m} className="border-l border-line pl-4">{m}</li>)}</ul>
        </Reveal>
      </div>
    </Section>
  );
}
