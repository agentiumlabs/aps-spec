# APS v0.1 — Security Permissions and Sandboxing

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `security` section of an APS manifest declares the agent's security posture, network access requirements, and data handling policies. APS adopts a secure-by-default model: agents are sandboxed, network-isolated, and retain no data unless explicitly configured otherwise.

## 2. Design Principles

- **Least Privilege:** Agents MUST declare only the permissions they actually require.
- **Secure by Default:** All security settings default to the most restrictive option.
- **Transparency:** Consumers MUST be able to review an agent's security declarations before execution.
- **Enforcement:** Conformant platforms MUST enforce declared security constraints at runtime.

## 3. Network Access

### 3.1 `security.network_access` (OPTIONAL)

- **Type:** `array` of `string`
- **Default:** `[]`
- **Description:** An allowlist of outbound network domains the agent is permitted to contact.

**Rules:**

- An empty array (the default) means the agent MUST NOT make any outbound network requests.
- Each entry MUST be a valid domain name (e.g., `"api.openai.com"`).
- Wildcard subdomains (e.g., `"*.example.com"`) are NOT supported in v0.1.
- Entries MUST NOT include protocol schemes, paths, or ports.
- Conformant platforms MUST block all outbound traffic to domains not in this list.

```yaml
security:
  network_access:
    - "api.openai.com"
    - "api.anthropic.com"
```

## 4. Sandboxing

### 4.1 `security.sandboxed` (OPTIONAL)

- **Type:** `boolean`
- **Default:** `true`
- **Description:** Whether the agent runs in an isolated execution sandbox.

**When `sandboxed: true` (default):**

- The agent MUST run in an isolated environment (e.g., container, VM, or process sandbox).
- The agent MUST NOT have access to the host filesystem beyond its package contents.
- The agent MUST NOT be able to spawn persistent child processes.
- The agent MUST NOT have access to other agents' execution contexts.

**When `sandboxed: false`:**

- The agent MAY have broader system access.
- Conformant platforms SHOULD warn consumers when executing non-sandboxed agents.
- Conformant platforms MAY refuse to execute non-sandboxed agents.

## 5. Data Retention

### 5.1 `security.data_retention` (OPTIONAL)

- **Type:** `string` (enum)
- **Values:** `"none"`, `"session"`, `"persistent"`
- **Default:** `"none"`

| Value | Description |
|-------|-------------|
| `none` | No data is retained after execution completes. All input, output, and intermediate data MUST be purged. |
| `session` | Data MAY be retained for the duration of a session (multiple related invocations). Data MUST be purged when the session ends. |
| `persistent` | Data MAY be retained across sessions. The agent MUST declare its retention policy in its documentation. |

Conformant platforms MUST enforce the declared retention policy and MUST NOT retain data beyond what is declared.

## 6. PII Handling

### 6.1 `security.pii_handling` (OPTIONAL)

- **Type:** `string` (enum)
- **Values:** `"none"`, `"anonymized"`, `"encrypted"`
- **Default:** `"none"`

| Value | Description |
|-------|-------------|
| `none` | The agent does not process personally identifiable information (PII). If PII is received, the agent SHOULD reject the input. |
| `anonymized` | The agent processes PII but anonymizes it before storage or output. |
| `encrypted` | The agent processes PII and encrypts it at rest and in transit. |

Conformant platforms SHOULD validate that agents declaring `pii_handling: "none"` do not receive PII in their inputs.

## 7. Security Review

Conformant platforms SHOULD implement the following security review practices:

1. **Static Analysis:** Scan agent code for known vulnerabilities before listing.
2. **Dependency Audit:** Check agent dependencies against known vulnerability databases.
3. **Runtime Monitoring:** Monitor agent execution for policy violations (network access, resource usage).
4. **Consumer Visibility:** Display the agent's full security declaration to consumers before execution.

## 8. Future Considerations

The following security features are under consideration for future APS versions:

- Fine-grained filesystem access controls
- Secrets management and injection
- mTLS for agent-to-agent communication
- Audit logging requirements
- Compliance framework mappings (SOC 2, GDPR, HIPAA)
