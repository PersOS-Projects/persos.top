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
    headers['Access-Control-Allow-Methods'] = 'GET, POST, PATCH, DELETE, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
  }
  const json = (body, status = 200) => Response.json(body, { status, headers });
  if (origin && !allowedOrigins.has(origin)) return json({error:'Origin not allowed.'},403);
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});

  const path = new URL(request.url).pathname.replace(/\/$/,'');
  const commentMatch = /^\/topics\/([1-9]\d{0,18})\/comments$/.exec(path);
  const topicMatch = /^\/topics\/([1-9]\d{0,18})$/.exec(path);
  const currentUserMatch = path === '/me';
  if (path !== '/topics' && !commentMatch && !topicMatch && !currentUserMatch) return json({error:'Not found.'},404);
  if (!['GET','POST','PATCH','DELETE'].includes(request.method)) return json({error:'Method not allowed.'},405);

  try {
    if (request.method === 'GET') {
      if (currentUserMatch) {
        const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
        if (!token) return json({error:'Sign in to continue.'},401);
        let userId;
        try { const {payload} = await jwtVerify(token,jwks,{issuer}); userId = payload.sub; } catch { return json({error:'Your session expired. Sign in again.'},401); }
        if (!userId) return json({error:'Sign in to continue.'},401);
        const [ownerRow] = await sql`SELECT user_id FROM public.forum_owners WHERE user_id::text=${userId}`;
        return json({isOwner:Boolean(ownerRow)});
      }
      if (!commentMatch) {
        const topics = await sql`SELECT t.id::text AS id, t.author_id::text AS "authorId", t.title, t.body, t.category, t.author_name AS "authorName", (o.user_id IS NOT NULL) AS "isOwner", t.created_at AS "createdAt", COUNT(c.id)::int AS "commentCount" FROM public.forum_topics t LEFT JOIN public.forum_owners o ON o.user_id::text=t.author_id LEFT JOIN public.forum_comments c ON c.topic_id=t.id GROUP BY t.id,o.user_id ORDER BY t.created_at DESC LIMIT 50`;
        return json({topics});
      }
      const [topic] = await sql`SELECT t.id::text AS id, t.author_id::text AS "authorId", t.title, t.body, t.category, t.author_name AS "authorName", (o.user_id IS NOT NULL) AS "isOwner", t.created_at AS "createdAt" FROM public.forum_topics t LEFT JOIN public.forum_owners o ON o.user_id::text=t.author_id WHERE t.id=${commentMatch[1]}`;
      if (!topic) return json({error:'Discussion not found.'},404);
      const comments = await sql`SELECT c.id::text AS id, c.author_id::text AS "authorId", c.body, c.author_name AS "authorName", (o.user_id IS NOT NULL) AS "isOwner", c.created_at AS "createdAt" FROM public.forum_comments c LEFT JOIN public.forum_owners o ON o.user_id::text=c.author_id WHERE c.topic_id=${commentMatch[1]} ORDER BY c.created_at ASC LIMIT 200`;
      return json({topic,comments});
    }

    const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return json({error:'Sign in to continue.'},401);
    let userId;
    try { const {payload} = await jwtVerify(token,jwks,{issuer}); userId = payload.sub; } catch { return json({error:'Your session expired. Sign in again.'},401); }
    if (!userId) return json({error:'Sign in to continue.'},401);
    const [user] = await sql`SELECT name FROM neon_auth."user" WHERE id=${userId}`;
    if (!user) return json({error:'Account not found.'},401);
    const name = (user.name || 'Pers OS user').trim().slice(0,80) || 'Pers OS user';
    const [ownerRow] = await sql`SELECT user_id FROM public.forum_owners WHERE user_id=${userId}`;
    const isOwner = Boolean(ownerRow);

    if (topicMatch) {
      const [existing] = await sql`SELECT author_id::text AS "authorId" FROM public.forum_topics WHERE id=${topicMatch[1]}`;
      if (!existing) return json({error:'Discussion not found.'},404);
      if (request.method === 'DELETE') {
        if (!isOwner && existing.authorId !== userId) return json({error:'You can only delete your own discussion.'},403);
        await sql`DELETE FROM public.forum_topics WHERE id=${topicMatch[1]}`;
        return json({deleted:true});
      }
      if (request.method !== 'PATCH') return json({error:'Method not allowed.'},405);
      if (!isOwner) return json({error:'Only forum owners can edit discussions.'},403);
      let input;
      try { const raw=await request.text(); if(raw.length>12000)return json({error:'Request too large.'},413); input=JSON.parse(raw); if(!input||typeof input!=='object')throw new Error(); } catch { return json({error:'Invalid request.'},400); }
      const title=typeof input.title==='string'?input.title.trim():'';
      const body=typeof input.body==='string'?input.body.trim():'';
      if(title.length<4||title.length>140||body.length<10||body.length>6000)return json({error:'Use a 4–140 character title and a 10–6000 character post.'},400);
      const category=categories.has(input.category)?input.category:'General';
      const [topic]=await sql`UPDATE public.forum_topics SET title=${title}, body=${body}, category=${category} WHERE id=${topicMatch[1]} RETURNING id::text AS id, author_id::text AS "authorId", title, body, category, author_name AS "authorName", ${isOwner}::boolean AS "isOwner", created_at AS "createdAt"`;
      return json({topic});
    }

    let input;
    try { const raw=await request.text(); if(raw.length>30000)return json({error:'Request too large.'},413); input=JSON.parse(raw); if(!input||typeof input!=='object')throw new Error(); } catch { return json({error:'Invalid request.'},400); }
    const body=typeof input.body==='string'?input.body.trim():'';
    if (commentMatch) {
      if (request.method !== 'POST') return json({error:'Method not allowed.'},405);
      if (!body||body.length>3000) return json({error:'Comments must be 1–3000 characters.'},400);
      const [comment]=await sql`INSERT INTO public.forum_comments (topic_id,author_id,author_name,body) SELECT id,${userId},${name},${body} FROM public.forum_topics WHERE id=${commentMatch[1]} RETURNING id::text AS id, author_id::text AS "authorId", body, author_name AS "authorName", ${isOwner}::boolean AS "isOwner", created_at AS "createdAt"`;
      return comment?json({comment},201):json({error:'Discussion not found.'},404);
    }
    if (request.method !== 'POST') return json({error:'Method not allowed.'},405);
    const title=typeof input.title==='string'?input.title.trim():'';
    if(title.length<4||title.length>140||body.length<10||body.length>6000)return json({error:'Use a 4–140 character title and a 10–6000 character post.'},400);
    const category=categories.has(input.category)?input.category:'General';
    const [topic]=await sql`INSERT INTO public.forum_topics (author_id,author_name,category,title,body) VALUES (${userId},${name},${category},${title},${body}) RETURNING id::text AS id, author_id::text AS "authorId", title, body, category, author_name AS "authorName", ${isOwner}::boolean AS "isOwner", created_at AS "createdAt"`;
    return json({topic},201);
  } catch (error) { console.error('Forum operation failed:',error.message); return json({error:'Forum temporarily unavailable.'},503); }
}};
