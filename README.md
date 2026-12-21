# Pers OS Website

## Run locally

```sh
bun install
bun run dev
```

Production preview:

```sh
bun run build
bun run start
```

Open http://localhost:3000. Internal links are root-relative, so the same site works on any host or port.

The homepage checks the public GitHub Actions API for the newest successful `iso.yml` workflow on the `main` branch of [PersOS-Projects/Pers-OS](https://github.com/PersOS-Projects/Pers-OS). It constructs the same direct single-file ISO artifact URL that the workflow writes to its ISO Summary, not the REST ZIP endpoint. Both languages refresh the link on page load and every five minutes while visible. Failed builds and expired artifacts are skipped. GitHub requires sign-in for artifact downloads; the ISO expires after seven days. If the API is temporarily unavailable, the button uses the newest unexpired, previously verified link and labels it accordingly. If no link is available, it opens the ISO workflow runs. Set `NEXT_PUBLIC_PERSOS_RELEASE_URL` at build time to override that final fallback URL.

Test the ISO resolver with `bun test tests/iso-download.test.mjs` or `node --test tests/iso-download.test.mjs`.

## Deployment

Deploy the repository as a Next.js application. The forum uses Next.js route handlers for Neon Auth and forum APIs, so a static-only export host cannot serve registration, login, posts, or comments. Local development works with `bun run dev` after setting the private Neon values described under [Community forum deployment](#community-forum-deployment).

Languages: `/en` (English) and `/fa` (Persian, RTL). Both languages provide `/features`, `/about`, `/resources`, `/license`, `/oss`, `/builds`, and `/forum` under their language prefix. Existing unprefixed English URLs continue to work.

## Vercel bot protection

Pers OS uses a static Next.js export and can be deployed on Vercel. Apache and the native Anubis reverse proxy are not needed.

To enable a managed browser challenge before requests reach the website:

1. Open the Pers OS project in the Vercel dashboard.
2. Select Firewall → Configure.
3. Under Bot Management, open Bot Protection.
4. Start with Log to observe legitimate traffic. When ready, switch to Challenge.
5. Review and publish the firewall changes.

This protection is managed by Vercel at its edge, so it covers the deployed pages and assets without changing the app or requiring a redeployment. It cannot be enabled by a client-side CAPTCHA or merely committing a file.

If another CDN or proxy is in front of Vercel, verify that Bot Protection can see the required client signals before enabling Challenge.

See [Vercel Bot Management](https://vercel.com/docs/bot-management) and [Firewall custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/custom-rules).

## License

The website source code is distributed under the MIT License. See [LICENSE](LICENSE). Third-party software and assets retain their own licenses.

## Community forum deployment

The bilingual forum lives at `/en/forum` and `/fa/forum`. Neon Managed Auth handles registration and sign-in; the site API checks the server session before accepting discussions or comments. Forum rows are kept in the `forum_topics` and `forum_comments` tables in Neon.

This website needs a Next.js server deployment for its API routes. Remove any static-export hosting setting from the deployment and deploy the repository as a Next.js app (for example, on Vercel). Add these server-only variables to the production deployment environment:

- `NEON_AUTH_BASE_URL`: the production branch's Neon Auth URL.
- `NEON_AUTH_COOKIE_SECRET`: a private random secret of at least 32 characters.
- `DATABASE_URL`: the production branch's pooled Neon Postgres connection string. Never use a `NEXT_PUBLIC_` prefix for this value.

`DATABASE_URL` can be copied from Neon Console → project → production branch → Connect; choose the pooled connection option. For local development, put these values in `.env.local` (not in Git). The production origin `https://persos.top` is already registered as a trusted Neon Auth domain; add each preview origin in Neon before using Auth there.
