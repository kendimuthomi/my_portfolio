import { useState, type FormEvent } from 'react';
import { aboutPhotos, defaultJournal } from './aboutContent';
import { api, errorMessage, type JournalPhoto, type Media } from './model';

const photoKey = (photo: JournalPhoto) => photo.source === 'bundled' ? photo.key : photo.id;

export default function PhotoJournalEditor({initial,media,onSaved}: {
  initial?: JournalPhoto[]; media: Media[]; onSaved: () => Promise<void>;
}) {
  const [photos,setPhotos] = useState<JournalPhoto[]>(initial ?? defaultJournal);
  const [choice,setChoice] = useState('');
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const options: JournalPhoto[] = [...defaultJournal,...media.filter(item=>item.mime.startsWith('image/')).map(item=>({
    source:'media' as const,id:item.id,caption:item.alt,alt:item.alt,credit:'',
  }))];
  const available = options.filter(option=>!photos.some(photo=>photoKey(photo)===photoKey(option)));

  function name(photo: JournalPhoto) {
    return photo.source === 'bundled'
      ? aboutPhotos.find(item=>item.key===photo.key)?.caption ?? photo.key
      : media.find(item=>item.id===photo.id)?.name ?? photo.id;
  }
  function update(index:number, fields: {caption?:string;alt?:string;credit?:string}) {
    setPhotos(previous=>previous.map((item,i)=>i===index ? {...item,...fields} : item));
  }
  function move(index:number,direction:number) {
    const ordered = [...photos];
    const [photo] = ordered.splice(index,1);
    ordered.splice(index+direction,0,photo);
    setPhotos(ordered);
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);setError('');setMessage('');
    try {
      await api('/admin/photo-journal','PUT',{photoJournal:photos});
      await onSaved();
      setMessage('Photo journal saved.');
    } catch (error) {setError(errorMessage(error));}
    finally {setBusy(false);}
  }
  return <form className="panel form" onSubmit={save}>
    <h2>Photo Journal</h2>
    <p>Manage photos and captions on About. Add custom images from the Media tab.</p>
    <fieldset className="asset-picker form" disabled={busy}>
      <legend>Journal photos</legend>
      {photos.map((photo,index)=><fieldset className="asset-picker form" key={photoKey(photo)}>
        <legend>{name(photo)}</legend>
        <label className="field">Caption<input value={photo.caption} onChange={event=>update(index,{caption:event.target.value})} maxLength={200} required/></label>
        {photo.source==='media' && <>
          <label className="field">Alternative text<input value={photo.alt} onChange={event=>update(index,{alt:event.target.value})} maxLength={200} required/></label>
          <label className="field">Photo credit<input value={photo.credit} onChange={event=>update(index,{credit:event.target.value})} maxLength={200}/></label>
        </>}
        <div className="actions">
          <button type="button" className="button secondary" disabled={index===0} aria-label={'Move up: '+name(photo)} onClick={()=>move(index,-1)}>Move up</button>
          <button type="button" className="button secondary" disabled={index===photos.length-1} aria-label={'Move down: '+name(photo)} onClick={()=>move(index,1)}>Move down</button>
          <button type="button" className="button secondary" aria-label={'Remove: '+name(photo)} onClick={()=>setPhotos(photos.filter((_,i)=>i!==index))}>Remove</button>
        </div>
      </fieldset>)}
      <label className="field">Add photo<select value={choice} onChange={event=>setChoice(event.target.value)}>
        <option value="">Choose a photo</option>
        {available.map(photo=><option key={photoKey(photo)} value={photoKey(photo)}>{name(photo)}</option>)}
      </select></label>
      <button type="button" className="button secondary" disabled={!choice || photos.length>=24} onClick={()=>{
        const photo=available.find(item=>photoKey(item)===choice);
        if (photo) setPhotos([...photos,photo]);
        setChoice('');
      }}>Add photo</button>
      <button type="button" className="button secondary" onClick={()=>{setPhotos(defaultJournal);setChoice('');setMessage('Defaults loaded. Save to publish them.');}}>Restore defaults</button>
    </fieldset>
    <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save photo journal'}</button>
    {message && <p role="status">{message}</p>}
    {error && <p className="error" role="alert">{error}</p>}
  </form>;
}
