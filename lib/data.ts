export const site = {
  name: "Mustapha Olamilekan Ajetunmobi", short: "Mustapha Ajetunmobi", title: "Cloud & DevOps Engineer",
  location: "Ile-Ife, Osun State, Nigeria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description: "Cloud & DevOps engineer in training from Ile-Ife, Nigeria. Hands-on with Linux, AWS EC2, Terraform, Docker and Git, with a B.Sc. in Software Engineering underway at OAU.",
  email: "ajetunmobimustapha123@gmail.com",
  github: "https://github.com/Ajet-lab",
  linkedin: "https://linkedin.com/in/ajetunmobi-mustapha-85700b309",
  resume: "/Mustapha_Resume.pdf",
};
export const nav = [["About","#about"],["Experience","#experience"],["Skills","#skills"],["Projects","#projects"],["Contact","#contact"]] as const;

const L = (name: string, url: string) => ({ name, url });
export const skills = {
  handsOn: [
    { group: "Cloud & Infrastructure", items: [
      L("AWS (EC2, Console)", "https://aws.amazon.com/ec2/"), L("Terraform", "https://developer.hashicorp.com/terraform"),
      L("Infrastructure as Code", "https://developer.hashicorp.com/terraform/intro") ] },
    { group: "DevOps", items: [
      L("Docker", "https://docs.docker.com/"), L("CI/CD fundamentals", "https://www.redhat.com/en/topics/devops/what-is-ci-cd"),
      L("Ansible", "https://docs.ansible.com/"), L("Git", "https://git-scm.com/doc"), L("GitHub", "https://docs.github.com/"),
      L("Infrastructure automation", "https://www.ansible.com/") ] },
    { group: "Linux & Systems", items: [
      L("Ubuntu Linux", "https://ubuntu.com/"), L("Bash", "https://www.gnu.org/software/bash/manual/"),
      L("SSH", "https://www.openssh.com/manual.html"),
      L("systemctl", "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"),
      L("journalctl", "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"),
      L("Permissions & ownership", "https://help.ubuntu.com/community/FilePermissions"),
      L("Process & service management", "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"),
      L("Networking", "https://ubuntu.com/server/docs") ] },
    { group: "Tools", items: [
      L("Wireshark", "https://www.wireshark.org/docs/"), L("PowerShell", "https://learn.microsoft.com/powershell/"),
      L("CMD", "https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands") ] },
  ],
  developing: [
    L("Kubernetes", "https://kubernetes.io/docs/"), L("CI/CD pipelines", "https://docs.github.com/actions"),
    L("Advanced AWS services", "https://aws.amazon.com/products/"), L("Docker deployment", "https://docs.docker.com/get-started/"),
    L("Ansible", "https://docs.ansible.com/"), L("Microsoft Azure", "https://azure.microsoft.com/"),
  ],
};

export const experience = [
  { org: "IOTBTECH", role: "Cloud & DevOps Engineering Fellow", place: "Remote", period: "March 2026 – Present",
    points: ["Structured, hands-on Cloud and DevOps labs and technical projects.", "Provisioning and managing cloud infrastructure with Terraform; practising containerized application deployment.", "Linux administration: permissions, users, processes, services, networking, SSH and system logging.", "Collaborating with fellow participants on a capstone project."],
    tags: ["AWS", "Terraform", "Docker", "Ansible", "Linux", "Git/GitHub"] },
  { org: "Inspiration Technology (Inspitech)", role: "Technical Apprentice", place: "Ifako-Ijaiye, Lagos", period: "January 2024 – Present",
    points: ["Systematic diagnosis of mobile hardware and software faults.", "Firmware flashing, software updates, network unlocking and device configuration.", "Day-to-day work with networking, operating-system configuration and specialised diagnostic tools."],
    tags: ["Troubleshooting", "Firmware", "Networking", "OS configuration"] },
  { org: "Women Development Centre", role: "Computer Department Trainee", place: "Agege, Lagos", period: "July 2023 – December 2023",
    points: ["Practical training in Microsoft Office, graphics tools and introductory web development.", "Completed the programme and earned a certificate."],
    tags: ["Microsoft Office", "Graphics", "Intro web dev"] },
];

export const projects = {
  linux: { title: "30-Day Linux Command Mastery Challenge", stat: "300 commands, 30 days",
    why: "A daily discipline that took Linux from the file system to remote administration on AWS EC2.",
    did: "Worked through Ubuntu and EC2: SSH, Bash scripting, systemctl, journalctl, chmod, chown, process management and remote file operations.",
    topics: ["File management", "Permissions", "Security", "Users", "Packages", "Environment", "Text processing", "Processes", "Services", "Networking", "Remote admin"],
    tags: ["Ubuntu", "Bash", "SSH", "AWS EC2", "systemctl", "journalctl"],
    path: [["Day 01", "Files"], ["Day 10", "Processes"], ["Day 20", "Networking"], ["Day 30", "AWS EC2"]],
    repo: "https://github.com/Ajet-lab/Ajet-Linux-Command-Mastery-Challenge" },
  qrforge: { title: "QRForge", stat: "Live on Vercel",
    why: "A web-based QR code generator, built and shipped end to end.",
    did: "Frontend development, a responsive interface, and a real deployment.",
    tags: ["Frontend", "Responsive UI", "Vercel"], live: "https://qrforge-livid.vercel.app" },
};

export const journey = [
  ["2023", "Computer & web foundations"], ["2024", "Troubleshooting & device systems"],
  ["2025", "Software Engineering at OAU"], ["2026", "Cloud & DevOps"], ["Next", "Kubernetes, CI/CD, advanced cloud"],
] as const;

export const more = [
  "Computer Studies Training Certificate, Women Development Centre",
  "OAU Post-UTME Aptitude Test Tutor, TIMSAN OAU (volunteer)",
  "Volunteer Umpire, Ojaja Table Tennis Championship",
  "CTO Member, OAU Table Tennis Team",
];
