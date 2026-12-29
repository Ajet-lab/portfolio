"use client";
import { motion } from "framer-motion";
<<<<<<< HEAD
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechTag } from "@/components/ui/TechTag";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { projects, teamProjects } from "@/lib/data";

/** Icon-only corner button: same hover language as the skill chips. */
function CornerLink({ href, label, github }: { href: string; label: string; github?: boolean }) {
  const Icon = github ? Github : ArrowUpRight;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
      className="shrink-0 grid h-11 w-11 place-items-center rounded border border-line text-paper transition-all duration-200
        hover:-translate-y-0.5 hover:scale-105 hover:border-ember hover:bg-ember/10 hover:text-ember hover:shadow-[0_0_18px_-2px_rgba(255,122,61,0.5)]
        active:scale-95 motion-reduce:transform-none">
      <Icon size={20} />
    </a>
  );
}
=======
import { ExternalLink, Github } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/lib/data";

const link = "inline-flex items-center gap-2 text-sm border border-line hover:border-ember rounded px-3 py-2 transition-colors";
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b

export function Projects() {
  const { linux: l, qrforge: q } = projects;
  return (
    <Section id="projects" title="Things I've built and practised">
      <div className="space-y-8">
<<<<<<< HEAD
        <div className="grid lg:grid-cols-2 gap-8">
          {teamProjects.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.1} className="h-full">
              <SpotlightCard className="h-full">
                <article className="p-6 sm:p-8 flex flex-col h-full">
                  <header className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-ember">{t.kind}</p>
                      <h3 className="mt-2 text-2xl sm:text-3xl font-semibold">{t.title}</h3>
                      <p className="mt-1 text-sm text-paper">My role: <span className="text-ember">{t.role}</span></p>
                    </div>
                    <CornerLink href={t.live} label={`Open the ${t.liveLabel} live site (new tab)`} />
                  </header>
                  <p className="mt-4 text-mute leading-relaxed">{t.what}</p>
                  <ol aria-label="Flow" className="mt-6 flex items-center gap-2 flex-wrap">
                    {t.flow.map((f, k) => (
                      <li key={f} className="flex items-center gap-2">
                        <TechTag name={f} />
                        {k < t.flow.length - 1 && <span aria-hidden className="text-ember">→</span>}
                      </li>
                    ))}
                  </ol>
                  <ul className="mt-6 space-y-2 text-sm text-mute list-disc pl-5 marker:text-ember">{t.did.map((d) => <li key={d}>{d}</li>)}</ul>
                  <p className="mt-5 text-sm text-mute border-l border-line pl-3">{t.team}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{t.tags.map((g) => <TechTag key={g} name={g} />)}</div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <SpotlightCard>
            <article className="p-6 sm:p-10">
              <header className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-sm text-ember">{l.stat}</p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold">{l.title}</h3>
                </div>
                <CornerLink href={l.repo} label="View the Linux challenge repository on GitHub (new tab)" github />
              </header>
              <p className="mt-4 text-mute max-w-2xl leading-relaxed">{l.why} {l.did}</p>
              <ol className="mt-10 relative grid grid-cols-4 gap-2" aria-label="Challenge progression">
                <motion.span aria-hidden className="absolute left-0 right-0 top-[5px] h-px bg-ember origin-left"
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeOut" }} />
                {l.path.map(([d, t]) => (
                  <li key={d} className="relative pt-6">
                    <span className="absolute left-0 top-0 h-[11px] w-[11px] rounded-full bg-ember" />
                    <p className="font-mono text-xs text-mute">{d}</p>
                    <p className="text-sm sm:text-base font-medium">{t}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-2">{l.topics.map((t) => <TechTag key={t} name={t} />)}</div>
              <div className="mt-3 flex flex-wrap gap-2">{l.tags.map((t) => <TechTag key={t} name={t} accent />)}</div>
            </article>
          </SpotlightCard>
        </Reveal>
        <Reveal>
          <SpotlightCard>
            <article className="p-6 sm:p-10 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-sm text-ember">{q.stat}</p>
                <h3 className="mt-2 text-2xl font-semibold">{q.title}</h3>
                <p className="mt-3 text-mute max-w-xl leading-relaxed">{q.why} {q.did}</p>
                <div className="mt-5 flex flex-wrap gap-2">{q.tags.map((t) => <TechTag key={t} name={t} />)}</div>
              </div>
              <CornerLink href={q.live} label="Open the QRForge live site (new tab)" />
            </article>
          </SpotlightCard>
=======
        <Reveal>
          <article className="rounded-lg border border-line bg-panel/60 p-6 sm:p-10">
            <p className="font-mono text-sm text-ember">{l.stat}</p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold">{l.title}</h3>
            <p className="mt-4 text-mute max-w-2xl leading-relaxed">{l.why} {l.did}</p>
            <ol className="mt-10 relative grid grid-cols-4 gap-2" aria-label="Challenge progression">
              <motion.span aria-hidden className="absolute left-0 right-0 top-[5px] h-px bg-ember origin-left"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeOut" }} />
              {l.path.map(([d, t]) => (
                <li key={d} className="relative pt-6">
                  <span className="absolute left-0 top-0 h-[11px] w-[11px] rounded-full bg-ember" />
                  <p className="font-mono text-xs text-mute">{d}</p>
                  <p className="text-sm sm:text-base font-medium">{t}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-2">{l.topics.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-3 flex flex-wrap gap-2">{l.tags.map((t) => <Tag key={t} accent>{t}</Tag>)}</div>
            <a href={l.repo} target="_blank" rel="noreferrer" className={`${link} mt-8`}><Github size={16} /> View repository</a>
          </article>
        </Reveal>
        <Reveal>
          <article className="rounded-lg border border-line bg-panel/60 p-6 sm:p-10 grid md:grid-cols-[1fr_auto] gap-6 items-end">
            <div>
              <p className="font-mono text-sm text-ember">{q.stat}</p>
              <h3 className="mt-2 text-2xl font-semibold">{q.title}</h3>
              <p className="mt-3 text-mute max-w-xl leading-relaxed">{q.why} {q.did}</p>
              <div className="mt-5 flex flex-wrap gap-2">{q.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            </div>
            <a href={q.live} target="_blank" rel="noreferrer" className={link}><ExternalLink size={16} /> Open live project</a>
          </article>
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
        </Reveal>
      </div>
    </Section>
  );
}
