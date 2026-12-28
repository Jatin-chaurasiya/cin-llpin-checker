import { describe, it, expect } from 'vitest'
import { decodeCIN } from '../src/core/decoders/cinDecoder.js'

describe('CIN Decoder', () => {
  const validParts = {
    listingStatus: 'L',
    industryCode: '17110',
    state: 'MH',
    incorporationYear: '1973',
    companyType: 'PLC',
    registrationNumber: '019786',
  }

  it('should decode a listed public company', () => {
    const result = decodeCIN(validParts)

    expect(result).toEqual({
      entityType: 'Company',
      listingStatus: 'Listed',
      state: 'Maharashtra',
      incorporationYear: 1973,
      companyType: 'Public Limited Company',
    })
  })

  it('should decode an unlisted private company', () => {
    const result = decodeCIN({
      ...validParts,
      listingStatus: 'U',
      state: 'DL',
      incorporationYear: '2015',
      companyType: 'PTC',
    })

    expect(result).toEqual({
      entityType: 'Company',
      listingStatus: 'Unlisted',
      state: 'Delhi',
      incorporationYear: 2015,
      companyType: 'Private Limited Company',
    })
  })

  describe('State and regional code decoding', () => {
    it.each([
      ['AN', 'Andaman and Nicobar Islands'],
      ['AP', 'Andhra Pradesh'],
      ['AR', 'Arunachal Pradesh'],
      ['AS', 'Assam'],
      ['BR', 'Bihar'],
      ['CG', 'Chhattisgarh'],
      ['CH', 'Chandigarh'],
      ['CT', 'Chhattisgarh'],
      ['DD', 'Daman and Diu'],
      ['DL', 'Delhi'],
      ['DN', 'Dadra and Nagar Haveli'],
      ['GA', 'Goa'],
      ['GJ', 'Gujarat'],
      ['HP', 'Himachal Pradesh'],
      ['HR', 'Haryana'],
      ['JH', 'Jharkhand'],
      ['JK', 'Jammu and Kashmir'],
      ['KA', 'Karnataka'],
      ['KL', 'Kerala'],
      ['LD', 'Lakshadweep'],
      ['LH', 'Ladakh'],
      ['MH', 'Maharashtra'],
      ['ML', 'Meghalaya'],
      ['MN', 'Manipur'],
      ['MP', 'Madhya Pradesh'],
      ['MZ', 'Mizoram'],
      ['NL', 'Nagaland'],
      ['OR', 'Odisha'],
      ['PB', 'Punjab'],
      ['PN', 'Maharashtra'],
      ['PY', 'Puducherry'],
      ['RJ', 'Rajasthan'],
      ['SK', 'Sikkim'],
      ['TG', 'Telangana'],
      ['TN', 'Tamil Nadu'],
      ['TR', 'Tripura'],
      ['UP', 'Uttar Pradesh'],
      ['UR', 'Uttarakhand'],
      ['UT', 'Uttarakhand'],
      ['WB', 'West Bengal'],
    ])('should decode %s as %s', (code, expected) => {
      const result = decodeCIN({
        ...validParts,
        state: code,
      })

      expect(result.state).toBe(expected)
    })
  })

  describe('Company type decoding', () => {
    it.each([
      ['PLC', 'Public Limited Company'],
      ['PTC', 'Private Limited Company'],
      ['OPC', 'One Person Company'],
      ['GOI', 'Union Government Company'],
      ['SGC', 'State Government Company'],
      ['NPL', 'Not-for-Profit Company'],
      ['FLC', 'Public Limited Foreign Company Incorporated in India'],
      ['FTC', 'Private Limited Foreign Company Incorporated in India'],
      ['GAP', 'Guarantee and Association (Public)'],
      ['GAT', 'Guarantee and Association (Private)'],
      ['ULL', 'Unlimited Liability Company (Public)'],
      ['ULT', 'Unlimited Liability Company (Private)'],
    ])('should decode %s correctly', (code, expected) => {
      const result = decodeCIN({
        ...validParts,
        listingStatus: 'U',
        companyType: code,
      })

      expect(result.companyType).toBe(expected)
    })
  })

  it('should return incorporation year as a number', () => {
    const result = decodeCIN(validParts)

    expect(typeof result.incorporationYear).toBe('number')
    expect(result.incorporationYear).toBe(1973)
  })

  it('should not mutate the original parts', () => {
    const input = { ...validParts }

    decodeCIN(input)

    expect(input).toEqual(validParts)
  })
})