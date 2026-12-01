# Research module development

Owned paths: this directory and `public/media/research/`. Keep the module self-contained. The fixed export in `summary.js` is `getResearchSummary()`, returning `{ innovations: SummaryItem[], team: SummaryItem | null, about: SummaryItem | null }`.

Use `services/research.js` for innovation queries, team records and the company introduction. Innovation Markdown must have unique lower-case ids matching filenames and required shared fields. Team JSON is an array of `{ id, name, role, image, imageAlt, bio, published, order }`; only publish approved public information. `AboutView.vue` retains `id="contact"`, and company contact details come from `src/config/site.js`.

The initial research service returns empty published content and null team/about summaries. No people, credentials, achievements or contact details are invented. `npm run dev` previews this module; use the root contract check and build commands before handoff.

Innovation entries may set an optional `section`: `technology` or `achievement`; entries without it appear under research directions.
