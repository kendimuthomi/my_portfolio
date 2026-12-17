import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hashPassword, verifyPassword, newToken, digest } from '../server/security.mjs';
import { initialEntries, parseEntry, fallbackProfile, profileSchema } from '../server/content.mjs';
import { answerQuestion } from '../server/assistant.mjs';
import { createApp } from '../server/app.mjs';

test('salted credentials verify and opaque tokens can be digested', async () => {
  const password = 'test password, long enough';
  const hash = await hashPassword(password);
  assert.notEqual(hash, await hashPassword(password));
  assert.equal(await verifyPassword(password, hash), true);
  assert.equal(await verifyPassword('wrong', hash), false);
  assert.equal(await verifyPassword(password, undefined), false);
  assert.match(newToken(), /^[A-Za-z0-9_-]{43}$/);
  assert.match(digest(newToken()), /^[a-f0-9]{64}$/);
});

test('initial content validates and the three unconfirmed projects are private', () => {
  assert.deepEqual(profileSchema.parse(fallbackProfile), fallbackProfile);
  assert.equal(initialEntries.filter(item=>item.kind==='PROJECT' && !item.published).length,3);
  const project = initialEntries.find(item=>item.kind==='PROJECT');
  assert.throws(()=>parseEntry({...project,data:{github:'javascript:alert(1)'}}));
  const system = initialEntries.find(item=>item.kind==='ARCHITECTURE');
  assert.throws(()=>parseEntry({...system,data:{...system.data,edges:[{from:0,to:50,label:'test'}]}}));
});

test('the assistant answers from provided content and provides a fallback', () => {
  const published = initialEntries.filter(item=>item.published);
  assert.equal(answerQuestion('What is your availability?',fallbackProfile,published).answer,fallbackProfile.availability);
  assert.equal(answerQuestion('What is your salary?',fallbackProfile,published).sources[0].path,'/contact');
  assert.equal(answerQuestion('Tell me about the healthcare platform',fallbackProfile,published).sources[0].path,'/contact');
});

test('HTTP rejects unauthenticated dashboard reads, cross-origin writes and invalid enquiries', async t => {
  const server = createApp({}).listen(0,'127.0.0.1');
  t.after(()=>server.close());
  await new Promise(resolve=>server.once('listening',resolve));
  const url = 'http://127.0.0.1:'+server.address().port;
  const send = origin => fetch(url+'/api/contact',{method:'POST',headers:{origin,'content-type':'application/json'},body:'{}'});
  assert.equal((await fetch(url+'/api/admin/dashboard')).status,401);
  assert.equal((await send('https://example.org')).status,403);
  assert.equal((await send('http://localhost:5173')).status,422);
  assert.equal((await fetch(url+'/api/assistant',{method:'POST',headers:{origin:'http://localhost:5173'}})).status,404);
});
