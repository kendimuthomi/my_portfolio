import { useEffect, useRef, type ReactNode } from 'react';
import Contour from './Contour';

export default function SpatialHero({children}: {children: ReactNode}) {
  const scene = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    let frame = 0;
    let pointer: {x: number; y: number} | undefined;
    function draw() {
      frame = 0;
      if (!motion.matches) return;
      const bounds = element!.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
      const x = pointer ? (pointer.x - bounds.left) / bounds.width - .5 : 0;
      const y = pointer ? (pointer.y - bounds.top) / bounds.height - .5 : 0;
      const scroll = Math.min(1, Math.max(0, -bounds.top / bounds.height));
      element!.style.setProperty('--scene-x', String(x));
      element!.style.setProperty('--scene-y', String(y));
      element!.style.setProperty('--scene-scroll', String(scroll));
    }
    function schedule() {
      if (motion.matches && !frame) frame = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      pointer = {x:event.clientX, y:event.clientY};
      schedule();
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = undefined;
      for (const property of ['--scene-x', '--scene-y', '--scene-scroll']) element!.style.removeProperty(property);
    }
    function leave() {
      pointer = undefined;
      schedule();
    }
    element.addEventListener('pointermove', move, {passive:true});
    element.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', schedule, {passive:true});
    motion.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return <section className="edition-hero spatial-hero" ref={scene}>
    <div className="edition-field" aria-hidden="true"/>
    <div className="spatial-light" aria-hidden="true"/>
    <div className="spatial-plane"><div className="edition-terrain"><Contour/></div></div>
    <div className="spatial-reticle" aria-hidden="true"/>
    {children}
  </section>;
}
