import { CIN } from "../../constants/validationRules.js";
import { STATE_CODES } from "../../constants/stateCodes.js";
import { COMPANY_TYPES } from "../../constants/companyTypes.js";
import { issue } from "../resultBuilder.js";
import { validateFields } from "./validateFields.js";

export function validateCIN(value, currentYear = new Date().getFullYear()) {
  const { parts, errors } = validateFields(value, CIN);
  const { state, companyType, incorporationYear } = parts;
  if (state && !Object.hasOwn(STATE_CODES, state)) {
    errors.push(
      issue(
        "UNKNOWN_STATE",
        "state",
        state,
        "a state code in the local CIN table",
        7,
        8,
      ),
    );
  }
  if (
    incorporationYear &&
    (+incorporationYear === 0 || +incorporationYear > currentYear)
  ) {
    errors.push(
      issue(
        "INVALID_YEAR",
        "incorporationYear",
        incorporationYear,
        "a nonzero year no later than " + currentYear,
        9,
        12,
      ),
    );
  }
  if (companyType && !Object.hasOwn(COMPANY_TYPES, companyType)) {
    errors.push(
      issue(
        "UNKNOWN_COMPANY_TYPE",
        "companyType",
        companyType,
        "a company type in the local CIN table",
        13,
        15,
      ),
    );
  }
  errors.sort((a, b) => (a.positions?.from ?? 0) - (b.positions?.from ?? 0));
  return { isValid: errors.length === 0, errors, parts };
}
