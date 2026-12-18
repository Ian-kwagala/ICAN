# Imani Children's Abilities Network (ICAN) — Official Website

Informational, admissions, and community outreach website for **Imani Children's Abilities Network (ICAN)** (*"Promoting Every Child's Potential"*), serving vulnerable and special-needs children in Uganda through **two inclusive schools and a supported children's home**.

## 9 Website Modules

1. **Home (`/`)** — Welcome banner, Vision & Mission, 3 ICAN institutions, *What We Do* pillars, *Why ICAN?*, and quick portal links.
2. **Academic Performance (`/academics`)** — UNEB PLE results table, subject distinction rates, and Individualized Education Plan (IEP) progression milestones.
3. **Admissions (`/admissions`)** — School admission guidelines, children's home PSWO referral policy, UGX termly fees & bursary table, downloadable PDF prospectus/checklists, and online application form (with online database logging + direct Email & WhatsApp options).
4. **About Us (`/about`)** — Organisation profile, core beliefs, 6 integrated child-centered services, executive leadership, and child-safeguarding commitment.
5. **Gallery (`/gallery`)** — Interactive guided campus video story reels and filterable photo gallery with lightbox preview.
6. **Clubs & Activities (`/clubs`)** — Traditional music & drumming, painting & tailoring, unified adaptive sports, Uganda Sign Language club, kitchen gardening, and STEM makers.
7. **School Community (`/community`)** — Headteachers, residential matron, social workers, therapists, family-strengthening programmes, and upcoming term calendar.
8. **News & Announcements (`/news`)** — Filterable official notices, admissions alerts, and outreach updates.
9. **Contact Us (`/contact`)** — Telephone/WhatsApp desks, official emails, inquiry form, and interactive Google Maps campus locator (Ntinda, Wakiso, and Mukono).
10. **Support / Donate Modal** — Sample **MTN Mobile Money (MoMoPay)** and **Airtel Money** merchant details structured for future Admin Portal editing.

## Developer Content Editing & Future Admin Portal Readiness

- All structured content, news items, fees, staff profiles, and MTN/Airtel payment channels live in [`shared/icanSeedData.js`](./shared/icanSeedData.js).
- Bump `CATALOG_VERSION` in `shared/icanSeedData.js` whenever editing code content so `server.js` syncs the updated modules into the `site_catalog` collection.
- Online admission applications (`admission_applications`) and contact messages (`contact_inquiries`) are stored with owner-scoped security rules, ready for a future role-gated Admin Portal.

## Local Development

```bash
bun install
bun run build
npm start
```
