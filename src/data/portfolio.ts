// ──────────────────────────────────────────────────────────────
//  EDIT YOUR CONTENT HERE. Everything on the site reads from this file.
// ──────────────────────────────────────────────────────────────

export const site = {
  name: "Muhammad Hilman Bin Mohd Amin",
  shortName: "Hilman Amin",
  initials: "HA",
  photo: "/profile.jpg", // put your photo in /public/profile.jpg — leave "" to show initials instead
  role: "Electronic Engineer & Web Developer",
  eyebrow: "ELECTRONIC ENGINEER & WEB DEVELOPER",
  heroTagline: "I build modern web applications that turn ideas into real products.",
  heroIntro:
    "An engineer by training, moving into web development — I enjoy taking an idea from a rough concept to a working product that's designed, built, and deployed on real infrastructure.",
  resumeUrl: "/resume.pdf", // put your CV in /public/resume.pdf

  location: "Batang Kali, Selangor, Malaysia",
  experience: "10 Months",
  email: "hilmanfahmi6@gmail.com",

  socials: {
    github: "https://github.com/Hilman123-code",
    linkedin: "https://www.linkedin.com/in/muhdhilman24",
  },

  about:
    "I'm currently an Engineer at Peps-JV (M) Sdn Bhd. An Electronic Engineer by training, I've been steadily moving into web development — building and deploying web applications end to end. I enjoy taking an idea from a rough concept to a working, deployed product: designing clean UIs, wiring up the logic behind them, and getting them live on real infrastructure. Right now I'm focused on modern web stacks like Astro, Next.js, and Tailwind, and on sharpening my skills by building things people actually use.",

  services: [
    { icon: "code", title: "Web Development", desc: "Modern, responsive websites and apps built with the latest technologies." },
    { icon: "layout", title: "Full-Stack Development", desc: "End-to-end builds — from clean UIs to the logic and infrastructure behind them." },
    { icon: "pen", title: "UI/UX Design", desc: "User-centered, intuitive interfaces that look great and feel effortless." },
    { icon: "chip", title: "Electronics & IoT", desc: "Bridging hardware and software — embedded systems and connected devices." },
  ],

  skills: [
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "Astro", level: 75 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Node.js", level: 65 },
    { name: "Embedded C", level: 70 },
  ],

  process: [
    { icon: "doc", title: "Plan", desc: "Understand the needs and define clear goals." },
    { icon: "pen", title: "Design", desc: "Create a clean, modern design that fits the vision." },
    { icon: "code", title: "Develop", desc: "Build with quality code and best practices." },
    { icon: "rocket", title: "Deliver", desc: "Test, deploy, and provide ongoing support." },
  ],

  // Your journey — education → career. Newest last; set current:true for the "now" entry.
  // image: drop a photo in /public/journey/ (e.g. /journey/psmza.jpg). Leave "" to show a placeholder.
  // place + location fill the small caption bar on the photo.
  journey: [
    {
      year: "2018 – 2021",
      kind: "Education",
      title: "Diploma in Information Technology",
      org: "Sultan Mizan Zainal Abidin Polytechnic (PSMZA)",
      current: false,
      note: "Where the foundation in computing and IT began.",
      image: "/journey/psmza.jpg",
      place: "PSMZA",
      location: "Dungun, Terengganu",
    },
    {
      year: "2022 – 2026",
      kind: "Degree",
      title: "B. Electronic Engineering Technology (Communication & Computer), Hons.",
      org: "UTHM Pagoh",
      current: false,
      note: "Final-year project: an RFID-based library management system for automated book tracking and enhanced security.",
      image: "/journey/uthm.jpg",
      place: "UTHM Pagoh",
      location: "Jorak, Johor",
    },
    {
      year: "2026 – Now",
      kind: "Experience",
      title: "Engineer",
      org: "Peps-JV (M) Sdn Bhd",
      current: true,
      note: "Joined as an intern and stayed on full-time — now focused on development for smart-factory systems.",
      image: "/journey/pepsjv.jpg",
      place: "Peps-JV (M) Sdn Bhd",
      location: "Batang Kali, Selangor",
    },
  ],

  // Add more real projects here anytime — just copy a block.
  projects: [
    {
      title: "Personal Portfolio Website",
      desc: "This site — built with Astro & Tailwind CSS, then deployed on a Linux VPS with Caddy and automatic HTTPS, updated via GitHub.",
      tags: ["Astro", "Tailwind CSS", "Caddy", "VPS"],
      link: "https://github.com/Hilman123-code/myportfolio",
    },
  ],
};
