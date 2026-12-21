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

Deploy the repository as a Next.js application. The forum uses hosted Neon Auth and a Neon Function for its APIs. No Vercel environment configuration is needed. Local development works with `bun run dev`.

Languages: `/en` (English) and `/fa` (Persian, RTL). Both languages provide `/features`, `/about`, `/resources`, `/license`, `/oss`, `/builds`, and `/forum` under their language prefix. Existing unprefixed English URLs continue to work.

## Vercel bot protection

Pers OS can be deployed on Vercel as a Next.js app. Apache and the native Anubis reverse proxy are not needed.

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

The bilingual forum lives at `/en/forum` and `/fa/forum`. Neon Managed Auth handles registration and sign-in. The browser sends a short-lived user token to the hosted Neon forum Function for publishing discussions and comments. The Function verifies the token before accepting writes and uses the database connection injected by Neon. Public forum reads do not require a login.

No database password or cookie secret needs to be configured on Vercel. The public service addresses are in `app/lib/auth/client.js` and `app/lib/forum-client.js`. The deployed function source is in `neon/forum/index.mjs` and uses the `forum_topics` and `forum_comments` tables. Production origin `https://persos.top` is a trusted Neon Auth domain. Additional preview origins require configuring Auth and the Function's origin allowlist.
