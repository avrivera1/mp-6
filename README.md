# CS 303 · MP6 · Simple OAuth

## Layout

```
app/
  page.js                    sign-in link
  api/auth/login/route.js    sets state cookie, redirects to Google
  auth/callback/page.js      verifies state, exchanges code, renders profile
lib/google.js                all Google URLs, scopes, and fetch calls
components/                  Profile, Notice
```

## Setup

1. In Google Cloud Console, create an OAuth client (type: Web application).
2. Add both authorized redirect URIs:
   - `http://127.0.0.1:3000/auth/callback`
   - `https://mp-6.vercel.app/auth/callback`
3. creage `.env.example` to `.env.local` and fill in the values.
4. `npm run dev`, then open **http://127.0.0.1:3000** (not `localhost`).


## Gotchas

- Use `127.0.0.1`, not `localhost`. The state cookie is host-specific, so
  starting on `localhost` and returning to `127.0.0.1` fails the state check.
- If the consent screen is in "Testing" mode, add your account under
  Test users, or publish the app.
- `create-next-app`'s `.gitignore` contains `.env*`, which also ignores
  `.env.example`. Add `!.env.example` below it if you want to commit it.
  `.env.local` must stay ignored.
- Scopes are `openid email profile` only (read-only).
-google only makes internal so people with the bu.edu are allowed to oauth
