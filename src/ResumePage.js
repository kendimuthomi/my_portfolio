import React from "react";
import { motion } from "framer-motion";
import siteData from "./siteData";

const ResumePage = ({ darkMode }) => {
  const shell = darkMode
    ? "border-white/10 bg-white/5 text-white backdrop-blur-md"
    : "border-slate-200 bg-white text-slate-900 shadow-lg";

  return (
    <div className={`min-h-screen px-6 py-12 ${darkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      <motion.div className="mx-auto max-w-5xl" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${darkMode ? "text-blue-300" : "text-blue-700"}`}>Resume overview</p>
        <h1 className="mt-3 text-4xl font-black md:text-6xl">{siteData.name}</h1>
        <p className={`mt-4 text-xl font-semibold ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{siteData.title}</p>

        <div className={`mt-8 rounded-[2rem] border p-8 ${shell}`}>
          <section>
            <h2 className={`text-2xl font-black ${darkMode ? "text-fuchsia-300" : "text-fuchsia-700"}`}>Professional Summary</h2>
            <p className={`mt-4 leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{siteData.summary}</p>
          </section>

          <section className="mt-10">
            <h2 className={`text-2xl font-black ${darkMode ? "text-fuchsia-300" : "text-fuchsia-700"}`}>Skills</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {Object.entries(siteData.skills).map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-lg font-bold capitalize">{group}</h3>
                  <ul className={`mt-3 space-y-2 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                    {items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className={`text-2xl font-black ${darkMode ? "text-fuchsia-300" : "text-fuchsia-700"}`}>Education</h2>
            <div className={`mt-4 space-y-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
              {siteData.education.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className={`text-2xl font-black ${darkMode ? "text-fuchsia-300" : "text-fuchsia-700"}`}>Current Focus</h2>
            <p className={`mt-4 leading-8 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{siteData.availability}</p>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default ResumePage;
