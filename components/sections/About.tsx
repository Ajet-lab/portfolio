import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
<<<<<<< HEAD
import { TechTag } from "@/components/ui/TechTag";
=======
import { Tag } from "@/components/ui/Tag";
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
export function About() {
  return (
    <Section id="about" title="I learn infrastructure by running it.">
      <Reveal className="grid md:grid-cols-[1.4fr_1fr] gap-10">
        <div className="space-y-5 text-mute leading-relaxed max-w-xl">
          <p>I'm a Cloud & DevOps engineer in the early stretch of my career. My strongest ground is Linux administration on Ubuntu and AWS EC2, backed by Terraform, Docker, Git and Bash for automating the work.</p>
<<<<<<< HEAD
          <p>Two years of device-level troubleshooting at Inspitech taught me to diagnose methodically instead of guessing. I've since completed the nine-month IOTB TECH Cloud & DevOps Fellowship, shipping CivicSpring with a cross-functional capstone team and leading the CampusTopUp hackathon team, while studying Software Engineering at Obafemi Awolowo University.</p>
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {["AWS", "Linux", "Terraform", "Docker", "Git", "Automation"].map((t) => <TechTag key={t} name={t} accent />)}
=======
          <p>Two years of device-level troubleshooting at Inspitech taught me to diagnose methodically instead of guessing. I'm now a Cloud & DevOps Engineering Fellow at IOTBTECH while studying Software Engineering at Obafemi Awolowo University.</p>
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {["AWS", "Linux", "Terraform", "Docker", "Git", "Automation"].map((t) => <Tag key={t} accent>{t}</Tag>)}
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
        </div>
      </Reveal>
    </Section>
  );
}
