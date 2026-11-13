<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all visitor-facing copy, image descriptions, and accessibility labels bilingual through the existing LanguageProvider; this keeps language switching consistent across pages.
- Keep generic image sizing resets in the CSS base layer so component and utility dimensions remain authoritative for logos and photographs.
- Job offers live in the `ofertes` table (read publicly via server functions in `src/lib/job-offers.functions.ts`); the static list is gone so offers are managed from /admin without code changes.
- /admin is a client-only route outside the site shell; access is enforced by RLS with `has_role(..., 'admin')`, and public sign-up is disabled so every manually created account is granted admin by a trigger.
- `/actualitat` is a layout route that only renders `<Outlet/>`, with the category list in `actualitat.index.tsx`; each resource page is its own `actualitat.<slug>.tsx`. Keep this shape when adding resources so every page renders standalone with its own head and sitemap entry.
