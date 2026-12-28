import { normalizeInput } from "./normalizeInput.js";
import { detectIdentifier } from "./detectIdentifier.js";
import { validateCIN } from "./validators/cinValidator.js";
import { validateLLPIN } from "./validators/llpinValidator.js";
import { decodeCIN } from "./decoders/cinDecoder.js";
import { decodeLLPIN } from "./decoders/llpinDecoder.js";
import { buildResult, issue } from "./resultBuilder.js";

function processLine(originalInput, lineNumber, year) {
  const normalizedInput = normalizeInput(originalInput);
  if (!normalizedInput) return null;

  const identifierType = detectIdentifier(normalizedInput);
  const warnings = [];
  if (originalInput !== normalizedInput) {
    warnings.push(
      issue("NORMALIZED_INPUT", "input", originalInput, normalizedInput),
    );
  }

  let errors;
  let metadata;
  if (identifierType === "UNKNOWN") {
    errors = [
      issue(
        "UNKNOWN_IDENTIFIER",
        "input",
        normalizedInput,
        "a 21-character CIN or an LLPIN in AAA-1234 format",
      ),
    ];
  } else {
    const isCIN = identifierType === "CIN";
    const validation = isCIN
      ? validateCIN(normalizedInput, year)
      : validateLLPIN(normalizedInput);
    errors = validation.errors;
    if (validation.isValid)
      metadata = isCIN ? decodeCIN(validation.parts) : decodeLLPIN();
  }
  return buildResult({
    lineNumber,
    originalInput,
    normalizedInput,
    identifierType,
    errors,
    warnings,
    metadata,
  });
}

export function processBatch(rawInput) {
  const results = [];
  const summary = { total: 0, valid: 0, invalid: 0, warnings: 0 };
  if (typeof rawInput !== "string") {
    const actual = rawInput === null ? "null" : typeof rawInput;
    return {
      results,
      summary,
      errors: [issue("INVALID_INPUT_TYPE", "batch", actual, "string")],
    };
  }

  const year = new Date().getFullYear();
  let lineNumber = 0;
  for (const line of rawInput.split(/\r\n|[\r\n\u2028\u2029]/)) {
    const row = processLine(line, ++lineNumber, year);
    if (!row) continue;
    results.push(row);
    summary.total++;
    if (row.isValid) summary.valid++;
    else summary.invalid++;
    summary.warnings += row.warnings.length;
  }
  return { results, summary, errors: [] };
}
