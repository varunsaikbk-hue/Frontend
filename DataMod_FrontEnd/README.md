# DataMod Frontend

## Getting Started
- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Run lint: `npm run lint`
- Run type-check: `npm exec -- tsc --noEmit`

## Security Notes
- Sidebar state cookie now uses `SameSite=Lax` and adds `Secure` when served over HTTPS.
- App responses include `Strict-Transport-Security` (`max-age=31536000; includeSubDomains`).
- In production, HTTP requests are redirected to HTTPS by default.
- To disable automatic HTTPS redirect (for non-HTTPS environments), set `ENFORCE_HTTPS_REDIRECT=false`.

## Recommendation
- Run this app behind HTTPS in all non-local environments so secure-cookie and HSTS protections are fully effective.