# Tevvit — Public Demo Security & Exposure Audit

**Repository:** `tevvit-web` (Official Company Website — `tevvit.com`)
**Audit Date:** 2026-12-10
**Scope:** `/demo/`, `/demo/register/`, `/demo/experience/`, `/contact/`, `/privacy-policy/`, `next.config.ts`, and static export bundle (`out/`).

---

## 1. Security Assumptions & Architecture Boundaries

- Everything delivered to a visitor's browser is assumed to be **public, inspectable, and copyable**.
- `tevvit-web` is a static Next.js export (`output: "export"`) with **zero production backend connections**, **zero database access**, **zero authentication**, and **zero real WhatsApp or payment API integrations**.
- The registration form (`/demo/register`) is a **lead-capture mechanism**, not a security boundary.
- Only one external API endpoint is called by the demo flow: `https://api.web3forms.com/submit` (strictly for initial visitor contact & business details when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is configured). Simulated work orders, quotes, payments, and WhatsApp messages never leave the browser.

---

## 2. Feature Exposure Classification & Remediation Matrix

| Audited Area / Feature | Prior State | Classification | Risk / Finding | Action Taken |
| :--- | :--- | :--- | :--- | :--- |
| Full 4-section Create Work Order form (serials, country codes, accessories, technician dropdown, 3-way comm mode) | Exposed in `CreateOrderModal` | **PRIVATE** | Mirrored production intake schema and overwhelmed first-time visitors. | Simplified to a clean 4-field fictional request form (Customer, Category, Item, Issue). |
| Itemized Parts + Labour + Versioned Quotation Builder (`v1`/`v2`) | Exposed in `OrderPanel` | **PRIVATE** | Exposed internal quotation versioning and pricing breakdown mechanics. | Simplified to a single representative quote amount & short summary note. |
| Edge-case state machine (`NOT_POSSIBLE`, `CANCELLED`, manual phone/in-person override) | Exposed in `OrderPanel` | **PRIVATE** | Reproduced internal operational state transitions unnecessary for marketing. | Replaced with a curated 8-stage linear outcome journey (`New` → `Quoted` → `In Progress` → `Ready` → `Completed`). |
| Payment method selector (`Cash`/`Card`/`Bank Transfer`) & outstanding ledger | Exposed in `OrderPanel` & `OwnerView` | **PRIVATE** | Added financial complexity beyond marketing demonstration value. | Simplified to one-click simulated payment recording and collected revenue update. |
| Multi-branch dropdown (`Dubai Service Center` / `Abu Dhabi Branch`) & Settings editor | Exposed in `OwnerView` & `StaffView` | **PRIVATE** | Exposed administrative configuration and branch scoping. | Removed admin settings editor and multi-branch filter; kept read-only personalized business overview. |
| Staff Web Dashboard & Work Order Queue | Exposed in `StaffView` | **PUBLIC** | Safe and effective when simplified. | Retained in simplified form with synchronized customer phone preview. |
| Customer WhatsApp Simulation (Registration, Quotation Approve/Decline, Ready, Completed) | Separate tab only | **PUBLIC** | High marketing value, but hiding it in a separate tab reduced the "aha" moment. | Placed side-by-side on desktop (and tabbed on mobile) so updates appear live beside Staff Web. |
| Owner Overview & Throughput Chart | Exposed in `OwnerView` | **LIMITED** | Valuable for demonstrating business visibility; keep metrics basic. | Retained simplified KPI cards + throughput chart; removed detailed tabular ledger & branch filters. |
| Mobile App Preview | Exposed in `MobileView` | **PUBLIC** | Strong cross-platform value signal. | Retained streamlined technician update preview synced to the same state. |
| Super Admin, Tenant Provisioning, Auth/RBAC, Webhooks, Real APIs | Not present | **INTERNAL** | Must never enter `tevvit-web`. | Verified absent across source and `out/` bundle. |

---

## 3. Frontend Security & Build Verification Checklist

- [x] **No production secrets or private env vars** in `src/` or `out/` (only `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` referenced for client-side Web3Forms lead delivery).
- [x] **No production backend/database/auth/WhatsApp/payment endpoints** in `src/` or `out/`.
- [x] **No source maps distributed** (`productionBrowserSourceMaps: false` explicitly set in `next.config.ts`; verified 0 `.map` files in `out/`).
- [x] **Route-level lazy loading** for `InteractiveDemoExperience` via `next/dynamic` so homepage and corporate pages do not bundle demo engine code.
- [x] **Lead capture hygiene:** honeypot anti-spam field (`botcheck`), input validation, duplicate-submission prevention, accurate privacy disclosure, and graceful non-blocking fallback if submission fails.
- [x] **Zero real customer data:** all demo records are clearly labeled fictional industry templates stored only in browser memory / `sessionStorage`.

---

## 4. Remaining Risks & Founder Decisions

1. **Web3Forms Client Key Visibility:** `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is intentionally a public client-side form token (standard for Web3Forms static sites). If spam volume grows, enable Web3Forms domain restriction / hCaptcha in the Web3Forms dashboard or move lead capture to a lightweight serverless proxy.
2. **Future Private Demos:** When offering deeper operational walkthroughs to qualified prospects, host them in a genuinely access-controlled environment (authenticated staging tenant), never behind a hidden route on `tevvit.com`.
