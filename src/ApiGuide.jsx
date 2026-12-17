import React from 'react';
import { Link } from 'react-router-dom';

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

export default function ApiGuide() {
  return <article className="shell page guide">
    <Link to="/writings">← Technical guides</Link>
    <h1>How APIs Work: A Beginner's Guide</h1>
    <p className="lede">This guide gives a practical, beginner-friendly introduction to APIs and how developers use them in real applications.</p>
    {sections.map(({title, id, content}) => <details key={id} open={id === 'diff' || undefined}>
      <summary>{title}</summary>
      <pre>{content}</pre>
    </details>)}
  </article>;
}
