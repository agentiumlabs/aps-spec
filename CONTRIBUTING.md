# Contributing to APS

Thank you for your interest in the Agent Packaging Standard. APS is an open specification, and community input is essential to its success.

## How to Contribute

### Reporting Issues

- Use [GitHub Issues](https://github.com/agentium/aps-spec/issues) to report bugs, inconsistencies, or ambiguities in the specification.
- Include the spec version (e.g., v0.1) and the specific section affected.

### Proposing Changes (RFC Process)

Significant changes to the APS specification follow an RFC (Request for Comments) process:

1. **Open an issue** describing the problem or gap in the current spec.
2. **Draft an RFC** — fork the repository and create a new file in `rfcs/` with the format `NNNN-short-title.md`.
3. **Submit a pull request** with your RFC. Tag it with `rfc` label.
4. **Community review** — the RFC will be open for discussion for at least 14 days.
5. **Decision** — Agentium Labs maintainers will accept, request changes, or defer the RFC.
6. **Implementation** — accepted RFCs are incorporated into the next spec version.

### RFC Template

```markdown
# RFC NNNN: Title

- **Author:** Your Name
- **Date:** YYYY-MM-DD
- **Status:** Draft
- **APS Version:** Target version

## Summary
One-paragraph description.

## Motivation
Why is this change needed?

## Specification
Detailed spec changes using RFC 2119 keywords.

## Backwards Compatibility
Impact on existing manifests.

## Examples
Example YAML showing the proposed change.
```

### Minor Changes

For typos, clarifications, or small improvements:

1. Fork the repository.
2. Make your changes.
3. Submit a pull request with a clear description.

## Development Setup

To work on the validator tool:

```bash
cd tools
npm install
npx tsx validate.ts ../examples/minimal.yaml
```

## Code of Conduct

- Be respectful and constructive.
- Focus on technical merit.
- Assume good intent.

## License

By contributing, you agree that your contributions will be licensed under Apache-2.0.

## Governance

The APS specification is maintained by Agentium Labs. The community contributes via RFC pull requests. Final decisions on spec changes rest with the maintainers, informed by community feedback.

## Contact

- GitHub: [github.com/agentium/aps-spec](https://github.com/agentium/aps-spec)
- Website: [agentium.space](https://agentium.space)
