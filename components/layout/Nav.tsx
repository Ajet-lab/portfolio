"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) { setOpen(false); return; }
    e.preventDefault();
    setOpen(false);
    // wait for the menu to collapse so the scroll target is measured correctly
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    }, 280);
  };
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-ink/85 backdrop-blur border-b border-line" : "border-b border-transparent"}`}>
      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
<<<<<<< HEAD
        <a href="#top" className="font-semibold tracking-tight">De<span className="text-ember">.</span>Exceptional</a>
=======
        <a href="#top" className="font-semibold tracking-tight">Ajetunmobi<span className="text-ember">.</span></a>
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
        <ul className="hidden md:flex items-center gap-8 text-sm text-mute">
          {nav.map(([l, h]) => <li key={h}><a className="hover:text-paper transition-colors" href={h}>{l}</a></li>)}
          <li><a href={site.resume} target="_blank" rel="noreferrer" className="text-paper border border-line hover:border-ember rounded px-3 py-1.5 transition-colors">Resume</a></li>
        </ul>
        <button className="md:hidden p-2 -mr-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden px-5 pb-5 text-lg space-y-3">
            {[...nav, ["Resume", site.resume] as const].map(([l, h]) => (
              <li key={h}><a className="block py-2" href={h} onClick={(e) => go(e, h)}
                {...(h.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
