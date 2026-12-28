const FIELD_LABELS = {
  listingStatus: "Listing status",
  industryCode: "Industry code",
  state: "State code",
  incorporationYear: "Year of incorporation",
  companyType: "Company type",
  registrationNumber: "Registration number",
  prefix: "LLPIN prefix",
  separator: "Separator",
  serialNumber: "Serial number",
  length: "Identifier length",
  input: "Identifier",
  batch: "Input",
};

function formatPosition(positions) {
  if (!positions) return "";

  const { from, to } = positions;

  return from === to ? ` (character ${from})` : ` (characters ${from}–${to})`;
}

export function formatIssue(issue) {
  const { code, field, actual, expected, positions } = issue;

  const label = FIELD_LABELS[field] ?? "Identifier";
  const position = formatPosition(positions);
  const received = JSON.stringify(actual);

  switch (code) {
    case "NORMALIZED_INPUT":
      return `Your input ${received} was automatically formatted as "${expected}".`;

    case "INVALID_LENGTH":
      return `The identifier must contain ${expected}. You entered ${actual}.`;

    case "UNSUPPORTED_CHARACTER": {
      const hex = actual
        .codePointAt(0)
        .toString(16)
        .toUpperCase()
        .padStart(4, "0");

      return `${label}${position} contains unsupported character U+${hex}. Expected ${expected}.`;
    }
    case "INVALID_FORMAT":
      return `${label}${position} must contain ${expected}. You entered ${received}.`;

    case "MISSING_SEPARATOR":
      return `A hyphen (-) is required at character ${positions.from} of the LLPIN.`;

    case "UNKNOWN_STATE":
      return `The state code ${received}${position} is not recognized in the local CIN reference table.`;

    case "UNKNOWN_COMPANY_TYPE":
      return `The company type code ${received}${position} is not recognized in the local CIN reference table.`;

    case "INVALID_YEAR":
      return `${label}${position} must be ${expected}. You entered ${received}.`;

    case "UNKNOWN_IDENTIFIER":
      return `Unable to recognize ${received}. Enter ${expected}.`;

    default:
      return `${label}${position} requires ${expected}. You entered ${received}.`;
  }
}
