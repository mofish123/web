# Business module development

Owned paths: this directory and `public/media/business/`. Keep the module self-contained. The fixed export in `summary.js` is `getBusinessSummary()`, returning `{ products: SummaryItem[], solutions: SummaryItem[] }`.

Use `services/catalog.js` for products, categories and solutions. Markdown files under `content/products/` and `content/solutions/` need unique lower-case ids matching the filename, required fields, and `published: true` only after content approval. Services enforce publication filtering and stable ordering. Product category objects are `{ id, label }`. Detail lookup returns `null` when absent. Empty lists should keep their pages usable and display the shared empty state.

Summary cards are generated only for published, featured entries and use internal detail routes. `npm run dev` previews this module. `npm run check:contracts` and `npm run build` verify the shared base. The `example-*` Markdown is a local schema demonstration; it is replaced by an empty record during production build and must not be published.

Categories live in `data/categories.js`; list pages read `?category=` (category id or label). `images` drives the gallery and the full-screen viewer in `components/`. Solutions may set an optional `categoryId`.
