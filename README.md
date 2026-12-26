# FilmHub

FilmHub is the frontend for movie and TV collections. You can save titles into folders, browse other people's lists, and mark how a title felt with flags.

The UI is available in Russian and English: `/ru` and `/en`.

The backend is not in this repository. Catalog, accounts, collections, and flags work only when the API is reachable at `NEXT_PUBLIC_BASE_API_URL`.

## Requirements

- Node.js 20+
- npm
- a running FilmHub API

Locally the API usually listens on `http://localhost:3000`. Profile images in development may come from `http://localhost:3001`.

## Setup

1. Copy the environment example and fill in your values:

```bash
cp .env.example .env
```

On Windows:

```powershell
Copy-Item .env.example .env
```

2. Install dependencies and start the frontend:

```bash
npm install
npm run dev
```

3. Open [http://localhost:5175](http://localhost:5175). The root path redirects to the default locale.

Without the API the pages still open, but catalog, sign-in, and collections will not load.

## Environment variables

| Variable | Required | Purpose |
| -------- | -------- | ------- |
| `NEXT_PUBLIC_BASE_API_URL` | yes | API base URL, for example `http://localhost:3000` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | for Google sign-in | Google OAuth client ID |
| `NEXT_PUBLIC_GOOGLE_FONTS_API_KEY` | for flag font picker | Google Fonts API key |
| `NEXT_PUBLIC_SITE_URL` | no | Public site URL for SEO. If empty, local default is `http://localhost:5175` |

`.env` is not committed to git.

## Scripts

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Dev server on port 5175 |
| `npm run build` | Production build |
| `npm run start` | Start the built app |
| `npm run lint` | ESLint |
