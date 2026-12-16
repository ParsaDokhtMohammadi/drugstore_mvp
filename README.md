# نارون

Persian RTL pharmacy storefront demo. Use Node 24 and npm.

- Run `npm install` and `npm run dev` for local development.
- Run `npm run lint` and `npm run build` for lint, strict TypeScript and the production bundle. Preview with `npm run preview`.
- With the dev server on port 5173 and Chrome installed, run `node qa.mjs` for browser flows and full-page captures in review/.
- Keep the sample mobile 09000000000 and enter the displayed code 12345. Use fictional names and addresses in the profile and checkout. No messages are sent.
- Reset the demo in the browser console with `localStorage.removeItem("narvan.v1"); location.reload()`. Cart, stock, favorites, session, profile and orders are local to one browser. Use one tab at a time.
- Set `VITE_SITE_URL` to the final public origin in `.env.production.local` before building. This generates absolute social image URLs, canonical URLs, robots.txt and sitemap.xml.
- Deploy `dist/` to a static host. Serve existing files and route directory indexes before any SPA fallback. For dynamic `/order-success/:id` and `/account/orders/:id` URLs, rewrite to `/order-success/index.html` and `/order-details.html` with status 200. Serve `/404.html` with status 404 for unmatched URLs. If the host supports only a single SPA fallback, use `/404.html` with status 200 after existing files and directory indexes. The generated HTML contains route metadata. React renders the page content.
- All products and transactions are fictional. No actual pharmacy services, payments, authentication or secure data storage. Real use would require a backend and verification of applicable pharmacy permissions.

Design notes and image prompts are in DESIGN.md. Estedad is bundled locally via Fontsource.

