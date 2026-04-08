#!/usr/bin/env node

/**
 * APS Manifest Validator
 *
 * Validates agent.yaml files against the APS JSON Schema.
 *
 * Usage:
 *   npx aps-validate agent.yaml
 *   npx aps-validate examples/*.yaml
 */

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import { parse as parseYaml } from "yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));

interface ValidationResult {
  file: string;
  valid: boolean;
  errors: string[];
}

function loadSchema(): object {
  const schemaPath = resolve(__dirname, "../schemas/agent.schema.json");
  const raw = readFileSync(schemaPath, "utf-8");
  return JSON.parse(raw);
}

function validateFile(filePath: string, validate: (data: unknown) => boolean): ValidationResult {
  const absolutePath = resolve(filePath);
  const result: ValidationResult = {
    file: absolutePath,
    valid: false,
    errors: [],
  };

  let content: string;
  try {
    content = readFileSync(absolutePath, "utf-8");
  } catch {
    result.errors.push(`Could not read file: ${absolutePath}`);
    return result;
  }

  let manifest: unknown;
  try {
    manifest = parseYaml(content);
  } catch (e) {
    result.errors.push(`YAML parse error: ${e instanceof Error ? e.message : String(e)}`);
    return result;
  }

  const valid = validate(manifest);
  result.valid = valid;

  if (!valid && validate.errors) {
    for (const err of validate.errors) {
      const path = err.instancePath || "/";
      result.errors.push(`${path}: ${err.message ?? "unknown error"}`);
    }
  }

  return result;
}

function main(): void {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log(`
APS Manifest Validator v0.1

Usage:
  aps-validate <file.yaml> [file2.yaml ...]

Options:
  -h, --help     Show this help message
  -q, --quiet    Only output errors
  --json         Output results as JSON

Examples:
  aps-validate agent.yaml
  aps-validate examples/*.yaml
`);
    process.exit(args.length === 0 ? 1 : 0);
  }

  const quiet = args.includes("--quiet") || args.includes("-q");
  const jsonOutput = args.includes("--json");
  const files = args.filter((a) => !a.startsWith("-"));

  if (files.length === 0) {
    console.error("Error: No input files specified.");
    process.exit(1);
  }

  const schema = loadSchema();
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const validate = ajv.compile(schema);

  const results: ValidationResult[] = [];
  let hasErrors = false;

  for (const file of files) {
    const result = validateFile(file, validate as (data: unknown) => boolean);
    results.push(result);

    if (!result.valid) {
      hasErrors = true;
    }

    if (!jsonOutput) {
      if (result.valid) {
        if (!quiet) {
          console.log(`\u2713 ${file}`);
        }
      } else {
        console.error(`\u2717 ${file}`);
        for (const err of result.errors) {
          console.error(`  ${err}`);
        }
      }
    }
  }

  if (jsonOutput) {
    console.log(JSON.stringify(results, null, 2));
  }

  if (!jsonOutput && !quiet) {
    console.log(
      `\n${results.filter((r) => r.valid).length}/${results.length} files valid.`
    );
  }

  process.exit(hasErrors ? 1 : 0);
}

main();
