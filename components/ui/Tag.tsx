export function Tag({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return <span className={`font-mono text-xs px-2 py-1 rounded border ${accent ? "border-ember/60 text-ember" : "border-line text-mute"}`}>{children}</span>;
}
