import { STATE_CODES } from '../../constants/stateCodes.js'
import { COMPANY_TYPES } from '../../constants/companyTypes.js'
import { LISTING } from '../../constants/validationRules.js'

// Consume only validated parts so field boundaries are defined in one place.
export function decodeCIN(parts) {
  return {
    entityType: 'Company',
    listingStatus: LISTING[parts.listingStatus],
    state: STATE_CODES[parts.state],
    incorporationYear: Number(parts.incorporationYear),
    companyType: COMPANY_TYPES[parts.companyType],
  }
}