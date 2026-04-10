# ClaryFi

Launch-ready starter for a finance operations CRM built with React, Vite, and Supabase.

## Features
- Deployable Vite frontend
- Dashboard, customers, deals, and settings screens
- Supabase client wiring
- Multi-tenant schema with RLS
- API and edge-function structure docs

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Supabase setup
1. Create a Supabase project.
2. Run the SQL migration in `supabase/migrations/0001_claryfi_init.sql`.
3. Add values from `.env.example`.
4. Configure auth redirects for local and production URLs.
