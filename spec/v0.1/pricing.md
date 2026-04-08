# APS v0.1 — Pricing Model Definitions

**Status:** Draft
**Date:** 2026-04-08

## 1. Overview

The `pricing` section of an APS manifest defines how an agent is monetized. Every APS agent MUST declare a pricing model. Conformant platforms MUST support all pricing models defined in this specification.

## 2. Pricing Models

### 2.1 Model Enumeration

| Model | Description |
|-------|-------------|
| `free` | No charge for agent execution |
| `per_execution` | Charged per individual invocation |
| `subscription` | Charged on a recurring basis for access |

The `pricing.model` field MUST be one of the values above.

### 2.2 `free`

Agents with `model: "free"` do not charge consumers for execution.

- `price_cents` MUST NOT be present.
- `currency` MAY be omitted.
- `trial_runs` MAY be omitted (effectively unlimited).

```yaml
pricing:
  model: "free"
```

### 2.3 `per_execution`

Agents with `model: "per_execution"` charge a fixed amount per invocation.

- `price_cents` MUST be present and MUST be a non-negative integer.
- `currency` SHOULD be specified. Defaults to `"usd"`.
- `trial_runs` MAY be specified to allow free trial invocations before charging.

```yaml
pricing:
  model: "per_execution"
  price_cents: 5
  currency: "usd"
  trial_runs: 3
```

### 2.4 `subscription`

Agents with `model: "subscription"` charge a recurring fee for access.

- `price_cents` MUST be present and represents the per-period cost.
- `currency` SHOULD be specified. Defaults to `"usd"`.
- `trial_runs` MAY be specified to allow evaluation before subscribing.

```yaml
pricing:
  model: "subscription"
  price_cents: 999
  currency: "usd"
  trial_runs: 5
```

## 3. Fields

### 3.1 `pricing.model` (REQUIRED)

- **Type:** `string` (enum)
- **Values:** `"free"`, `"per_execution"`, `"subscription"`
- **Description:** The pricing strategy for this agent.

### 3.2 `pricing.price_cents` (CONDITIONAL)

- **Type:** `integer`
- **Description:** The price in the smallest currency unit (e.g., cents for USD).
- **Constraints:** MUST be a non-negative integer. REQUIRED when `model` is `"per_execution"` or `"subscription"`. MUST NOT be present when `model` is `"free"`.

### 3.3 `pricing.currency` (OPTIONAL)

- **Type:** `string`
- **Format:** ISO 4217 currency code (lowercase)
- **Default:** `"usd"`
- **Description:** The currency for `price_cents`.
- **Constraints:** MUST be a valid ISO 4217 code. Conformant platforms SHOULD support at least `"usd"`, `"eur"`, and `"gbp"`.

### 3.4 `pricing.trial_runs` (OPTIONAL)

- **Type:** `integer`
- **Default:** `0`
- **Description:** Number of free executions before pricing applies.
- **Constraints:** MUST be a non-negative integer.

## 4. Platform Responsibilities

Conformant platforms:

- MUST display pricing information to consumers before execution.
- MUST enforce `trial_runs` limits and begin charging after the trial period expires.
- MUST NOT execute paid agents without consumer acknowledgment of the pricing terms.
- SHOULD provide consumers with usage tracking and billing history.
