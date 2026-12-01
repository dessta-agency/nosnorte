# Instagram Feed Integration Plan

Feasibility plan for showing the three most recent Instagram posts from the company account via the Instagram Graph API.

**Status:** Planned — not implemented.

**Related profile:** [instagram.com/nosnorte](https://www.instagram.com/nosnorte/) (footer link only today).

---

## Verdict

The integration is **viable** on the current Next.js 16 App Router stack. There is no structural blocker. Complexity sits mainly in Meta app setup and long-lived token lifecycle, not in the UI layer.

---

## Compatibility with current architecture

| Area | Current state | Fit |
| --- | --- | --- |
| Stack | Next.js 16, React 19, TypeScript, Tailwind | Suitable for server-side Graph API calls |
| `services/` | Documented, folder unused | Natural home for Instagram client |
| `app/api` | Does not exist yet | Optional Route Handler if needed |
| Remote images | Only `cdn.dummyjson.com` allowed | Must add Instagram CDN hostnames |
| Env | `.env.example` has no secrets yet | Tokens go in server-only env |
| Dependencies | No Instagram SDK | Native `fetch` is enough |

Suggested shape when implemented:

- `services/instagram.ts` — fetch, map, cache
- `types/instagram.ts` — response/DTO types
- `components/features/...` — feed UI
- Copy in `messages/{pt,en,es,fr}.json`

---

## Meta for Developers requirements

1. Instagram account must be **Professional** (Business or Creator), not personal.
2. Create an app in [Meta for Developers](https://developers.facebook.com/).
3. Enable the Instagram product (Instagram API with Instagram Login / Business Login).
4. Request permission such as `instagram_business_basic` to read own media.
5. If the app only serves the Nós-Norte account they manage, **Standard Access** is usually enough (no App Review for that scoped use).
6. Obtain:
   - Instagram App ID and App Secret
   - Instagram User ID for the account
   - Access token (exchange short-lived → **long-lived**, ~60 days)

Typical media request:

```http
GET https://graph.instagram.com/vXX.X/{IG_USER_ID}/media
  ?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp
  &limit=3
  &access_token={TOKEN}
```

---

## Secure token handling (server-side)

- Never call the Graph API from the browser.
- Prefer a Server Component / server function on Contactos (or Home), or a Route Handler such as `GET /api/instagram/recent`.
- Store `INSTAGRAM_ACCESS_TOKEN` and `INSTAGRAM_APP_SECRET` as **server-only** env vars (never `NEXT_PUBLIC_*`).
- Refresh long-lived tokens server-side via `/refresh_access_token` before expiry (~60 days). Options:
  - Manual re-issue documented in runbooks (acceptable initially)
  - Scheduled refresh (e.g. Vercel Cron) once persistent secret storage exists

---

## Cache strategy for the latest 3 posts

No Redis/DB in the project today. Preferred approach:

- Next.js `fetch` / `unstable_cache` with **ISR-style revalidation** (suggested TTL: **1–6 hours**, e.g. `revalidate: 3600`, tag `instagram`).
- On API failure: serve previous cache when available, otherwise empty UI + profile link fallback.

Cached fields: `id`, `media_url` or `thumbnail_url`, `permalink`, optional `caption`, `media_type`, `timestamp`.

**Important:** Instagram CDN URLs expire. Cache TTL must stay short enough to avoid broken images.

Optional later: Vercel KV / Upstash for TTL + persisted refreshed tokens.

---

## Frontend presentation

- Grid of three tiles (reuse gallery-like patterns: aspect ratio, radius, hover).
- `next/image` after adding Instagram CDN `remotePatterns`.
- Each tile links to `permalink` (`target="_blank"`, `rel="noopener noreferrer"`).
- For `VIDEO` / `CAROUSEL_ALBUM`, prefer `thumbnail_url` when needed.
- Loading: Skeleton (same idea as products catalog).
- Fallback: short message + link to `@nosnorte`.
- Natural placement: Contactos page (client request context).

---

## Environment variables and dependencies

```env
INSTAGRAM_APP_ID=
INSTAGRAM_APP_SECRET=
INSTAGRAM_USER_ID=
INSTAGRAM_ACCESS_TOKEN=
# optional
INSTAGRAM_API_VERSION=v22.0
```

- **Required new npm dependency:** none.
- **Config:** extend `images.remotePatterns` in `next.config.ts` for Instagram/CDN hosts observed in API responses (e.g. `*.cdninstagram.com`, `scontent.*.fbcdn.net` — confirm from live payloads).

---

## Limitations and risks

- Long-lived tokens expire (~60 days) if not refreshed.
- Media CDN URLs are not permanent.
- Legacy Instagram Basic Display API is deprecated; use current Instagram Graph / Instagram Login APIs.
- Stories / highlights are out of scope for the standard media feed endpoint.
- Rate limits exist but are unlikely to matter with three posts + hourly cache.
- Development-mode apps only work with role holders until Live (if required).
- No DB today: automatic token refresh needs an explicit ops decision (manual vs cron + storage).

---

## Implementation steps (when approved)

1. Confirm `@nosnorte` is a Professional account.
2. Create Meta app; generate long-lived token; record `IG_USER_ID`.
3. Set env vars in local `.env.local` and deployment host.
4. Implement `services/instagram.ts` (fetch, map, cache).
5. Allow Instagram CDN hosts in `next.config.ts`.
6. Build Contactos (or agreed page) UI: three posts + permalinks.
7. Define token refresh runbook (manual first, automate later if needed).
8. Update How It Works / Limitations when the feature ships.

---

## Decision

Proceed when Meta credentials and Professional account status are confirmed. Prefer server-side fetch + time-based revalidation before introducing external cache infrastructure.
