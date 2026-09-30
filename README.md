# Banking Examinations Master Tracker

Local-first Next.js dashboard for mocks, PYPs, sectional scoring, countdowns, analytics, custom patterns, themes, and browser JSON backup.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Vercel deployment

1. Push this repository to GitHub.
2. Import it into Vercel.
3. Confirm the framework preset is **Next.js**.
4. Keep the default root directory for this single-app repository.
5. Deploy.

The app needs no environment variables, backend, database, or custom server. Tracker records are persisted only in browser LocalStorage and backups are exported/imported as browser JSON downloads.
