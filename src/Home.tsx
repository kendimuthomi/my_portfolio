import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import SpatialHero from './SpatialHero';
import { assetUrl, byKind, type Content, type Project } from './model';
import './home.css';

const BuildLab = lazy(() => import('./BuildLab'));
const DeveloperConsole = lazy(() => import('./DeveloperConsole'));

export default function Home({profile, entries}: Content) {
  const projects = byKind<Project>(entries, 'PROJECT').slice(0, 3);

  return <div className="home-edition">
    <SpatialHero>
      <div className="shell edition-opening">
        <p className="edition-identity"><span>{profile.name}</span><span>{profile.location}</span></p>
        <h1><span>Rooted in Africa.</span>{' '}<em>Engineered for<br/> the world.</em></h1>
        <div className="edition-intro">
          <p>{profile.intro}</p>
          <div className="edition-actions">
            <a href="#selected-work">Explore my work <span aria-hidden="true">↓</span></a>
            <Link to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </SpatialHero>

    <section className="shell edition-work" data-reveal id="selected-work" aria-labelledby="work-title">
      <div className="edition-section-head"><h2 id="work-title">Selected work</h2><Link to="/projects">All projects ↗</Link></div>
      {projects.length ? <ul className="edition-projects">{projects.map((project, index) =>
        <li key={project.id}><Link to={'/projects/' + project.slug}>
          <div className="edition-project-visual" data-visual={index} aria-hidden="true">
            {project.data.screenshots[0] && <img src={assetUrl(project.data.screenshots[0])} alt="" loading="lazy"/>}
          </div>
          <div className="edition-project-copy">
            <p className="eyebrow">{project.data.stack.slice(0, 3).join(' / ')}</p>
            <h3>{project.title}</h3>
            <p>{project.data.summary}</p>
          </div>
          <span className="edition-project-arrow" aria-hidden="true">↗</span>
        </Link></li>
      )}</ul> : <p>Project case studies are being prepared.</p>}
    </section>

    <Suspense fallback={<p className="shell" role="status">Loading Inside the Build…</p>}>
      <BuildLab entries={entries}/>
    </Suspense>
    <div className="shell" data-reveal id="developer-console">
      <Suspense fallback={<p role="status">Loading developer console…</p>}>
        <DeveloperConsole profile={profile} entries={entries}/>
      </Suspense>
    </div>

    <section className="shell edition-story" data-reveal>
      <p className="eyebrow">About</p><h2>From education<br/> to engineering.</h2>
      <div><p>{profile.bio}</p><Link to="/about">My story ↗</Link><Link to="/writings">Technical writing ↗</Link></div>
    </section>
  </div>;
}
