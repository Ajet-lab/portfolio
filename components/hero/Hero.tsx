"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";

const log = [
  ["$", "ssh ubuntu@ec2-instance"], ["", "Welcome to Ubuntu"], ["$", "systemctl status nginx"], ["", "active (running)"],
  ["$", "journalctl -u nginx -n 3"], ["$", "terraform plan"], ["", "Plan: resources to add"],
];

export function Hero() {
  const reduce = useReducedMotion();
  const up = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: d, ease: "easeOut" as const } };
  const btn = "inline-flex items-center gap-2 rounded px-4 py-2.5 text-sm font-medium transition-colors";
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 sm:pt-40 pb-16 grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center min-h-[92vh]">
      <div>
        <motion.p {...up(0)} className="font-mono text-sm text-mute">{site.location}</motion.p>
        <motion.h1 {...up(0.08)} className="mt-5 text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.02]">Mustapha Olamilekan Ajetunmobi</motion.h1>
        <motion.p {...up(0.18)} className="mt-5 text-xl sm:text-2xl text-ember font-medium">{site.title}</motion.p>
        <motion.p {...up(0.26)} className="mt-5 max-w-xl text-mute leading-relaxed">
          I build and troubleshoot on Linux and AWS, provision infrastructure with Terraform, and ship containers with Docker. Early in my career, hands-on every day.
        </motion.p>
        <motion.div {...up(0.34)} className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className={`${btn} bg-ember text-ink hover:bg-paper`}>View projects <ArrowDown size={16} /></a>
          <a href={site.github} target="_blank" rel="noreferrer" className={`${btn} border border-line hover:border-ember`}><Github size={16} /> GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={`${btn} border border-line hover:border-ember`}><Linkedin size={16} /> LinkedIn</a>
          <a href="#contact" className={`${btn} border border-line hover:border-ember`}><Mail size={16} /> Contact me</a>
        </motion.div>
      </div>
      <motion.div {...up(0.3)} className="relative mx-auto w-full max-w-[340px] lg:max-w-none pb-10 lg:pb-14">
        <div className="group relative aspect-square overflow-hidden rounded-2xl border border-line shadow-[0_0_70px_-18px_rgba(255,122,61,0.45)]">
          <Image src="/mustapha.webp" alt="Portrait of Mustapha Ajetunmobi" fill priority sizes="(min-width: 1024px) 420px, 340px"
            className="object-cover object-top [filter:grayscale(0.4)_contrast(1.12)_brightness(0.78)_saturate(0.85)] transition-[filter,transform] duration-700 group-hover:[filter:grayscale(0.15)_contrast(1.08)_brightness(0.9)_saturate(0.95)] group-hover:scale-[1.03] motion-reduce:transition-none" />
          <div aria-hidden className="absolute inset-0 bg-ember/20 mix-blend-multiply" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_35%,rgba(20,22,26,0.75)_100%)]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-4 right-4 lg:left-[-2rem] lg:right-auto lg:w-[72%] rounded-lg border border-line bg-panel/95 backdrop-blur font-mono text-[12px] overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-line text-mute text-xs"><span className="h-2 w-2 rounded-full bg-ember" /> session</div>
          <div className="p-3 space-y-1">
            {log.slice(0, 4).map(([p, t], i) => (
              <motion.div key={i} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.35 }}
                className={p ? "text-paper" : "text-mute pl-4"}>{p && <span className="text-ember mr-2">{p}</span>}{t}</motion.div>
            ))}
            <span className="inline-block w-2 h-3.5 bg-ember align-middle animate-pulse" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
