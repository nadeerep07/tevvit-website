# Tevvit Website (`tevvit-web`) — Repository Guidelines

This repository hosts the official corporate website (`tevvit.com`) and curated public interactive demo for **Tevvit**.

## Brand & Design Invariants
- **Tagline:** *Make better happen.*
- **Official Palette:** Electric Indigo `#4F46E5`, Periwinkle `#818CF8`, Midnight `#101828`, Off-White `#F8FAFC`.
- **Official Logo Assets:** Located in `public/brand/`. Never regenerate, approximate, or alter the official Tevvit symbol or wordmark.
- **Honest Claims:** Never fabricate customer counts, testimonials, partner logos, revenue stats, or availability claims.

## Public Demo Exposure Policy (Mandatory)
Read `docs/PUBLIC_DEMO_EXPOSURE_POLICY.md`, `docs/DEMO_SECURITY_AUDIT.md`, and `docs/DEMO_EXPERIENCE_GUIDELINES.md` before modifying anything under `src/app/demo/` or `src/components/demo/`.

The public demo is a **curated marketing simulation**, not a public deployment of the production Tevvit application.

Whenever a new production feature is considered for the public demo, evaluate all six criteria:
1. Does it provide meaningful customer acquisition value?
2. Can the benefit be demonstrated through a simplified interaction?
3. Does it unnecessarily reveal proprietary implementation details?
4. Does it expose advanced commercial or administrative functionality?
5. Would a private product demonstration be more appropriate?
6. Is the demonstrated functionality genuinely supported by Tevvit?

**Strict Prohibitions:**
- Never import production backend/application modules, internal API contracts, database schemas, auth/RBAC code, Super Admin screens, or real WhatsApp/payment integrations into `tevvit-web`.
- Never commit secrets or private environment variables.
- Never distribute production browser source maps (`productionBrowserSourceMaps: false`).
- Never transmit simulated demo orders, messages, payments, photos, or logos to external services. Only the initial registration lead form submits, to Web3Forms and to the leads Google Sheet (`src/lib/leadDelivery.ts`), when configured.
- Do not automatically synchronize new production features into the public demo.
