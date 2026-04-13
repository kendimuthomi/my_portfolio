import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import siteData from "./siteData";

const WritingsPage = ({ darkMode }) => {
  const shell = darkMode
    ? "shuka-border border-white/10 bg-white/5 text-white backdrop-blur-md"
    : "shuka-border border-slate-200 bg-white/88 text-slate-900 shadow-lg";

  return (
    <div className={`min-h-screen px-6 py-12 ${darkMode ? "bg-slate-950 text-white" : "bg-[#fff8e7] text-slate-900"}`}>
      <motion.div className="mx-auto max-w-5xl" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-yellow-300" : "text-red-700"}`}>Writing samples</p>
        <h1 className="mt-3 text-4xl font-black md:text-6xl">Technical writing that feels warm, clear, and useful</h1>
        <p className={`mt-5 max-w-3xl text-lg leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
          Writing is part of the portfolio’s identity, not an afterthought. These pieces show how Jackline explains technical concepts with patience, clarity, and a learner-friendly voice.
        </p>

        <div className="mt-10 grid gap-6">
          {siteData.writings.map((article, index) => (
            <motion.div key={article.href} className={`rounded-[2rem] border p-8 ${shell}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${darkMode ? "text-blue-300" : "text-blue-700"}`}>Writing sample {index + 1}</p>
                  <h2 className="mt-2 text-2xl font-black">{article.title}</h2>
                </div>
                <span className={`rounded-full border px-4 py-2 text-sm ${darkMode ? "bg-black/20" : "bg-white/70"}`}>Beginner-friendly</span>
              </div>
              <p className={`mt-4 leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{article.description}</p>
              <Link to={article.href} className="mt-5 inline-flex rounded-full bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-500">
                Read full guide
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default WritingsPage;
