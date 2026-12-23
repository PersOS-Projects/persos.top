import { authClient } from "./auth/client";

const forumUrl = "/api/forum";

export async function forumFetch(path, options = {}) {
  const headers = new Headers(options.headers);
  if ((options.method || "GET") !== "GET") {
    const { data, error } = await authClient.token();
    if (error || !data?.token) throw new Error("Please sign in again before publishing.");
    headers.set("Authorization", `Bearer ${data.token}`);
  }
  return fetch(`${forumUrl}${path}`, { ...options, headers });
}
