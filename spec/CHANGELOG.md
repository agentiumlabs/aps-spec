# APS Specification Changelog

All notable changes to the APS specification will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1] — 2026-04-08 (Draft)

### Added

- Initial draft specification
- Agent manifest format (`agent.yaml`)
- Agent identity fields: `id`, `version`, `name`, `description`, `category`, `tags`, `icon`, `homepage`
- Capability type enumeration (20 types)
- Capability interface with `input_schema` and `output_schema` (JSON Schema)
- Runtime engine support: `python`, `typescript`, `docker`
- Resource specifications: `cpu`, `memory`, `gpu`, `gpu_type`
- Execution timeout configuration
- Pricing models: `free`, `per_execution`, `subscription`
- Security declarations: `network_access`, `sandboxed`, `data_retention`, `pii_handling`
- Test fixture format with `expected_output_contains` matching
- Protocol bindings: A2A, MCP, REST
- JSON Schema for manifest validation (`agent.schema.json`)
- JSON Schema for capability validation (`capability.schema.json`)
- CLI validator tool (`aps-validate`)
- Eight example manifests covering common use cases
