import { Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";
export function Contact() {
  const b = "inline-flex items-center gap-2 rounded px-4 py-2.5 text-sm font-medium transition-colors";
  return (
    <section id="contact" aria-labelledby="contact-h" className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <h2 id="contact-h" className="text-4xl sm:text-6xl font-semibold tracking-tight max-w-3xl">Let's build something reliable.</h2>
      <p className="mt-5 text-mute max-w-xl leading-relaxed">I'm open to engineering opportunities, collaboration on technical projects, and conversations with people working in cloud and DevOps.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href={`mailto:${site.email}`} className={`${b} bg-ember text-ink hover:bg-paper`}><Mail size={16} /> {site.email}</a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" className={`${b} border border-line hover:border-ember`}><Linkedin size={16} /> LinkedIn</a>
        <a href={site.github} target="_blank" rel="noreferrer" className={`${b} border border-line hover:border-ember`}><Github size={16} /> GitHub</a>
        <a href={site.resume} download className={`${b} border border-line hover:border-ember`}><Download size={16} /> Download resume</a>
      </div>
    </section>
  );
}
