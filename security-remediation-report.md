# Security remediation report

Date: 9 December 2026. Baseline/rollback: `67c30c419d53f8941f96efa8f95ab69b8b82a780`.

## Applied correction

Targeted `npm update cross-spawn minimatch --ignore-scripts` updated exactly two lockfile entries:

| Package | Before | After | Scope |
| --- | --- | --- | --- |
| cross-spawn | 7.0.6 | 7.1.2 | ESLint development tooling |
| minimatch nested under typescript-estree | 11.0.9 | 11.0.12 | TypeScript/ESLint development tooling |

The patch changes 12 lockfile lines (six replacements), including the corresponding registry URLs and integrity hashes. Direct dependency versions and package.json remain unchanged. No npm audit fix --force, major upgrade, new subscription or new runtime package was used. Four advisory records are resolved; npm's package-level count falls from two to zero. The production-only audit reports zero.

Application code, Netlify edge rate-limit code, rendering, SEO, verification files, email configuration, environment variables and DNS were not modified. Existing CSP and HSTS were retained after review. This is a dependency-security correction; no unsupported application vulnerability was invented to justify a code change.

## Validation and change control

Lint, explicit tsc --noEmit, production build, request/email tests, pricing tests, 20 additional security cases, all-page browser checks, responsive/interactions checks, accessibility checks and CSP checks passed. See `security-regression-test-report.md` for scope and limits. Pattern-based Gitleaks scans returned no matches in history, source, public assets or browser bundles. The complete lockfile diff was reviewed and contains no credential values. The branch matched origin, the staging area was empty before staging this correction, and only package-lock.json is selected for the consolidated production commit.

The seven requested audit reports are local project-root deliverables. Supporting evidence and temporary audit scripts live under ignored `verification/security-2026-12-09/`; they are not public website assets. Pre-existing local edits are preserved and excluded. Exactly one security push was performed: commit `1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0`, containing only package-lock.json. Its live build marker and preserved sitemap/robots/Naver/API behavior were observed; details are in `security-production-verification.md`.

## Remaining work

No unresolved finding from the four known package advisories remains in the post-update npm audit. Account-level controls, preview isolation, actual inbox authentication/delivery and privacy decisions remain unverified or need owner approval. A stricter CSP and stronger DKIM keys are optional follow-up engineering/account work, not silently applied changes. The account checklist separates these from confirmed vulnerabilities.

Rollback options: Netlify can republish the recorded baseline deploy, or the owner can authorize a new git revert of the lockfile patch. No force-push or history rewrite is needed. Rolling back reintroduces the development-package advisories.
