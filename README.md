# Agent Packaging Standard (APS)

> The open specification for packaging, versioning, and distributing AI agents.

![Spec Version](https://img.shields.io/badge/spec-v0.1_(draft)-blue)
![License](https://img.shields.io/badge/license-Apache--2.0-green)

## What is APS?

The **Agent Packaging Standard (APS)** defines a universal format for packaging AI agents — their identity, capabilities, runtime requirements, pricing, security, and protocol support — in a single `agent.yaml` manifest.

Just as `package.json` standardized JavaScript packages and `Dockerfile` standardized container builds, APS standardizes how AI agents are described, validated, and distributed across platforms.

## Why APS Exists

Every AI framework packages agents differently. There is no portable way to describe what an agent does, how to run it, or what it costs. APS solves this by providing:

- **A universal manifest format** — one `agent.yaml` to describe any agent
- **Machine-validatable schemas** — JSON Schema for automated validation
- **Protocol interoperability** — declare A2A, MCP, and REST support
- **Security by default** — sandboxing, network allowlists, data retention policies
- **Pricing transparency** — standardized pricing models built into the spec

## Quick Example

The simplest valid `agent.yaml`:

```yaml
aps_version: "0.1"

agent:
  id: "@example/hello-world"
  version: "1.0.0"
  name: "Hello World Agent"
  description: "A minimal agent that echoes input back as output."
  category: "utility/echo"

capabilities:
  - id: "echo"
    type: "custom"
    description: "Echoes the input message back to the caller."
    interface:
      input_schema:
        type: "object"
        properties:
          message:
            type: "string"
        required: ["message"]
      output_schema:
        type: "object"
        properties:
          echo:
            type: "string"

runtime:
  engine: "python"
  entrypoint: "main.py"

pricing:
  model: "free"

security:
  sandboxed: true
```

See [`examples/`](examples/) for more examples including Python, TypeScript, multi-capability, MCP, A2A, and enterprise configurations.

## Specification

The full v0.1 specification is available in [`spec/v0.1/`](spec/v0.1/):

| Document | Description |
|----------|-------------|
| [Manifest](spec/v0.1/manifest.md) | The `agent.yaml` format — all fields, types, and constraints |
| [Capabilities](spec/v0.1/capabilities.md) | Capability type enumeration and schemas |
| [Runtime](spec/v0.1/runtime.md) | Runtime engines and resource specifications |
| [Pricing](spec/v0.1/pricing.md) | Pricing model definitions |
| [Security](spec/v0.1/security.md) | Security permissions, sandboxing, data handling |
| [Versioning](spec/v0.1/versioning.md) | Semantic versioning, tags, release channels |
| [Testing](spec/v0.1/testing.md) | Test fixture format |
| [Protocols](spec/v0.1/protocols.md) | A2A, MCP, REST protocol bindings |

## Implementations

| Implementation | Description |
|---------------|-------------|
| [Agentium Exchange](https://agentium.space) | AI Agent Infrastructure Exchange — the reference APS implementation |
| `@agentium/cli` | CLI tooling for building, validating, and publishing APS agents |

## Comparison

| Feature | APS | package.json | Dockerfile | OpenAPI Spec |
|---------|-----|-------------|------------|-------------|
| **Purpose** | Agent packaging | JS package metadata | Container builds | API description |
| **Capabilities** | Typed, schema-validated | Scripts only | N/A | Endpoints |
| **Runtime** | Python, TS, Docker | Node.js | Any | N/A |
| **Pricing** | Built-in models | N/A | N/A | N/A |
| **Security** | Network allowlists, sandboxing, PII | N/A | Layers/users | N/A |
| **Protocols** | A2A, MCP, REST | N/A | N/A | REST/HTTP |
| **Testing** | Built-in fixtures | Test scripts | N/A | N/A |
| **Validation** | JSON Schema | N/A | Dockerfile lint | JSON Schema |

## Validate

Validate your `agent.yaml` against the APS schema:

```bash
# Using npx
npx aps-validate agent.yaml

# Validate multiple files
npx aps-validate examples/*.yaml

# JSON output
npx aps-validate --json agent.yaml
```

## Contributing

APS is developed openly. Contributions are welcome via the RFC process:

1. Open an issue describing the problem or improvement
2. Draft an RFC in the `rfcs/` directory
3. Submit a pull request for community review
4. Accepted RFCs are incorporated into the next spec version

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

## Governance

The APS specification is maintained by **Agentium Labs**. The community contributes through RFC pull requests and issue discussions. Final decisions on spec changes rest with the maintainers, informed by community feedback.

## License

Apache-2.0 — see [LICENSE](LICENSE).

---

Maintained by [Agentium Labs](https://agentium.space) — agentium.space
