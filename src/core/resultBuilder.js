export function issue(code, field, actual, expected, from, to) {
  const positions = from == null ? null : { from, to }
  const location = positions ? ' at ' + (from === to ? from : from + '-' + to) : ''
  const message = field + location + ': expected ' + expected + ', received ' + JSON.stringify(actual) + '.'
  return { code, field, actual, expected, positions, message }
}

export function buildResult({ lineNumber, originalInput, normalizedInput, identifierType,
  errors, warnings, metadata }) {
  return {
    lineNumber, originalInput, normalizedInput, identifierType,
    isValid: errors.length === 0,
    registrationVerification: 'NOT_CHECKED',
    entityType: null, listingStatus: null, state: null,
    incorporationYear: null, companyType: null,
    ...(errors.length === 0 ? metadata : {}),
    errors, warnings,
  }
}