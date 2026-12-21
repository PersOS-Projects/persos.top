import { authClient } from "./auth/client";

const forumUrl = "https://br-sparkling-sun-bi3zxcpo-forum.compute.c-5.ap-southeast-1.aws.neon.tech";

export async function forumFetch(path, options = {}) {
  const headers = new Headers(options.headers);
  if ((options.method || "GET") !== "GET") {
    const { data, error } = await authClient.token();
    if (error || !data?.token) throw new Error("Please sign in again before publishing.");
    headers.set("Authorization", `Bearer ${data.token}`);
  }
  return fetch(`${forumUrl}${path}`, { ...options, headers });
}
