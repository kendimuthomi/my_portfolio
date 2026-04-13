import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from "react-router-dom";
import { FaSun, FaMoon, FaBars, FaTimes, FaArrowRight, FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import WritingsPage from "./WritingsPage";
import GitGithubGuide from "./GitGithubGuide";
import ApiGuide from "./ApiGuide";
import PortfolioPage from "./PortfolioPage";
import siteData from "./siteData";

const sectionShell = "mx-auto max-w-6xl px-6";

const getCardClass = (darkMode) =>
  darkMode
    ? "shuka-border border-white/10 bg-white/5 backdrop-blur-md"
    : "shuka-border border-slate-200 bg-white/88 backdrop-blur-md";

const SignatureFooter = ({ darkMode }) => (
  <footer className={`border-t ${darkMode ? "border-white/10 bg-black/30 text-slate-200" : "border-slate-200 bg-amber-50 text-slate-800"}`}>
    <div className="mx-auto max-w-6xl px-6 py-10 text-center">
      <div className="signature-wrap">
        <svg viewBox="0 0 680 220" className="w-full" aria-label="Animated pen writing Jackline Muthomi">
          <defs>
            <linearGradient id="signatureGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c1121f" />
              <stop offset="45%" stopColor="#f2c94c" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="inkShadow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(193,18,31,0.25)" />
              <stop offset="100%" stopColor="rgba(29,78,216,0.18)" />
            </linearGradient>
            <mask id="writingMask">
              <rect x="0" y="0" width="680" height="220" fill="white" className="signature-reveal" />
            </mask>
            <filter id="penGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M92 150 H598"
            fill="none"
            stroke={darkMode ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"}
            strokeWidth="2"
            strokeDasharray="6 8"
          />

          <text
            x="82"
            y="145"
            fill={darkMode ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.09)"}
            style={{ fontSize: 56, fontFamily: '"Brush Script MT", "Segoe Script", cursive', letterSpacing: '0.06em', fontWeight: 600 }}
          >
            {'JACKLINE MUTHOMI'.split('').map((char, i) => (
              <tspan key={`bg-${i}`} className="signature-letter" style={{ animationDelay: `${0.59 + i * 0.05}s` }}>
                {char}
              </tspan>
            ))}
          </text>

          <text
            x="82"
            y="145"
            fill="url(#signatureGradient)"
            className="signature-lettering"
            style={{ fontSize: 56, fontFamily: '"Brush Script MT", "Segoe Script", cursive', letterSpacing: '0.06em', fontWeight: 600 }}
          >
            {'JACKLINE MUTHOMI'.split('').map((char, i) => (
              <tspan key={`colored-${i}`} className="signature-letter" style={{ animationDelay: `${0.59 + i * 0.05}s` }}>
                {char}
              </tspan>
            ))}
          </text>

          <text
            x="82"
            y="145"
            fill="none"
            stroke={darkMode ? "rgba(255,248,231,0.65)" : "rgba(255,255,255,0.7)"}
            strokeWidth="1.1"
            opacity="0.35"
            style={{ fontSize: 56, fontFamily: '"Brush Script MT", "Segoe Script", cursive', letterSpacing: '0.06em', fontWeight: 600 }}
          >
            {'JACKLINE MUTHOMI'.split('').map((char, i) => (
              <tspan key={`stroke-${i}`} className="signature-letter" style={{ animationDelay: `${0.59 + i * 0.05}s` }}>
                {char}
              </tspan>
            ))}
          </text>

          <path
            className="signature-underline"
            d="M88 164 C180 176, 330 182, 514 166 C552 162, 583 160, 612 171"
            fill="none"
            stroke="url(#signatureGradient)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <g className="pen-tracker" filter="url(#penGlow)" style={{ display: "none" }}>
            <g>
              <ellipse cx="0" cy="0" rx="11" ry="11" fill="rgba(242,201,76,0.18)" />
              <path d="M0 0 l28 -12 l-8 25 z" fill="#f2c94c" />
              <path d="M16 -6 l12 -6 l-4 11 z" fill="#fff2a8" opacity="0.95" />
              <path d="M0 0 l7 -3 l-2 7 z" fill="#111" />
              <animateMotion dur="4.9s" repeatCount="indefinite" rotate="auto" path="M 98 135 C 170 132, 248 131, 330 132 S 500 134, 598 136" />
            </g>
          </g>

          <text x="340" y="198" textAnchor="middle" className="signature-caption" fill={darkMode ? "#f8fafc" : "#1f2937"} style={{ fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase' }}>
            handwritten by motion
          </text>
        </svg>
      </div>
      <p className={`mt-4 text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
        Designed with Maasai-shuka-inspired colours, code, and a little handmade spirit.
      </p>
    </div>
  </footer>
);

const HomePage = ({ darkMode }) => {
  const cardClass = getCardClass(darkMode);

  return (
    <div className={`${darkMode ? "bg-slate-950 text-white" : "bg-[#fff8e7] text-slate-900"}`}>
      <section className={`shuka-grid relative overflow-hidden pb-16 pt-10 ${darkMode ? "bg-[radial-gradient(circle_at_top_left,_rgba(193,18,31,0.35),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(29,78,216,0.30),_transparent_26%),linear-gradient(180deg,#09090b_0%,#170b0f_35%,#111827_100%)]" : "bg-[radial-gradient(circle_at_top_left,_rgba(193,18,31,0.16),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(29,78,216,0.16),_transparent_25%),linear-gradient(180deg,#fff8e7_0%,#fff3d1_55%,#fff8e7_100%)]"}`}>
        <div className="absolute inset-0 opacity-35">
          <div className="absolute left-8 top-16 h-44 w-44 rounded-full bg-red-600 blur-3xl" />
          <div className="absolute right-8 top-20 h-52 w-52 rounded-full bg-blue-700 blur-3xl" />
          <div className="absolute left-1/3 top-40 h-36 w-36 rounded-full bg-yellow-400 blur-3xl" />
        </div>

        <div className={`${sectionShell} relative z-10 grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-20`}>
          <div>
            <motion.p className={`mb-4 inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] ${cardClass}`} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              Bold, personal, recruiter-ready
            </motion.p>

            <motion.h1 className="max-w-4xl text-5xl font-black leading-tight md:text-6xl xl:text-7xl" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              {siteData.name}
            </motion.h1>

            <motion.p className={`mt-5 max-w-3xl text-xl font-semibold md:text-2xl ${darkMode ? "text-yellow-200" : "text-red-700"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
              {siteData.title}
            </motion.p>

            <motion.p className={`mt-6 max-w-3xl text-lg leading-8 ${darkMode ? "text-slate-200" : "text-slate-700"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
              {siteData.tagline}
            </motion.p>

            <motion.p className={`mt-4 max-w-3xl text-base leading-7 ${darkMode ? "text-slate-400" : "text-slate-600"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.35 }}>
              {siteData.intro}
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-red-500">
                See featured work <FaArrowRight />
              </Link>
              <Link to="/writings" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition ${cardClass}`}>
                Read technical writing
              </Link>
            </motion.div>

            <motion.div className={`mt-8 flex flex-wrap items-center gap-4 text-sm ${darkMode ? "text-slate-300" : "text-slate-700"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
              <span className={`rounded-full border px-4 py-2 ${cardClass}`}>{siteData.location}</span>
              <span className={`rounded-full border px-4 py-2 ${cardClass}`}>{siteData.availability}</span>
            </motion.div>
          </div>

          <motion.div className="grid gap-5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
            <div className={`rounded-[2rem] border p-8 shadow-2xl ${cardClass}`}>
              <p className={`text-sm uppercase tracking-[0.3em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Why Jackline stands out</p>
              <ul className={`mt-5 space-y-4 ${darkMode ? "text-slate-100" : "text-slate-700"}`}>
                {siteData.recruiterPitch.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-blue-700" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {siteData.featuredStats.map((stat) => (
                <div key={stat.label} className={`rounded-3xl border p-5 ${cardClass}`}>
                  <p className={`text-lg font-extrabold ${darkMode ? "text-yellow-200" : "text-red-700"}`}>{stat.value}</p>
                  <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className={`${sectionShell} grid gap-6 lg:grid-cols-3`}>
          {[
            {
              title: "Builds with clarity",
              text: "Frontend work that aims to feel expressive, polished, and genuinely useful instead of generic.",
            },
            {
              title: "Writes for humans",
              text: "Technical explanations shaped for beginners and non-experts without losing the real meaning.",
            },
            {
              title: "Crafts with care",
              text: siteData.personality.crochet,
            },
          ].map((item) => (
            <motion.div key={item.title} whileHover={{ y: -6 }} className={`rounded-[1.75rem] border p-8 shadow-xl ${cardClass}`}>
              <h2 className="text-2xl font-bold">{item.title}</h2>
              <p className={`mt-4 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className={sectionShell}>
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Selected work</p>
              <h2 className="mt-2 text-3xl font-black md:text-4xl">Projects with more energy, more story, and more personality</h2>
            </div>
            <Link to="/portfolio" className={`hidden rounded-full border px-5 py-3 text-sm font-semibold transition md:inline-flex ${cardClass}`}>
              View all
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {siteData.projects.map((project) => (
              <motion.a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -8, rotate: -0.4 }}
                className={`group relative overflow-hidden rounded-[2rem] border p-8 shadow-2xl transition ${cardClass}`}
              >
                <div className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${project.accent}`} />
                <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>{project.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-black">{project.title}</h3>
                <p className={`mt-4 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className={`rounded-full border px-3 py-1 text-xs font-semibold ${darkMode ? "bg-black/20" : "bg-white/70"}`}>
                      {item}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition group-hover:gap-3">
                  {project.cta} <FaArrowRight />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 ${darkMode ? "bg-white/[0.03]" : "bg-white/50"}`}>
        <div className={`${sectionShell} grid gap-10 lg:grid-cols-[0.9fr_1.1fr]`}>
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Technical writing edge</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">A portfolio that shows communication, culture, and code</h2>
            <p className={`mt-5 max-w-2xl leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
              Most junior portfolios only show projects. This one also shows how Jackline explains systems clearly, brings a strong identity into design, and builds with patience and detail.
            </p>
          </div>

          <div className="grid gap-5">
            {siteData.writings.map((article) => (
              <Link key={article.href} to={article.href} className={`rounded-[1.6rem] border p-6 shadow-lg transition hover:-translate-y-1 ${cardClass}`}>
                <h3 className="text-xl font-bold">{article.title}</h3>
                <p className={`mt-3 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{article.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-400">
                  Read article <FaArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={`${sectionShell} grid gap-8 lg:grid-cols-[1fr_1fr]`}>
          <div className={`rounded-[2rem] border p-8 shadow-xl ${cardClass}`}>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>About</p>
            <h2 className="mt-3 text-3xl font-black">A strong mix of empathy, learning, and visual identity</h2>
            <p className={`mt-5 leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{siteData.summary}</p>
            <div className="mt-6 space-y-3">
              {siteData.education.map((item) => (
                <div key={item} className={`rounded-2xl border px-4 py-3 ${darkMode ? "bg-black/15" : "bg-white/70"}`}>{item}</div>
              ))}
            </div>
          </div>

          <div className={`rounded-[2rem] border p-8 shadow-xl ${cardClass}`}>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Core strengths</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {Object.entries(siteData.skills).map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-lg font-bold capitalize">{group}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className={`rounded-full border px-3 py-2 text-sm ${darkMode ? "bg-black/15" : "bg-white/70"}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className={sectionShell}>
          <div className={`rounded-[2.25rem] border p-10 text-center shadow-2xl ${cardClass}`}>
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Let’s connect</p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">Looking for someone who can build, explain, and bring personality?</h2>
            <p className={`mx-auto mt-5 max-w-2xl text-lg leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
              I’m open to roles where thoughtful frontend work, strong communication, and fresh creative energy matter.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href={`mailto:${siteData.email}`} className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500">
                <FaEnvelope /> Email me
              </a>
              <a href={siteData.github} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition ${cardClass}`}>
                <FaGithub /> GitHub
              </a>
              <a href={siteData.linkedin} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition ${cardClass}`}>
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/portfolio", label: "Projects" },
    { path: "/writings", label: "Writing" },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl ${darkMode ? "border-white/10 bg-black/60 text-white" : "border-slate-200 bg-[#fff8e7]/80 text-slate-900"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-black tracking-[0.12em]">
          JM
        </Link>

        <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl md:hidden" aria-label="Toggle menu">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-2 border-b px-6 py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:p-0 ${darkMode ? "border-white/10 bg-black md:bg-transparent" : "border-slate-200 bg-[#fff8e7] md:bg-transparent"}`}>
          {links.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-red-600 text-white"
                    : darkMode
                    ? "text-slate-200 hover:bg-white/10 hover:text-yellow-300"
                    : "text-slate-700 hover:bg-white hover:text-red-700"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button onClick={() => setDarkMode(!darkMode)} className="ml-4 text-2xl" aria-label="Toggle theme">
          {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-slate-700" />}
        </button>
      </div>
    </header>
  );
};

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Router>
      <div className={darkMode ? "min-h-screen bg-slate-950 text-white" : "min-h-screen bg-[#fff8e7] text-slate-900"}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <Routes>
            <Route path="/" element={<HomePage darkMode={darkMode} />} />
            <Route path="/writings" element={<WritingsPage darkMode={darkMode} />} />
            <Route path="/git-github-guide" element={<GitGithubGuide darkMode={darkMode} />} />
            <Route path="/api-guide" element={<ApiGuide darkMode={darkMode} />} />
            <Route path="/portfolio" element={<PortfolioPage darkMode={darkMode} />} />
          </Routes>
        </motion.div>
        <div className={`px-6 pb-3 text-center text-xs ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Made with <FaHeart className="mx-1 inline text-red-500" /> and a handcrafted mindset.
        </div>
        <SignatureFooter darkMode={darkMode} />
      </div>
    </Router>
  );
};

export default App;
