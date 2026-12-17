import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SystemTrace } from './BuildLab';
import { Page } from './PublicPages';
import { api, byKind, type Architecture, type Content, type Entry } from './model';

export default function PortfolioCaseStudy({entries}: {entries: Entry[]}) {
  const system = byKind<Architecture>(entries, 'ARCHITECTURE').find(item => item.slug === 'kendi-dev');
  const [preview, setPreview] = useState<'idle' | 'loading' | 'error' | {name: string; projects: string[]}>('idle');

  async function inspectContent() {
    setPreview('loading');
    try {
      const content = await api<Content>('/content');
      setPreview({name: content.profile.name, projects: byKind(content.entries, 'PROJECT').map(project => project.title)});
    } catch {
      setPreview('error');
    }
  }

  if (!system) return <Page label="Case study" title="Case study unavailable"><Link to="/projects">Browse projects</Link></Page>;

  return <Page label="Interactive case study" title="Kendi.dev" description="How this portfolio turns published database entries into the pages visitors see." className="home-edition">
    <section className="case-block" data-reveal>
      <h2>1. Inspect the live content API</h2>
      <p>Fetch the same public endpoint this page uses. The preview shows the profile name and published project titles from the response.</p>
      <button className="button primary" onClick={inspectContent} disabled={preview === 'loading'}>Fetch public content</button>
      <div aria-live="polite">
        {preview === 'loading' && <p>Fetching public content…</p>}
        {preview === 'error' && <p>The API did not respond. Try again.</p>}
        {typeof preview === 'object' && <pre className="lab-live-result"><code>{JSON.stringify(preview, null, 2)}</code></pre>}
      </div>
    </section>
    <section className="case-block" data-reveal>
      <h2>2. Trace the architecture</h2>
      <SystemTrace system={system}/>
    </section>
    <section className="case-block" data-reveal>
      <h2>3. Explore the running portfolio</h2>
      <p>The frontend renders published entries from the API. The same-origin setup keeps the public interface and its content endpoint together, while the API applies the publication filter before returning records.</p>
      <Link to="/projects">Open the live project gallery ↗</Link>
    </section>
  </Page>;
}
