export const LISTING = Object.freeze({ L: 'Listed', U: 'Unlisted' })

// One-based inclusive positions match the diagnostics shown to users.
export const CIN = freezeRule({
  length: 21,
  fields: [
    { field: 'listingStatus', from: 1, to: 1, pattern: /^[LU]$/, expected: 'L or U' },
    { field: 'industryCode', from: 2, to: 6, pattern: /^[0-9]{5}$/, expected: '5 digits' },
    { field: 'state', from: 7, to: 8, pattern: /^[A-Z]{2}$/, expected: '2 letters A-Z' },
    { field: 'incorporationYear', from: 9, to: 12, pattern: /^[0-9]{4}$/, expected: '4 digits' },
    { field: 'companyType', from: 13, to: 15, pattern: /^[A-Z]{3}$/, expected: '3 letters A-Z' },
    { field: 'registrationNumber', from: 16, to: 21, pattern: /^[0-9]{6}$/, expected: '6 digits' },
  ],
})

export const LLPIN = freezeRule({
  length: 8,
  fields: [
    { field: 'prefix', from: 1, to: 3, pattern: /^[A-Z]{3}$/, expected: '3 letters A-Z' },
    { field: 'separator', from: 4, to: 4, pattern: /^-$/, expected: 'a hyphen (-)' },
    { field: 'serialNumber', from: 5, to: 8, pattern: /^[0-9]{4}$/, expected: '4 digits' },
  ],
})
function freezeRule(rule) {
  for (const field of rule.fields) {
    Object.freeze(field.pattern)
    Object.freeze(field)
  }

  Object.freeze(rule.fields)

  return Object.freeze(rule)
}