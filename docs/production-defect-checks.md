# NDA link and homepage image fixes

Verified in the local preview; not published. The live ranksarthi.com homepage still uses the old portrait URLs until publication.

## Changes
- No existing NDA mock-test destination was found. Removed its links from the NDA homepage, shared navigation and related links, and removed the planned-only registry entry. No replacement page or redirect was created.
- Recovered the exact original Pallavi and Mrs. Aparna Arya portraits. Stored both unchanged in public/images and used root-relative addresses.
- Preserved all portrait alt text and added explicit 1122 × 1402 dimensions. React's generated image preload links now automatically use the same root-relative addresses; no head metadata was edited.
- No routing files, canonicals, robots, sitemap implementation, redirects, pricing, launch-offer logic or diagnostic functionality were changed.

## Acceptance checks
1. PASS in preview: homepage response HTML has zero occurrences of lovable.app and __l5e.
2. PASS in preview: all 24 homepage images load on desktop (1178 × 889) and mobile (390 × 844), with zero 404 responses, page errors or horizontal overflow. Both portrait preloads match the new image addresses.
3. PASS for all 47 distinct internal links rendered on /nda: each final response is HTTP 200. External source sites and non-HTTP links are outside this internal-link check.
4. PASS: literal search for /nda/mock-tests returns no results in source or public files. No new route was built.
5. Changed files are listed below.

126 automated tests pass; latest automatic build reports build OK.

## Asset-reference audit
No other production image references to the preview host remain in application source. Asset-pointer JSON files remain as source provenance, not active faculty-image URLs. The generated preview-auth host allowlist was not edited: it classifies previews and is not an image reference. The presentation's existing background-music URL is an audio reference, not an image; it was left unchanged under the instruction not to alter other pages.

## Files changed for this request
- public/images/pallavi-biology-zoology-expert-rank-sarthi.png
- public/images/aparna-arya-biology-zoology-faculty-rank-sarthi.png
- src/content/academic-profiles.ts
- src/components/academic/FacultyPhoto.tsx
- src/content/platforms.ts
- src/components/nav-data.ts
- src/content/urls.ts
- src/lib/production-assets.test.ts
- AGENTS.md (updated portrait-delivery rule)
- roadmap.md (verification checklist)
- docs/production-defect-checks.md (this report)

Existing unrelated package.json and bun.lock changes were not part of this fix.
