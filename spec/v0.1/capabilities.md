# APS v0.1 — Capability Types and Schemas

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

Capabilities define what an agent can do. Every APS agent MUST declare at least one capability. Each capability has a type drawn from the enumeration defined in this document, along with an interface contract specifying input and output schemas.

## 2. Capability Type Enumeration

The following capability types are defined in APS v0.1. Implementations MUST recognize all types listed below. Agents MUST use one of these types for each declared capability.

| Type | Description |
|------|-------------|
| `text_generation` | Generates text content (articles, summaries, creative writing, etc.) |
| `data_analysis` | Analyzes structured or unstructured data and produces insights |
| `code_generation` | Generates source code from specifications or natural language |
| `code_review` | Reviews source code for bugs, style, security, and best practices |
| `image_generation` | Generates images from text descriptions or other inputs |
| `image_analysis` | Analyzes image content (classification, detection, OCR, etc.) |
| `audio_processing` | Processes audio data (transcription, synthesis, analysis) |
| `video_processing` | Processes video data (editing, analysis, generation) |
| `search` | Searches across data sources and returns relevant results |
| `summarization` | Condenses content into shorter, representative summaries |
| `translation` | Translates content between languages |
| `classification` | Classifies input into predefined or dynamic categories |
| `extraction` | Extracts structured data from unstructured sources |
| `transformation` | Transforms data from one format or structure to another |
| `validation` | Validates data, configurations, or documents against rules |
| `monitoring` | Monitors systems, metrics, or data streams |
| `workflow` | Orchestrates multi-step processes or pipelines |
| `automation` | Automates repetitive tasks or processes |
| `communication` | Sends or manages communications (email, notifications, etc.) |
| `custom` | A capability type not covered by the standard types above |

## 3. Capability Object Structure

Each capability in the `capabilities` array MUST conform to the following structure:

```yaml
capabilities:
  - id: "capability-id"           # REQUIRED — unique within agent
    type: "data_analysis"         # REQUIRED — from type enum
    description: "What it does"   # REQUIRED — max 500 chars
    interface:                    # REQUIRED
      input_schema: { ... }      # REQUIRED — JSON Schema
      output_schema: { ... }     # REQUIRED — JSON Schema
```

### 3.1 `id` (REQUIRED)

- **Type:** `string`
- **Constraints:** MUST match `^[a-z0-9-]+$`. MUST be unique within the agent's capability list.
- **Purpose:** Used to address this capability in API calls and protocol bindings.

### 3.2 `type` (REQUIRED)

- **Type:** `string` (enum)
- **Constraints:** MUST be one of the types listed in Section 2.
- **Purpose:** Enables discovery, filtering, and interoperability between agents.

### 3.3 `description` (REQUIRED)

- **Type:** `string`
- **Constraints:** MUST NOT exceed 500 characters.
- **Purpose:** Human-readable explanation shown in registries and documentation.

### 3.4 `interface` (REQUIRED)

The interface object defines the input/output contract.

#### 3.4.1 `interface.input_schema` (REQUIRED)

- **Type:** JSON Schema (draft-07 or later)
- **Constraints:** MUST be a valid JSON Schema. The top-level `type` SHOULD be `"object"`.
- **Purpose:** Defines the shape of data consumers MUST provide when invoking this capability.

#### 3.4.2 `interface.output_schema` (REQUIRED)

- **Type:** JSON Schema (draft-07 or later)
- **Constraints:** MUST be a valid JSON Schema. The top-level `type` SHOULD be `"object"`.
- **Purpose:** Defines the shape of data the capability will return.

## 4. Using the `custom` Type

When no standard type adequately describes a capability, agents MAY use the `custom` type. Agents using `custom` SHOULD provide a detailed `description` to ensure discoverability. Implementations SHOULD NOT reject agents solely for using the `custom` type.

## 5. Multiple Capabilities

An agent MAY declare multiple capabilities. Each capability:

- MUST have a unique `id` within the agent.
- MAY have the same `type` as another capability in the same agent.
- MUST have its own `interface` definition.

```yaml
capabilities:
  - id: "generate"
    type: "code_generation"
    description: "Generate code from a specification"
    interface:
      input_schema: { ... }
      output_schema: { ... }
  - id: "review"
    type: "code_review"
    description: "Review code for quality and security"
    interface:
      input_schema: { ... }
      output_schema: { ... }
```

## 6. Schema Validation

Capability schemas are validated using the [capability.schema.json](../../schemas/capability.schema.json). Every capability object in a valid `agent.yaml` MUST pass validation against this schema.
