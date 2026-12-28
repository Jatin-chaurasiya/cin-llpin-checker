import { LLPIN } from '../../constants/validationRules.js'
import { issue } from '../resultBuilder.js'
import { validateFields } from './validateFields.js'

export function validateLLPIN(value) {
  if (/^[A-Z]{3}[0-9]{4}$/.test(value)) {
    const error = issue('MISSING_SEPARATOR', 'separator', '', 'a hyphen (-)', 4, 4)
    return { isValid: false, errors: [error], parts: {} }
  }
  const { parts, errors } = validateFields(value, LLPIN)
  return { isValid: errors.length === 0, errors, parts }
}