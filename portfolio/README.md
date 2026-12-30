# Aziz BM — editable portfolio source

Source for https://azizverse.github.io/.

Run `npm ci`, then `npm run dev` for local development.
Run `npm run lint` and `npm run build` before publication.

`src/content.ts` holds public copy, projects, contact links, and the production URL.
`src/App.tsx` holds components and sharing interactions.
`public/assets/abm-logo.svg` is the refined logo.

`src/invoice/` is the invoice check demo at `/invoice-demo/`. It reads PDFs in the browser with fixed rules. `npm run check:invoice` tests the reader; `scripts/make-samples.py` creates the invented invoices.

`src/payment/` is the payment matching demo at `/payment-demo/`. It matches a bank statement with an invoice list (CSV or .xlsx) in the browser with fixed rules. `npm run check:payment` tests it.

`src/support/` is the support assistant demo at `/support-demo/`. It sorts invented tickets, finds a help article by word search and drafts a reply for a person to check. No AI model. `npm run check:support` tests it.

Deployment uses the static build in `dist/`. See the repository-root README for GitHub Pages publication instructions.