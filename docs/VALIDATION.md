# Release validation — 0.1.0

- Next.js static export and React + Vite production builds passed.
- Both extracted framework-specific ZIP starters built independently.
- Desktop (1440px) and mobile (390px) home views checked; mobile route layouts checked for document overflow.
- Automated axe WCAG 2 A/AA and WCAG 2.1 AA home-view checks reported no violations. This is a scoped automated check, not a full accessibility certification.
- Core frontend demo interactions checked with headless Chrome. No production backend integration is included.

The private platform repository contains the browser regression harness and release builder. Run `npm ci && npm run build` here to reproduce compiler/build checks.
