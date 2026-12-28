import { describe, it, expect } from 'vitest'
import { decodeLLPIN } from '../src/core/decoders/llpinDecoder.js'

describe('LLPIN Decoder', () => {
  it('should identify the entity as an LLP', () => {
    const result = decodeLLPIN()

    expect(result).toEqual({
      entityType: 'LLP',
    })
  })

  it('should not infer unavailable metadata', () => {
    const result = decodeLLPIN()

    expect(result).not.toHaveProperty('state')
    expect(result).not.toHaveProperty('listingStatus')
    expect(result).not.toHaveProperty('incorporationYear')
    expect(result).not.toHaveProperty('companyType')
  })

  it('should return independent result objects', () => {
    const first = decodeLLPIN()
    const second = decodeLLPIN()

    expect(first).toEqual(second)
    expect(first).not.toBe(second)
  })

  it('should produce consistent decoding results', () => {
    expect(decodeLLPIN()).toEqual(decodeLLPIN())
  })
})