import { describe, it, expect } from 'vitest'
import { validateCIN } from '../src/core/validators/cinValidator.js'
import {
  CIN,
  LLPIN,
} from '../src/constants/validationRules.js'

describe('CIN Validator', () => {
  const validCIN = 'L17110MH1973PLC019786'
  const currentYear = new Date().getFullYear()

  describe('Valid CINs', () => {
    it.each([
      'L17110MH1973PLC019786',
      'U74900DL2015PTC282029',
      'U12345KA2020OPC123456',
      'U12345UP2021NPL123456',
      'U12345GJ2010GOI123456',
      'U12345TN2018SGC123456',
    ])('should accept %s', (cin) => {
      const result = validateCIN(cin)

      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual([])
    })
  })

  describe('Length validation', () => {
    it.each([
      '',
      'L17110MH1973PLC01978',
      'L17110MH1973PLC0197867',
      'ABC',
    ])('should reject incorrect length: %s', (cin) => {
      const result = validateCIN(cin)

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'INVALID_LENGTH',
        field: 'length',
        actual: cin.length,
        expected: '21 characters',
      })
    })
  })

  describe('Field-level validation', () => {
    it.each([
      ['X17110MH1973PLC019786', 'listingStatus', 'X'],
      ['L17A10MH1973PLC019786', 'industryCode', '17A10'],
      ['L17110M11973PLC019786', 'state', 'M1'],
      ['L17110MH19A3PLC019786', 'incorporationYear', '19A3'],
      ['L17110MH1973P1C019786', 'companyType', 'P1C'],
      ['L17110MH1973PLC01978A', 'registrationNumber', '01978A'],
    ])('should detect invalid %s', (cin, field, actual) => {
      const result = validateCIN(cin)

      expect(result.isValid).toBe(false)

      expect(result.errors).toContainEqual(
        expect.objectContaining({
          code: 'INVALID_FORMAT',
          field,
          actual,
        }),
      )
    })
  })

  describe('State code validation', () => {
    it.each([
      'MH', 'DL', 'UP', 'KA', 'GJ',
      'TN', 'WB', 'RJ', 'KL', 'TG',
      'CT', 'UR', 'LH', 'PN',
    ])('should accept recognized state code %s', (state) => {
      const cin = `U12345${state}2020PTC123456`

      expect(validateCIN(cin).isValid).toBe(true)
    })

    it('should reject an unknown state code', () => {
      const result = validateCIN('U12345XX2020PTC123456')

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'UNKNOWN_STATE',
        field: 'state',
        actual: 'XX',
        positions: {
          from: 7,
          to: 8,
        },
      })
    })

    it('should avoid duplicate errors for malformed state codes', () => {
      const result = validateCIN('U12345M12020PTC123456')

      const errors = result.errors.filter(
        error => error.field === 'state',
      )

      expect(errors).toHaveLength(1)
      expect(errors[0].code).toBe('INVALID_FORMAT')
    })
  })

  describe('Company type validation', () => {
    it.each([
      'PLC', 'PTC', 'OPC', 'NPL',
      'GOI', 'SGC', 'FTC', 'FLC',
      'GAP', 'GAT', 'ULL', 'ULT',
    ])('should accept company type %s', (type) => {
      const cin = `U12345MH2020${type}123456`

      expect(validateCIN(cin).isValid).toBe(true)
    })

    it('should reject an unknown company type', () => {
      const result = validateCIN('U12345MH2020XYZ123456')

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'UNKNOWN_COMPANY_TYPE',
        field: 'companyType',
        actual: 'XYZ',
        positions: {
          from: 13,
          to: 15,
        },
      })
    })
  })

  describe('Incorporation year validation', () => {
    it('should accept the current year', () => {
      const cin = `U12345MH${currentYear}PTC123456`

      expect(validateCIN(cin).isValid).toBe(true)
    })

    it('should reject future years', () => {
      const year = currentYear + 1
      const result = validateCIN(`U12345MH${year}PTC123456`)

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'INVALID_YEAR',
        field: 'incorporationYear',
        actual: String(year),
      })
    })

    it('should reject year 0000', () => {
      const result = validateCIN('U12345MH0000PTC123456')

      expect(result.isValid).toBe(false)
      expect(result.errors[0].code).toBe('INVALID_YEAR')
    })

    it('should accept historical incorporation years', () => {
      const result = validateCIN('U12345MH1900PTC123456')

      expect(result.isValid).toBe(true)
    })

    it('should support deterministic year validation', () => {
      const result = validateCIN(
        'U12345MH2025PTC123456',
        2024,
      )

      expect(result.isValid).toBe(false)
      expect(result.errors[0].code).toBe('INVALID_YEAR')
    })
  })

  describe('Multiple validation errors', () => {
    it('should report all independent errors', () => {
      const result = validateCIN('X12A45XX9999ZZZ12345X')

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(6)

      expect(result.errors.map(error => error.field)).toEqual([
        'listingStatus',
        'industryCode',
        'state',
        'incorporationYear',
        'companyType',
        'registrationNumber',
      ])
    })

    it('should return structured error information', () => {
      const result = validateCIN('X17110MH1973PLC019786')

      expect(result.errors[0]).toEqual({
        code: 'INVALID_FORMAT',
        field: 'listingStatus',
        actual: 'X',
        expected: 'L or U',
        positions: {
          from: 1,
          to: 1,
        },
        message: 'listingStatus at 1: expected L or U, received "X".',
      })
    })
  })

  describe('Segment extraction', () => {
    it('should extract all CIN segments correctly', () => {
      const result = validateCIN(validCIN)

      expect(result.parts).toEqual({
        listingStatus: 'L',
        industryCode: '17110',
        state: 'MH',
        incorporationYear: '1973',
        companyType: 'PLC',
        registrationNumber: '019786',
      })
    })

    it('should preserve leading zeros', () => {
      const result = validateCIN('U00123MH2020PTC000123')

      expect(result.isValid).toBe(true)
      expect(result.parts.industryCode).toBe('00123')
      expect(result.parts.registrationNumber).toBe('000123')
    })
  })
})
it('should identify unsupported CIN characters precisely', () => {
  const result = validateCIN('L17110M😀1973PLC019786')

  expect(result.isValid).toBe(false)
  expect(result.errors).toHaveLength(1)

  expect(result.errors[0]).toMatchObject({
    code: 'UNSUPPORTED_CHARACTER',
    field: 'state',
    actual: '😀',
    positions: {
      from: 8,
      to: 8,
    },
  })
})
describe('Validation rule immutability', () => {
  it.each([
    ['CIN', CIN],
    ['LLPIN', LLPIN],
  ])('should deeply freeze %s rules', (_, rule) => {
    expect(Object.isFrozen(rule)).toBe(true)
    expect(Object.isFrozen(rule.fields)).toBe(true)

    for (const field of rule.fields) {
      expect(Object.isFrozen(field)).toBe(true)
      expect(Object.isFrozen(field.pattern)).toBe(true)
    }
  })

  it('should prevent rule length modification', () => {
    expect(() => {
      CIN.length = 10
    }).toThrow(TypeError)

    expect(CIN.length).toBe(21)
  })

  it('should prevent nested field modification', () => {
    expect(() => {
      LLPIN.fields[0].from = 10
    }).toThrow(TypeError)

    expect(LLPIN.fields[0].from).toBe(1)
  })

  it('should prevent adding new fields', () => {
    expect(() => {
      CIN.fields.push({})
    }).toThrow(TypeError)
  })
})
it('reports length first and skips shifted CIN fields', () => {
  const result = validateCIN('L17\u200B110MH1973PLC019786')

  expect(result.isValid).toBe(false)
  expect(result.parts).toEqual({})

  expect(result.errors).toMatchObject([
    {
      code: 'INVALID_LENGTH',
      field: 'length',
      actual: 22,
      positions: null,
    },
    {
      code: 'UNSUPPORTED_CHARACTER',
      field: 'input',
      actual: '\u200B',
      positions: { from: 4, to: 4 },
    },
  ])
})