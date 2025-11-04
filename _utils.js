
import { getStore } from '@netlify/blobs';
import { customAlphabet } from 'nanoid';

export const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyz', 24);
export const pdfStore = () => getStore({ name: 'pdf-uploads', consistency: 'strong' });
export const metaStore = () => getStore({ name: 'pdf-meta', consistency: 'strong' });
export const invitesStore = () => getStore({ name: 'pdf-invites', consistency: 'strong' });

export function json(data, init={}){ return new Response(JSON.stringify(data), { status: 200, headers: { 'content-type':'application/json', ...(init.headers||{}) }, ...init }) }
export function bad(msg, code=400){ return new Response(JSON.stringify({ error: msg }), { status: code, headers: { 'content-type': 'application/json' } }) }

export async function requireAdminFrom(req){
  try { const fd = await req.formData(); const p = fd.get('admin'); if(p) return p } catch(_) {}
  return req.headers.get('x-admin')
}
