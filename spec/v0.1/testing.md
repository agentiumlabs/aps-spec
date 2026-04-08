# APS v0.1 — Test Fixture Format

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `testing` section of an APS manifest defines test fixtures that validate agent behavior. Test fixtures are RECOMMENDED for all agents and REQUIRED for agents submitted to a public registry.

## 2. Purpose

Test fixtures serve multiple purposes:

- **Validation:** Verify that the agent produces expected outputs for known inputs.
- **Regression:** Detect breaking changes when updating agent versions.
- **Discovery:** Demonstrate agent capabilities to potential consumers.
- **Compliance:** Confirm that the agent meets platform requirements before listing.

## 3. Fixture Structure

### 3.1 `testing.fixtures` (RECOMMENDED)

- **Type:** `array` of fixture objects
- **Description:** One or more test cases that exercise agent capabilities.
- **Constraints:** SHOULD contain at least one fixture. Agents submitted to public registries MUST include at least one fixture.

### 3.2 Fixture Object

Each fixture MUST conform to the following structure:

```yaml
testing:
  fixtures:
    - name: "descriptive test name"
      input:
        key: "value"
      expected_output_contains: ["substring1", "substring2"]
      max_duration_seconds: 30
```

#### 3.2.1 `name` (REQUIRED)

- **Type:** `string`
- **Description:** A human-readable name identifying the test case.
- **Constraints:** MUST NOT exceed 200 characters. MUST be unique within the fixtures array.

#### 3.2.2 `input` (REQUIRED)

- **Type:** `object`
- **Description:** The input data to pass to the agent.
- **Constraints:** MUST conform to at least one of the agent's capability `input_schema` definitions.

#### 3.2.3 `expected_output_contains` (OPTIONAL)

- **Type:** `array` of `string`
- **Description:** Substrings that MUST appear somewhere in the serialized output.
- **Default:** `[]`
- **Constraints:** When specified, the test runner MUST verify that every string in this array is present in the agent's output (case-sensitive).

#### 3.2.4 `max_duration_seconds` (OPTIONAL)

- **Type:** `integer`
- **Description:** Maximum allowed execution time for this test case.
- **Default:** `30`
- **Constraints:** MUST be a positive integer. MUST NOT exceed the agent's `runtime.timeout_seconds` value.

## 4. Test Execution

Conformant platforms MUST support the following test execution semantics:

1. **Isolation:** Each fixture MUST be executed in an independent, clean environment.
2. **Ordering:** Fixtures MAY be executed in any order. Agents MUST NOT depend on fixture execution order.
3. **Timeout:** If execution exceeds `max_duration_seconds`, the test MUST be marked as failed.
4. **Output matching:** If `expected_output_contains` is specified, the platform MUST serialize the agent's output to a string and check for the presence of each expected substring.

## 5. Test Results

Test results SHOULD include:

| Field | Type | Description |
|-------|------|-------------|
| `fixture_name` | `string` | The name of the fixture that was executed |
| `status` | `string` | `"passed"`, `"failed"`, or `"error"` |
| `duration_seconds` | `number` | Actual execution time |
| `output` | `object` | The agent's actual output |
| `errors` | `array` | Any error messages if the test failed |

## 6. Best Practices

- **Minimum coverage:** Agents SHOULD include at least one fixture per declared capability.
- **Edge cases:** Agents SHOULD include fixtures for error conditions and boundary inputs.
- **Determinism:** Fixtures SHOULD produce deterministic results when possible. For non-deterministic agents, use `expected_output_contains` with structural markers rather than exact content.
- **Performance:** Fixture inputs SHOULD be small enough to complete within the declared `max_duration_seconds`.
