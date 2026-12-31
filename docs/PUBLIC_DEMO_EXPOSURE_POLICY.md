# Tevvit — Public Demo Exposure Policy

## 1. Purpose

The interactive demo on `tevvit.com` (`/demo`, `/demo/register`, `/demo/experience`) is a **customer acquisition and product storytelling tool**, not a public deployment of the production Tevvit Service Operations Platform.

Its job is to show prospective customers **what business outcomes Tevvit delivers** — fewer manual status calls, faster quotation approvals, clearer daily operations, and instant owner visibility — while protecting Tevvit's proprietary engineering, operational rules, and competitive advantages.

> **Guiding Principle:** Show enough of Tevvit to make customers want the product, without exposing more of the product than necessary. Sell the business outcome, not the implementation.

---

## 2. Classification Tiers

Every product capability must be classified before it is ever considered for `tevvit.com`:

| Tier | Definition | Where It Lives |
| :--- | :--- | :--- |
| **PUBLIC** | Safe, simplified, high-value customer acquisition capability. | Interactive public demo (`/demo/experience`). |
| **LIMITED** | Lightweight visual preview that communicates value without exposing full admin controls or underlying logic. | Selective preview inside `/demo/experience` or static showcase on `/products`. |
| **PRIVATE** | Full operational workflows, advanced configuration, commercial/billing rules, and detailed reporting. | Live sales demonstrations in an access-controlled environment. |
| **INTERNAL** | Platform infrastructure, Super Admin, tenant provisioning, auth/RBAC, webhooks, and developer tooling. | **Never** exposed on `tevvit.com` (not even as locked navigation items). |

---

## 3. Public Feature Boundaries

### PUBLIC (Approved for Public Demo)
- Simplified operational dashboard (queue + live KPIs).
- Simplified work order registration (fictional customer, item, issue, category, optional ready date, optional item photos that never leave the browser).
- Representative 5-step service workflow (`New` → `Quotation Sent` → `In Progress` → `Ready` → `Completed`).
- Synchronized simulated customer WhatsApp notifications (registration, quotation approval/decline, ready for collection, completion).
- Simplified quotation sending and customer approval/decline interaction.
- Simplified simulated payment recording and handover completion.
- Basic business owner overview (collected revenue, active jobs, pending approvals, throughput).
- Selected technician mobile app preview.

### LIMITED (Preview Only — No Full Admin Controls)
- Industry personalization (lightweight static demo templates for Electronics repair, Home appliance services, and General service business).
- Customer list preview (read-only summary derived from fictional demo orders), for the team and for the owner.
- Team Members list for the owner (fictional names and staff codes, read-only).
- Branding preview for the owner (logo and color, applied only in the visitor's browser).
- More page, a short list of links that lead only to pages of this demo. It has no entries for accounts, billing, categories, message settings or reports.
- Technician assignment display (static representative names, no scheduling/HR controls).
- Basic throughput bar chart (no BI/export/custom report builder).

### PRIVATE (Reserved for Controlled Sales Demonstrations)
- Full production intake form (multi-section custom fields, serial tracking, accessory checklists).
- Multi-version quotation engines, itemized parts/labour pricing calculators, tax/discount rules.
- Edge-case operational state machines (`Repair Not Possible`, cancellations, manual override policies, communication mode matrices).
- Multi-branch filtering, staff management (adding, editing, logins, history), role-based permissions, custom workflow builders.
- Advanced analytics, accounting exports, and subscription/commercial configuration.

### INTERNAL (Strictly Prohibited)
- Super Admin console and organization onboarding/provisioning.
- Tenant isolation, database schemas, API contracts, auth/session implementation.
- Production WhatsApp Cloud API / webhook verification logic.
- Real payment gateways, secrets, private environment variables, internal documentation, or real customer data.

Do **not** display PRIVATE or INTERNAL features as locked/greyed-out navigation items in the public demo, as doing so reveals the full product roadmap and feature catalogue unnecessarily.

---

## 4. Mandatory 6-Point Gate for Future Demo Changes

Whenever a new production feature is proposed for the public website demo, evaluate all six questions before writing code:

1. **Does it provide meaningful customer acquisition value?**
2. **Can the benefit be demonstrated through a simplified interaction?**
3. **Does it unnecessarily reveal proprietary implementation details?**
4. **Does it expose advanced commercial or administrative functionality?**
5. **Would a private product demonstration be more appropriate?**
6. **Is the demonstrated functionality genuinely supported by Tevvit?**

Do **not** automatically mirror production features into `tevvit-web`. Every addition must be explicitly curated.
