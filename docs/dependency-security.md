# Dependency security review — 2026-10-07

Updated Next.js and eslint-config-next to 16.4.0, sharp to 0.35.5,
and refreshed dependencies within their existing major versions. The lockfile
includes the patched versions for all 77 Dependabot alerts open before this
change (6 critical, 32 high, 35 medium, 4 low).

The PostCSS override now requires 8.5.29. postcss-selector-parser is overridden
to ^7.1.6 to fix GHSA-rj75-hqrm-r3gf in @tailwindcss/typography's older dependency.

## Advisories without published fixes

These packages remain installed. They are not exposed to attacker-controlled
inputs in this application; dismissal is a reachability decision, not a patch.
Reassess if their use changes or upstream publishes a fix. Keep Dependabot enabled.

- **GHSA-vfj7-8cjw-p6xm — braces <=3.0.3 (high):** used by fast-glob /
  micromatch in ESLint and shadcn tooling. The site does not accept glob patterns
  from requests or execute this tooling on user input. Patterns are controlled
  by repository code/configuration. There is no patched npm release as of review.
- **GHSA-hp3w-g68c-fv3c — sprintf-js <=1.1.3 (medium):** comes from
  gray-matter → js-yaml 3 → argparse's CLI help formatter. lib/blog.ts reads
  committed content/blog/*.mdx with gray-matter; it does not use argparse's CLI
  or pass request-controlled format strings to sprintf. There is no patched
  npm release as of review.

A raw `pnpm audit` reports these two advisories; no global audit suppression is
configured. GitHub may retain fixed/dismissed alerts in its history.

## Validation

`pnpm test` passed (ESLint, TypeScript, production build).
Playwright: 27 passed, 2 skipped, 1 failed. The failure is the pre-existing
rolling contribution graph test hardcoding two July labels; on the October
review date the graph contains only one July label. No application code changed.

# Follow-up review — 2026-11-04

All 20 open Dependabot alerts (#137–157, excluding #151) are resolved by
updating Next.js/eslint-config-next to 16.4.5, React/react-dom to 19.3.1,
and refreshing compatible dependencies and the lockfile. Each advisory's
vulnerable version range was checked against every installed lockfile package.
Other tools stay on their existing major versions to avoid unrelated migrations.

Minimatch 9+ consumers are overridden to ^11.0.1 for GHSA-g3hv-75wg-m249.
The older minimatch 3 API used by ESLint is incompatible with a blanket override.
Its patterns come from repository-controlled ESLint configuration, never HTTP
requests. The advisory describes optimizationLevel >= 2 preprocessing, which
is not present in minimatch 3. No compatible patched 3.x release is available.

GHSA-gcqx-w48m-w2h4 (deepmerge 4.3.1, low) has no published fixed release.
It is pulled in by shadcn's CLI/registry tooling. The application imports
shadcn/tailwind.css only, not its JavaScript or deepmerge, and does not merge
request-controlled objects with this library. Use only trusted registries when
running the CLI. A raw audit still reports this and the older minimatch version;
no global audit suppression was added.

The previously documented braces and sprintf-js advisories are no longer
reported by the current npm audit response. Historical dismissals remain in
GitHub's alert history.

# Follow-up review — 2026-12-08

Resolved all three open Dependabot alerts (#160–162) by requiring minimatch
11.0.11 for modern consumers and cross-spawn 7.1.2 for 7.x consumers. The
cross-spawn override also covers additional critical/high advisories reported
by npm audit. Legacy minimatch 3 consumers retain their compatible API.

Verified every original alert's vulnerable range against the complete lockfile:
no affected versions remain for those alerts. `pnpm audit` reports zero
vulnerabilities. No alerts were dismissed or audit exceptions added.
Validation: ESLint, route generation, TypeScript, and production build.
