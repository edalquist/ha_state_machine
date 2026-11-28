# Project Guidelines

## Release Management (`release-please`)

Releases, version bumps, release notes in `CHANGELOG.md`, and Git tags (`X.Y.Z`, without a `v` prefix) are managed **exclusively** by `release-please` (`.github/workflows/release-please.yml` and `release-please-config.json`).

### 1. Do NOT Manually Bump Versions or Edit `CHANGELOG.md`

- **Never** manually bump `"version"` in `custom_components/state_machine/manifest.json` or `.release-please-manifest.json`, and **never** manually add release sections to `CHANGELOG.md` in regular feature, fix, or refactor commits.
- Manually bumping `.release-please-manifest.json` without a corresponding `X.Y.Z` Git tag/release breaks `release-please`'s tag boundary lookup, causing cumulative changelogs across the entire repo history and double-bumped versions.
- `custom_components/state_machine/manifest.json` is kept in sync automatically via `release-please-config.json` (`type: "json"`, `jsonpath: "$.version"`). If any non-JSON `extra-files` using `type: "generic"` are added in the future, preserve their `# x-release-please-version` inline comments.

### 2. Use Conventional Commits

Format commit subjects using Conventional Commits so `release-please` computes the SemVer bump and changelog section automatically:

- **`feat:`** or **`feat(<scope>):`** -> **MINOR** (`X.(Y+1).0`), listed under **Added**.
- **`fix:`** or **`fix(<scope>):`** -> **PATCH** (`X.Y.(Z+1)`), listed under **Fixed**.
- **`feat!:`**, **`fix!:`**, or a **`BREAKING CHANGE:`** footer -> **MAJOR** (`(X+1).0.0`).
- **`perf:`**, **`refactor:`**, **`revert:`** -> listed under **Changed** (no MINOR/MAJOR bump on their own).
- **`docs:`**, **`chore:`**, **`ci:`**, **`test:`** -> hidden from release notes.
