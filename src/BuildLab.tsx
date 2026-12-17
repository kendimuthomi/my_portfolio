import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { byKind, type Architecture, type Entry } from './model';
import './build-lab.css';

const portfolioScenarios = [
  {
    title: 'Load the portfolio',
    request: 'GET /api/content',
    response: '200 OK\n{ "profile": { … }, "entries": […], "assistant": false }',
    explanation: 'Express reads the site profile and published entries. Filtering in the API keeps draft entries out of the public response.',
    depth: 4,
  },
  {
    title: 'Check an admin session',
    request: 'GET /api/admin/session\nCookie: kendi_session=<redacted>',
    response: '200 OK\n{ "email": "admin@example.test" }',
    explanation: 'Express hashes the cookie token and looks up its digest. A valid, unexpired session returns the admin email. A missing, expired, or unknown session returns 401.',
    depth: 4,
  },
  {
    title: 'Reject a missing session',
    request: 'GET /api/admin/session',
    response: '401 Unauthorized',
    explanation: 'The middleware rejects the request before querying the database because no session cookie was supplied.',
    depth: 2,
  },
];

export default function BuildLab({entries}: {entries: Entry[]}) {
  const systems = byKind<Architecture>(entries, 'ARCHITECTURE');
  const [selected, setSelected] = useState('kendi-dev');
  const system = systems.find(item => item.slug === selected) ?? systems[0];

  return <section className="edition-system build-lab" aria-labelledby="build-title">
    <div className="shell">
      <header className="lab-heading">
        <div><h2 id="build-title">Inside the Build</h2><p>Trace a request and inspect what each layer does.</p></div>
        {system && <label className="field">Project<select value={system.slug} onChange={event => setSelected(event.target.value)}>
          {systems.map(item => <option key={item.id} value={item.slug}>{item.title}</option>)}
        </select></label>}
      </header>
      {system ? <SystemTrace key={system.id} system={system}/> : <p>Architecture walkthroughs are being prepared.</p>}
      <Link className="lab-more" to="/architecture">Architecture explorer ↗</Link>
      {systems.some(item => item.slug === 'kendi-dev') && <Link className="lab-more" to="/case-studies/kendi-dev">Kendi.dev case study ↗</Link>}
    </div>
  </section>;
}

export function SystemTrace({system}: {system: Entry<Architecture>}) {
  const {nodes, edges, summary} = system.data;
  const [active, setActive] = useState(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(-1);
  const portfolio = system.slug === 'kendi-dev'
    && nodes.map(node => node.label).join('|') === 'Browser|Express|Prisma|PostgreSQL'
    && [0, 1, 2].every(from => edges.some(edge => edge.from === from && edge.to === from + 1));
  const scenario = portfolio ? portfolioScenarios[scenarioIndex] : undefined;
  const outbound = scenario ? Array.from({length:scenario.depth}, (_, index) => index) : [];
  const path = [...outbound, ...outbound.slice(0, -1).reverse()];
  const running = step >= 0 && step < path.length;
  const current = running ? path[step] : undefined;
  const returning = step >= outbound.length;
  const node = nodes[active];
  const connections = edges.filter(edge => edge.from === active || edge.to === active);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(value => value + 1), 420);
    return () => window.clearTimeout(timer);
  }, [step, running]);

  function runTrace() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStep(reduced ? path.length : 0);
  }

  return <>
    <p>{summary}</p>
    {scenario && <div className="lab-controls">
      <label className="field">Request<select value={scenarioIndex} onChange={event => {
        setScenarioIndex(Number(event.target.value));
        setStep(-1);
      }}>
        {portfolioScenarios.map((item, index) => <option key={item.title} value={index}>{item.title}</option>)}
      </select></label>
      <button className="button primary" onClick={runTrace} disabled={running}>Run simulation</button>
      <small>Illustrative data · No network calls</small>
    </div>}
    <div className="lab-graph" aria-label="Architecture components">
      {nodes.map((item, index) => <div className="lab-stop" key={index}
        data-connected={portfolio && index < nodes.length - 1 ? 'true' : undefined}
        data-flow={running && (returning ? current === index : current === index && index < outbound.length - 1)
          ? (returning ? 'response' : 'request') : undefined}>
        <button className="node" aria-pressed={active === index} data-packet={current === index ? (returning ? 'response' : 'request') : undefined} onClick={() => setActive(index)}>
          <small>{item.category}</small>{item.label}
        </button>
      </div>)}
    </div>
    {scenario && <p className="lab-status" role="status">
      {current === undefined ? (step < 0 ? 'Ready to trace' : 'Response received by the browser') : (returning ? 'Response' : 'Request') + ' · ' + nodes[current].label}
    </p>}
    <div className="lab-inspector">
      <section className="lab-detail" aria-live="polite">
        <div className="detail-motion" key={active}><p className="eyebrow">{node.category}</p><h3>{node.label}</h3><p>{node.detail}</p></div>
        {!!connections.length && <ul>{connections.map(edge =>
          <li key={edge.from + ':' + edge.to + ':' + edge.label}>{nodes[edge.from].label} → {nodes[edge.to].label} <small>{edge.label}</small></li>
        )}</ul>}
      </section>
      {scenario && <section className="lab-api"><h3>API inspection</h3>
        <pre><code>{scenario.request}</code></pre>
        <pre><code>{scenario.response}</code></pre>
        <p>{scenario.explanation}</p>
      </section>}
    </div>
  </>;
}
