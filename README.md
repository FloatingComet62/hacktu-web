This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Track selection

Devfolio handles team registration. `/submit` uses Google sign-in and the verified Google email to find the corresponding Devfolio team. Only the leader can confirm a track.

The landing page’s **Select a track** link opens Google sign-in in a popup if you are signed out, then takes you to `/submit`. Direct visits to `/submit` can redirect automatically on HTTPS. On plain HTTP, such as `http://localhost:3000`, use the **Sign in with Google** button instead; this avoids redirects that can lose Firebase’s sign-in state in storage-partitioned browsers.

Enable Google in Firebase Authentication and add the deployment hostname (and `localhost` for local testing) to Firebase's Authorized domains. For HTTPS deployments, add `https://<hostname>/__/auth/handler` to the Google OAuth client's authorized redirect URIs. Next.js proxies Firebase's auth helper under `/__/auth/` so HTTPS redirects don’t depend on cross-origin storage.

Set `TRACK_SELECTION_API_URL` to the backend base URL before starting or building Next.js. The site proxies `/api/track-selection/*` to that URL. The proposed JSON contract:

| Endpoint | Request | Success |
| --- | --- | --- |
| `GET /team` | Firebase ID token in `Authorization: Bearer <token>` | `{ "team": { "teamId": "abc", "role": "leader", "trackId": null } }`, or `{ "team": null }` if unregistered. `role` is `leader` or `member`; `trackId` is an ID from `app/config.ts` when locked. |
| `POST /selection` | Same auth header; `{ "teamId": "abc", "trackId": "open-innovation" }` | `{ "trackId": "open-innovation" }`. Return `409 Conflict` if the team already locked its track; the page reloads its selection. |

The backend must verify the Firebase ID token for this project, require `email_verified === true` and `firebase.sign_in_provider === "google.com"`, and use the verified email for Devfolio membership. Check that the caller leads the supplied team, validate the track ID, and persist it only if the team's selection is still unset, atomically. The frontend cannot enforce a permanent lock on its own.

### Run the local mock API

Edit `mock/teams.json`. Each team has a unique `teamId`, a `leaderEmail`, a list of `memberEmails`, and an optional `trackId` to start locked. Use the Google account emails you plan to sign in with; keep real addresses out of commits.

With Node.js 22.18+ and the dependencies installed, run these in separate terminals:

```bash
pnpm mock:tracks
```

```bash
TRACK_SELECTION_API_URL=http://127.0.0.1:3419 pnpm dev
```

The mock listens on loopback only and uses real Firebase sign-in. Restart it after editing `mock/teams.json`. Selections made through the site survive restarts in the ignored `mock/.track-locks.json` file. To reset those selections, stop the mock and delete that file; seeded tracks are still controlled by `mock/teams.json`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
