import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import Home from './Home';
export { Home };
import site from './siteData';
import { api, assetUrl, byKind, errorMessage, type Architecture, type Entry, type History, type Profile, type Project, type Resume, type Skill } from './model';

export function Page({label,title,description,children,className = ''}: {label:string; title:string; description?:string; children:ReactNode; className?:string}) {
  return <section className={'shell page ' + className}><div className="page-heading"><p className="eyebrow">{label}</p><h1>{title}</h1>{description && <p className="lede">{description}</p>}</div>{children}</section>;
}
const arrow = <span aria-hidden="true">↗</span>;

function ProjectGrid({projects}: {projects:Entry<Project>[]}) {
  return <div className="project-grid editorial-projects">{projects.map(project=><Link className="project-card" key={project.id} to={'/projects/'+project.slug}>
    {project.data.screenshots[0] ? <img className="card-image" src={assetUrl(project.data.screenshots[0])} alt="" loading="lazy"/> :
      <div className={'project-art art-' + (project.position % 3)} aria-hidden="true"/>}
    <div className="card-body"><p className="eyebrow">{project.data.stack.slice(0,2).join(' · ') || 'Project'}</p><h3>{project.title}</h3><p>{project.data.summary}</p><span className="text-link">View project {arrow}</span></div>
  </Link>)}</div>;
}
export function Projects({entries}: {entries:Entry[]}) {
  const projects = byKind<Project>(entries,'PROJECT');
  return <Page label="Portfolio" title="Projects & case studies" description="Explore the work, the decisions behind it, and the code where it’s available.">
    {projects.length ? <ProjectGrid projects={projects}/> : <p>Project case studies are being prepared.</p>}
  </Page>;
}
export function CaseStudy({entries}: {entries:Entry[]}) {
  const {slug} = useParams();
  const project = byKind<Project>(entries,'PROJECT').find(item=>item.slug===slug);
  if (!project) return <Page label="Projects" title="Project not found"><Link to="/projects">Browse projects</Link></Page>;
  const {data} = project;
  const sections = [['Problem',data.problem],['My role',data.role],['Process',data.process],['Challenges and solutions',data.challenges],['Outcomes',data.outcomes],['Lessons learned',data.lessons]];
  return <Page label="Case study" title={project.title} description={data.summary}>
    <div className="tags">{data.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
    <div className="actions">{data.github && <a className="button primary" href={data.github}>View source {arrow}</a>}{data.demo && <a className="button secondary" href={data.demo}>Live demo {arrow}</a>}</div>
    <div className="case-layout">{sections.filter(([,value])=>value).map(([title,value])=><section className="case-block" data-reveal key={title}><h2>{title}</h2><p>{value}</p></section>)}</div>
    {data.diagramId && <section className="case-block" data-reveal><h2>System diagram</h2><Photo id={data.diagramId}/></section>}
    {!!data.screenshots.length && <section className="case-block" data-reveal><h2>Screenshots</h2><div className="gallery">{data.screenshots.map(id=><Photo key={id} id={id}/>)}</div></section>}
    <p className="section"><Link to="/projects">← Back to projects</Link></p>
  </Page>;
}
function Photo({id}: {id:string}) {
  const [info,setInfo] = useState<{id:string;alt:string}>();
  useEffect(() => {
    let active = true;
    api<{alt:string}>('/media/' + id + '/info').then(item=>{if (active) setInfo({id,alt:item.alt});}).catch(()=>{});
    return () => { active = false; };
  }, [id]);
  return info?.id === id ? <img className="portfolio-photo" src={assetUrl(id)} alt={info.alt} loading="lazy"/> : null;
}
export function ArchitecturePage({entries}: {entries:Entry[]}) {
  const systems = byKind<Architecture>(entries,'ARCHITECTURE');
  const [slug,setSlug] = useState(systems[0]?.slug || '');
  const system = systems.find(item=>item.slug===slug) || systems[0];
  return <Page label="Architecture explorer" title="Inside the system" description="Select a component to see what it does and how it connects to the rest of the application.">
    {systems.length > 1 && <label className="field system-picker">Application<select value={slug} onChange={event=>setSlug(event.target.value)}>{systems.map(item=><option key={item.id} value={item.slug}>{item.title}</option>)}</select></label>}
    {system ? <System key={system.id} system={system}/> : <p>Architecture walkthroughs are being prepared.</p>}
  </Page>;
}
function System({system}: {system:Entry<Architecture>}) {
  const [active,setActive] = useState(0);
  const {nodes,edges,summary} = system.data;
  const node = nodes[active];
  const connections = edges.filter(edge=>edge.from===active || edge.to===active);
  return <div className="explorer"><h2>{system.title}</h2><p>{summary}</p>
    <div className="node-row" aria-label="System components">{nodes.map((item,index)=><button key={index} className="node" aria-pressed={active===index} onClick={()=>setActive(index)}><small>{item.category}</small>{item.label}</button>)}</div>
    <div className="node-detail" aria-live="polite"><div className="detail-motion" key={active}><p className="eyebrow">{node.category}</p><h3>{node.label}</h3><p>{node.detail}</p></div>
      {!!connections.length && <ul>{connections.map((edge,i)=><li key={i}>{nodes[edge.from].label} → {nodes[edge.to].label} <small>{edge.label}</small></li>)}</ul>}
    </div>
  </div>;
}
export function Experience({entries}: {entries:Entry[]}) {
  const skills = byKind<Skill>(entries,'SKILL');
  const groups = [...new Set(skills.map(entry=>entry.data.group))];
  return <Page label="Background" title="Experience & skills"><div className="split">
    <div>{(['EXPERIENCE','EDUCATION'] as const).map(kind=><section className="case-block" key={kind}><h2>{kind==='EXPERIENCE' ? 'Experience' : 'Education'}</h2>
      {byKind<History>(entries,kind).length ? byKind<History>(entries,kind).map(entry=><article className="timeline-item" data-reveal key={entry.id}><h3>{entry.title}</h3><p>{entry.data.organisation}{entry.data.period && ' · '+entry.data.period}</p><p>{entry.data.details}</p></article>) : <p>Details forthcoming.</p>}
    </section>)}</div>
    <section className="case-block" data-reveal><h2>Skills</h2>{groups.map(group=><div className="skill-group" key={group}><h3>{group}</h3><div className="tags">{skills.filter(item=>item.data.group===group).map(item=><span key={item.id} title={item.data.details || undefined}>{item.title}</span>)}</div></div>)}</section>
  </div></Page>;
}
export function Resumes({entries}: {entries:Entry[]}) {
  const resumes = byKind<Resume>(entries,'RESUME');
  return <Page label="Résumé" title="Résumé downloads">
    {resumes.length ? <div className="gallery">{resumes.map(entry=><article className="panel" key={entry.id}><h2>{entry.title}</h2><p>{entry.data.summary}</p><a className="button primary" href={assetUrl(entry.data.fileId)} download>Download PDF ↓</a></article>)}</div> : <p>Résumé PDFs are forthcoming. In the meantime, <Link to="/experience">view my experience and education</Link>.</p>}
  </Page>;
}
export function Writing() {
  return <Page label="Writing" title="Technical guides"><div className="gallery">{site.writings.map(article=><Link className="panel project-card" key={article.href} to={article.href}><h2>{article.title}</h2><p>{article.description}</p><span className="text-link">Read guide {arrow}</span></Link>)}</div></Page>;
}
export function Contact({profile}: {profile:Profile}) {
  const [status,setStatus] = useState({busy:false,error:'',done:false});
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({busy:true,error:'',done:false});
    try {
      await api('/contact','POST',Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus({busy:false,error:'',done:true});
    } catch (error) {
      setStatus({busy:false,error:errorMessage(error),done:false});
    }
  }
  return <Page label="Contact" title="Let’s talk." description={profile.availability}><div className="split">
    <form className="panel form" onSubmit={submit}>
      <label className="field">Name<input name="name" autoComplete="name" required minLength={2} maxLength={120}/></label>
      <label className="field">Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      <label className="field">Subject<input name="subject" required minLength={3} maxLength={160}/></label>
      <label className="field">Message<textarea name="message" required minLength={10} maxLength={4000} rows={5}/></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      <button className="button primary" disabled={status.busy}>{status.busy ? 'Sending…' : 'Send message ↗'}</button>
      {status.done && <p role="status">Asante. Your message has been received.</p>}
      {status.error && <p className="error" role="alert">{status.error}</p>}
    </form>
    <aside className="contact-aside"><h2>Find me online</h2><a href={'mailto:'+profile.email}>{profile.email}</a><a href={profile.github}>GitHub {arrow}</a><a href={profile.linkedin}>LinkedIn {arrow}</a><p>{profile.location}</p></aside>
  </div></Page>;
}
