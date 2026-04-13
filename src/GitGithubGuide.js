import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "Git vs. GitHub: what's the difference?",
    id: "diff",
    content:
      "Git is a version control system that tracks changes in files. GitHub is a cloud platform where Git repositories can be stored, shared, and reviewed collaboratively.",
  },
  {
    title: "Step 1: Install Git",
    id: "install",
    content: "Download Git from the official website, install it, then confirm the installation with:\n\ngit --version",
  },
  {
    title: "Step 2: Configure Git",
    id: "config",
    content:
      'git config --global user.name "Your Name"\n' +
      'git config --global user.email "your.email@example.com"',
  },
  {
    title: "Step 3: Create a local repository",
    id: "repo",
    content: "git init",
  },
  {
    title: "Step 4: Add and commit files",
    id: "commit",
    content: 'git add README.md\ngit commit -m "Initial commit"',
  },
  {
    title: "Step 5: Push to GitHub",
    id: "push",
    content:
      "git remote add origin https://github.com/your-username/your-repo.git\ngit push -u origin main",
  },
  {
    title: "Step 6: Clone a repository",
    id: "clone",
    content: "git clone https://github.com/user/repo.git",
  },
  {
    title: "Step 7: Pull changes from GitHub",
    id: "pull",
    content: "git pull origin main",
  },
  {
    title: "Common issues and fixes",
    id: "issues",
    content:
      "fatal: Not a git repository -> Run git init\nMerge conflict -> Edit the file, then git add and git commit\nPermission denied (publickey) -> Make sure your SSH key is added to GitHub",
  },
];

const GitGithubGuide = ({ darkMode }) => {
  const [openSections, setOpenSections] = useState({ diff: true });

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
        How to Use Git and GitHub for Beginners
      </motion.h2>

      <motion.div
        className={`mx-auto mt-8 max-w-4xl rounded-xl p-8 shadow-lg ${darkMode ? "bg-slate-900" : "bg-white"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <p className={`${darkMode ? "text-slate-300" : "text-slate-700"}`}>
          This guide explains the basics of version control, remote collaboration, and the most common beginner workflows in Git and GitHub.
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

export default GitGithubGuide;
