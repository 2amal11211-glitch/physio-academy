# Physio Academy

An independent, free, bilingual (Arabic/English) academic physiotherapy encyclopedia.

## Included in this starter

- Next.js App Router application
- Arabic and English locale routing (`/ar`, `/en`)
- RTL/LTR document direction
- Classic academic visual system
- Home page and initial section pages
- Learning paths index
- Initial PostgreSQL/Supabase schema
- Supabase browser and server client helpers
- Environment variable template

## Requirements

- Node.js 20.9+
- npm
- A Supabase project (optional for the initial static UI; required for accounts and persistence)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/ar` or `http://localhost:3000/en`.

The initial UI works without Supabase credentials. Supabase helpers will require valid environment variables when used.

## Supabase setup

1. Create a Supabase project.
2. Copy the Project URL and anon/publishable key into `.env.local`.
3. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
4. Configure authentication providers and redirect URLs.
5. Review and harden RLS policies before enabling editorial workflows.

## Project structure

- `src/app/[locale]`: localized pages
- `src/components`: shared interface components
- `src/lib/sections.ts`: initial bilingual section catalogue
- `messages`: UI translations
- `supabase/migrations`: database schema

## Important production notes

- The current pages are structural placeholders, not approved medical content.
- Clinical content must be reviewed by qualified physiotherapy/health professionals.
- The initial schema is a foundation and requires security review before production.
- Quiz answer keys must never be exposed to public client queries. Validate answers server-side.
- Add role-protected editorial routes and server-side authorization before launching an admin dashboard.
- Add database triggers for profile creation and updated_at timestamps before production.
- Verify image licensing and attribution for every educational asset.
- This encyclopedia is educational and is not a substitute for individual assessment or professional care.

## Next implementation milestones

1. Add full responsive mobile navigation.
2. Add real search indexing across bilingual content.
3. Add admin/editorial interface with review workflow.
4. Add server-side quiz grading.
5. Add account dashboard and saved progress.
6. Add lesson authoring schema and bilingual CMS.
7. Add accessibility, security, performance, and content QA.
