---
name: openvisit
pitch: Multi-tenant scheduling app for Canadian health clinics, with each clinic’s patient data kept apart.
year: '2026 – now'
kind: In development
featured: true
order: 1
role: Solo — planned in phases and built test-first.
built: 'Staff calendar and manual booking, with double-booking blocked by the database itself: one Postgres exclusion constraint covers every practitioner, room and equipment booking.'
next: Online booking with live availability, then email and SMS reminders.
hardest: 'Keeping patient data isolated between clinics: PostgreSQL row-level security with separate owner and runtime roles, fail-closed tenant scoping, and an isolation spec every tenant-owned table must pass.'
stack: [Rails 8, PostgreSQL, Hotwire, Docker, Kamal]
links:
  - { label: Source, href: 'https://github.com/HalfLife7/openvisit' }
snippet:
  lang: sql
  caption: The double-booking guarantee, from the reservations migration
  href: 'https://github.com/HalfLife7/openvisit/blob/main/db/migrate/20260712150300_add_no_overlap_constraint_to_reservations.rb'
  code: |
    ALTER TABLE reservations
      ADD CONSTRAINT no_overlapping_reservations
      EXCLUDE USING gist (
        resource_id WITH =,
        tstzrange(starts_at, ends_at) WITH &&
      )
      WHERE (status <> 'cancelled');
---

Also has field-level encryption of health data, TOTP two-factor auth, append-only audit logging and tenant-scoped background jobs. Covered by 440 RSpec examples in CI and deployed with Kamal to a Toronto server, with TLS on per-clinic subdomains.
