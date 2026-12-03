---
name: openvisit
pitch: Multi-tenant scheduling app for Canadian health clinics, with each clinic’s patient data kept apart.
year: '2026 – now'
kind: Production app
featured: true
order: 1
role: Solo — design, build, deploy and run it.
hardest: 'Keeping patient data isolated between clinics: PostgreSQL row-level security with separate owner and runtime roles, fail-closed tenant scoping, and an isolation spec every tenant-owned table must pass.'
stack: [Rails 8, PostgreSQL, Hotwire, Docker, Kamal]
# Add Live / Source / Case study links here if the project is public, e.g.
# links:
#   - { label: Live, href: 'https://…' }
links: []
---

Also has field-level encryption of health data, TOTP two-factor auth, append-only audit logging and tenant-scoped background jobs. Covered by 373 RSpec examples in CI and deployed with Kamal to a Toronto server, with TLS on per-clinic subdomains.
