# APS v0.1 — Versioning Specification

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

APS uses [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html) for agent versions. This document defines versioning rules, tag conventions, and release channel support.

## 2. Agent Versioning

### 2.1 Semantic Versioning

The `agent.version` field MUST conform to Semantic Versioning 2.0.0:

```
MAJOR.MINOR.PATCH[-prerelease][+build]
```

- **MAJOR:** Incremented for breaking changes to the agent's interface (input/output schemas).
- **MINOR:** Incremented for backward-compatible new capabilities or features.
- **PATCH:** Incremented for backward-compatible bug fixes.

### 2.2 Pre-release Versions

Pre-release versions MAY be denoted by appending a hyphen and a series of dot-separated identifiers:

```
1.0.0-alpha
1.0.0-alpha.1
1.0.0-beta.3
1.0.0-rc.1
```

Pre-release versions:
- MUST NOT be served to consumers requesting stable versions.
- SHOULD be used for testing and preview purposes.
- Have lower precedence than the associated release version.

### 2.3 Build Metadata

Build metadata MAY be appended using a plus sign:

```
1.0.0+build.123
1.0.0-beta.1+sha.abc1234
```

Build metadata MUST be ignored when determining version precedence.

## 3. Version Constraints

- The `agent.version` field MUST change for every published release.
- A version, once published to a registry, MUST NOT be overwritten or modified (immutable releases).
- Conformant platforms MUST reject attempts to publish a version that already exists.

## 4. Tags

Agents MAY be associated with distribution tags for aliasing specific versions:

| Tag | Description |
|-----|-------------|
| `latest` | The most recent stable release. Automatically assigned by registries. |
| `next` | The next upcoming release (pre-release channel). |
| `canary` | Experimental or nightly builds. |

### 4.1 Tag Rules

- Tags MUST point to a specific, published version.
- The `latest` tag MUST always point to the highest stable (non-pre-release) version.
- Tags MAY be reassigned to different versions over time.
- Tag names MUST match `^[a-z0-9-]+$`.

## 5. Release Channels

### 5.1 Stable

- Versions without pre-release suffixes (e.g., `1.0.0`, `2.3.1`).
- SHOULD be used in production environments.
- MUST pass all declared test fixtures.

### 5.2 Canary

- Versions with pre-release suffixes indicating experimental status (e.g., `1.1.0-canary.1`).
- MAY contain incomplete features or known issues.
- MUST NOT be served by default; consumers MUST explicitly opt in.
- Conformant platforms SHOULD display a warning when consumers use canary versions.

### 5.3 Beta / Release Candidate

- Pre-release versions following standard conventions (e.g., `2.0.0-beta.1`, `2.0.0-rc.1`).
- Feature-complete but may contain bugs.
- SHOULD pass all declared test fixtures.

## 6. Spec Versioning

The APS specification itself uses a separate versioning scheme:

- **Format:** `MAJOR.MINOR` (e.g., `0.1`, `1.0`, `1.1`)
- **MAJOR:** Incremented for breaking changes to the specification.
- **MINOR:** Incremented for backward-compatible additions.
- Agents declare the spec version they conform to via `aps_version`.
- Conformant platforms SHOULD support multiple spec versions simultaneously.

## 7. Deprecation

- Agents MAY be deprecated by their creators.
- Deprecated agents MUST remain available for existing consumers.
- Conformant platforms SHOULD display deprecation warnings.
- Conformant platforms SHOULD provide a minimum 90-day deprecation notice period.
