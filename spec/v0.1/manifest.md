# APS v0.1 — Agent Manifest Specification

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `agent.yaml` manifest is the heart of every APS-compliant agent. It declares identity, capabilities, runtime requirements, pricing, security constraints, testing fixtures, and protocol support.

Every APS agent package MUST contain an `agent.yaml` file at the package root. This file MUST conform to the structure defined in this document and validate against the [agent.schema.json](../../schemas/agent.schema.json) schema.

## 2. Top-Level Fields

### 2.1 `aps_version` (REQUIRED)

- **Type:** `string`
- **Description:** The APS specification version this manifest conforms to.
- **Constraints:** MUST be a valid APS version string. For this specification, the value MUST be `"0.1"`.

```yaml
aps_version: "0.1"
```

## 3. Agent Identity — `agent`

The `agent` object declares the agent's identity and metadata. It MUST be present.

### 3.1 `agent.id` (REQUIRED)

- **Type:** `string`
- **Format:** `@creator/agent-name`
- **Description:** A globally unique, scoped identifier for the agent.
- **Constraints:** MUST match the pattern `^@[a-z0-9-]+/[a-z0-9-]+$`. The creator scope MUST contain only lowercase alphanumeric characters and hyphens. The agent name MUST contain only lowercase alphanumeric characters and hyphens.

### 3.2 `agent.version` (REQUIRED)

- **Type:** `string`
- **Format:** Semantic Versioning 2.0.0
- **Description:** The current version of the agent.
- **Constraints:** MUST conform to [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). Pre-release labels and build metadata are OPTIONAL.

### 3.3 `agent.name` (REQUIRED)

- **Type:** `string`
- **Description:** A human-readable display name for the agent.
- **Constraints:** MUST NOT exceed 100 characters. SHOULD be descriptive and concise.

### 3.4 `agent.description` (REQUIRED)

- **Type:** `string`
- **Description:** A brief description of what the agent does.
- **Constraints:** MUST NOT exceed 500 characters.

### 3.5 `agent.category` (REQUIRED)

- **Type:** `string`
- **Format:** Hierarchical path using `/` as separator
- **Description:** The primary category for agent discovery and classification.
- **Constraints:** MUST contain at least one `/` separator. Each segment MUST contain only lowercase alphanumeric characters and hyphens.
- **Examples:** `"business/data-analysis"`, `"development/code-review"`, `"creative/image-generation"`

### 3.6 `agent.tags` (OPTIONAL)

- **Type:** `array` of `string`
- **Description:** Tags for discovery and search.
- **Default:** `[]`
- **Constraints:** MUST NOT exceed 10 items. Each tag MUST NOT exceed 50 characters.

### 3.7 `agent.icon` (OPTIONAL)

- **Type:** `string`
- **Description:** Relative path to the agent's icon file within the package.
- **Default:** `null`
- **Constraints:** If provided, the file MUST exist in the package. RECOMMENDED formats: PNG, SVG. RECOMMENDED size: 256x256 pixels minimum.

### 3.8 `agent.homepage` (OPTIONAL)

- **Type:** `string`
- **Format:** URI
- **Description:** A URL to the agent's homepage or documentation.
- **Default:** `null`
- **Constraints:** If provided, MUST be a valid HTTP or HTTPS URL.

## 4. Capabilities — `capabilities`

The `capabilities` array declares what the agent can do. At least one capability MUST be declared.

See [capabilities.md](capabilities.md) for the full list of capability types and their schemas.

### 4.1 Capability Object

Each capability object MUST contain the following fields:

#### 4.1.1 `id` (REQUIRED)

- **Type:** `string`
- **Description:** A unique identifier for this capability within the agent.
- **Constraints:** MUST be unique among all capabilities in the same manifest. MUST match `^[a-z0-9-]+$`.

#### 4.1.2 `type` (REQUIRED)

- **Type:** `string` (enum)
- **Description:** The capability type. See [capabilities.md](capabilities.md) for the full enumeration.

#### 4.1.3 `description` (REQUIRED)

- **Type:** `string`
- **Description:** A human-readable description of what this capability does.
- **Constraints:** MUST NOT exceed 500 characters.

#### 4.1.4 `interface` (REQUIRED)

The `interface` object defines the input and output contracts for the capability.

##### `interface.input_schema` (REQUIRED)

- **Type:** JSON Schema object
- **Description:** A valid JSON Schema defining the expected input format.
- **Constraints:** MUST be a valid JSON Schema (draft-07 or later). The top-level type SHOULD be `"object"`.

##### `interface.output_schema` (REQUIRED)

- **Type:** JSON Schema object
- **Description:** A valid JSON Schema defining the output format.
- **Constraints:** MUST be a valid JSON Schema (draft-07 or later). The top-level type SHOULD be `"object"`.

## 5. Runtime — `runtime`

The `runtime` object specifies execution requirements. It MUST be present.

See [runtime.md](runtime.md) for detailed runtime engine specifications.

### 5.1 `runtime.engine` (REQUIRED)

- **Type:** `string` (enum)
- **Values:** `"python"`, `"typescript"`, `"docker"`
- **Description:** The runtime engine used to execute the agent.

### 5.2 `runtime.entrypoint` (REQUIRED)

- **Type:** `string`
- **Description:** The relative path to the main entry file.
- **Constraints:** The file MUST exist in the package.

### 5.3 `runtime.python_version` (OPTIONAL)

- **Type:** `string`
- **Description:** Required Python version. Applicable only when `engine` is `"python"`.
- **Default:** `"3.11"`

### 5.4 `runtime.node_version` (OPTIONAL)

- **Type:** `string`
- **Description:** Required Node.js version. Applicable only when `engine` is `"typescript"`.
- **Default:** `"20"`

### 5.5 `runtime.dockerfile` (OPTIONAL)

- **Type:** `string`
- **Description:** Path to the Dockerfile. Applicable only when `engine` is `"docker"`.
- **Default:** `"Dockerfile"`

### 5.6 `runtime.resources` (OPTIONAL)

See [runtime.md](runtime.md) for the resource specification.

- **Type:** `object`
- **Default:** `{ cpu: "1", memory: "1Gi", gpu: false }`

#### `runtime.resources.cpu`

- **Type:** `string`
- **Description:** Number of CPU cores allocated.
- **Default:** `"1"`

#### `runtime.resources.memory`

- **Type:** `string`
- **Format:** Kubernetes-style quantity (e.g., `"512Mi"`, `"4Gi"`)
- **Description:** Memory limit.
- **Default:** `"1Gi"`

#### `runtime.resources.gpu`

- **Type:** `boolean`
- **Description:** Whether a GPU is required.
- **Default:** `false`

#### `runtime.resources.gpu_type`

- **Type:** `string`
- **Description:** The GPU type required. MUST only be specified when `gpu` is `true`.
- **Values:** `"nvidia-t4"`, `"nvidia-a100"`, `"nvidia-v100"`, `"nvidia-l4"`
- **Default:** `null`

### 5.7 `runtime.timeout_seconds` (OPTIONAL)

- **Type:** `integer`
- **Description:** Maximum execution time in seconds.
- **Default:** `60`
- **Constraints:** MUST be between 1 and 3600 (inclusive).

## 6. Pricing — `pricing`

The `pricing` object defines the agent's pricing model. It MUST be present.

See [pricing.md](pricing.md) for detailed pricing model definitions.

### 6.1 `pricing.model` (REQUIRED)

- **Type:** `string` (enum)
- **Values:** `"per_execution"`, `"subscription"`, `"free"`

### 6.2 `pricing.price_cents` (CONDITIONAL)

- **Type:** `integer`
- **Description:** Price in cents. REQUIRED when `model` is `"per_execution"` or `"subscription"`. MUST NOT be present when `model` is `"free"`.
- **Constraints:** MUST be a non-negative integer.

### 6.3 `pricing.currency` (OPTIONAL)

- **Type:** `string`
- **Format:** ISO 4217 currency code
- **Default:** `"usd"`

### 6.4 `pricing.trial_runs` (OPTIONAL)

- **Type:** `integer`
- **Description:** Number of free trial executions before pricing applies.
- **Default:** `0`
- **Constraints:** MUST be a non-negative integer.

## 7. Security — `security`

The `security` object defines the agent's security posture and data handling. It MUST be present.

See [security.md](security.md) for detailed security specifications.

### 7.1 `security.network_access` (OPTIONAL)

- **Type:** `array` of `string`
- **Description:** Allowed outbound network domains. An empty array means no network access.
- **Default:** `[]`
- **Constraints:** Each entry MUST be a valid domain name (not a full URL).

### 7.2 `security.sandboxed` (OPTIONAL)

- **Type:** `boolean`
- **Description:** Whether the agent runs in an isolated sandbox.
- **Default:** `true`

### 7.3 `security.data_retention` (OPTIONAL)

- **Type:** `string` (enum)
- **Values:** `"none"`, `"session"`, `"persistent"`
- **Default:** `"none"`

### 7.4 `security.pii_handling` (OPTIONAL)

- **Type:** `string` (enum)
- **Values:** `"none"`, `"anonymized"`, `"encrypted"`
- **Default:** `"none"`

## 8. Testing — `testing`

The `testing` object defines test fixtures for validation. It is RECOMMENDED for all agents and REQUIRED for agents submitted to a public registry.

See [testing.md](testing.md) for the full test fixture specification.

### 8.1 `testing.fixtures` (RECOMMENDED)

- **Type:** `array` of fixture objects
- **Description:** Test cases that validate agent behavior.

Each fixture object MUST contain:

- `name` (REQUIRED): `string` — A descriptive name for the test case.
- `input` (REQUIRED): `object` — Input data conforming to the capability's `input_schema`.
- `expected_output_contains` (OPTIONAL): `array` of `string` — Strings that MUST appear in the output.
- `max_duration_seconds` (OPTIONAL): `integer` — Maximum time the test should take. Default: `30`.

## 9. Protocols — `protocols`

The `protocols` object declares which communication protocols the agent supports. It is OPTIONAL.

See [protocols.md](protocols.md) for detailed protocol binding specifications.

### 9.1 `protocols.a2a` (OPTIONAL)

- **Type:** `boolean`
- **Description:** Whether the agent supports the Agent-to-Agent (A2A) protocol.
- **Default:** `false`

### 9.2 `protocols.mcp` (OPTIONAL)

- **Type:** `boolean`
- **Description:** Whether the agent supports the Model Context Protocol (MCP).
- **Default:** `false`

### 9.3 `protocols.rest` (OPTIONAL)

- **Type:** `boolean`
- **Description:** Whether the agent exposes a REST API.
- **Default:** `false`

## 10. Metadata — `metadata`

The `metadata` object provides additional information about the agent. It is OPTIONAL.

### 10.1 `metadata.authors` (OPTIONAL)

- **Type:** `array` of `string`
- **Description:** Email addresses or names of the agent's authors.
- **Default:** `[]`

### 10.2 `metadata.license` (OPTIONAL)

- **Type:** `string`
- **Description:** SPDX license identifier for the agent's source code.
- **Default:** `null`

### 10.3 `metadata.repository` (OPTIONAL)

- **Type:** `string`
- **Format:** URI
- **Description:** URL to the agent's source code repository.
- **Default:** `null`

### 10.4 `metadata.documentation` (OPTIONAL)

- **Type:** `string`
- **Format:** URI
- **Description:** URL to the agent's documentation.
- **Default:** `null`

## 11. Complete Example

```yaml
aps_version: "0.1"

agent:
  id: "@acme/data-analyzer"
  version: "1.0.0"
  name: "Acme Data Analyzer"
  description: "Analyzes structured datasets and produces statistical summaries with visualizations."
  category: "business/data-analysis"
  tags: ["analytics", "statistics", "visualization"]

capabilities:
  - id: "analyze"
    type: "data_analysis"
    description: "Analyze a dataset and return statistical insights."
    interface:
      input_schema:
        type: "object"
        properties:
          query:
            type: "string"
            description: "The analysis question to answer"
          dataset_url:
            type: "string"
            format: "uri"
            description: "URL to the dataset"
        required: ["query"]
      output_schema:
        type: "object"
        properties:
          summary:
            type: "string"
            description: "Human-readable summary"
          statistics:
            type: "object"
            description: "Computed statistics"

runtime:
  engine: "python"
  entrypoint: "agent/main.py"
  python_version: "3.11"
  resources:
    cpu: "2"
    memory: "4Gi"
    gpu: false
  timeout_seconds: 300

pricing:
  model: "per_execution"
  price_cents: 5
  currency: "usd"
  trial_runs: 3

security:
  network_access: ["api.openai.com"]
  sandboxed: true
  data_retention: "none"
  pii_handling: "none"

testing:
  fixtures:
    - name: "basic analysis"
      input:
        query: "What is the average revenue?"
      expected_output_contains: ["summary"]
      max_duration_seconds: 30

protocols:
  a2a: true
  mcp: true
  rest: true

metadata:
  authors: ["team@acme.com"]
  license: "MIT"
  repository: "https://github.com/acme/data-analyzer"
  documentation: "https://docs.acme.com/data-analyzer"
```
