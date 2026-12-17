// Retrieval-only answers keep every claim tied to published portfolio content.
export function answerQuestion(question, profile, entries) {
  const terms = new Set(question.toLowerCase().match(/[a-z0-9]+/g));
  if (['available','availability','hire','hiring','contact'].some(term=>terms.has(term))) {
    return {answer:profile.availability,sources:[{label:'Contact',path:'/contact'}]};
  }
  const projects = entries.filter(entry=>entry.kind==='PROJECT');
  if (terms.has('skills') || terms.has('technologies')) {
    const skills = entries.filter(entry=>entry.kind==='SKILL').map(entry=>entry.title);
    if (skills.length) return {answer:skills.join(', '),sources:[{label:'Experience and skills',path:'/experience'}]};
  }
  if (terms.has('education') || terms.has('experience')) {
    const kind = terms.has('education') ? 'EDUCATION' : 'EXPERIENCE';
    const items = entries.filter(entry=>entry.kind===kind);
    if (items.length) return {answer:items.map(entry=>entry.title + ' · ' + entry.data.organisation).join('\n'),sources:[{label:'Experience and education',path:'/experience'}]};
  }
  const project = projects.find(entry=>entry.title.toLowerCase().split(/\W+/).some(term=>term.length>4 && terms.has(term)));
  if (project) return {answer:project.data.summary || project.title,sources:[{label:project.title,path:'/projects/'+project.slug}]};
  if (terms.has('projects') && projects.length) return {answer:projects.map(entry=>entry.title).join(', '),sources:[{label:'Projects',path:'/projects'}]};
  return {answer:'I couldn’t find a published answer. You can ask Jackline directly.',sources:[{label:'Contact',path:'/contact'}]};
}
