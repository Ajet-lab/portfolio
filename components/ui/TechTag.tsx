import { links } from "@/lib/data";
import { SkillLink, chip } from "./SkillLink";

/** A chip that links to official docs when we know the URL, otherwise a same-styled static chip. */
export function TechTag({ name, accent }: { name: string; accent?: boolean }) {
  const url = links[name];
  return url ? <SkillLink name={name} url={url} accent={accent} /> : <span className={chip(accent)}>{name}</span>;
}
