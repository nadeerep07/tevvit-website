# Tevvit — Public Demo Experience & Conversion Guidelines

## 1. Target Experience

The public demo should take **2–3 minutes** to experience end-to-end and leave every prospective business owner thinking:

> *"This would make running my business much easier."*

Speak in **business outcomes**, never internal software jargon:
- **Avoid:** *"Update the work order state to `PENDING_APPROVAL`."*
- **Use:** *"Send your customer a quotation and receive their approval without another phone call."*

---

## 2. The Curated 8-Stage Journey

Every visitor can experience the complete story in either **Guided Experience** or **Explore Freely** mode:

1. **Register a service request** — Quick fictional work order creation in four short steps (customer, item, issue, check), in a side panel like the real app. Photos of the item are optional.
2. **Customer notification** — Simulated WhatsApp registration confirmation appears immediately on the customer phone.
3. **Quotation** — Staff sends a simplified service quotation in one click.
4. **Customer approval** — Visitor taps **Approve** (or **Decline**) directly on the simulated WhatsApp phone; Tevvit Workspace updates instantaneously.
5. **Service progress** — Representative single-click progression while work is underway.
6. **Ready for collection** — Simulated WhatsApp collection alert appears on the customer phone.
7. **Payment & handover** — One-click simulated payment recording and customer handover completion.
8. **Business overview** — Owner Overview recalculates collected revenue and completed work live. The owner can also look at Team Members and Customers, and try the shop's own logo and color on the Branding page.

---

## 3. Synchronized Storytelling

- On desktop (`lg+`), display **Tevvit Workspace** and the **Customer WhatsApp Phone** side-by-side so visitors witness cause-and-effect in real time without hunting between tabs.
- On mobile (`< lg`), provide clean perspective tabs (`Shop team`, `Customer`, `Owner`) with live unread badges so state is never lost.
- Highlight newly arrived WhatsApp messages and updated owner metrics with subtle, reduced-motion-safe visual cues.
- Draw every phone with `src/components/ui/PhoneFrame.tsx`, the phone from the home page. It is scaled to the free height and never made wider.
- At phone size, the bottom bar has the five entries of the app: Home, Orders, New (floating in the middle), Customers and More.
- Open the guide by itself on the first visit only. After that, visitors open it with the **Guide** button.
- The guide's ring belongs to its target. Where the app cuts the target off while scrolling, the ring is cut off too, so it never covers the rest of the page.
- Keep the app, the phone and the next button above the control dock at every window size.

---

## 4. Contextual Conversion Moments

Surface concise, honest outcome messages at peak value moments:
- **After customer approval:** *"Imagine receiving customer approvals without making another phone call."*
- **After collection notification:** *"Keep every customer informed while your team focuses on the work."*
- **After business overview:** *"See how Tevvit can bring your entire service operation together."*

At the end of the journey (or via **Request Full Demo**), present the conversion screen:
- **Headline:** *Imagine this working for your business.*
- **Primary CTA:** *Request a Personalized Demo* (prefills `/contact` with the visitor's submitted name, email, and business name).
- **Secondary CTA:** *Talk to Tevvit*
- **Additional Option:** *Explore Again*

Never use fake urgency, fabricated customer counts, or misleading product claims.
