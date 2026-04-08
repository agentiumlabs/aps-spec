# APS v0.1 — Protocol Bindings

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `protocols` section of an APS manifest declares which communication protocols the agent supports. Protocol declarations enable conformant platforms to route requests to agents using the appropriate protocol.

APS v0.1 defines bindings for three protocols: Agent-to-Agent (A2A), Model Context Protocol (MCP), and REST.

## 2. Protocol Declarations

The `protocols` object is OPTIONAL. If omitted, the agent is assumed to support only direct invocation by the platform.

```yaml
protocols:
  a2a: true
  mcp: true
  rest: true
```

Each protocol field is a boolean indicating support. Defaults to `false` if omitted.

## 3. Agent-to-Agent Protocol (A2A)

### 3.1 Overview

The Agent-to-Agent (A2A) protocol enables direct communication between agents. When `protocols.a2a` is `true`, the agent MUST implement the A2A interface.

### 3.2 Requirements

Agents declaring A2A support MUST:

- Accept A2A-formatted requests via the platform's A2A routing layer.
- Return A2A-formatted responses.
- Declare their capabilities in an A2A-compatible agent card.
- Support task lifecycle management (create, query, cancel).

### 3.3 Agent Card

When A2A is enabled, conformant platforms SHOULD generate an A2A agent card from the APS manifest, mapping:

| APS Field | A2A Agent Card Field |
|-----------|---------------------|
| `agent.name` | `name` |
| `agent.description` | `description` |
| `capabilities[].id` | `skills[].id` |
| `capabilities[].description` | `skills[].description` |
| `capabilities[].interface.input_schema` | `skills[].inputSchema` |
| `capabilities[].interface.output_schema` | `skills[].outputSchema` |

## 4. Model Context Protocol (MCP)

### 4.1 Overview

The Model Context Protocol (MCP) enables agents to expose tools and resources to language models. When `protocols.mcp` is `true`, the agent MUST implement the MCP server interface.

### 4.2 Requirements

Agents declaring MCP support MUST:

- Expose capabilities as MCP tools.
- Implement the MCP tool calling convention.
- Return results in MCP-compatible format.

### 4.3 Tool Mapping

When MCP is enabled, conformant platforms SHOULD map APS capabilities to MCP tools:

| APS Field | MCP Tool Field |
|-----------|---------------|
| `capabilities[].id` | `name` |
| `capabilities[].description` | `description` |
| `capabilities[].interface.input_schema` | `inputSchema` |

## 5. REST Protocol

### 5.1 Overview

The REST protocol exposes agent capabilities as HTTP endpoints. When `protocols.rest` is `true`, the agent MUST be invocable via standard HTTP requests.

### 5.2 Requirements

Agents declaring REST support MUST:

- Accept HTTP POST requests with JSON request bodies conforming to the capability's `input_schema`.
- Return HTTP responses with JSON bodies conforming to the capability's `output_schema`.
- Return appropriate HTTP status codes (200 for success, 4xx for client errors, 5xx for server errors).

### 5.3 Endpoint Mapping

When REST is enabled, conformant platforms SHOULD expose each capability at a predictable endpoint:

```
POST /agents/{agent_id}/capabilities/{capability_id}/execute
```

**Request body:** JSON conforming to `capabilities[].interface.input_schema`

**Response body:** JSON conforming to `capabilities[].interface.output_schema`

### 5.4 Error Format

REST error responses SHOULD conform to the following structure:

```json
{
  "error": {
    "code": "EXECUTION_ERROR",
    "message": "Human-readable error description",
    "details": {}
  }
}
```

## 6. Multi-Protocol Agents

An agent MAY support multiple protocols simultaneously. When multiple protocols are declared:

- All protocols MUST operate on the same underlying capabilities.
- Input/output schemas MUST be consistent across protocols.
- Platform routing MUST respect the caller's chosen protocol.

## 7. Protocol Negotiation

Conformant platforms SHOULD support protocol negotiation, allowing callers to select their preferred protocol when multiple are available. The platform SHOULD default to the most efficient protocol available.
