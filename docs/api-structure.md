# ClaryFi API structure

## Client access
- Supabase Auth for email magic link or SSO.
- Supabase PostgREST for direct table access in trusted frontend flows.
- Edge Functions for privileged workflows such as webhook ingestion, billing sync, and document checks.

## Resource map
- `GET /rest/v1/customers` list customers by organization.
- `POST /rest/v1/customers` create customer.
- `PATCH /rest/v1/customers?id=eq.<uuid>` update customer.
- `GET /rest/v1/deals` list deals.
- `POST /rest/v1/deals` create deal.
- `GET /rest/v1/activities` fetch activity timeline.

## Edge Functions
- `POST /functions/v1/create-organization`
- `POST /functions/v1/invite-user`
- `POST /functions/v1/sync-billing`
- `POST /functions/v1/run-risk-score`

## Frontend modules
- `src/lib/supabaseClient.js` initializes Supabase.
- `src/pages/*` contains routed screens.
- `src/components/*` reserved for reusable CRM widgets.

## Deployment
- Frontend deploys to Vercel or Netlify with Vite build output.
- Supabase project handles Postgres, Auth, Realtime, and storage.
