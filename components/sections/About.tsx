import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechTag } from "@/components/ui/TechTag";
export function About() {
  return (
    <Section id="about" title="I learn infrastructure by running it.">
      <Reveal className="grid md:grid-cols-[1.4fr_1fr] gap-10">
        <div className="space-y-5 text-mute leading-relaxed max-w-xl">
          <p>I'm a Cloud & DevOps engineer in the early stretch of my career. My strongest ground is Linux administration on Ubuntu and AWS EC2, backed by Terraform, Docker, Git and Bash for automating the work.</p>
          <p>Two years of device-level troubleshooting at Inspitech taught me to diagnose methodically instead of guessing. I've since completed the nine-month IOTB TECH Cloud & DevOps Fellowship, shipping CivicSpring with a cross-functional capstone team and leading the CampusTopUp hackathon team, while studying Software Engineering at Obafemi Awolowo University.</p>
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {["AWS", "Linux", "Terraform", "Docker", "Git", "Automation"].map((t) => <TechTag key={t} name={t} accent />)}
        </div>
      </Reveal>
    </Section>
  );
}
