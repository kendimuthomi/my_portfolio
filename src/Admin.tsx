import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage, type Entry, type Enquiry, type Kind, type Media, type Profile } from './model';
import { EntryEditor, ProfileEditor, kinds } from './AdminEditor';
import TextileBand from './TextileBand';
import PhotoJournalEditor from './PhotoJournalEditor';

type Tab = Kind | 'PROFILE' | 'JOURNAL' | 'MEDIA' | 'ENQUIRIES' | 'ANALYTICS';
interface Dashboard {profile:Profile; entries:Entry[]; media:Media[]; enquiries:Enquiry[]; analytics:{path:string;count:number}[]}
const tabs:Record<Tab,string> = {...kinds,PROFILE:'Site profile',JOURNAL:'Photo Journal',MEDIA:'Media',ENQUIRIES:'Enquiries',ANALYTICS:'Analytics'};
const date = (value:string) => new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));
export default function Admin() {
  const [email,setEmail] = useState<string|null>();
  const [data,setData] = useState<Dashboard>();
  const [tab,setTab] = useState<Tab>('PROJECT');
  const [selected,setSelected] = useState<string|null>();
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  async function refresh() {
    try {setData(await api<Dashboard>('/admin/dashboard'));}
    catch (error) {
      if ((error as {status?:number}).status===401) {setEmail(null);setData(undefined);}
      throw error;
    }
  }
  useEffect(()=>{
    api<{email:string}>('/admin/session').then(user=>setEmail(user.email)).catch(error=>{
      if (error.status!==401) setError(errorMessage(error));
      setEmail(null);
    });
  },[]);
  useEffect(()=>{
    if (email) refresh().catch(error=>setError(errorMessage(error)));
  },[email]);
  async function run(action:()=>Promise<void>) {
    setError('');setBusy(true);
    try {await action();}
    catch (error) {setError(errorMessage(error));}
    finally {setBusy(false);}
  }
  function login(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void run(async ()=>setEmail((await api<{email:string}>('/admin/login','POST',Object.fromEntries(form))).email));
  }
  const entry = data?.entries.find(item=>item.id===selected);
  return <main className="shell page admin">
    <div className="section-head"><Link className="brand" to="/">Kendi<span>.dev</span></Link>{email && <button className="button secondary" disabled={busy} onClick={()=>run(async ()=>{await api('/admin/logout','POST');setEmail(null);setData(undefined);})}>Sign out</button>}</div>
    <TextileBand/>
    <p className="eyebrow">Content management</p><h1>{email ? 'Dashboard' : 'Admin sign-in'}</h1>
    {error && <p className="error" role="alert">{error}</p>}
    {email === undefined && <p role="status">Checking session…</p>}
    {email === null && <form className="panel form login" onSubmit={login}>
      <label className="field">Email<input name="email" autoComplete="username" type="email" required/></label>
      <label className="field">Password<input name="password" autoComplete="current-password" type="password" maxLength={128} required/></label>
      <button className="button primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>}
    {email && !data && <button className="button secondary" disabled={busy} onClick={()=>run(refresh)}>Reload dashboard</button>}
    {email && data && <>
      <nav className="admin-tabs" aria-label="Dashboard sections">{Object.entries(tabs).map(([key,label])=><button key={key} className="button secondary" aria-pressed={tab===key} onClick={()=>{setTab(key as Tab);setSelected(undefined);setError('');}}>{label}</button>)}</nav>
      <div className="admin-section" key={tab}>
      {tab in kinds && <div className="admin-grid">
        <div className="panel"><div className="section-head"><h2>{tabs[tab]}</h2><button className="button secondary" onClick={()=>setSelected(null)}>Add</button></div>
          {data.entries.filter(item=>item.kind===tab).map(item=><div className="admin-row" key={item.id}>
            <button className="row-button" aria-pressed={selected===item.id} onClick={()=>setSelected(item.id)}>{item.title}<small>{item.published ? 'Published' : 'Draft'}</small></button>
            <button className="button secondary" disabled={busy} onClick={()=>{if (confirm('Delete '+item.title+'?')) void run(async ()=>{await api('/admin/entries/'+item.id,'DELETE');if (selected===item.id) setSelected(undefined);await refresh();});}}>Delete</button>
          </div>)}
        </div>
        {selected!==undefined && <EntryEditor key={selected || 'new-'+tab} entry={entry} kind={tab as Kind} media={data.media} onSaved={async()=>{await refresh();if (!entry) setSelected(undefined);}}/>}
      </div>}
      {tab==='PROFILE' && <ProfileEditor profile={data.profile} media={data.media} onSaved={refresh}/>}
      {tab==='JOURNAL' && <PhotoJournalEditor initial={data.profile.photoJournal} media={data.media} onSaved={refresh}/>}
      {tab==='MEDIA' && <div className="admin-grid"><form className="panel form" onSubmit={event=>{
        event.preventDefault();const element=event.currentTarget;const form=new FormData(element);
        void run(async()=>{await api('/admin/media','POST',form);element.reset();await refresh();});
      }}>
        <h2>Upload media</h2><label className="field">File (8 MB maximum)<input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,application/pdf" required/></label>
        <label className="field">Alternative text (required for images)<input name="alt" maxLength={200}/></label>
        <button className="button primary" disabled={busy}>Upload file</button>
      </form><div className="panel"><h2>Media library</h2>{data.media.map(item=><div className="admin-row" key={item.id}><a href={'/api/admin/media/'+item.id} target="_blank" rel="noreferrer">{item.name}</a><button className="button secondary" disabled={busy} onClick={()=>{if (confirm('Delete '+item.name+'?')) void run(async()=>{await api('/admin/media/'+item.id,'DELETE');await refresh();});}}>Delete</button></div>)}</div></div>}
      {tab==='ENQUIRIES' && <div className="gallery">{data.enquiries.length ? data.enquiries.map(item=><article className="panel" key={item.id}>
        <p className="eyebrow">{item.read ? 'Read' : 'Unread'} · {date(item.createdAt)}</p><h2>{item.subject}</h2>
        <a href={'mailto:'+item.email}>{item.name} · {item.email}</a><p className="preserve">{item.message}</p>
        <div className="actions"><button className="button secondary" disabled={busy} onClick={()=>run(async()=>{await api('/admin/enquiries/'+item.id,'PATCH',{read:!item.read});await refresh();})}>Mark {item.read ? 'unread' : 'read'}</button>
        <button className="button secondary" disabled={busy} onClick={()=>{if (confirm('Delete this enquiry?')) void run(async()=>{await api('/admin/enquiries/'+item.id,'DELETE');await refresh();});}}>Delete</button></div>
      </article>) : <p>No enquiries yet.</p>}</div>}
      {tab==='ANALYTICS' && <div className="panel"><h2>Page views over the last 30 days</h2><p>Counts are grouped by path. Each visit or reload can add a view.</p>{data.analytics.length ? <table><thead><tr><th scope="col">Path</th><th scope="col">Views</th></tr></thead><tbody>{data.analytics.map(item=><tr key={item.path}><th scope="row">{item.path}</th><td>{item.count}</td></tr>)}</tbody></table> : <p>No views recorded yet.</p>}</div>}
      </div>
    </>}
  </main>;
}
