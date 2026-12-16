# نارون

Persian RTL pharmacy storefront demo. Use Node 24 and npm.

- Run `npm install` and `npm run dev` for local development.
- Run `npm run lint` and `npm run build` for lint, strict TypeScript and the production bundle. Preview with `npm run preview`.
- With the dev server on port 5173 and Chrome installed, run `node qa.mjs` for browser flows and full-page captures in review/.
- Keep the sample mobile 09000000000 and enter the displayed code 12345. Use fictional names and addresses in the profile and checkout. No messages are sent.
- Reset the demo in the browser console with `localStorage.removeItem("narvan.v1"); location.reload()`. Cart, stock, favorites, session, profile and orders are local to one browser. Use one tab at a time.
- Deploy dist/ to a static host. Rewrite unknown navigation URLs to /index.html with status 200 and serve asset files directly. Metadata is client-rendered.
- All products and transactions are fictional. No actual pharmacy services, payments, authentication or secure data storage. Real use would require a backend and verification of applicable pharmacy permissions.

Design notes and image prompts are in DESIGN.md. Estedad is bundled locally via Fontsource.
