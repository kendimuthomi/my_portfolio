import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from './model';

interface Reply {answer:string; sources:{label:string; path:string}[]}
export default function Assistant() {
  const [open,setOpen] = useState(false);
  const [reply,setReply] = useState<Reply>();
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  async function ask(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = new FormData(event.currentTarget).get('question');
    setBusy(true);setError('');setReply(undefined);
    try {setReply(await api<Reply>('/assistant','POST',{question}));}
    catch (error) {setError(errorMessage(error));}
    finally {setBusy(false);}
  }
  return <aside className="assistant" aria-label="Portfolio assistant">
    {open && <form className="panel form" onSubmit={ask}>
      <label className="field">Ask about the portfolio<input name="question" required minLength={2} maxLength={400} placeholder="What are Jackline’s skills?"/></label>
      <button className="button primary" disabled={busy}>{busy ? 'Looking up…' : 'Ask'}</button>
      {error && <p role="alert">{error}</p>}
      {reply && <div role="status"><p>{reply.answer}</p>{reply.sources.map(source=><Link key={source.path} to={source.path}>{source.label} ↗</Link>)}</div>}
    </form>}
    <button className="button primary" aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? 'Close assistant' : 'Ask about my work'}</button>
  </aside>;
}
