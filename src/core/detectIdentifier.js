// Route imperfect candidates for diagnostics. Classification alone never implies validity.
export function detectIdentifier(value) {
  // CIN prefix or recognizable internal segments
  const cinCandidate =
    /^[LU][0-9]{5}/u.test(value) ||
    /^.{5,7}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/u.test(value) ||
    /^.[0-9]{5}[A-Z]{2}/u.test(value) ||
    /^.{6}[A-Z]{2}[0-9]{4}[A-Z]{3}/u.test(value)

  if (cinCandidate) return 'CIN'

  // LLPIN prefix, separator or recognizable serial structure
  const llpinCandidate =
    /^[A-Z]{3}[-0-9]/u.test(value) ||
    /^[A-Z]{3}.[0-9]{4}$/u.test(value) ||
    /^.{3}-[0-9]{4}$/u.test(value) ||
    /^[A-Z].{3}[0-9]{2}.[0-9]$/u.test(value)

  if (llpinCandidate) return 'LLPIN'

  return 'UNKNOWN'
}