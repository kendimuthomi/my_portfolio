import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import Contour from './Contour';
import { aboutPhotos, defaultJournal, chapters, perspectives, type AboutPhoto } from './aboutContent';
import { assetUrl, type Profile } from './model';
import './about.css';

const chapterInterval = 7000;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function EditorialImage({photo, priority = false, full = false}: {photo: AboutPhoto; priority?: boolean; full?: boolean}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="about-image-fallback" role="img" aria-label={photo.alt}>Photo unavailable</div>;
  return <img src={photo.src} srcSet={full ? undefined : photo.small ? photo.small + ' 720w, ' + photo.src + ' 1440w' : undefined}
    sizes={full ? undefined : '(max-width: 760px) 100vw, 55vw'} alt={photo.alt}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
    decoding="async" onError={() => setFailed(true)}/>;
}

export default function About({profile}: {profile: Profile}) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotionQuery).matches);
  const [hovering, setHovering] = useState(false);
  const [carouselVisible, setCarouselVisible] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const [perspective, setPerspective] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const journal = (profile.photoJournal ?? defaultJournal).flatMap(item => {
    if (item.source === 'media') return [{key:item.id, caption:item.caption, alt:item.alt,
      credit:item.credit, src:assetUrl(item.id), small:'', source:'', license:{name:'',url:''}}];
    const photo = aboutPhotos.find(photo => photo.key === item.key);
    return photo ? [{...photo, caption:item.caption}] : [];
  });
  const current = chapters[chapter];
  function moveChapter(direction: number) {
    setChapter(index => (index + direction + chapters.length) % chapters.length);
  }

  useEffect(() => {
    const panel = carousel.current;
    if (!panel) return;
    const observer = new IntersectionObserver(([entry]) => setCarouselVisible(entry.isIntersecting));
    observer.observe(panel);
    const motion = window.matchMedia(reducedMotionQuery);
    const pauseForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    motion.addEventListener('change', pauseForReducedMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', pauseForReducedMotion);
    };
  }, []);

  const rotating = playing && !hovering && carouselVisible;
  useEffect(() => {
    if (!rotating) return;
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => setChapter((chapter + 1) % chapters.length), chapterInterval);
      }
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [chapter, rotating]);

  useEffect(() => {
    if (viewing !== null && !viewer.current?.open) viewer.current?.showModal();
  }, [viewing]);

  function movePhoto(direction: number) {
    setViewing(index => index === null ? null : (index + direction + journal.length) % journal.length);
  }
  function photoKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return <article className="about-editorial">
    <header className="shell about-opening">
      <div className="about-contours" aria-hidden="true"><Contour/></div>
      <div className="about-opening-copy">
        <p className="eyebrow">{profile.name} · About</p>
        <h1>My journey into technology didn’t begin with code. <em>It began in a classroom.</em></h1>
        <p className="lede">I’m an educator, software developer and technology operations professional. Away from my screen, I farm and crochet.</p>
        <a href="#career-story" className="button secondary">Explore my journey ↓</a>
      </div>
      <figure><EditorialImage photo={aboutPhotos[0]} priority/></figure>
    </header>

    <section className="shell about-section" id="career-story" data-reveal aria-labelledby="career-title" aria-roledescription="carousel"
      onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
      onFocusCapture={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}>
      <h2 id="career-title">The journey so far</h2>
      <button type="button" className="button secondary about-carousel-playback" aria-controls="chapter-panel"
        onClick={() => setPlaying(value => !value)}>{playing ? 'Pause autoplay' : 'Start autoplay'}</button>
      <div className="about-chapters" aria-label="Career chapters">
        {chapters.map((item,index) => <button key={item.title} type="button" aria-pressed={chapter === index} aria-controls="chapter-panel" onClick={() => setChapter(index)}>
          <span aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>{item.title}
        </button>)}
      </div>
      <div className="about-carousel-controls" aria-label="Chapter navigation">
        <button type="button" className="button secondary" aria-controls="chapter-panel" onClick={() => moveChapter(-1)}>← Previous chapter</button>
        <span aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{chapter + 1} / {chapters.length} <span className="about-visually-hidden">{current.title}</span></span>
        <button type="button" className="button secondary" aria-controls="chapter-panel" onClick={() => moveChapter(1)}>Next chapter →</button>
      </div>
      <div id="chapter-panel" className="about-carousel-window" ref={carousel}>
        <div className="about-carousel-track" style={{transform: `translateX(-${chapter * 100}%)`}}>
          {chapters.map((item, index) => (
            <div className="about-chapter" key={item.title} inert={index !== chapter} aria-hidden={index !== chapter}>
              <figure><EditorialImage photo={aboutPhotos[item.photo]}/></figure>
              <div>
                <h3>{item.title}</h3><p>{item.lead}</p>
                <details><summary>Read more</summary><p>{item.detail}</p></details>
                {index === 2 && <p><Link to="/projects">Browse published projects ↗</Link></p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="about-beyond" data-reveal aria-labelledby="beyond-title"><div className="shell about-section">
      <h2 id="beyond-title">Beyond the Code</h2><p className="lede">Not everything I create lives on a screen.</p>
      <div className="about-interests">
        <figure><EditorialImage photo={aboutPhotos[3]}/></figure>
        <div><h3>The farmer</h3><p>Farming brings me back to the basics: pay attention, tend to what’s growing and give it time. I enjoy that rhythm and the chance to work with my hands.</p></div>
        <figure><EditorialImage photo={aboutPhotos[4]}/></figure>
        <div><h3>The maker</h3><p>I crochet because I enjoy watching a piece take shape stitch by stitch. It gives me space to play with colour, texture and pattern.</p></div>
      </div>
    </div></section>

    {!!journal.length && <section className="shell about-section" data-reveal aria-labelledby="journal-title">
      <h2 id="journal-title">Photo journal</h2>
      <div className="about-journal">{journal.map((photo, index) => {
        return <figure key={photo.key}>
          <button type="button" aria-label={'Enlarge image: ' + photo.alt} onClick={event => {trigger.current = event.currentTarget; setViewing(index);}}>
            <EditorialImage photo={photo}/><span aria-hidden="true">↗</span>
          </button>
        </figure>;
      })}</div>
      <dialog ref={viewer} className="about-viewer" aria-label="Photo viewer" onKeyDown={photoKeys} onClose={() => {setViewing(null); trigger.current?.focus();}}>
        {viewing !== null && <><div className="about-viewer-bar"><button className="button secondary" onClick={() => viewer.current?.close()}>Close</button></div>
          <EditorialImage key={viewing} photo={journal[viewing]} priority full/>
          <div className="about-viewer-bar"><button className="button secondary" onClick={() => movePhoto(-1)}>← Previous</button><button className="button secondary" onClick={() => movePhoto(1)}>Next →</button></div>
        </>}
      </dialog>
    </section>}

    <section className="shell about-section" data-reveal aria-labelledby="worlds-title">
      <h2 id="worlds-title">Where my worlds meet</h2>
      <div className="about-worlds">
        <div className="about-nodes" aria-label="Areas of interest">{perspectives.map(([title],index) =>
          <button type="button" key={title} aria-pressed={perspective === index} aria-controls="world-detail" onClick={() => setPerspective(index)}>{title}</button>)}</div>
        <div id="world-detail" className="about-world-detail" aria-live="polite"><h3>{perspectives[perspective][0]}</h3><p>{perspectives[perspective][1]}</p></div>
      </div>
    </section>

    <section className="shell about-section about-closing" data-reveal>
      <p>I build with code, make things with my hands and find joy in growing things. Whether it starts with a line of code, a length of yarn or something planted in the soil, I enjoy seeing what it becomes.</p>
      <Link className="button primary" to="/projects">Explore my work ↗</Link>
    </section>
  </article>;
}
