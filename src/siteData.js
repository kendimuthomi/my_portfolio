const siteData = {
  name: "Jackline Muthomi",
  shortName: "Jackline",
  title: "Frontend Developer & Technical Writer",
  tagline:
    "I design clear digital experiences, explain technical ideas simply, and bring Kenyan warmth and personality into my work.",
  intro:
    "My portfolio blends software, storytelling, and culture. Inspired by Maasai shuka colours, it reflects both my technical growth and the parts of me that make my work human — including my love for crochet, structure, and thoughtful detail.",
  email: "kendijackline42@gmail.com",
  github: "https://github.com/kendimuthomi",
  linkedin: "https://www.linkedin.com/in/jackline-kendi",
  location: "Nairobi, Kenya",
  availability: "Open to frontend, technical writing, and junior software roles",
  summary:
    "I combine teaching instincts, writing clarity, and frontend development skills to create products and documentation that feel approachable, useful, and memorable. I care about clean interfaces, strong communication, and making technical ideas feel less intimidating.",
  recruiterPitch: [
    "Education background that strengthens empathy, clarity, and communication.",
    "Software engineering training through ALX-Holberton.",
    "Technical writing skill that makes complex tools easier to understand.",
    "Creative instincts shaped by visual culture, storytelling, and crochet craftsmanship.",
  ],
  education: [
    "Bachelor of Education (Arts) — University of Nairobi",
    "Software Engineering Bootcamp (1 year) — ALX-Holberton",
    "Master of Education — Liverpool John Moores University",
  ],
  skills: {
    frontend: ["React", "JavaScript", "HTML", "CSS", "Responsive Design"],
    writing: ["Technical Documentation", "API Guides", "Tutorial Writing", "Knowledge Simplification"],
    tools: ["Git", "GitHub", "Markdown", "VS Code", "Browser DevTools"],
  },
  featuredStats: [
    { value: "Culture-led design", label: "Visual identity inspired by Maasai shuka colour energy" },
    { value: "Code + communication", label: "Frontend and technical writing in one portfolio" },
    { value: "Craft mindset", label: "Crochet, detail, patience, and thoughtful finishing" },
  ],
  projects: [
    {
      title: "Chrome Extension Explorer",
      eyebrow: "Interactive browser ideas",
      description:
        "A project that explores what happens when software moves closer to the user’s everyday workflow through the browser. It signals curiosity, experimentation, and product thinking beyond a static web page.",
      stack: ["JavaScript", "Chrome Extensions", "HTML", "CSS"],
      href: "https://github.com/kendimuthomi/ChromeExtension-repo",
      cta: "View repository",
      accent: "from-red-600 via-yellow-500 to-blue-700",
    },
    {
      title: "Systems & DevOps Foundations",
      eyebrow: "Command line depth",
      description:
        "A collection of shell and systems exercises that shows comfort with Linux thinking, developer tooling, and the foundations that make software work behind the interface.",
      stack: ["Shell", "Linux", "Git", "DevOps Basics"],
      href: "https://github.com/kendimuthomi/alx-system_engineering-devops",
      cta: "Explore code",
      accent: "from-blue-700 via-black to-red-600",
    },
    {
      title: "Low-Level Programming Journey",
      eyebrow: "Problem solving discipline",
      description:
        "C programming work that demonstrates persistence, logic, and a willingness to build understanding from the ground up rather than staying only in high-level tools.",
      stack: ["C", "Algorithms", "Problem Solving", "Systems Thinking"],
      href: "https://github.com/kendimuthomi/alx-low_level_programming",
      cta: "Review project",
      accent: "from-yellow-500 via-red-600 to-black",
    },
  ],
  writings: [
    {
      title: "How to Use Git and GitHub for Beginners",
      description: "A friendly guide that helps beginners understand repositories, commits, and collaboration with less confusion and more confidence.",
      href: "/git-github-guide",
    },
    {
      title: "How APIs Work: A Beginner's Guide",
      description: "A simplified explanation of APIs, requests, responses, and authentication for learners entering tech.",
      href: "/api-guide",
    },
  ],
  personality: {
    crochet:
      "I also love crochet — a craft that reflects how I like to build in tech too: patiently, creatively, and with attention to detail.",
    signature: "Jackline Muthomi",
  },
};

export default siteData;
