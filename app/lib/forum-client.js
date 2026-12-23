import { authClient } from "./auth/client";

const forumUrl = "/api/forum";

export async function forumFetch(path, options = {}) {
  const { auth = false, ...fetchOptions } = options;
  const headers = new Headers(fetchOptions.headers);
  if (auth || (fetchOptions.method || "GET") !== "GET") {
    const { data, error } = await authClient.token();
    if (error || !data?.token) throw new Error("Please sign in again before continuing.");
    headers.set("Authorization", `Bearer ${data.token}`);
  }
  return fetch(`${forumUrl}${path}`, { ...fetchOptions, headers });
}
