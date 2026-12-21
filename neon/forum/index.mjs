import { neon } from '@neondatabase/serverless';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const sql = neon(process.env.DATABASE_URL);
const jwks = createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL));
const issuer = new URL(process.env.NEON_AUTH_BASE_URL).origin;
const categories = new Set(['General','Support','Showcase','Development']);
const allowedOrigins = new Set(['https://persos.top','https://www.persos.top','http://localhost:3000','http://localhost:8000']);

export default { async fetch(request) {
  const origin = request.headers.get('origin');
  const headers = { 'Cache-Control': 'no-store', 'Vary': 'Origin' };
  if (allowedOrigins.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
  }
  const json = (body, status = 200) => Response.json(body, { status, headers });
  if (origin && !allowedOrigins.has(origin)) return json({error:'Origin not allowed.'},403);
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
  const path = new URL(request.url).pathname.replace(/\/$/,'');
  const match = /^\/topics\/([1-9]\d{0,18})\/comments$/.exec(path);
  if (path !== '/topics' && !match) return json({error:'Not found.'},404);
  if (!['GET','POST'].includes(request.method)) return json({error:'Method not allowed.'},405);
  try {
    if (request.method === 'GET') {
      if (!match) {
        const topics = await sql`SELECT t.id::text AS id, t.title, t.body, t.category, t.author_name AS "authorName", t.created_at AS "createdAt", COUNT(c.id)::int AS "commentCount" FROM public.forum_topics t LEFT JOIN public.forum_comments c ON c.topic_id=t.id GROUP BY t.id ORDER BY t.created_at DESC LIMIT 50`;
        return json({topics});
      }
      const [topic] = await sql`SELECT id::text AS id, title, body, category, author_name AS "authorName", created_at AS "createdAt" FROM public.forum_topics WHERE id=${match[1]}`;
      if (!topic) return json({error:'Discussion not found.'},404);
      const comments = await sql`SELECT id::text AS id, body, author_name AS "authorName", created_at AS "createdAt" FROM public.forum_comments WHERE topic_id=${match[1]} ORDER BY created_at ASC LIMIT 200`;
      return json({topic,comments});
    }
    const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return json({error:'Sign in to publish.'},401);
    let userId;
    try { const {payload} = await jwtVerify(token,jwks,{issuer}); userId = payload.sub; } catch { return json({error:'Your session expired. Sign in again.'},401); }
    if (!userId) return json({error:'Sign in to publish.'},401);
    const [user] = await sql`SELECT name FROM neon_auth."user" WHERE id=${userId}`;
    if (!user) return json({error:'Account not found.'},401);
    const name = (user.name || 'Pers OS user').trim().slice(0,80) || 'Pers OS user';
    let input;
    try { const raw = await request.text(); if (raw.length > 30000) return json({error:'Request too large.'},413); input=JSON.parse(raw); if (!input || typeof input !== 'object') throw new Error(); } catch { return json({error:'Invalid request.'},400); }
    const body = typeof input.body === 'string' ? input.body.trim() : '';
    if (match) {
      if (!body || body.length>3000) return json({error:'Comments must be 1–3000 characters.'},400);
      const [comment] = await sql`INSERT INTO public.forum_comments (topic_id,author_id,author_name,body) SELECT id,${userId},${name},${body} FROM public.forum_topics WHERE id=${match[1]} RETURNING id::text AS id,body,author_name AS "authorName",created_at AS "createdAt"`;
      return comment ? json({comment},201) : json({error:'Discussion not found.'},404);
    }
    const title = typeof input.title === 'string' ? input.title.trim() : '';
    if (title.length<4 || title.length>140 || body.length<10 || body.length>6000) return json({error:'Use a 4–140 character title and a 10–6000 character post.'},400);
    const category = categories.has(input.category) ? input.category : 'General';
    const [topic] = await sql`INSERT INTO public.forum_topics (author_id,author_name,category,title,body) VALUES (${userId},${name},${category},${title},${body}) RETURNING id::text AS id,title,body,category,author_name AS "authorName",created_at AS "createdAt"`;
    return json({topic},201);
  } catch (error) { console.error('Forum operation failed:',error.message); return json({error:'Forum temporarily unavailable.'},503); }
}};
