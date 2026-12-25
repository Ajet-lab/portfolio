"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/lib/data";

const link = "inline-flex items-center gap-2 text-sm border border-line hover:border-ember rounded px-3 py-2 transition-colors";

export function Projects() {
  const { linux: l, qrforge: q } = projects;
  return (
    <Section id="projects" title="Things I've built and practised">
      <div className="space-y-8">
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
        </Reveal>
      </div>
    </Section>
  );
}
