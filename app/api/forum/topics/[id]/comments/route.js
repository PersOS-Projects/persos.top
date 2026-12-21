import { getAuth } from "../../../../../lib/auth/server";
import { forumSql } from "../../../../../lib/forum-db";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return Response.json({ error: "Discussion not found." }, { status: 404 });
  try {
    const sql = forumSql();
    const [topic] = await sql`
      SELECT id::text AS id, title, body, category, author_name AS "authorName", created_at AS "createdAt"
      FROM public.forum_topics WHERE id = ${id}`;
    if (!topic) return Response.json({ error: "Discussion not found." }, { status: 404 });
    const comments = await sql`
      SELECT id::text AS id, body, author_name AS "authorName", created_at AS "createdAt"
      FROM public.forum_comments WHERE topic_id = ${id} ORDER BY created_at ASC LIMIT 200`;
    return Response.json({ topic, comments });
  } catch (error) {
    console.error("Forum discussion read failed:", error);
    return Response.json({ error: "The forum is temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request, { params }) {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) return Response.json({ error: "Please sign in to comment." }, { status: 401 });
  const { id } = await params;
  if (!/^\d+$/.test(id)) return Response.json({ error: "Discussion not found." }, { status: 404 });
  let input;
  try { input = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const body = typeof input.body === "string" ? input.body.trim() : "";
  if (body.length < 1 || body.length > 3000) return Response.json({ error: "Comments must be 1–3000 characters." }, { status: 400 });
  const name = (session.user.name || session.user.email || "Pers OS user").trim().slice(0, 80);
  try {
    const sql = forumSql();
    const [comment] = await sql`
      INSERT INTO public.forum_comments (topic_id, author_id, author_name, body)
      SELECT id, ${session.user.id}, ${name}, ${body}
      FROM public.forum_topics WHERE id = ${id}
      RETURNING id::text AS id, body, author_name AS "authorName", created_at AS "createdAt"`;
    if (!comment) return Response.json({ error: "Discussion not found." }, { status: 404 });
    return Response.json({ comment }, { status: 201 });
  } catch (error) {
    console.error("Forum comment create failed:", error);
    return Response.json({ error: "Could not publish your comment." }, { status: 503 });
  }
}
