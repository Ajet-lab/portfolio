"use client";
import { useRef } from "react";
export function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={move} className={`group relative overflow-hidden rounded-lg border border-line bg-panel/60 transition-colors duration-300 hover:border-ember/50 ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        style={{ background: "radial-gradient(420px circle at var(--x,50%) var(--y,50%), rgba(255,122,61,0.13), transparent 45%)" }} />
      <div className="relative">{children}</div>
    </div>
  );
}
