// Uppercase ASCII only. Unicode case expansion could turn invalid text into a valid code.
export function normalizeInput(raw) {
  return raw.trim().replace(/[a-z]+/g, letters => letters.toUpperCase())
}