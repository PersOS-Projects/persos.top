const FORUM_ORIGIN = "https://br-sparkling-sun-bi3zxcpo-forum.compute.c-5.ap-southeast-1.aws.neon.tech";
const PREFIX = "/api/forum";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function proxy(request) {
  const incoming = new URL(request.url);
  const path = incoming.pathname.slice(PREFIX.length) || "/";
  const upstream = new URL(path + incoming.search, FORUM_ORIGIN);
  const headers = new Headers();
  for (const key of ["authorization", "content-type", "accept"]) {
    const value = request.headers.get(key);
    if (value) headers.set(key, value);
  }

  const options = { method: request.method, headers, cache: "no-store" };
  if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    options.body = await request.arrayBuffer();
  }

  try {
    const response = await fetch(upstream, options);
    const responseHeaders = new Headers();
    const contentType = response.headers.get("content-type");
    if (contentType) responseHeaders.set("content-type", contentType);
    responseHeaders.set("cache-control", "no-store");
    return new Response(response.body, { status: response.status, headers: responseHeaders });
  } catch {
    return Response.json({ error: "Forum service is temporarily unavailable." }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
export const OPTIONS = () => new Response(null, { status: 204 });
