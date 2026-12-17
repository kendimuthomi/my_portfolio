import React from 'react';
import { Link } from 'react-router-dom';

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

export default function GitGithubGuide() {
  return <article className="shell page guide">
    <Link to="/writings">← Technical guides</Link>
    <h1>How to Use Git and GitHub for Beginners</h1>
    <p className="lede">This guide explains the basics of version control, remote collaboration, and the most common beginner workflows in Git and GitHub.</p>
    {sections.map(({title, id, content}) => <details key={id} open={id === 'diff' || undefined}>
      <summary>{title}</summary>
      <pre>{content}</pre>
    </details>)}
  </article>;
}
