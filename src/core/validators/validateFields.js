import { issue } from "../resultBuilder.js";

// All offsets refer to normalized text. Avoid cascading errors after a length mismatch.
export function validateFields(value, rule) {
  const errors = [];
  const parts = {};

  const characters = Array.from(value);
  const length = characters.length;

  if (length !== rule.length) {
    errors.push(
      issue("INVALID_LENGTH", "length", length, `${rule.length} characters`),
    );
    for (const [index, character] of characters.entries()) {
      if (/[^\x20-\x7E]/u.test(character)) {
        const position = index + 1;

        errors.push(
          issue(
            "UNSUPPORTED_CHARACTER",
            "input",
            character,
            "printable ASCII",
            position,
            position,
          ),
        );
      }
    }

    return { parts, errors };
  }

  for (const { field, from, to, pattern, expected } of rule.fields) {
    const segment = characters.slice(from - 1, to);
    const actual = segment.join("");

    let hasUnsupportedCharacter = false;

    for (const [index, character] of segment.entries()) {
      if (/[^\x20-\x7E]/u.test(character)) {
        const position = from + index;

        errors.push(
          issue(
            "UNSUPPORTED_CHARACTER",
            field,
            character,
            expected,
            position,
            position,
          ),
        );

        hasUnsupportedCharacter = true;
      }
    }

    if (hasUnsupportedCharacter) continue;

    if (!pattern.test(actual)) {
      errors.push(issue("INVALID_FORMAT", field, actual, expected, from, to));

      continue;
    }

    parts[field] = actual;
  }

  return { parts, errors };
}
