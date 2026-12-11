> [!IMPORTANT]
> Hosting: Netlify (project `netgar`, Netgar team), deployed from `main` on every push.
> Every production deploy costs Netlify credits (free plan): work on the `cambios`
> branch (not built) and merge into `main` only when the user asks to publish.
> Database: Supabase project `zypyjbtucqglfdtretsj` (Netgar organization).
> Lovable is no longer used. Images and PDFs live in `public/media/`; the
> `src/assets/*.asset.json` files point there.
> Commits must be authored as agrabolosa-wq <agrabolosa@netgar.com>, otherwise
> Netlify's free plan blocks the deploy.

- Keep all visitor-facing copy, image descriptions, and accessibility labels bilingual through the existing LanguageProvider; this keeps language switching consistent across pages.
- Keep generic image sizing resets in the CSS base layer so component and utility dimensions remain authoritative for logos and photographs.
- Job offers live in the `ofertes` table (read publicly via server functions in `src/lib/job-offers.functions.ts`); the static list is gone so offers are managed from /admin without code changes.
- /admin is a client-only route outside the site shell; access is enforced by RLS with `has_role(..., 'admin')`, and public sign-up is disabled so every manually created account is granted admin by a trigger.
- `/actualitat` is a layout route that only renders `<Outlet/>`, with the category list in `actualitat.index.tsx`; each resource page is its own `actualitat.<slug>.tsx`. Keep this shape when adding resources so every page renders standalone with its own head and sitemap entry.
