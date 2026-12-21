import { getAuth } from "../../../lib/auth/server";
import { forumSql } from "../../../lib/forum-db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const sql = forumSql();
    const topics = await sql`
      SELECT t.id::text AS id, t.title, t.body, t.category, t.author_name AS "authorName",
             t.created_at AS "createdAt", COUNT(c.id)::int AS "commentCount"
      FROM public.forum_topics t
      LEFT JOIN public.forum_comments c ON c.topic_id = t.id
      GROUP BY t.id
      ORDER BY t.created_at DESC
      LIMIT 50`;
    return Response.json({ topics });
  } catch (error) {
    console.error("Forum topics read failed:", error);
    return Response.json({ error: "The forum is temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request) {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) return Response.json({ error: "Please sign in to start a discussion." }, { status: 401 });

  let input;
  try { input = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const categories = ["General", "Support", "Showcase", "Development"];
  const category = categories.includes(input.category) ? input.category : "General";
  const name = (session.user.name || session.user.email || "Pers OS user").trim().slice(0, 80);
  if (title.length < 4 || title.length > 140 || body.length < 10 || body.length > 6000) {
    return Response.json({ error: "Use a 4–140 character title and a 10–6000 character post." }, { status: 400 });
  }
  try {
    const sql = forumSql();
    const [topic] = await sql`
      INSERT INTO public.forum_topics (author_id, author_name, category, title, body)
      VALUES (${session.user.id}, ${name}, ${category}, ${title}, ${body})
      RETURNING id::text AS id, title, body, category, author_name AS "authorName", created_at AS "createdAt"`;
    return Response.json({ topic }, { status: 201 });
  } catch (error) {
    console.error("Forum topic create failed:", error);
    return Response.json({ error: "Could not publish the discussion." }, { status: 503 });
  }
}
