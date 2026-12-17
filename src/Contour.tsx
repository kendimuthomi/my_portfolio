const outline = Array.from({length:90}, (_, i) => {
  const a = i / 90 * Math.PI * 2;
  const r = 1 + .14 * Math.sin(a * 3 + .4) + .09 * Math.cos(a * 5 - 1.5) + .05 * Math.sin(a * 9);
  return [r * Math.cos(a), r * Math.sin(a)];
});

export default function Contour() {
  return <figure className="contour">
    <svg viewBox="0 0 520 540" role="img" aria-label="An abstract contour study inspired by Mount Kenya">
      <defs>
        <radialGradient id="terrain-glow"><stop stopColor="#c67c52" stopOpacity=".24"/><stop offset="1" stopColor="#654677" stopOpacity="0"/></radialGradient>
        <linearGradient id="terrain-line" x2=".8" y2="1"><stop stopColor="#edb384"/><stop offset=".55" stopColor="#ad725b"/><stop offset="1" stopColor="#675d8c"/></linearGradient>
        <pattern id="map-grid" width="39" height="39" patternUnits="userSpaceOnUse"><path d="M39 0H0V39" fill="none" stroke="#887993" strokeOpacity=".24"/></pattern>
      </defs>
      <rect x="18" y="25" width="484" height="490" fill="url(#map-grid)"/>
      <ellipse cx="276" cy="265" rx="241" ry="239" fill="url(#terrain-glow)"/>
      <path d="M18 270H502M260 25V515" stroke="#d7ad91" opacity=".22" strokeDasharray="4 7"/>
      <g className="terrain-lines" fill="none" stroke="url(#terrain-line)">
        {Array.from({length:29}, (_, i) => {
          const scale = 13 + i * 6.8;
          const d = outline.map(([x,y], j) => (j === 0 ? 'M' : 'L') + (264 + x * scale + i * .66).toFixed(1) + ' ' + (250 + y * scale * 1.12 - i * .39).toFixed(1)).join(' ') + 'Z';
          return <path key={i} d={d} opacity={.95 - i * .018} strokeWidth={i % 5 === 0 ? 1.35 : .76}/>;
        })}
      </g>
      <g fill="none" stroke="#ebba94">
        <circle cx="264" cy="250" r="7"/><circle cx="264" cy="250" r="2" fill="#ebba94"/>
        <path d="M269 245l38-42h74M22 44V25h19m442 0h19v19M22 495v20h19m442 0h19v-20"/>
        <path d="M458 87l7-18 7 18-7-5z" fill="#ebba94"/>
      </g>
      <g className="map-label" fill="#d3ab92">
        <text x="311" y="193">BATIAN</text><text x="311" y="221">5,199 M</text>
        <text x="461" y="61">N</text><text x="33" y="497">00°09′ S</text>
        <text x="420" y="497">37°18′ E</text>
      </g>
    </svg>
    <figcaption><span><i/> MOUNT KENYA</span><span>CONTOUR STUDY</span></figcaption>
  </figure>;
}
