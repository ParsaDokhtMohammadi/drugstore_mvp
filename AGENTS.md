# AGENTS.md — Persian Pharmacy Storefront MVP

## Mission

Build a polished, interactive, frontend-only pharmacy storefront that Parsa Dokht Mohammadi can demonstrate to real pharmacy owners in Iran. It must feel like a custom-designed commercial product, not a generic AI template or an admin dashboard repurposed as a shop. Design quality, RTL usability, responsive layouts and motion are first-class requirements.

This is a fictional sales demo, not an operating pharmacy. All purchases, authentication, payment and stock are simulated locally. Allow mock checkout for non-medicinal products such as skincare, hair care and personal hygiene; any medicine catalog is informational only. Do not collect prescriptions, real payment details, medical information or offer medical advice. Display a concise Persian demo notice: «این وب‌سایت صرفاً نمونه نمایشی است و فروش واقعی ندارد.» Real deployment would require a backend and verification of applicable pharmacy permissions.

## Required stack

- Vite, React, TypeScript (strict mode).
- Tailwind CSS for styling; CSS variables for design tokens and small amounts of custom CSS where justified.
- React Router for real routes, nested account routes and route guards.
- Motion for React (`motion/react`) for route, entrance, scroll and interaction animations.
- React Context and hooks (optionally useReducer) for local application state; localStorage for persistence.
- Lucide React for consistent utility icons. Use actual images, not icons or SVG drawings in place of product photography.
- No backend, database server, API server, Firebase, Supabase, Next.js, server actions, real payment gateway or real SMS provider. Do not add a heavy component library just to get a default visual style.

## Design direction (highest priority)

Act as a senior product designer before writing UI. Independently define a fictional brand name, logo/wordmark, coherent art direction and a compact design system; record choices in DESIGN.md. Use available frontend-design and image generation skills if installed. Take inspiration from premium beauty retailers, contemporary pharmacy brands and high-quality editorial e-commerce, without copying an existing site's interface or branding.

Recommended starting point: a warm off-white canvas, deep forest/teal green accents, charcoal text, restrained warm neutrals, tactile product photography, and clean editorial typography. AI owns the exact creative direction; change this starting palette if a better cohesive concept emerges. Prefer a light storefront for pharmacy trust and product legibility; do not use purple or default blue-purple gradients. A dark theme is not required.

- Persian-first interface, `lang="fa"`, `dir="rtl"`, self-hosted Persian font where licensing permits (e.g. Vazirmatn). Thoughtful typography scale, strong Persian headings, readable body copy and properly formatted toman prices. Use consistent Persian numerals and LTR isolation for phone numbers or mixed-language references.
- Establish spacing, color, type, button, focus, radius, border, shadow and image-ratio tokens before making components.
- Compose a deliberate page hierarchy: compact utility/header area, prominent search, readable product navigation, a strong editorial hero, curated category/product sections and meaningful footer. Use asymmetry and full-bleed imagery strategically, not everywhere.
- Prefer realistic product packshots on consistent neutral backgrounds, editorial photos of skincare/personal-care products and a purposeful hero image. Use local, optimized WebP/AVIF/JPEG assets with explicit dimensions, alt text and lazy loading below the fold.
- Generate original fictional brand/product visuals or obtain reusable licensed images. Do not use broken remote image URLs, random stock imagery, placeholders or invented claims of medical efficacy. Use neutral demo product descriptions. Keep packaging, names and photography coherent.
- Avoid generic AI aesthetics: gradient blobs, decorative glass panels, oversized SaaS headlines, excessive pills, excessive rounded cards, random icons, identical three-card sections, unnecessary badges, heavy shadows, irrelevant statistics or fake testimonials.
- Design product cards for shopping: strong image, concise name, size/variant, price, optional real mock discount, availability and an accessible add-to-cart action. Do not crowd them.
- Intentional whitespace and grid alignment on desktop; excellent mobile shopping at 360–430 px. No horizontal overflow, clipped Persian text, hard-to-tap controls or desktop layouts simply shrunk to fit.
- Every page must use the same visual language, including account, cart, checkout, empty states and error states. No unfinished template-looking secondary pages.
- Make visual decisions, generate the assets, build the interface, render it, critique it, and iterate. Do not stop at scaffolding or the first screenshot.

## Required storefront

### Home
- Responsive header with fictional pharmacy identity, searchable catalog, category navigation, account and cart with real item-count badge.
- Editorial hero with meaningful Persian copy and working CTA.
- Curated categories: skincare, hair care, body/personal hygiene, oral care and related non-medicinal items.
- Featured and popular mock products; a small editorial promotional section; concise service/contact information.
- Footer with navigation, mock pharmacy hours/contact and credits: Parsa Dokht Mohammadi, GitHub link https://github.com/ParsaDokhtMohammadi (do not represent it as a real licensed pharmacy).

### Catalog and product detail
- Catalog page, category navigation, search by Persian/English names, filters for category, brand, price, stock and sorting.
- Responsive product grid with genuine filtering logic, useful empty states, reset filters, and accessible mobile filter drawer.
- Individual product routes by slug, image gallery, price, size/variant selection, stock, quantity control, short description, add-to-cart and related items.
- Out-of-stock items cannot be purchased. If an informational medicine section is added, never permit simulated or actual checkout of those items.

### Authentication and account
- Mock login with Iranian-style mobile number validation, demo OTP shown in a toast or clearly in the UI, OTP validation, logout.
- Allow a demo account without collecting real user information; label the authentication simulation.
- Persist mock session across reloads. Protect account, order history and checkout routes; return to intended route after login.
- User dashboard: basic mock profile, saved demo addresses, order list and order detail/status. Support editing a demo profile.
- Do not persist OTPs, plaintext passwords or sensitive information. This is UI simulation, not real authentication/security.

### Cart and simulated checkout
- Cart drawer or page with product/variant, quantity, removal, subtotal, stock checks, empty state.
- Checkout: mock delivery/pickup selection, demo address, order summary and a clearly labelled simulated payment button. Do not request real card details.
- Place order only if cart is valid. Create an order ID, store an immutable order snapshot in localStorage, update simulated stock (if stock is tracked), clear the cart once and navigate to a confirmation page.
- Cart and order history must persist on refresh. Prevent duplicate submission on double-click. Show feedback on success and validation errors.
- All actions must work. No dead buttons, fake links, nonfunctional filtering or simulated network dependencies.

### Other routes
- About/contact, not-found page; a lightweight favorites feature is encouraged if it genuinely works.
- Suggested routes: /, /products, /products/:slug, /cart, /login, /checkout, /order-success/:id, /account, /account/orders, /account/orders/:id, /contact, /about, *.
- Support back/forward navigation and direct links; ensure static deployment SPA fallback is documented.

## Motion — mandatory

Use Motion for React, not a handful of generic CSS transitions presented as complete animation. Motion should elevate the brand, communicate hierarchy and support UX.

- Route entry: subtle fade + 8–16px vertical translation, ~250–400ms; implement route-aware transitions with correct keys and scroll restoration. Avoid delaying navigation or blank screens.
- Page load: choreographed staggered reveals of hero text/image, headings and primary content (~40–80ms between related elements). Do not animate every small control independently.
- Scroll: once-only fade + translate for sections and selected product cards, using viewport detection (e.g. whileInView). Trigger near the viewport, not well after the section arrives. Content must remain accessible and visible even with motion disabled; do not reanimate already viewed cards on every scroll.
- Interaction: restrained hover/focus/press states, image scale where appropriate, add-to-cart feedback, animated drawers/modal transitions, cart quantity updates, layout-aware list changes and toasts.
- Respect prefers-reduced-motion using Motion's reduced-motion support; disable movement and unnecessary fades where appropriate. Avoid flashing, scroll hijacking, excessive parallax and long loading animations.
- Animate opacity/transform primarily; avoid expensive layout properties, layout shifts and janky scroll performance. Text and controls must never become inaccessible due to animation.
- Reuse shared motion variants/components (e.g. PageTransition, Reveal, StaggerGroup); keep motion tokens consistent and easy to tune.
- Verify on mobile and desktop, including keyboard navigation, scroll behavior, reduced motion and repeat navigation.

## Local data and architecture

- Seed approximately 24–36 believable, fictional products across categories with local images, names, brand, size/variants, integer toman prices, stock and concise descriptions. No fabricated therapeutic results or medical recommendations.
- Separate typed seed data from UI and business logic. Use JSON or TypeScript seed modules; persist mutable cart, mock auth/profile, favorites, stock and orders in versioned localStorage entries.
- Use integer toman amounts; format consistently at the UI boundary. Calculate all totals from data, not hardcoded labels.
- Safely parse localStorage and recover from invalid/missing state. Provide a documented way to reset demo data. Store no real personal or payment data.
- Prefer feature-oriented architecture such as:
  - src/app/ — router and providers
  - src/components/ — shared primitives and layout
  - src/features/ — catalog, auth, cart, checkout, account
  - src/pages/ — route components
  - src/data/ — seed data
  - src/lib/ — persistence, formatters, validation, motion variants
  - src/types/ — domain types
  - public/images/ and public/fonts/ — optimized local assets
- Avoid gigantic components, duplicate state, unnecessary dependencies, excessive abstractions, and useEffect for values that can be derived directly. Keep types explicit and business logic understandable.

## UX, accessibility and performance

- Use semantic elements, keyboard-accessible controls, visible focus, accessible labels, adequate contrast and meaningful alt text.
- Dialogs/drawers: Escape, backdrop close where appropriate, focus management and body-scroll handling.
- Show useful validation and empty states in Persian. Provide accessible toast feedback, not alerts.
- Keep layout stable as images load, protect against layout shifts, optimize image sizes, lazy-load noncritical assets and use responsive images where beneficial.
- Provide meaningful page titles and metadata even though this is a client-rendered demo. Do not pretend SPA client metadata is equivalent to production SSR SEO.

## Implementation and review process

1. Inspect the repository; preserve existing useful files. If empty, initialize the required stack. Use available design and browser skills, but do not assume unavailable tools exist.
2. Before implementation, create DESIGN.md with brand direction, palette/type/spacing tokens, layout and motion plan. Establish the data model and routes.
3. Build the visual foundation, local assets, responsive shell and home page. Preview early and refine visual quality before replicating patterns.
4. Implement catalog and product detail, then local auth/cart/checkout/account. Complete motion consistently across all routes.
5. Start the development server. Use browser/Playwright if available and inspect screenshots at 1440, 1024, 390 and 360 px; inspect actual visuals, not only markup. Verify Persian text, RTL, imagery, spacing and motion. Make at least one visual refinement pass based on observations. If browser/image-generation tools are unavailable, disclose that and use the best available alternative.
6. Exercise the end-to-end flows: search/filter, select variant, add/edit cart, login OTP, protected routes, mock order, confirmation, refresh, history, logout, empty/out-of-stock cases and mobile navigation. Check reduced motion and keyboard interaction.
7. Run TypeScript checks, lint and production build. Check console for errors, broken images and missing routes. Add focused tests for totals, storage recovery and purchase flow where feasible; avoid unnecessary testing infrastructure.
8. Write a concise README: setup/run/build commands, demo credentials/OTP behavior, persistence/reset, deployment fallback and frontend-only limitations. Do not claim tests were run if they were not.

## Mandatory browser inspection and design iteration

Do not consider the first generated implementation final. Start the development server and use Playwright or an available browser automation skill to open the running application.

- If Playwright is not already available and installation is permitted, install it with `npm install -D @playwright/test` and `npx playwright install chromium`. Prefer existing browser tools if they provide equivalent capabilities.
- Capture screenshots of every major page at desktop (1440×900) and mobile (390×844) resolutions. Include full-page captures and relevant interaction states.
- Actually open and visually inspect the screenshots with an image-capable tool. A passing test, DOM snapshot, or source-code review alone is not a visual review.
- Critique the website as a senior UI/UX designer: visual hierarchy, typography, spacing, alignment, color consistency, image quality, responsive layouts, RTL correctness, generic AI design patterns, animation quality and smoothness.
- Interact with the live website: scroll through sections, navigate between routes, try product filters, open and close menus and drawers, log in, add products to the cart, and complete simulated checkout. Observe animations during interaction; a static screenshot cannot establish animation smoothness.
- Identify concrete design weaknesses, prioritize fixes, implement improvements, capture fresh screenshots, and visually inspect again. Repeat until the experience is polished and no significant visual or functional issues remain, within available resources.
- Do not mark the project complete after the first implementation. Report the pages and viewport sizes inspected, improvements made, tests performed and any limitations. If browser automation or visual inspection is unavailable, state that explicitly instead of claiming the review was completed.

## Definition of done

- npm install, npm run dev and npm run build work; provide actual verification results.
- Every major route is implemented, responsive, visually polished and connected to functional local state.
- Page-load, scroll and interaction animations are intentional, smooth and accessible.
- Purchase and login flows are fully simulated; orders, cart and session survive refresh.
- No backend, real purchases, real sensitive data collection, dangling buttons, placeholder content or broken images.
- Screenshots have been visually reviewed at desktop/mobile sizes when tooling permits; report any unresolved issue.
- Final response includes a brief implementation summary, how to run it and what remains simulated.
