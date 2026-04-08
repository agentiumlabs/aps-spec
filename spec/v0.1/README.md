# APS v0.1 — Specification Overview

**Status:** Draft
**Date:** 2026-04-08

## Introduction

The Agent Packaging Standard (APS) v0.1 defines a portable, implementation-agnostic format for packaging, versioning, and distributing AI agents. This specification establishes the structure, metadata, and validation rules that every APS-compliant agent MUST follow.

## Specification Documents

| Document | Description |
|----------|-------------|
| [manifest.md](manifest.md) | The `agent.yaml` manifest — identity, capabilities, runtime, pricing, security |
| [capabilities.md](capabilities.md) | Capability type definitions and schemas |
| [runtime.md](runtime.md) | Runtime engines, resource specifications, and execution constraints |
| [pricing.md](pricing.md) | Pricing model definitions |
| [security.md](security.md) | Security permissions, sandboxing, and data handling |
| [versioning.md](versioning.md) | Semantic versioning, tags, and release channels |
| [testing.md](testing.md) | Test fixture format and validation |
| [protocols.md](protocols.md) | Protocol bindings — A2A, MCP, REST |

## Conformance

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in these documents are to be interpreted as described in [RFC 2119](https://datatracker.ietf.org/doc/html/rfc2119).

An implementation is APS v0.1 conformant if it:

1. Accepts and correctly parses any valid `agent.yaml` manifest as defined in [manifest.md](manifest.md).
2. Validates manifests against the [JSON Schema](../../schemas/agent.schema.json) provided.
3. Supports all REQUIRED fields and respects default values for OPTIONAL fields.
4. Honors declared capability types as defined in [capabilities.md](capabilities.md).
5. Enforces runtime constraints as specified in [runtime.md](runtime.md).

## Design Principles

- **Portability** — APS manifests MUST be interpretable by any conformant platform, not tied to a single implementation.
- **Simplicity** — A minimal valid manifest SHOULD require no more than 5 top-level fields.
- **Extensibility** — New capability types and protocol bindings MAY be added in future versions without breaking existing manifests.
- **Validation** — Every manifest MUST be machine-validatable via the provided JSON Schema.
- **Security by default** — Agents MUST be sandboxed and network-restricted unless explicitly configured otherwise.

## Notational Conventions

- YAML is the canonical format for `agent.yaml` manifests.
- JSON Schema is used for programmatic validation.
- All examples in this specification are informative unless explicitly marked as normative.

## Versioning

This specification follows its own versioning scheme documented in [versioning.md](versioning.md). The current version is **v0.1 (draft)**.
