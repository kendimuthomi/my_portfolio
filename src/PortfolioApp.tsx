import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { api, errorMessage, type Content } from './model';
import TextileBand from './TextileBand';
import { ArchitecturePage, CaseStudy, Contact, Experience, Home, Projects, Resumes, Writing } from './PublicPages';

const Admin = lazy(() => import('./Admin'));
const About = lazy(() => import('./About'));
const Assistant = lazy(() => import('./Assistant'));
const GitGuide = lazy(() => import('./GitGithubGuide'));
const ApiGuide = lazy(() => import('./ApiGuide'));
const PortfolioCaseStudy = lazy(() => import('./PortfolioCaseStudy'));
const links = [['/projects','Work'],['/about','About'],['/architecture','Architecture'],['/experience','Experience'],['/contact','Contact']];

function ScrollReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -32px 0px'});
    document.querySelectorAll('#main [data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}

function PublicSite() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [content,setContent] = useState<Content>();
  const [error,setError] = useState('');
  const [menu,setMenu] = useState(false);
  const [attempt,setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    api<Content>('/content').then(result=>{ if (active) setContent(result); }).catch(err=>{ if (active) setError(errorMessage(err)); });
    return () => { active = false; };
  }, [attempt]);
  useEffect(() => {
    const path = location.pathname;
    if (previousPath.current !== path && !window.location.hash) {
      window.scrollTo(0,0);
      document.getElementById('main')?.focus({preventScroll:true});
    }
    previousPath.current = path;
    const extraTitles: Record<string,string> = {
      '/resume':'Résumé', '/writings':'Technical guides', '/api-guide':'API guide',
      '/git-github-guide':'Git and GitHub guide', '/case-studies/kendi-dev':'Kendi.dev case study',
      '/portfolio':'Work',
    };
    const label = extraTitles[path] ?? links.find(([route])=>path.startsWith(route))?.[1];
    document.title = label ? label + ' · Kendi.dev' : 'Kendi.dev · Jackline Muthomi';
  }, [location.pathname]);
  useEffect(() => {
    if (content && location.hash === '#developer-console') document.getElementById('developer-console')?.scrollIntoView();
  }, [content, location.hash]);
  useEffect(() => {
    if (content) void api('/views','POST',{path:location.pathname}).catch(()=>{});
  }, [content,location.pathname]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="topbar" onKeyDown={event=>{
      if (event.key === 'Escape' && menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
    }}><div className="shell header-inner">
      <Link className="brand" to="/" onClick={()=>setMenu(false)}><img src="/mark.svg" alt="" width="31" height="31"/> Kendi<span>.dev</span></Link>
      <button ref={menuButton} className="menu-toggle button secondary" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>Menu</button>
      <nav id="navigation" aria-label="Main navigation" className={menu ? 'open' : ''}>
        {links.map(([path,label])=><NavLink key={path} to={path} onClick={()=>setMenu(false)}>{label}</NavLink>)}
        <NavLink className="nav-resume" to="/resume" onClick={()=>setMenu(false)}>Résumé <span aria-hidden="true">↗</span></NavLink>
      </nav>
    </div><TextileBand/></header>
    <main id="main" tabIndex={-1}>
      {!content && <div className="shell page">{error ? <><p role="alert">{error}</p><button className="button" onClick={()=>{setError('');setAttempt(attempt+1);}}>Retry</button></> : <p role="status">Loading portfolio…</p>}</div>}
      {content && <Suspense fallback={<div className="shell page" role="status">Loading page…</div>}><Routes>
        <Route index element={<Home {...content}/>}/>
        <Route path="about" element={<About profile={content.profile}/>}/>
        <Route path="projects" element={<Projects entries={content.entries}/>}/>
        <Route path="portfolio" element={<Projects entries={content.entries}/>}/>
        <Route path="projects/:slug" element={<CaseStudy entries={content.entries}/>}/>
        <Route path="case-studies/kendi-dev" element={<PortfolioCaseStudy entries={content.entries}/>}/>
        <Route path="architecture" element={<ArchitecturePage entries={content.entries}/>}/>
        <Route path="experience" element={<Experience entries={content.entries}/>}/>
        <Route path="resume" element={<Resumes entries={content.entries}/>}/>
        <Route path="contact" element={<Contact profile={content.profile}/>}/>
        <Route path="writings" element={<Writing/>}/>
        <Route path="git-github-guide" element={<GitGuide/>}/>
        <Route path="api-guide" element={<ApiGuide/>}/>
        <Route path="*" element={<div className="shell page"><h1>Page not found</h1><Link to="/">Return home</Link></div>}/>
      </Routes><ScrollReveals key={location.pathname}/></Suspense>}
    </main>
    <footer className="footer"><TextileBand/><div className="shell footer-inner"><Link className="brand" to="/">Kendi<span>.dev</span></Link><span>{content?.profile.location}</span><div><Link to="/writings">Writing</Link> <Link to="/contact">Contact</Link></div></div></footer>
    {content?.assistant && <Suspense><Assistant/></Suspense>}
  </>;
}
export default function App() {
  return <Routes><Route path="/admin/*" element={<Suspense fallback={<p className="shell page">Loading dashboard…</p>}><Admin/></Suspense>}/><Route path="*" element={<PublicSite/>}/></Routes>;
}
