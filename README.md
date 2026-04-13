# Jackline Muthomi's Portfolio

A culture-inspired portfolio site that blends software engineering, technical writing, and visual storytelling. Built with React, this project showcases not just what I can build, but how I approach problems: with clarity, craft, and consideration for the person on the other side of the screen.

## Why This Portfolio Exists

This isn't just a collection of projects in a template. This portfolio is a **statement** about how I work and who I am as someone entering tech.

### The Story Behind It

I come from a **teaching background** (Bachelor of Education) and discovered my love for building clear, human-centered digital experiences. After completing a rigorous software engineering bootcamp at **ALX-Holberton**, I'm now breaking into tech with three core strengths:

1. **Frontend Development** — I build interfaces that work well and feel good to use
2. **Technical Writing** — I explain complex technical ideas in ways beginners actually understand
3. **Cultural Perspective** — I bring intentionality and meaning to every design choice

This portfolio visual identity is inspired by **Maasai shuka colours** (red, yellow, blue from Kenyan culture). It's deliberate. It says: _I bring both technical skill and cultural awareness to my work._

### Who This Is For

- **Recruiters and hiring managers** looking for a junior/entry-level frontend developer with strong communication skills
- **Teams building education tech, developer tools, or documentation** where clarity matters
- **Anyone who values craft** — attention to detail, thoughtful finishing, and building things that don't just work but feel good

---

## What's Inside This Project

### Pages & Features

- **Home** — A compelling introduction with personality, culture-inspired design, and recruiter-ready positioning
- **Portfolio** — Featured projects with tech stack, descriptions, and GitHub links
- **Résumé** — Downloadable resume and education/skills overview
- **Technical Writings** — Beginner-friendly guides on Git/GitHub and APIs, proving I can teach
- **Animated Signature Footer** — A handwritten-style animated signature reflecting the personal touch in everything I build

### Key Projects Showcased

1. **Chrome Extension Explorer** — Shows curiosity about how software integrates into user workflows
2. **Systems & DevOps Foundations** — Demonstrates comfort with command line depth and infrastructure thinking
3. **Low-Level Programming (C)** — Proves I understand fundamentals and can think systematically about problems

### Technical Writings

- **"How to Use Git and GitHub for Beginners"** — Helps new developers understand version control without jargon
- **"How APIs Work: A Beginner's Guide"** — Makes REST APIs approachable for learners entering tech

---

## Tech Stack & Reasoning

### Why These Tools?

```json
{
  "react": "Declarative UI, component reusability — the modern way to build scalable frontend apps",
  "react-router": "Client-side routing keeps the experience smooth without page reloads",
  "framer-motion": "Polished animations (signature footer, page transitions) that feel premium without being distracting",
  "tailwind-css": "Utility-first approach means rapid iteration and consistent design system",
  "vercel": "Deploy & scale easily for recruiter access; shows I understand the full pipeline"
}
```

**Philosophy**: I don't just use tools — I choose them intentionally based on what serves the project and the user. React because I love component architecture. Tailwind because constraints drive better design decisions. Framer Motion because animation should enhance, not distract.

---

## Running This Locally

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server (runs on http://localhost:3000)
npm start
```

### Build for Production

```bash
npm run build
```

This creates an optimized, minified build ready for deployment.

### Run Tests

```bash
npm test
```

---

## How to Customize

All personal content lives in a **centralized data file** for easy updates:

```javascript
// src/siteData.js
const siteData = {
  name: "Jackline Muthomi",
  title: "Frontend Developer & Technical Writer",
  email: "kendijackline42@gmail.com",
  github: "https://github.com/kendimuthomi",
  linkedin: "https://www.linkedin.com/in/jackline-kendi",
  projects: [...],
  writings: [...],
  // ...
};
```

To update content:

1. Edit `src/siteData.js` with your information
2. Components automatically reflect the changes
3. No need to hunt through the codebase

---

## Key Design Decisions

### 1. **Animated Signature, Not Stock Footer**

The handwritten animated signature isn't decorative — it's functional. It humanizes the portfolio and shows:

- I care about details and first impressions
- I can work with SVG and animation (technical chops)
- I value personality in professional spaces

### 2. **Technical Writing as a Core Feature**

Most portfolios show _what_ you've built. This one also shows _how well you can teach_. My API and Git guides prove I can bridge the gap between complex ideas and human understanding — invaluable for developer advocacy, education tech, or design systems work.

### 3. **Culture-Inspired Visual Identity**

The Maasai shuka colours aren't random. They signal:

- I'm thoughtful about visual communication
- I bring diverse perspectives to tech teams
- I build with intentionality and meaning

### 4. **Single Data Source of Truth**

`siteData.js` powers the entire site. This reflects my philosophy: **write DRY code** and **keep maintenance simple**. Easy customization means I can iterate on content without refactoring HTML.

---

## My Approach to Building This

### The Teaching Mindset

Because I have an education background, I design everything assuming the user might be **new to this space**. Clear navigation, obvious CTAs, no jargon creep.

### The Craft Mindset

I crochet, which teaches patience and attention to finishing. Every button, animation, and line spacing is considered. Nothing is "good enough" — it's crafted.

### The Systems Thinking

From studying low-level programming and DevOps, I understand that small choices compound. Fast load times, accessible markup, and performant animations aren't nice-to-have — they're part of the foundation.

---

## What This Says About Me

If you're hiring:

- ✅ I can build frontend experiences that scale
- ✅ I can explain technical concepts clearly to any audience
- ✅ I care deeply about the details and the user's experience
- ✅ I bring cultural awareness and diverse perspective to tech teams
- ✅ I learn systematically (bootcamp proof) and stay curious (personal projects)
- ✅ I understand that code isn't written for computers — it's written for humans

---

## Get in Touch

- **Portfolio Site**: [Live here]
- **Email**: kendijackline42@gmail.com
- **GitHub**: https://github.com/kendimuthomi
- **LinkedIn**: https://www.linkedin.com/in/jackline-kendi
- **Location**: Nairobi, Kenya

I'm open to:

- Frontend development roles
- Technical writing & documentation positions
- Junior software engineer positions
- Opportunities in education tech, developer tools, or design systems

---

## License

This portfolio is my personal project, built to showcase my skills. Feel free to explore the code, but please respect that it represents my unique story and perspective.

---

**Built with React, Tailwind CSS, Framer Motion, and a whole lot of intention.**

```text
src/siteData.js
```

Update that file to replace placeholders like:

- name
- title
- tagline
- email
- GitHub URL
- LinkedIn URL
- resume path
- education
- skills
- project links

## Resume download

If you want the "Download Resume" button to work, add your PDF to `public/` and set the path in `src/siteData.js`, for example:

```js
resumePath: "/resume.pdf";
```

## Notes

- Internal app navigation uses React Router links
- Theme state is managed globally from `App.js`
- The project currently uses Create React App
