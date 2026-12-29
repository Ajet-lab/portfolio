export const site = {
  name: "Mustapha Olamilekan Ajetunmobi", short: "Mustapha Ajetunmobi", title: "Cloud & DevOps Engineer",
  location: "Ile-Ife, Osun State, Nigeria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
<<<<<<< HEAD
  description: "Cloud & DevOps engineer in training from Ile-Ife, Nigeria. Graduate of the IOTB TECH Cloud & DevOps Fellowship. Hands-on with Linux, AWS EC2, Terraform, Docker, CI/CD and Git, with a B.Sc. in Software Engineering underway at OAU.",
=======
  description: "Cloud & DevOps engineer in training from Ile-Ife, Nigeria. Hands-on with Linux, AWS EC2, Terraform, Docker and Git, with a B.Sc. in Software Engineering underway at OAU.",
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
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
<<<<<<< HEAD
  { org: "IOTBTECH", role: "Cloud & DevOps Engineering Fellow", place: "Remote", period: "April 2026 – December 2026", status: "Completed",
    points: ["Completed the nine-month IOTB TECH Cloud & DevOps Fellowship with TekTariq IT Solutions, built on hands-on labs and team projects.", "Provisioned and managed cloud infrastructure with Terraform and practised containerized application deployment.", "Linux administration: permissions, users, processes, services, networking, SSH and system logging.", "Worked with fellow cloud engineers on the CivicSpring capstone: CI/CD, deployment and the production domain."],
    tags: ["AWS", "Terraform", "Docker", "Ansible", "CI/CD", "Linux", "Git/GitHub"] },
=======
  { org: "IOTBTECH", role: "Cloud & DevOps Engineering Fellow", place: "Remote", period: "March 2026 – Present",
    points: ["Structured, hands-on Cloud and DevOps labs and technical projects.", "Provisioning and managing cloud infrastructure with Terraform; practising containerized application deployment.", "Linux administration: permissions, users, processes, services, networking, SSH and system logging.", "Collaborating with fellow participants on a capstone project."],
    tags: ["AWS", "Terraform", "Docker", "Ansible", "Linux", "Git/GitHub"] },
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
  { org: "Inspiration Technology (Inspitech)", role: "Technical Apprentice", place: "Ifako-Ijaiye, Lagos", period: "January 2024 – Present",
    points: ["Systematic diagnosis of mobile hardware and software faults.", "Firmware flashing, software updates, network unlocking and device configuration.", "Day-to-day work with networking, operating-system configuration and specialised diagnostic tools."],
    tags: ["Troubleshooting", "Firmware", "Networking", "OS configuration"] },
  { org: "Women Development Centre", role: "Computer Department Trainee", place: "Agege, Lagos", period: "July 2023 – December 2023",
    points: ["Practical training in Microsoft Office, graphics tools and introductory web development.", "Completed the programme and earned a certificate."],
    tags: ["Microsoft Office", "Graphics", "Intro web dev"] },
];

<<<<<<< HEAD
export const teamProjects = [
  { title: "CivicSpring", kind: "Capstone · IOTB TECH Fellowship", live: "https://www.civicspring.com.ng", liveLabel: "CivicSpring",
    role: "Cloud & DevOps Engineer",
    team: "Cross-functional team of project and product managers, graphic, UI/UX and motion designers, web developers, and five cloud engineers.",
    what: "A civic reporting platform: citizens file reports and admins verify, assign and track them through every status, with an analytics dashboard.",
    did: ["Worked with the other cloud engineers on CI/CD for the frontend and backend.", "Deployed both services and set up the managed Postgres database.", "Connected the production domain."],
    flow: ["Commit", "CI/CD", "Deploy", "Live"],
    tags: ["CI/CD", "Deployment", "Next.js", "Express", "PostgreSQL", "Custom domain"] },
  { title: "CampusTopUp", kind: "Hackathon · OAU GDG Jam", live: "https://campus-top-up.vercel.app", liveLabel: "CampusTopUp",
    role: "Team lead · Deployment · Payments",
    team: "Led a three-person team with a frontend and a backend developer.",
    what: "A wallet-based platform for buying data, airtime and electricity from one place, with PIN-protected purchases, instant receipts, cashback and referrals.",
    did: ["Led planning and delivery within the hackathon window.", "Deployed the application to Vercel.", "Integrated Novac payments for wallet funding."],
    flow: ["Fund wallet", "Pick service", "Confirm PIN", "Receipt"],
    tags: ["Team leadership", "Vercel", "Novac payments", "Deployment"] },
] as const;

export const fellowship = { title: "Certificate of Completion", org: "IOTB TECH Fellowship × TekTariq IT Solutions Limited",
  detail: "Nine-month Cloud & DevOps training, April – December 2026", date: "26 December 2026", file: "/IOTB_Fellowship_Certificate.pdf" };

=======
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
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
<<<<<<< HEAD
  ["2025", "Software Engineering at OAU"], ["2026", "Cloud & DevOps fellowship, completed"], ["Next", "Kubernetes, CI/CD, advanced cloud"],
=======
  ["2025", "Software Engineering at OAU"], ["2026", "Cloud & DevOps"], ["Next", "Kubernetes, CI/CD, advanced cloud"],
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
] as const;

export const more = [
  "Computer Studies Training Certificate, Women Development Centre",
  "OAU Post-UTME Aptitude Test Tutor, TIMSAN OAU (volunteer)",
  "Volunteer Umpire, Ojaja Table Tennis Championship",
  "CTO Member, OAU Table Tennis Team",
];
<<<<<<< HEAD

const M = "https://developer.mozilla.org/docs/";
const U = "https://help.ubuntu.com/community/";
const SD = "https://www.freedesktop.org/software/systemd/man/latest/";
/** Tag label -> official docs / homepage. Labels without an entry render as non-link chips. */
export const links: Record<string, string> = {
  AWS: "https://aws.amazon.com/", "AWS EC2": "https://aws.amazon.com/ec2/", Terraform: "https://developer.hashicorp.com/terraform",
  Docker: "https://docs.docker.com/", Ansible: "https://docs.ansible.com/", "CI/CD": "https://www.redhat.com/en/topics/devops/what-is-ci-cd",
  Linux: "https://www.kernel.org/doc/html/latest/", Git: "https://git-scm.com/doc", "Git/GitHub": "https://docs.github.com/",
  Automation: "https://www.ansible.com/", Ubuntu: "https://ubuntu.com/", Bash: "https://www.gnu.org/software/bash/manual/",
  SSH: "https://www.openssh.com/manual.html", systemctl: SD + "systemctl.html", journalctl: SD + "journalctl.html",
  Troubleshooting: "https://en.wikipedia.org/wiki/Troubleshooting", Firmware: "https://en.wikipedia.org/wiki/Firmware",
  Networking: "https://en.wikipedia.org/wiki/Computer_network", "OS configuration": "https://en.wikipedia.org/wiki/Operating_system",
  "Microsoft Office": "https://www.microsoft.com/microsoft-365", Graphics: "https://en.wikipedia.org/wiki/Computer_graphics",
  "Intro web dev": M + "Learn_web_development",
  Deployment: "https://vercel.com/docs/deployments/overview", "Next.js": "https://nextjs.org/docs", Express: "https://expressjs.com/",
  PostgreSQL: "https://www.postgresql.org/docs/", "Custom domain": "https://en.wikipedia.org/wiki/Domain_name",
  Vercel: "https://vercel.com/docs", "Novac payments": "https://novacpayment.com", Frontend: M + "Learn_web_development",
  "Responsive UI": M + "Learn/CSS/CSS_layout/Responsive_Design",
  "File management": "https://www.gnu.org/software/coreutils/manual/", Permissions: U + "FilePermissions", Security: "https://ubuntu.com/security",
  Users: U + "AddUsersHowto", Packages: U + "AptGet/Howto", Environment: U + "EnvironmentVariables",
  "Text processing": "https://www.gnu.org/software/sed/manual/", Processes: "https://man7.org/linux/man-pages/man1/ps.1.html",
  Services: SD + "systemd.service.html", "Remote admin": "https://www.openssh.com/manual.html",
};
=======
>>>>>>> 9dffc9bfc4edb9b4a811c1e595325397b7f7447b
