---
type: how-to
---

# Development

How to set up a checkout, run the gates, and find the cause of a failure. The
rules are in [CONTRIBUTING.md](../CONTRIBUTING.md).

## Set up

1. Install the Node version in `.nvmrc`: `nvm install`.
2. Install the dependencies: `npm ci`.

To rebuild `pcre2.wasm`, follow [building.md](building.md).

## Run the gates

[CONTRIBUTING.md](../CONTRIBUTING.md#pull-requests) gives the five gates. CI
runs the same commands.

To run one test file, use `npx vitest run src/path/to/file.test.ts`. To run
the tests that have a name, use `npx vitest run -t "part of the name"`.

To run a shared check locally, clone `shared-workflows` next to this
repository, and run its script from here:

```bash
node ../shared-workflows/.github/actions/docs-check/docs-check.mjs
```

## Traps

Add a trap here when it costs a contributor time and a check cannot find it.
Give the symptom first, then the cause, then the fix. If a trap belongs to an
area, put it in the topic file of that area: [ci.md](ci.md),
[testing.md](testing.md), [code-style.md](code-style.md),
[dependencies.md](dependencies.md), [documentation.md](documentation.md) or
[building.md](building.md).

## The hooks

`scripts/check.mjs`, its checks in `scripts/checks/`, `scripts/check-hook.mjs`,
`scripts/hooks-path.mjs`, `.githooks/` and `.claude/settings.json` come from
[repo-template](https://github.com/Bimmiest/repo-template) through the
[template sync](https://github.com/Bimmiest/repo-template/blob/main/docs/ci.md#the-template-sync).
Do not change them here. Change them in
repo-template, and the sync opens a pull request here. The rules and the
reasons are in repo-template's ADR 0006 and its `docs/ci.md`.

- CI runs the rule checks on each pull request. Only CI enforces.
- The Claude Code hooks run the same checks at each edit, commit and push,
  and run `npm run gates` before `gh pr create`.
- This package is a git dependency of other repositories, and npm runs a
  `prepare` script when it installs one. So this repository has no
  `prepare` script, and the git hooks are off until you turn them on. Run
  `node scripts/hooks-path.mjs` once in each checkout.
