# Fellow Immigrants
One Cloudflare Worker: static site, /api/feed, /api/health, cron, one KV binding.

## Edit a story
`public/core.js`, list `SEED`. Add, change or delete an entry, then commit. To hide a bad automatic item, ask for a suppression list (not built yet).

## KV fallback
If deploy fails on KV: Cloudflare > Storage & Databases > Workers KV > create a namespace, then set
`"kv_namespaces": [{ "binding": "FEED", "id": "YOUR_REAL_ID" }]`

## Troubleshooting
- Blank or "waiting": wait 35 minutes, open /api/health.
- HTTP 403 or "Not valid RSS": the publisher blocks or changed the feed. HTTP 429: backs off by itself.
- kv false: the FEED binding is missing.
- CPU limit errors: see Worker > Logs; lower per_page in src/worker.js.

## Rollback
Worker > Deployments > pick the earlier version > Rollback.

## Terminal fallback (Node LTS)
In this folder: `npm ci`, `npx wrangler login`, `npx wrangler whoami`, `npm test`, `npm run check`, `npm run deploy`.
