import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "What is an API?",
    id: "api",
    content:
      "An API is a set of rules that allows one software program to communicate with another. For example, a weather app can request forecast data from a weather service through its API.",
  },
  {
    title: "How do APIs work?",
    id: "how",
    content:
      "A client sends a request to a server. The server processes the request, then returns a response. That response usually includes a status code and some data.",
  },
  {
    title: "Common API methods",
    id: "methods",
    content:
      "GET retrieves data. POST creates data. PUT updates existing data. DELETE removes data.",
  },
  {
    title: "Using an API in JavaScript",
    id: "js",
    content:
      "fetch('https://api.example.com/data')\n  .then((response) => response.json())\n  .then((data) => console.log(data))\n  .catch((error) => console.error('Error:', error));",
  },
  {
    title: "API authentication",
    id: "auth",
    content:
      "Some APIs require an API key, token, or OAuth flow before they return data. Authentication helps protect private or rate-limited endpoints.",
  },
];

const ApiGuide = ({ darkMode }) => {
  const [openSections, setOpenSections] = useState({ api: true });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className={`min-h-screen p-6 md:p-10 ${darkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      <motion.h2
        className="text-center text-4xl font-extrabold md:text-5xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        How APIs Work: A Beginner's Guide
      </motion.h2>

      <motion.div
        className={`mx-auto mt-8 max-w-4xl rounded-xl p-8 shadow-lg ${darkMode ? "bg-slate-900" : "bg-white"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <p className={`${darkMode ? "text-slate-300" : "text-slate-700"}`}>
          This guide gives a practical, beginner-friendly introduction to APIs and how developers use them in real applications.
        </p>

        {sections.map(({ title, id, content }) => (
          <div key={id} className="mt-6">
            <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => toggleSection(id)}>
              <h3 className={`text-2xl font-semibold ${darkMode ? "text-blue-300" : "text-blue-700"}`}>{title}</h3>
              {openSections[id] ? <FaChevronUp className="text-blue-400" /> : <FaChevronDown className="text-blue-400" />}
            </button>
            {openSections[id] && (
              <motion.div className={`mt-3 rounded-lg p-4 ${darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <pre className="whitespace-pre-wrap font-sans">{content}</pre>
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center gap-4">
        <Link to="/" className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-500">
          Back to Home
        </Link>
        <Link to="/writings" className="rounded-lg border border-blue-500 px-6 py-3 font-semibold text-blue-400 transition hover:bg-blue-500/10">
          Back to Technical Writings
        </Link>
      </div>
    </div>
  );
};

export default ApiGuide;
