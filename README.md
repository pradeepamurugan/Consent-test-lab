# ConsentTestLab

A small Next.js app for testing **TruePrivacy** consent functionality on a dummy ecommerce site (**DemoShop**).
Sign up, attach your consent script to the demo website, then inspect cookies, local storage and visitor activity from a dashboard.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · API routes · SQLite (`better-sqlite3`). No Docker, no Prisma.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000, create an account, and you land on the dashboard.

Production mode: `npm run build && npm start`.
The SQLite database is created automatically at `data/consenttestlab.db`. Delete the file to reset everything.

## How to test consent

1. **Dashboard → Website**: set the website name and paste your **TruePrivacy script URL**. It is loaded on every page of DemoShop.
2. **Dashboard → Testing Tools**: use the live preview and:
   - *Start fresh visitor session* – clears cookies and local storage, starts a new test session, reloads the site (a first-time visitor)
   - *Reload website*, *Clear demo cookies*, *Clear local storage*
   - Live tables of browser cookies and local storage (refresh every 2s)
3. DemoShop sets these on load, so your consent tool has something to manage:
   - Cookies: `ds_visitor` (necessary), `ds_analytics` (analytics), `ds_marketing` (marketing)
   - Local storage: `demoshop_cart`, `demoshop_visits`, `demoshop_first_visit`, `demoshop_prefs`
4. **Sessions**: group test runs (e.g. "Accept all", "Reject all") and review the history.
5. **Activity**: live log of page views, add-to-cart, newsletter, contact and checkout events plus dashboard actions.
6. Open the public site in a new tab: `http://localhost:3000/demo/<your-site-id>` (shown on the Website page). Use a private window to behave like a brand-new visitor.

Notes:
- The demo site and dashboard share one origin, so the cookie/storage viewers show the demo site's data.
  The HttpOnly login cookie is invisible to JavaScript and is never cleared.
- The script is loaded with `next/script` (`afterInteractive`). Scripts that must run before all others are not guaranteed to do so.
- Cookies set by the demo are plain first-party JavaScript cookies; they are not blocked automatically. Your consent tool should do the blocking.

## API routes

| Route | Method | Auth | Purpose |
|---|---|---|---|
| `/api/auth/signup` | POST | – | Create account, website and session |
| `/api/auth/login` | POST | – | Log in |
| `/api/auth/logout` | POST | ✓ | Log out |
| `/api/user` | GET | ✓ | Profile, website, active session |
| `/api/website` | GET / PUT | ✓ | Read / update website name and script URL |
| `/api/sessions` | GET / POST | ✓ | List history; `{action:"start"|"end"}` |
| `/api/activity` | GET / POST | ✓ | Read log (`?session=`) / add an entry |
| `/api/track` | POST | – | Demo website reports visitor events |

## Security notes

- Passwords hashed with scrypt and a random salt; minimum 8 chars with upper, lower and a number.
- Session tokens are random, stored hashed in SQLite, sent in an HttpOnly, SameSite=Lax cookie (7 days).
- Set `COOKIE_SECURE=true` when serving over HTTPS.
- This is a local testing tool: no rate limiting or CSRF tokens beyond SameSite cookies. Don't expose it publicly.

## Troubleshooting

- `better-sqlite3` normally installs a prebuilt binary. If the install fails, install your platform's build tools
  (Windows: Visual Studio Build Tools; macOS: `xcode-select --install`; Linux: `build-essential python3`) and retry.
- Port in use: `npm run dev -- -p 3001`.
