import { useState, type FormEvent } from 'react';
import { api, errorMessage, type Entry, type Kind, type Media, type Profile } from './model';

export const kinds: Record<Kind,string> = {PROJECT:'Projects',EXPERIENCE:'Experience',EDUCATION:'Education',SKILL:'Skills',RESUME:'Résumés',ARCHITECTURE:'Architecture'};
type FieldType = 'text' | 'long' | 'tags' | 'image' | 'images' | 'pdf' | 'url' | 'json';
interface Spec {key:string; label:string; type?:FieldType; required?:boolean}
const details:Spec = {key:'details',label:'Details',type:'long'};
const summary:Spec = {key:'summary',label:'Summary',type:'long'};
const organisation:Spec = {key:'organisation',label:'Organisation',required:true};
const period:Spec = {key:'period',label:'Period'};
const fields: Record<Kind,Spec[]> = {
  PROJECT: [summary,
    ...[['problem','Problem'],['role','My role and contributions'],['process','Process'],['challenges','Challenges and solutions'],['outcomes','Outcomes'],['lessons','Lessons learned']].map(([key,label]):Spec=>({key,label,type:'long'})),
    {key:'stack',label:'Technologies (one per line)',type:'tags'}, {key:'github',label:'Source URL',type:'url'}, {key:'demo',label:'Live demo URL',type:'url'},
    {key:'screenshots',label:'Screenshots',type:'images'}, {key:'diagramId',label:'Architecture diagram',type:'image'},
  ],
  EXPERIENCE: [organisation,{...period,required:true},details],
  EDUCATION: [organisation,period,details],
  SKILL: [{key:'group',label:'Group',required:true},details],
  RESUME: [summary,{key:'fileId',label:'Résumé PDF',type:'pdf',required:true}],
  ARCHITECTURE: [summary,{key:'nodes',label:'Components (JSON)',type:'json',required:true},{key:'edges',label:'Connections (JSON)',type:'json',required:true}],
};

const profileFields:Spec[] = [
  ...[['name','Name'],['title','Professional title'],['location','Location'],['availability','Availability'],['email','Contact email']].map(([key,label])=>({key,label,required:true})),
  {key:'github',label:'GitHub URL',type:'url',required:true}, {key:'linkedin',label:'LinkedIn URL',type:'url',required:true},
  {key:'intro',label:'Home introduction',type:'long'}, {key:'bio',label:'About biography',type:'long'}, {key:'personal',label:'Personal note',type:'long'},
  {key:'caterpillarId',label:'Caterpillar photograph',type:'image'}, {key:'kitengeId',label:'Kitenge reference photograph',type:'image'},
];
function Values({specs,values,media}: {specs:Spec[]; values:Record<string,unknown>; media:Media[]}) {
  return <>{specs.map(({key,label,type,required}) => {
    const value = values[key];
    const assets = type === 'pdf' ? media.filter(item=>item.mime==='application/pdf') : media.filter(item=>item.mime.startsWith('image/'));
    if (type === 'images') return <fieldset className="asset-picker" key={key}><legend>{label}</legend>
      {assets.length ? assets.map(item=><label className="check" key={item.id}><input type="checkbox" name={key} value={item.id} defaultChecked={Array.isArray(value) && value.includes(item.id)}/>{item.name}</label>) : <p>Upload images in the Media tab.</p>}
    </fieldset>;
    if (type === 'image' || type === 'pdf') return <label className="field" key={key}>{label}<select name={key} required={required} defaultValue={String(value ?? '')}><option value="">Choose from media</option>{assets.map(item=><option value={item.id} key={item.id}>{item.name}</option>)}</select></label>;
    if (type === 'long' || type === 'tags' || type === 'json') return <label className="field" key={key}>{label}<textarea name={key} rows={type==='json' ? 7 : 3} required={required} maxLength={type==='json' ? 30000 : 6000}
      defaultValue={type==='json' ? JSON.stringify(value ?? [],null,2) : Array.isArray(value) ? value.join('\n') : String(value ?? '')}/></label>;
    return <label className="field" key={key}>{label}<input name={key} type={type==='url' ? 'url' : key==='email' ? 'email' : 'text'} defaultValue={String(value ?? '')} maxLength={200} required={required}/></label>;
  })}</>;
}
function readValues(form:FormData,specs:Spec[], profile = false) {
  return Object.fromEntries(specs.map(({key,type,label})=>{
    const raw = String(form.get(key) ?? '').trim();
    if (type==='json') {
      try {return [key,JSON.parse(raw)];}
      catch {throw new Error(label + ' must contain valid JSON.');}
    }
    if (type==='images') return [key,form.getAll(key)];
    if (type==='tags') return [key,raw.split('\n').map(item=>item.trim()).filter(Boolean)];
    if (type==='image' && !raw) return [key,profile ? null : undefined];
    if (type==='url' && !raw) return [key,undefined];
    return [key,raw];
  }));
}
function useSave(onSaved:()=>Promise<void>) {
  const [state,setState] = useState({busy:false,error:'',saved:false});
  async function save(event:FormEvent<HTMLFormElement>, send:(form:FormData)=>Promise<unknown>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState({busy:true,error:'',saved:false});
    try {await send(form); await onSaved(); setState({busy:false,error:'',saved:true});}
    catch (err) {setState({busy:false,error:errorMessage(err),saved:false});}
  }
  return {state,save};
}
function SaveControls({state,label}: {state:{busy:boolean;error:string;saved:boolean};label:string}) {
  return <><button className="button primary" disabled={state.busy}>{state.busy ? 'Saving…' : label}</button>{state.error && <p className="error" role="alert">{state.error}</p>}{state.saved && <p role="status">Saved.</p>}</>;
}
export function EntryEditor({entry,kind,media,onSaved}: {entry?:Entry;kind:Kind;media:Media[];onSaved:()=>Promise<void>}) {
  const {state,save} = useSave(onSaved);
  const defaults = kind==='ARCHITECTURE' ? {nodes:[{label:'Browser',category:'Frontend',detail:'Describe its role.'}],edges:[]} : {};
  const [title,setTitle] = useState(entry?.title || '');
  const [slug,setSlug] = useState(entry?.slug || '');
  const [slugTouched,setSlugTouched] = useState(Boolean(entry));
  return <form className="panel form" onSubmit={event=>save(event,form=>api('/admin/entries'+(entry ? '/'+entry.id : ''),entry ? 'PUT' : 'POST',{
    kind,title,slug,published:form.has('published'),position:Number(form.get('position')),data:readValues(form,fields[kind]),
  }))}>
    <h2>{entry ? 'Edit entry' : 'New entry'}</h2>
    <label className="field">Title<input value={title} required maxLength={200} onChange={event=>{
      setTitle(event.target.value);
      if (!slugTouched) setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,90));
    }}/></label>
    <label className="field">URL slug<input value={slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={90} onChange={event=>{setSlugTouched(true);setSlug(event.target.value);}}/></label>
    <label className="field">Display order<input name="position" type="number" min="0" max="9999" required defaultValue={entry?.position ?? 0}/></label>
    <label className="check"><input name="published" type="checkbox" defaultChecked={entry?.published || false}/> Published</label>
    {kind==='ARCHITECTURE' && <p className="muted">Components use label, category and detail. Connections use zero-based from and to positions plus a label.</p>}
    <Values specs={fields[kind]} values={(entry?.data ?? defaults) as Record<string,unknown>} media={media}/>
    <SaveControls state={state} label="Save entry"/>
  </form>;
}
export function ProfileEditor({profile,media,onSaved}: {profile:Profile;media:Media[];onSaved:()=>Promise<void>}) {
  const {state,save} = useSave(onSaved);
  return <form className="panel form" onSubmit={event=>save(event,form=>api('/admin/profile','PUT',readValues(form,profileFields,true)))}>
    <h2>Site profile</h2><Values specs={profileFields} values={{...profile}} media={media}/><SaveControls state={state} label="Save profile"/>
  </form>;
}
