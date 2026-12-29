<<<<<<< HEAD
export const chip = (accent?: boolean) =>
  `inline-block font-mono text-xs px-2.5 py-1.5 rounded border transition-all duration-200 ease-out
   hover:-translate-y-0.5 hover:scale-[1.04] hover:border-ember hover:bg-ember/10 hover:text-paper
   hover:shadow-[0_0_18px_-2px_rgba(255,122,61,0.5)] active:translate-y-0 active:scale-95
   motion-reduce:transform-none motion-reduce:transition-colors
   ${accent ? "border-ember/60 text-ember" : "border-line text-mute"}`;

export function SkillLink({ name, url, accent }: { name: string; url: string; accent?: boolean }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={chip(accent)}>
=======
export function SkillLink({ name, url, accent }: { name: string; url: string; accent?: boolean }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className={`inline-block font-mono text-xs px-2.5 py-1.5 rounded border transition-all duration-200 ease-out
        hover:-translate-y-0.5 hover:scale-[1.04] hover:border-ember hover:bg-ember/10 hover:text-paper
        hover:shadow-[0_0_18px_-2px_rgba(255,122,61,0.5)] active:translate-y-0 active:scale-95
        motion-reduce:transform-none motion-reduce:transition-colors
        ${accent ? "border-ember/60 text-ember" : "border-line text-mute"}`}>
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
      {name}<span className="sr-only"> (opens official site in a new tab)</span>
    </a>
  );
}
