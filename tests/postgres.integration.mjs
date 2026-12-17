import assert from 'node:assert/strict';
import { test } from 'node:test';
import { randomUUID } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { createApp } from '../server/app.mjs';
import { hashPassword } from '../server/security.mjs';

test('PostgreSQL supports publishing, asset permissions, enquiry review and analytics', async t => {
  const url = process.env.TEST_DATABASE_URL;
  assert.ok(url,'Set TEST_DATABASE_URL to a dedicated migrated test database.');
  const db = new PrismaClient({datasourceUrl:url});
  const origin = 'http://localhost:5173';
  const suffix = randomUUID();
  const password = 'local integration password';
  const email = suffix+'@example.test';
  const projectSlug = 'test-'+suffix;
  const resumeSlug = 'resume-'+suffix;
  const mediaIds = [];
  const server = createApp(db,{origin,assistant:true}).listen(0,'127.0.0.1');
  t.after(async ()=>{
    server.close();
    try {
      await db.entry.deleteMany({where:{slug:{in:[projectSlug,resumeSlug]}}});
      await db.media.deleteMany({where:{id:{in:mediaIds}}});
      await db.enquiry.deleteMany({where:{email}});
      await db.pageView.deleteMany({where:{path:'/projects/'+projectSlug}});
      await db.admin.deleteMany({where:{email}});
    } finally {await db.$disconnect();}
  });
  await new Promise(resolve=>server.once('listening',resolve));
  const base = 'http://127.0.0.1:'+server.address().port+'/api';
  let cookie;
  function request(path,method='GET',body) {
    const headers = {origin};
    if (cookie) headers.cookie=cookie;
    if (body && !(body instanceof FormData)) headers['content-type']='application/json';
    return fetch(base+path,{method,headers,body:body instanceof FormData ? body : body ? JSON.stringify(body) : undefined});
  }
  await db.admin.create({data:{email,passwordHash:await hashPassword(password)}});
  const login = await request('/admin/login','POST',{email,password});
  assert.equal(login.status,200,await login.clone().text());
  assert.match(login.headers.get('set-cookie'),/HttpOnly.*SameSite=Strict/);
  cookie = login.headers.get('set-cookie').split(';')[0];

  async function upload(bytes,name,alt='') {
    const form = new FormData();
    form.set('file',new Blob([bytes]),name);form.set('alt',alt);
    const result = await request('/admin/media','POST',form);
    assert.equal(result.status,201,await result.clone().text());
    const {id} = await result.json();
    mediaIds.push(id);
    return id;
  }
  const screenshot = await upload(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jS1cAAAAASUVORK5CYII=','base64'),'test.png','A one-pixel test image');
  const pdf = await upload(Buffer.from('%PDF-1.7\n% test PDF signature\n%%EOF\n'),'test.pdf');
  const project = {kind:'PROJECT',slug:projectSlug,title:'Integration project',published:false,position:0,data:{screenshots:[screenshot]}};
  const draft = await request('/admin/entries','POST',project);
  assert.equal(draft.status,201,await draft.clone().text());
  const {id} = await draft.json();
  assert.equal((await request('/media/'+screenshot)).status,404);
  assert.equal((await request('/admin/media/'+screenshot)).status,200);
  assert.equal((await request('/admin/entries/'+id,'PUT',{...project,published:true})).status,200);
  assert.equal((await request('/media/'+screenshot)).status,200);
  assert.equal((await request('/media/'+screenshot+'/info')).status,200);
  assert.equal((await request('/admin/media/'+screenshot,'DELETE')).status,409);
  const publicData = await (await request('/content')).json();
  assert.ok(publicData.entries.some(item=>item.id===id));
  assert.ok(publicData.entries.every(item=>item.published));
  assert.equal((await request('/views','POST',{path:'/projects/'+projectSlug})).status,204);
  const resume = await request('/admin/entries','POST',{kind:'RESUME',slug:resumeSlug,title:'Integration résumé',published:true,position:0,data:{fileId:pdf}});
  assert.equal(resume.status,201);
  assert.match((await request('/media/'+pdf)).headers.get('content-disposition'),/^attachment/);
  const message = {name:'Integration sender',email,subject:'Test enquiry',message:'This is a test of enquiry persistence.'};
  assert.equal((await request('/contact','POST',{...message,website:'spam'})).status,202);
  assert.equal((await request('/contact','POST',message)).status,202);
  const dashboard = await (await request('/admin/dashboard')).json();
  const enquiries = dashboard.enquiries.filter(item=>item.email===email);
  assert.equal(enquiries.length,1);
  assert.ok(dashboard.analytics.some(item=>item.path==='/projects/'+projectSlug && item.count===1));
  assert.equal((await request('/admin/enquiries/'+enquiries[0].id,'PATCH',{read:true})).status,200);
  assert.equal((await request('/admin/entries/'+id,'PUT',project)).status,200);
  assert.equal((await request('/media/'+screenshot)).status,404);
  assert.equal((await request('/admin/entries/'+id,'DELETE')).status,204);
  assert.equal((await request('/admin/media/'+screenshot,'DELETE')).status,204);
  assert.equal((await request('/admin/logout','POST')).status,204);
  assert.equal((await request('/admin/dashboard')).status,401);
});
