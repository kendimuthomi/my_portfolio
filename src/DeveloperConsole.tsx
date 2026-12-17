import { useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { byKind, type Content, type History, type Project, type Skill } from './model';
import './console.css';

const commands = ['help', 'about', 'projects', 'skills', 'experience', 'contact', 'clear'] as const;
const descriptions = ['List commands', 'Read my introduction', 'Browse published work', 'See my skills', 'See my experience', 'Find contact details', 'Clear the output'];
type Command = typeof commands[number];

export default function DeveloperConsole({profile, entries}: Pick<Content, 'profile' | 'entries'>) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number>();
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<{command: string; output: ReactNode}>();

  const projects = byKind<Project>(entries, 'PROJECT');
  const skills = byKind<Skill>(entries, 'SKILL');
  const experience = byKind<History>(entries, 'EXPERIENCE');
  const answers: Record<Exclude<Command, 'clear'>, ReactNode> = {
    help: <dl>{commands.map((command, index) => <div key={command}><dt>{command}</dt><dd>{descriptions[index]}</dd></div>)}</dl>,
    about: <><p>{profile.name} · {profile.title}</p><p>{profile.bio}</p><Link to="/about">Read my story</Link></>,
    projects: <ul>{projects.map(project => <li key={project.id}><Link to={'/projects/' + project.slug}>{project.title}</Link></li>)}
      {entries.some(entry => entry.kind === 'ARCHITECTURE' && entry.slug === 'kendi-dev') &&
        <li><Link to="/case-studies/kendi-dev">Kendi.dev interactive case study</Link></li>}
      {!projects.length && <li>Project entries are being prepared.</li>}
    </ul>,
    skills: <>{skills.length ? <ul>{skills.map(skill => <li key={skill.id}>{skill.title} · {skill.data.group}</li>)}</ul> : <p>Skills are being prepared.</p>}<Link to="/experience">Experience and skills</Link></>,
    experience: <>{experience.length ? <ul>{experience.map(item => <li key={item.id}>{item.title} · {item.data.organisation}</li>)}</ul> : <p>Experience details are forthcoming.</p>}<Link to="/experience">Experience and education</Link></>,
    contact: <><p>{profile.availability}</p><a href={'mailto:' + profile.email}>{profile.email}</a><br/><Link to="/contact">Open contact form</Link></>,
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    setHistory(previous => [...previous.slice(-49), command]);
    setCursor(undefined);
    setDraft('');
    setInput('');
    if (command === 'clear') {
      setResult(undefined);
      return;
    }
    const known = Object.hasOwn(answers, command);
    setResult({command, output: known ? answers[command as keyof typeof answers] : <p>Unknown command. Type help to see available commands.</p>});
  }

  function recall(event: KeyboardEvent<HTMLInputElement>) {
    if (!history.length || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    if (cursor === undefined && event.key === 'ArrowDown') return;
    if (cursor === undefined) setDraft(input);
    const next = Math.max(0, (cursor ?? history.length) + (event.key === 'ArrowUp' ? -1 : 1));
    setCursor(next < history.length ? next : undefined);
    setInput(next < history.length ? history[next] : draft);
  }

  return <section className="developer-console" aria-labelledby="console-title">
    <h2 id="console-title">Developer console</h2>
    <p id="console-help">Type <code>help</code> for commands. Use ↑ and ↓ to recall previous commands.</p>
    <form onSubmit={submit}>
      <label htmlFor="console-command">Command</label>
      <input id="console-command" value={input} onChange={event => setInput(event.target.value)} onKeyDown={recall}
        aria-describedby="console-help" autoComplete="off" spellCheck={false} maxLength={120}/>
      <button className="button primary">Run</button>
    </form>
    <div className="console-output" aria-live="polite" aria-atomic="true">
      {result ? <><p className="console-echo detail-motion" key={result.command}>› {result.command}</p>{result.output}</> : <p>Ready for a command.</p>}
    </div>
  </section>;
}
