export type JournalPhoto =
  | {source: 'bundled'; key: string; caption: string}
  | {source: 'media'; id: string; caption: string; alt: string; credit: string};
export interface Profile {
  photoJournal?: JournalPhoto[];
  name: string; title: string; location: string; availability: string;
  intro: string; bio: string; personal: string; email: string; github: string; linkedin: string;
  caterpillarId: string | null; kitengeId: string | null;
}
export type Kind = 'PROJECT' | 'EXPERIENCE' | 'EDUCATION' | 'SKILL' | 'RESUME' | 'ARCHITECTURE';
export interface Project {
  summary: string; problem: string; role: string; stack: string[];
  process: string; challenges: string; outcomes: string; lessons: string;
  github?: string; demo?: string; screenshots: string[]; diagramId?: string;
}
export interface History { organisation: string; period: string; details: string }
export interface Skill { group: string; details: string }
export interface Resume { summary: string; fileId: string }
export interface Architecture {
  summary: string;
  nodes: {label: string; category: string; detail: string}[];
  edges: {from: number; to: number; label: string}[];
}
export interface Entry<T = unknown> {
  id: string; kind: Kind; slug: string; title: string; published: boolean; position: number; data: T;
}
export interface Content { profile: Profile; entries: Entry[]; assistant: boolean }
export interface Media { id: string; mime: string; name: string; alt: string }
export interface Enquiry { id: string; name: string; email: string; subject: string; message: string; read: boolean; createdAt: string }
export const byKind = <T,>(entries: Entry[], kind: Kind) => entries.filter(entry=>entry.kind===kind) as Entry<T>[];
export const assetUrl = (id: string) => '/api/media/' + encodeURIComponent(id);
export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const multipart = body instanceof FormData;
  const response = await fetch('/api' + path, {
    method,
    headers: body && !multipart ? {'Content-Type':'application/json'} : undefined,
    body: multipart ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw Object.assign(new Error(result.error || 'The service is temporarily unavailable.'), { status: response.status });
  }
  return response.status === 204 ? undefined as T : response.json();
}
export const errorMessage = (error: unknown) => error instanceof Error ? error.message : 'Please try again.';
