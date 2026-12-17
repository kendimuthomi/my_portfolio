import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import { z } from 'zod';
import { resolve } from 'node:path';
import { contactSchema, fallbackProfile, journalSchema, parseEntry, profileSchema, references } from './content.mjs';
import { cookieName, cookieOptions, digest, newToken, sessionToken, verifyPassword } from './security.mjs';

const ttl = 8 * 60 * 60 * 1000;
const failure = (status, message) => Object.assign(new Error(message), {status});
const validId = value => z.uuid().parse(value);
const limit = (max, windowMs) => rateLimit({
  limit: max, windowMs, standardHeaders: 'draft-7', legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({error:'Too many requests. Please try again later.'}),
});
const upload = multer({storage:multer.memoryStorage(), limits:{fileSize:8 * 1024 * 1024, files:1, fields:1, fieldSize:200}});

export function createApp(db, {origin = 'http://localhost:5173', serveWeb = false, assistant = false, trustProxy = 0} = {}) {
  const app = express();
  app.set('trust proxy', trustProxy);
  app.use(helmet({
    contentSecurityPolicy: { directives: {
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      upgradeInsecureRequests: serveWeb ? [] : null,
    } },
  }));
  app.use('/api', express.json({limit:'128kb'}), (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (!['GET','HEAD','OPTIONS'].includes(req.method) && req.get('origin') !== origin) {
      return next(failure(403, 'Request origin is not allowed.'));
    }
    next();
  });

  const publicEntries = () => db.entry.findMany({where:{published:true}, orderBy:[{position:'asc'},{title:'asc'}]});
  const profile = async () => (await db.profile.findUnique({where:{id:1}}))?.data || fallbackProfile;
  const journalIds = site => (site?.photoJournal ?? []).filter(item => item.source === 'media').map(item => item.id);
  app.get('/api/content', async (_req, res) => {
    const [site, entries] = await Promise.all([profile(), publicEntries()]);
    res.json({profile:site, entries, assistant});
  });

  app.post('/api/contact', limit(5, 15 * 60 * 1000), async (req, res) => {
    const {website, ...message} = contactSchema.parse(req.body);
    if (!website) await db.enquiry.create({data:message});
    res.status(202).json({ok:true});
  });

  app.post('/api/views', limit(60, 60 * 1000), async (req, res) => {
    const path = z.string().max(110).parse(req.body?.path);
    const fixed = ['/', '/about', '/projects', '/architecture', '/experience', '/resume', '/contact', '/writings', '/git-github-guide', '/api-guide'];
    if (!fixed.includes(path)) {
      const slug = /^\/projects\/([a-z0-9-]+)$/.exec(path)?.[1];
      if (!slug || !await db.entry.findFirst({where:{kind:'PROJECT',slug,published:true},select:{id:true}})) return res.sendStatus(204);
    }
    const day = new Date(new Date().toISOString().slice(0,10));
    await db.pageView.upsert({where:{day_path:{day,path}},create:{day,path},update:{count:{increment:1}}});
    res.sendStatus(204);
  });

  if (assistant) app.post('/api/assistant', limit(10, 60 * 1000), async (req, res) => {
    const question = z.string().trim().min(2).max(400).parse(req.body?.question);
    const [site, entries] = await Promise.all([profile(), publicEntries()]);
    const {answer, sources} = (await import('./assistant.mjs')).answerQuestion(question, site, entries);
    res.json({answer,sources});
  });

  async function session(req) {
    const token = sessionToken(req);
    if (!token) return null;
    const row = await db.session.findUnique({where:{tokenHash:digest(token)},include:{admin:{select:{id:true,email:true}}}});
    return row && row.expiresAt > new Date() ? row : null;
  }

  function sendMedia(res, media) {
    if (!media) throw failure(404, 'Media not found.');
    const safeName = media.name.replace(/[^a-zA-Z0-9._-]/g, '_') || 'file';
    res.type(media.mime).set('Content-Security-Policy', "default-src 'none'; sandbox");
    if (media.mime === 'application/pdf') res.attachment(safeName).type(media.mime);
    res.send(Buffer.from(media.bytes));
  }
  async function publicMediaId(req) {
    const id = validId(req.params.id);
    const [site, entries] = await Promise.all([profile(), publicEntries()]);
    const exposed = [site.caterpillarId, site.kitengeId].includes(id)
      || journalIds(site).includes(id)
      || entries.some(entry => references(entry).some(([key]) => key === id));
    if (!exposed) throw failure(404, 'Media not found.');
    return id;
  }
  app.get('/api/media/:id', async (req, res) => {
    sendMedia(res, await db.media.findUnique({where:{id:await publicMediaId(req)}}));
  });
  app.get('/api/media/:id/info', async (req, res) => {
    const media = await db.media.findUnique({where:{id:await publicMediaId(req)},select:{alt:true}});
    if (!media) throw failure(404, 'Media not found.');
    res.json(media);
  });

  const admin = express.Router();
  app.use('/api/admin', admin);
  admin.post('/login', limit(8, 15 * 60 * 1000), async (req, res) => {
    const {email, password} = z.object({email:z.email().max(254),password:z.string().min(1).max(128)}).parse(req.body);
    const user = await db.admin.findUnique({where:{email:email.toLowerCase()}});
    if (!await verifyPassword(password, user?.passwordHash)) throw failure(401, 'Email or password is incorrect.');
    const token = newToken();
    const oldToken = sessionToken(req);
    const now = new Date();
    await db.$transaction([
      db.session.deleteMany({where:{OR:[{expiresAt:{lte:now}}, ...(oldToken ? [{tokenHash:digest(oldToken)}] : [])]}}),
      db.session.create({data:{tokenHash:digest(token),expiresAt:new Date(now.getTime()+ttl),adminId:user.id}}),
    ]);
    res.cookie(cookieName, token, {...cookieOptions,maxAge:ttl}).json({email:user.email});
  });

  admin.use(async (req, res, next) => {
    const row = await session(req);
    if (!row) throw failure(401, 'Sign in to continue.');
    res.locals.session = row;
    next();
  });
  admin.get('/session', (_req,res) => res.json({email:res.locals.session.admin.email}));
  admin.post('/logout', async (_req,res) => {
    await db.session.deleteMany({where:{tokenHash:res.locals.session.tokenHash}});
    res.clearCookie(cookieName,cookieOptions).sendStatus(204);
  });

  const mediaMeta = {id:true, name:true, mime:true, alt:true, createdAt:true};
  admin.get('/dashboard', async (_req,res) => {
    const since = new Date();
    since.setUTCHours(0,0,0,0);
    since.setUTCDate(since.getUTCDate()-29);
    const [site,entries,media,enquiries,analytics] = await Promise.all([
      profile(), db.entry.findMany({orderBy:[{kind:'asc'},{position:'asc'},{title:'asc'}]}),
      db.media.findMany({select:mediaMeta,orderBy:{createdAt:'desc'}}),
      db.enquiry.findMany({orderBy:{createdAt:'desc'}}),
      db.pageView.groupBy({by:['path'],where:{day:{gte:since}},_sum:{count:true},orderBy:{_sum:{count:'desc'}}}),
    ]);
    res.json({profile:site,entries,media,enquiries,analytics:analytics.map(row => ({path:row.path,count:row._sum.count}))});
  });

  async function checkMedia(tx, refs) {
    const media = await tx.media.findMany({where:{id:{in:refs.map(([id])=>id)}},select:{id:true,mime:true}});
    for (const [id, type] of refs) {
      const asset = media.find(item=>item.id === id);
      if (!asset || (type === 'pdf' ? asset.mime !== 'application/pdf' : !asset.mime.startsWith('image/'))) {
        throw failure(422, 'Select an existing ' + (type === 'pdf' ? 'PDF' : 'image') + ' for this field.');
      }
    }
  }

  // Serialize media-reference edits and asset deletion across API processes.
  const mediaTransaction = run => db.$transaction(async tx => {
    await tx.$queryRaw`SELECT 1 AS locked FROM (SELECT pg_advisory_xact_lock(492031)) AS lock_row`;
    return run(tx);
  });
  admin.put('/profile', async (req,res) => {
    const fields = profileSchema.parse(req.body);
    const data = await mediaTransaction(async tx => {
      const existing = await tx.profile.findUnique({where:{id:1}});
      const data = {...existing?.data, ...fields};
      await checkMedia(tx,[data.caterpillarId,data.kitengeId].filter(Boolean).map(id=>[id,'image']));
      await tx.profile.upsert({where:{id:1},create:{id:1,data},update:{data}});
      return data;
    });
    res.json(data);
  });
  admin.put('/photo-journal', async (req,res) => {
    const photoJournal = journalSchema.nullable().parse(req.body?.photoJournal);
    await mediaTransaction(async tx => {
      const existing = await tx.profile.findUnique({where:{id:1}});
      const data = {...(existing?.data ?? fallbackProfile)};
      if (photoJournal === null) delete data.photoJournal;
      else {
        data.photoJournal = photoJournal;
        await checkMedia(tx,journalIds(data).map(id => [id,'image']));
      }
      await tx.profile.upsert({where:{id:1},create:{id:1,data},update:{data}});
    });
    res.json({photoJournal});
  });
  async function saveEntry(req,res) {
    const data = parseEntry(req.body);
    const saved = await mediaTransaction(async tx => {
      await checkMedia(tx,references(data));
      return req.params.id
        ? tx.entry.update({where:{id:validId(req.params.id)},data})
        : tx.entry.create({data});
    });
    res.status(req.params.id ? 200 : 201).json(saved);
  }
  admin.post('/entries', saveEntry);
  admin.put('/entries/:id', saveEntry);
  admin.delete('/entries/:id', async (req,res) => {
    await db.entry.delete({where:{id:validId(req.params.id)}});
    res.sendStatus(204);
  });
  admin.post('/media', limit(20, 60 * 1000), upload.single('file'), async (req,res) => {
    if (!req.file) throw failure(422,'Choose a file to upload.');
    const type = await fileTypeFromBuffer(req.file.buffer);
    if (!['image/jpeg','image/png','image/webp','image/avif','application/pdf'].includes(type?.mime)) {
      throw failure(415,'Upload a JPEG, PNG, WebP, AVIF or PDF.');
    }
    const alt = z.string().trim().max(200).parse(req.body.alt || '');
    if (type.mime.startsWith('image/') && !alt) throw failure(422,'Provide alternative text for the image.');
    const name = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g,'_').replace(/\.[^.]*$/,'').slice(0,110) + '.' + type.ext;
    const media = await db.media.create({data:{name,mime:type.mime,alt,bytes:req.file.buffer},select:mediaMeta});
    res.status(201).json(media);
  });
  admin.get('/media/:id', async (req,res) => sendMedia(res,await db.media.findUnique({where:{id:validId(req.params.id)}})));
  admin.delete('/media/:id', async (req,res) => {
    const id = validId(req.params.id);
    await mediaTransaction(async tx => {
      const [site, entries] = await Promise.all([tx.profile.findUnique({where:{id:1}}),tx.entry.findMany()]);
      if ([site?.data.caterpillarId,site?.data.kitengeId,...journalIds(site?.data)].includes(id)
        || entries.some(entry => references(entry).some(([asset]) => asset === id))) {
        throw failure(409,'Remove this asset from its entries before deleting it.');
      }
      await tx.media.delete({where:{id}});
    });
    res.sendStatus(204);
  });
  admin.patch('/enquiries/:id', async (req,res) => {
    const data = z.object({read:z.boolean()}).parse(req.body);
    res.json(await db.enquiry.update({where:{id:validId(req.params.id)},data}));
  });
  admin.delete('/enquiries/:id', async (req,res) => {
    await db.enquiry.delete({where:{id:validId(req.params.id)}});
    res.sendStatus(204);
  });

  app.use('/api', (_req,res) => res.status(404).json({error:'Endpoint not found.'}));
  if (serveWeb) {
    app.use(express.static(resolve('dist'), {index:false}));
    app.get('/{*path}', (_req,res) => res.sendFile(resolve('dist/index.html')));
  }
  app.use((err,_req,res,next) => {
    if (res.headersSent) return next(err);
    if (err instanceof z.ZodError) {
      return res.status(422).json({error:err.issues.map(issue => [issue.path.join('.'),issue.message].filter(Boolean).join(' — ')).join(' · ')});
    }
    if (err.code === 'P2002') return res.status(409).json({error:'An entry already uses this slug in its category.'});
    if (err.code === 'P2025') return res.status(404).json({error:'Record not found.'});
    if (err instanceof multer.MulterError) return res.status(400).json({error:'The upload exceeds its limits or uses an unexpected field.'});
    if (err.status >= 400 && err.status < 500) return res.status(err.status).json({error:err.message});
    console.error('API error', err.code || err.name);
    res.status(500).json({error:'The server could not complete the request. Please try again.'});
  });
  return app;
}
