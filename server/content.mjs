import { z } from 'zod';
import site from '../src/siteData.js';

const line = z.string().trim().min(1).max(200);
const paragraph = z.string().trim().max(6000);
const asset = z.uuid();
const links = z.url({ protocol: /^https?$/ });
const optionalText = paragraph.default('');
const tags = z.array(line).max(30).default([]);
export const journalSchema = z.array(z.discriminatedUnion('source', [
  z.object({source:z.literal('bundled'),key:z.enum(['classroom','code','operations','farm','crochet','nature','caterpillar']),caption:z.string().trim().min(1).max(200)}),
  z.object({source:z.literal('media'),id:z.uuid(),caption:z.string().trim().min(1).max(200),alt:z.string().trim().min(1).max(200),credit:z.string().trim().max(200)}),
])).max(24).refine(items => new Set(items.map(item => item.source === 'bundled' ? item.key : item.id)).size === items.length, 'Each photo can appear only once.');

export const profileSchema = z.object({
  name: line, title: line, location: line, availability: line,
  intro: paragraph, bio: paragraph, personal: paragraph,
  email: z.email().max(200), github: links, linkedin: links,
  caterpillarId: asset.nullable().default(null), kitengeId: asset.nullable().default(null),
});
export const fallbackProfile = {
  name: site.name, title: 'Full-stack developer', location: site.location,
  availability: site.availability, email: site.email, github: site.github, linkedin: site.linkedin,
  intro: 'I build thoughtful web experiences at the intersection of software, education, product and operations.',
  bio: 'My path into software began with education. Studying how people learn shaped the way I approach interfaces and technical documentation: start with what people need, then make the next step clear. Software engineering training gave me a way to bring that approach to code.',
  personal: site.personality.crochet, caterpillarId: null, kitengeId: null,
};

export const fields = {
  PROJECT: z.object({
    summary: optionalText, problem: optionalText, role: optionalText, stack: tags,
    process: optionalText, challenges: optionalText, outcomes: optionalText, lessons: optionalText,
    github: links.optional(), demo: links.optional(), screenshots: z.array(asset).max(12).default([]),
    diagramId: asset.optional(),
  }),
  EXPERIENCE: z.object({ organisation: line, period: line, details: optionalText }),
  EDUCATION: z.object({ organisation: line, period: z.string().trim().max(200).default(''), details: optionalText }),
  SKILL: z.object({ group: line, details: optionalText }),
  RESUME: z.object({ summary: optionalText, fileId: asset }),
  ARCHITECTURE: z.object({
    summary: optionalText,
    nodes: z.array(z.object({ label: line, category: line, detail: paragraph })).min(1).max(12),
    edges: z.array(z.object({ from: z.number().int().min(0), to: z.number().int().min(0), label: line })).max(30),
  }).refine(({ nodes, edges }) => edges.every(({from, to}) => from !== to && from < nodes.length && to < nodes.length), 'Connections must point to distinct existing components'),
};

const base = z.object({
  kind: z.enum(Object.keys(fields)), slug: z.string().max(90).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: line, published: z.boolean(), position: z.number().int().min(0).max(9999), data: z.unknown(),
});
export function parseEntry(input) {
  const entry = base.parse(input);
  return { ...entry, data: fields[entry.kind].parse(entry.data) };
}

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.email().max(254),
  subject: z.string().trim().min(3).max(160), message: z.string().trim().min(10).max(4000),
  website: z.string().max(500).default(''),
});

export function references(entry) {
  if (entry.kind === 'RESUME') return [[entry.data.fileId, 'pdf']];
  if (entry.kind === 'PROJECT') {
    return [...entry.data.screenshots, entry.data.diagramId].filter(Boolean).map(id => [id, 'image']);
  }
  return [];
}

export const initialEntries = [
  ...site.projects.map((project, position) => ({
    kind: 'PROJECT', slug: ['chrome-extension', 'systems-devops', 'low-level-programming'][position],
    title: project.title, position, published: true,
    data: {summary: [
      'An exploration of software built for the browser.',
      'Shell and systems exercises from software engineering training.',
      'C programming exercises covering low-level programming and problem solving.',
    ][position], stack: project.stack, github: project.href},
  })),
  ...['School Management System', 'Healthcare Platform', 'DAU Technology Work'].map((title, position) => ({
    kind: 'PROJECT', slug: ['school-management', 'healthcare-platform', 'dau-technology'][position],
    title, position, published: false,
    data: {summary: 'Draft. Add confirmed project scope, contributions and approved materials before publishing.'},
  })),
  {
    kind: 'EXPERIENCE', slug: 'minzo-africa-part-time', title: 'Part-time Project Work', position: 1, published: true,
    data: {
      organisation: 'Minzo Africa', period: 'Part-time',
      details: 'Working on side projects at Minzo Africa on a part-time basis, contributing to project work alongside my other professional responsibilities.',
    },
  },
  {
    kind: 'EXPERIENCE', slug: 'dau-head-of-operations', title: 'Head of Operations', position: 0, published: true,
    data: {
      organisation: 'DAU Technologies', period: 'Current',
      details: 'Leading operations at DAU Technologies, working across technology and logistics with a focus on motorcycle deliveries. Coordinating people and delivery operations has shaped how I approach processes, communication and the role of software in everyday work.',
    },
  },
  {
    kind: 'EXPERIENCE', slug: 'kailab-independent-builder', title: 'Building KaiLab', position: 2, published: true,
    data: {
      organisation: 'KaiLab', period: 'In progress',
      details: 'Building KaiLab as an independent project while learning agentic AI engineering. Using the project to apply what I learn and develop practical experience with AI agents.',
    },
  },
  ...site.education.map((label, position) => {
    const [title, organisation] = label.split(' — ');
    return {kind: 'EDUCATION', slug: 'education-' + (position + 1), title, position, published: true, data: {organisation}};
  }),
  ...Object.entries(site.skills).flatMap(([group, items]) => items.map((title, position) => ({
    kind: 'SKILL', slug: title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    title, position, published: true, data: {group},
  }))),
  {
    kind: 'ARCHITECTURE', slug: 'kendi-dev', title: 'Inside Kendi.dev', position: 0, published: true,
    data: {
      summary: 'Follow a request through the application you are using now.',
      nodes: [
        {label:'Browser', category:'Frontend', detail:'React displays public pages and loads the admin editor only when requested.'},
        {label:'Express', category:'API', detail:'The API validates requests, enforces publishing rules and checks admin sessions.'},
        {label:'Prisma', category:'Data access', detail:'Prisma maps application reads and writes to relational queries.'},
        {label:'PostgreSQL', category:'Database', detail:'PostgreSQL stores portfolio entries, uploaded media, enquiries and daily page totals.'},
      ],
      edges: [
        {from:0,to:1,label:'Same-origin HTTPS request'},
        {from:1,to:2,label:'Validated data operation'},
        {from:2,to:3,label:'SQL query'},
      ],
    },
  },
].map(parseEntry);
