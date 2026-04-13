import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import siteData from "./siteData";

const PortfolioPage = ({ darkMode }) => {
  const cardClass = darkMode
    ? "shuka-border border-white/10 bg-white/5 text-white backdrop-blur-md"
    : "shuka-border border-slate-200 bg-white/88 text-slate-900 shadow-lg";

  return (
    <div className={`min-h-screen px-6 py-12 ${darkMode ? "bg-slate-950 text-white" : "bg-[#fff8e7] text-slate-900"}`}>
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Portfolio highlights</p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">Projects with more visual story and less template energy</h1>
          <p className={`mt-5 max-w-3xl text-lg leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
            Instead of flat static cards, these projects are presented like creative spotlights — each with its own mood, technical angle, and quick recruiter-friendly summary.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8">
          {siteData.projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative overflow-hidden rounded-[2rem] border p-8 transition hover:-translate-y-1 ${cardClass}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={`absolute inset-x-0 top-0 h-3 bg-gradient-to-r ${project.accent}`} />
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>{project.eyebrow}</p>
                  <h2 className="mt-3 text-3xl font-black md:text-4xl">{project.title}</h2>
                  <p className={`mt-4 text-lg leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${darkMode ? "bg-black/20" : "bg-white/70"}`}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`rounded-[1.8rem] border p-6 ${darkMode ? "bg-black/20" : "bg-white/75"}`}>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Recruiter takeaway</p>
                  <p className={`mt-4 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                    This project helps show {siteData.shortName}’s ability to combine exploration, technical learning, and thoughtful presentation rather than just uploading code without context.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition group-hover:gap-3">
                    {project.cta} <FaArrowRight />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className={`mt-12 rounded-[2rem] border p-8 ${cardClass}`}>
          <h2 className="text-3xl font-black">Quick recruiter snapshot</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Strength</p>
              <p className={`mt-3 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Strong communication background plus technical training creates a rare mix of empathy and execution.</p>
            </div>
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Creative signal</p>
              <p className={`mt-3 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>The visual system takes cues from Maasai shuka colours to create a personal and memorable identity.</p>
            </div>
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Craft mindset</p>
              <p className={`mt-3 leading-7 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Crochet and coding meet in the same habit: patience, pattern, structure, and finishing details well.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${siteData.email}`} className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500">
            <FaEnvelope /> Contact
          </a>
          <a href={siteData.github} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold ${cardClass}`}>
            <FaGithub /> GitHub
          </a>
          <a href={siteData.linkedin} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold ${cardClass}`}>
            <FaLinkedin /> LinkedIn
          </a>
        </div>

        <div className="mt-12 text-center">
          <Link to="/" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold ${cardClass}`}>
            <FaArrowLeft /> Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
