import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SkillLink } from "@/components/ui/SkillLink";
import { skills } from "@/lib/data";
export function Skills() {
  return (
    <Section id="skills" title="What I use" intro="Split honestly: what I've used hands-on, and what I'm still building toward.">
      <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
        <Reveal>
          <p className="font-medium mb-5">Hands-on</p>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {skills.handsOn.map((g) => (
              <div key={g.group}>
                <dt className="text-sm text-mute mb-3">{g.group}</dt>
                <dd className="flex flex-wrap gap-2">{g.items.map((i) => <SkillLink key={i.name} {...i} accent />)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="lg:border-l lg:border-line lg:pl-10">
          <p className="font-medium mb-5">Currently developing</p>
          <ul className="flex flex-wrap gap-2">{skills.developing.map((i) => <li key={i.name}><SkillLink {...i} /></li>)}</ul>
        </Reveal>
      </div>
    </Section>
  );
}
