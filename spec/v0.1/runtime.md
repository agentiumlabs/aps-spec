# APS v0.1 — Runtime Engines and Resource Specifications

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `runtime` section of an APS manifest specifies how the agent is executed. It declares the runtime engine, entry point, language version, resource requirements, and execution constraints. Conformant platforms MUST support all three runtime engines defined in this specification.

## 2. Runtime Engines

### 2.1 Engine Enumeration

| Engine | Description |
|--------|-------------|
| `python` | Python-based agent executed via a Python interpreter |
| `typescript` | TypeScript/JavaScript agent executed via Node.js |
| `docker` | Containerized agent executed via a Docker-compatible runtime |

The `runtime.engine` field MUST be one of the values above.

### 2.2 Python Engine

When `engine` is `"python"`:

- The `entrypoint` MUST point to a `.py` file.
- `python_version` SHOULD be specified. If omitted, the default is `"3.11"`.
- The package SHOULD include a `requirements.txt` or `pyproject.toml` for dependency resolution.
- Conformant platforms MUST support Python versions 3.10, 3.11, and 3.12.

### 2.3 TypeScript Engine

When `engine` is `"typescript"`:

- The `entrypoint` MUST point to a `.ts` or `.js` file.
- `node_version` SHOULD be specified. If omitted, the default is `"20"`.
- The package SHOULD include a `package.json` for dependency resolution.
- Conformant platforms MUST support Node.js versions 18, 20, and 22.

### 2.4 Docker Engine

When `engine` is `"docker"`:

- `dockerfile` SHOULD be specified. If omitted, the default is `"Dockerfile"`.
- The Dockerfile MUST be present at the specified path in the package.
- Conformant platforms MUST support OCI-compatible container images.
- The container MUST expose its capabilities via the protocol bindings declared in `protocols`.

## 3. Entrypoint

The `runtime.entrypoint` field (REQUIRED) specifies the relative path from the package root to the main entry file.

- The file MUST exist in the package.
- The path MUST use forward slashes (`/`) as separators regardless of platform.
- The path MUST NOT begin with `/` or `..`.

## 4. Resource Specifications

The `runtime.resources` object defines the compute resources an agent requires. All resource fields are OPTIONAL with sensible defaults.

### 4.1 CPU — `resources.cpu`

- **Type:** `string`
- **Description:** Number of CPU cores allocated to the agent.
- **Default:** `"1"`
- **Constraints:** MUST be a positive number expressed as a string. Fractional values (e.g., `"0.5"`) are permitted.

### 4.2 Memory — `resources.memory`

- **Type:** `string`
- **Format:** Kubernetes-style quantity
- **Description:** Memory limit for the agent.
- **Default:** `"1Gi"`
- **Constraints:** MUST use binary suffixes: `Ki`, `Mi`, `Gi`, `Ti`. MUST be a positive value.
- **Examples:** `"512Mi"`, `"1Gi"`, `"4Gi"`, `"16Gi"`

### 4.3 GPU — `resources.gpu`

- **Type:** `boolean`
- **Description:** Whether the agent requires GPU access.
- **Default:** `false`

### 4.4 GPU Type — `resources.gpu_type`

- **Type:** `string` (enum)
- **Description:** The specific GPU type required.
- **Values:** `"nvidia-t4"`, `"nvidia-a100"`, `"nvidia-v100"`, `"nvidia-l4"`
- **Default:** `null`
- **Constraints:** MUST only be specified when `gpu` is `true`. Conformant platforms SHOULD support at least `nvidia-t4`.

## 5. Timeout

The `runtime.timeout_seconds` field specifies the maximum execution time for a single agent invocation.

- **Type:** `integer`
- **Default:** `60`
- **Constraints:** MUST be between 1 and 3600 (inclusive).

Conformant platforms MUST terminate agent execution that exceeds the declared timeout. Platforms SHOULD send a termination signal (e.g., SIGTERM) before forceful termination (e.g., SIGKILL).

## 6. Environment Variables

Conformant platforms SHOULD make the following environment variables available to agents at runtime:

| Variable | Description |
|----------|-------------|
| `APS_AGENT_ID` | The agent's scoped identifier |
| `APS_AGENT_VERSION` | The agent's version string |
| `APS_CAPABILITY_ID` | The capability being invoked |
| `APS_EXECUTION_ID` | Unique identifier for this execution |
| `APS_TIMEOUT` | The configured timeout in seconds |

## 7. Resource Limits

Conformant platforms MUST enforce declared resource limits. If an agent exceeds its declared CPU, memory, or timeout, the platform MUST terminate the execution and return an error to the caller.

Platforms SHOULD provide the following maximum resource allocations:

| Resource | Minimum Platform Support | Maximum Platform Support |
|----------|-------------------------|-------------------------|
| CPU | 0.25 cores | 16 cores |
| Memory | 256Mi | 64Gi |
| Timeout | 1 second | 3600 seconds |
