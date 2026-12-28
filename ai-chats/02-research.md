---
title: "CIN LLPIN Research"
source: "https://chatgpt.com/c/6b3157a3-36c4-83e8-b1d2-d1c40f9be1c7"
model: "gpt-6.3-astra-wm"
model_slug: "gpt-6.3-astra-wm"
create_time: "2026-12-27T18:23:34.248Z"
update_time: "2026-12-27T18:35:39.996Z"
exported_at: "2026-12-28T10:21:56.467Z"
author: "ChatGPT"
word_count: 8039
line_count: 1311
message_count: 4
---
# CIN LLPIN Research

---

## User

Act as a technical researcher with 5 year experience in software engineering.

I am working on a CIN and LLPIN Checker for the FileSure AI Builder Internship. In my previous discussion, I focused on understanding the project requirements and evaluating different technical approaches.

Now, before starting implementation, I want to research the CIN and LLPIN formats in detail and understand how to validate and decode them correctly.

Project Requirements
The application should accept multiple CINs and LLPINs, one per line, and return:
- Valid or invalid, with the exact reason if invalid.
- Company or LLP.
- Listed or unlisted.
- State.
- Year of incorporation.
- Company type (public, private, one-person company, government company, etc.).

My preferred approach is to use React.js, Vite, JavaScript and Tailwind CSS, with local validation and decoding instead of unnecessary backend services or external APIs.

Research Questions
1. CIN Format
- What is CIN, and why is it used?
- What is the official 21-character structure of a CIN?
- What does each segment represent?
- What are the allowed characters and values for each segment?
2. State and Company Type Codes
- Provide a complete list of recognized state and union territory codes used in CINs.
- Include historical and legacy codes that may still appear in existing company records.
- Provide recognized company type codes and explain their exact meanings.
- Explain how we should handle unknown or discontinued codes.
3. LLPIN Format
- What is the official LLPIN format?
- What does each part represent?
- Which information can be extracted directly from an LLPIN?
- How should we display information that is not encoded in an LLPIN?
4. Validation Rules
- Is regex sufficient for validating CINs and LLPINs?
- What additional field-level validation rules should we implement?
- How should we validate incorporation years, industry codes, state codes, company types and registration numbers?
- How can we provide exact and meaningful error messages?

5. Edge Cases
Identify possible edge cases, including:
- Incorrect identifier length.
- Lowercase letters and extra spaces.
- Invalid characters.
- Unknown state or company type codes.
- Future incorporation years.
- Historical CINs.
- Duplicate identifiers.
- Empty lines and very large inputs.
- Structurally valid identifiers that may not exist in MCA records.

6. Data Source and Limitations
- Can all the required information be extracted without an external API?
- What is the difference between format validation and actual registration verification?
- What limitations should we clearly communicate to users?

Research Guidelines

Please prioritize official MCA documentation, government resources and FileSure documentation.
Provide source links for important validation rules and code mappings. If official information is unavailable or different sources contradict each other, clearly mention that instead of making assumptions.
Separate confirmed official rules from recommended application-level validation rules.
At the end, provide a consolidated validation rule table and sample valid and invalid test cases with expected results.
Do not start writing application code or designing the UI yet. I want to review and verify the research before moving to architecture and implementation.

---

## ChatGPT

I’ll check MCA and government sources first, then compare them with FileSure’s guidance and real identifiers. I’ll flag any gaps that affect which inputs the checker should reject.

---

## ChatGPT

I found several cases a simple state-code list would miss. FileSure records use `PN` for Pune and `TZ` for Coimbatore, and older and newer records show different codes for Odisha and Telangana. I’ll include those examples and distinguish them from unverified aliases.

---

## ChatGPT

# Phase 2 - CIN & LLPIN Format Research

**Project:** CIN and LLPIN Checker  
**Assignment:** FileSure AI Builder Internship  
**Research date:** 27 December 2026  
**Scope:** Identifier structure, decoding, validation, edge cases and data limitations.

---

## 1. Executive Summary

After reviewing government documentation, MCA resources, company records available on FileSure and supplementary technical references, my recommendation is to proceed with your preferred frontend-only approach using **React.js, Vite, JavaScript and Tailwind CSS**.

The assignment's core requirements can be addressed using deterministic validation and local reference data.

However, there is one important distinction that should influence the entire project.

> A structurally valid CIN or LLPIN does not guarantee that the corresponding company or LLP exists in MCA records.

Additionally, an LLPIN contains significantly less information than a CIN.

| Requirement | CIN | LLPIN |
|---|---|---|
| Format validation | Yes | Yes |
| Entity identification | Company | LLP |
| Listed or unlisted | Yes | Not applicable |
| State | Yes | Not encoded |
| Incorporation year | Yes | Not encoded |
| Company type | Yes, subject to code mapping | LLP |
| Industry code | Yes | Not encoded |
| Registration number | Yes | Numeric serial component |
| Company name | No | No |
| Actual registration verification | Requires registry data | Requires registry data |
| Current active status | Requires registry data | Requires registry data |

### Research confidence levels

Throughout this research, I have separated information into three categories.

- **Officially documented** - Supported by MCA, legislation or government documentation.
- **Record-supported** - Confirmed through published company or LLP records, including FileSure.
- **Recommended rule** - An engineering decision proposed for this application.

This distinction is particularly important because a complete, current, publicly accessible MCA specification covering every possible CIN code was not located during this research.

---

# 2. Corporate Identity Number (CIN)

## 2.1 What is a CIN?

CIN stands for **Corporate Identity Number**, also commonly called Corporate Identification Number.

It is a unique, 21-character alphanumeric identifier assigned by the Registrar of Companies (RoC) under the Ministry of Corporate Affairs (MCA).

Under Section 7(3) of the Companies Act, 2013, the Registrar assigns a distinct corporate identity number to an incorporated company and includes it in the certificate of incorporation. ([indiacode.nic.in](https://www.indiacode.nic.in/bitstream/123456789/15198/1/the_companies_act%2C_2013_no._18_of_2013_date_29.08.2013.pdf?utm_source=chatgpt.com#page=27))

### Why is a CIN used?

- Identifying registered companies.
- Maintaining corporate records.
- Filing statutory documents.
- Tracking corporate information.
- Identifying registration jurisdiction.
- Supporting regulatory compliance.
- Searching company master data.

A CIN contains information about the company through its individual segments.

However, some segments can change when company circumstances change. Therefore, an old CIN may differ from the company's current CIN.

---

## 2.2 Official CIN structure

Consider the example provided in your assignment.

**`L17110MH1973PLC019786`**

It contains exactly 21 characters divided into six segments.

| Segment | Value | Position | Length | Meaning |
|---|---|---|---:|---|
| 1 | `L` | 1 | 1 | Listing status |
| 2 | `17110` | 2-6 | 5 | Industry code |
| 3 | `MH` | 7-8 | 2 | State code |
| 4 | `1973` | 9-12 | 4 | Incorporation year |
| 5 | `PLC` | 13-15 | 3 | Company classification |
| 6 | `019786` | 16-21 | 6 | Registration number |
| **Total** | | | **21** | |

The Government's Annual Survey of Industries instruction manual explicitly documents this structure, including listing status, industry code, state, incorporation year, ownership classification and RoC registration number. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24))

### Visual breakdown

| `L` | `17110` | `MH` | `1973` | `PLC` | `019786` |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Listing | Industry | State | Year | Type | Registration |
| 1 | 5 | 2 | 4 | 3 | 6 |

### Expected decoded result

| Property | Result |
|---|---|
| Identifier | L17110MH1973PLC019786 |
| Format validity | Valid |
| Entity type | Company |
| Listing status | Listed |
| Industry code | 17110 |
| State | Maharashtra |
| Incorporation year | 1973 |
| Company type | Public Limited Company |
| Registration number | 019786 |
| MCA registration verified | No |

---

# 3. Detailed CIN Segment Research

## 3.1 Segment 1 - Listing status

**Position:** 1  
**Length:** 1 character

There are two documented values.

| Code | Meaning |
|---|---|
| `L` | Listed company |
| `U` | Unlisted company |

These values are documented in the government CIN structure specification. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24))

### Valid examples

- `L17110MH1973PLC019786`
- `U72900KA2020PTC123456`

### Invalid example

`X17110MH1973PLC019786`

**Expected error**

> Invalid listing status at position 1. Expected 'L' for Listed or 'U' for Unlisted, but received 'X'.

### Important distinction

A public limited company does not necessarily have to be listed.

| Combination | Interpretation |
|---|---|
| `L` + `PLC` | Listed public limited company |
| `U` + `PLC` | Unlisted public limited company |
| `U` + `PTC` | Unlisted private limited company |

The listing status and company type should be decoded independently.

I would avoid introducing hard validation rules for unusual combinations without authoritative evidence covering all historical and regulatory exceptions.

---

## 3.2 Segment 2 - Industry code

**Position:** 2-6  
**Length:** 5 digits

The industry code represents the company's economic or business activity classification.

Examples of industry code values found in CINs include:

| Industry code | General activity or context |
|---|---|
| `17110` | Textile-related activity under older classifications |
| `72200` | Software-related activity under older classifications |
| `72900` | Other computer-related activities under older classifications |
| `62013` | Computer programming-related activity under newer classifications |
| `99999` | Appears in historical company records |

### Important research finding - NIC versions

Older government CIN documentation describes the industry segment using NIC-2004.

MCA's SPICe+ Version 3 documentation describes the introduction of five-digit NIC-2008 activity codes. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [mca.gov.in](https://www.mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf?utm_source=chatgpt.com#page=1))

This creates an important validation consideration.

A company incorporated many years ago may contain an industry code that does not appear in a newer classification dataset.

For example, FileSure contains the following historical company record.

`L99999MH1863PLC000002`

This is associated with Bombay Burmah Trading Corporation Limited and demonstrates that `99999` can appear in a genuine historical CIN. ([Active](https://www.filesure.in/company/the-bombay-burmah-trading-corporation-limited/L99999MH1863PLC000002?utm_source=chatgpt.com))

### Recommended validation

| Rule | Decision |
|---|---|
| Exactly five characters | Mandatory |
| Only digits from 0-9 | Mandatory |
| Preserve leading zeros | Mandatory |
| Must exist in the latest NIC dataset | No |
| Reject `99999` automatically | No |
| Reject `00000` automatically | No confirmed blanket rule |
| Decode detailed industry description | Optional, requires version-aware data |

### Invalid example

`L17A10MH1973PLC019786`

**Expected error**

> Invalid industry code '17A10' at positions 2-6. Industry code must contain exactly 5 digits.

### Recommendation for this assignment

Display the industry code as additional decoded information if desired.

Avoid making detailed industry classification a core requirement because FileSure has not explicitly requested it, and supporting multiple NIC versions introduces additional complexity.

---

## 3.3 Segment 3 - State code

**Position:** 7-8  
**Length:** 2 alphabetic characters

This segment identifies the company's registration jurisdiction.

It should not be interpreted as the location of every business operation or as proof of the company's current physical address.

### Important research finding

CIN state codes cannot safely be derived from a general Indian state abbreviation list.

For example:

- Maharashtra can appear as `MH` or `PN`.
- Tamil Nadu can appear as `TN` or `TZ`.
- Odisha can appear as `OR` or `OD`.
- Telangana can appear as `TG` or `TS`.
- Uttarakhand can appear as `UR` or `UT`.

These differences are supported by published company records.

---

# 4. State and Union Territory Code Mapping

## 4.1 Recommended comprehensive state mapping

The following is a consolidated working reference covering India's 28 states and 8 union territories, including alternate and historical codes identified during research.

The general mapping is supported by a company-secretary reference, supplemented by MCA records, government documents and FileSure company records. ([CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com), [Active, Pune](https://www.filesure.in/company/ghfs-india-private-limited/U56290PN2025PTC249679?utm_source=chatgpt.com), [filesure.in](https://www.filesure.in/company/deejuu-web-technology-private-limited/U62013TZ2025PTC035624?utm_source=chatgpt.com), [cdnbbsr.s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf?utm_source=chatgpt.com#page=1))

**Research limitation:** I could not locate a single authoritative MCA master document guaranteeing that this is an exhaustive list of every historical and current jurisdiction code. This should be maintained as a versioned reference dataset.

### Indian states

| No. | State | CIN code(s) | Remarks |
|---:|---|---|---|
| 1 | Andhra Pradesh | `AP` | Standard |
| 2 | Arunachal Pradesh | `AR` | Standard |
| 3 | Assam | `AS` | Standard |
| 4 | Bihar | `BR` | Standard |
| 5 | Chhattisgarh | `CT` | Confirmed in company records |
| 6 | Goa | `GA` | Standard |
| 7 | Gujarat | `GJ` | Standard |
| 8 | Haryana | `HR` | Standard |
| 9 | Himachal Pradesh | `HP` | Standard |
| 10 | Jharkhand | `JH` | Standard |
| 11 | Karnataka | `KA` | Standard |
| 12 | Kerala | `KL` | Standard |
| 13 | Madhya Pradesh | `MP` | Standard |
| 14 | Maharashtra | `MH`, `PN` | Pune jurisdiction uses PN |
| 15 | Manipur | `MN` | Standard |
| 16 | Meghalaya | `ML` | Standard |
| 17 | Mizoram | `MZ` | Standard |
| 18 | Nagaland | `NL` | Standard |
| 19 | Odisha | `OR`, `OD` | Historical and newer records |
| 20 | Punjab | `PB` | Standard |
| 21 | Rajasthan | `RJ` | Standard |
| 22 | Sikkim | `SK` | Appears in company records |
| 23 | Tamil Nadu | `TN`, `TZ` | Coimbatore jurisdiction uses TZ |
| 24 | Telangana | `TG`, `TS` | Both appear in records |
| 25 | Tripura | `TR` | Standard |
| 26 | Uttar Pradesh | `UP` | Standard |
| 27 | Uttarakhand | `UR`, `UT` | Both appear in records |
| 28 | West Bengal | `WB` | Standard |

### Union territories

| No. | Union territory | CIN code(s) | Remarks |
|---:|---|---|---|
| 1 | Andaman and Nicobar Islands | `AN` | Confirmed in records |
| 2 | Chandigarh | `CH` | Standard |
| 3 | Dadra and Nagar Haveli and Daman and Diu | `DN`, `DD` | Separate territorial codes remain in records |
| 4 | Delhi | `DL` | National Capital Territory |
| 5 | Jammu and Kashmir | `JK` | Includes historical state records |
| 6 | Ladakh | `LH` | Confirmed in government records |
| 7 | Lakshadweep | `LD` | Confirmed in records |
| 8 | Puducherry | `PY` | Formerly Pondicherry |

The merger of Dadra and Nagar Haveli with Daman and Diu created one union territory. Separate codes continue to appear in published CIN records. ([surveyofindia.gov.in](https://www.surveyofindia.gov.in/UserFiles/files/DNDDD.pdf?utm_source=chatgpt.com#page=5), [filesure.in](https://www.filesure.in/company/revive-petro-private-limited/U19209DN2024PTC005812?utm_source=chatgpt.com), [Private company in Daman](https://www.filesure.in/company/annapurna-specialities-private-limited/U46693DD2025PTC010078?tab=about&utm_source=chatgpt.com))

---

## 4.2 Historical and alternative codes verified through records

These are particularly important for the assignment because a basic validator may incorrectly reject them.

| Code | State or territory | Supporting CIN | Evidence |
|---|---|---|---|
| `PN` | Maharashtra | `U56290PN2025PTC249679` | ([Active, Pune](https://www.filesure.in/company/ghfs-india-private-limited/U56290PN2025PTC249679?utm_source=chatgpt.com)) |
| `TZ` | Tamil Nadu | `U62013TZ2025PTC035624` | ([filesure.in](https://www.filesure.in/company/deejuu-web-technology-private-limited/U62013TZ2025PTC035624?utm_source=chatgpt.com)) |
| `OR` | Odisha | `U45201OR2012PTC015249` | ([1 director](https://www.filesure.in/company/odisha-estate-opc-private-limited/U68100OD2025OPC049811?utm_source=chatgpt.com)) |
| `OD` | Odisha | `U46632OD2025PTC049749` | ([Active, Bhubaneswar](https://www.filesure.in/company/mxhd-private-limited/U46632OD2025PTC049749?utm_source=chatgpt.com)) |
| `TG` | Telangana | `U72200TG1998PTC029141` | ([COMPANY NAME](https://www.mca.gov.in/Ministry/pdf/RocHydstk5_25092017scanned.pdf?utm_source=chatgpt.com#page=149)) |
| `TS` | Telangana | `U62013TS2025PTC203383` | ([Private company in Hyderabad](https://www.filesure.in/company/sri-investrade-tech-private-limited/U62013TS2025PTC203383?utm_source=chatgpt.com)) |
| `UR` | Uttarakhand | `U40109UR2001SGC025867` | ([cdnbbsr.s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/05/20250505219647380.pdf?utm_source=chatgpt.com#page=3)) |
| `UT` | Uttarakhand | `U47590UT2025PTC018780` | ([Private company in Dehradun](https://www.filesure.in/company/kritiaarkesh-private-limited/U47590UT2025PTC018780?utm_source=chatgpt.com)) |
| `CT` | Chhattisgarh | `U58201CT2025PTC017325` | ([Active, Raipur](https://www.filesure.in/company/daurau-technologies-private-limited/U58201CT2025PTC017325?utm_source=chatgpt.com)) |
| `LH` | Ladakh | `U74999LH2021GOI011282` | ([cdnbbsr.s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf?utm_source=chatgpt.com#page=1)) |
| `LD` | Lakshadweep | `U85490LD2025NPL024421` | ([Active](https://www.filesure.in/company/reef-research-and-environmental-education-foundation/U85490LD2025NPL024421?utm_source=chatgpt.com)) |
| `SK` | Sikkim | `U74999SK2016PTC013232` | ([filesure.in](https://www.filesure.in/company/sikkim-sanjeevani-private-limited/U21003DL2025PTC454287?utm_source=chatgpt.com)) |

### Codes requiring further verification

Some generic references use the following abbreviations.

| Code | Possible association | Recommended treatment |
|---|---|---|
| `CG` | Chhattisgarh | Secondary reference lists it, but `CT` is confirmed in records |
| `UK` | Uttarakhand | Do not automatically recognize without CIN evidence |
| `LA` | Ladakh | Prefer record-supported `LH` |
| `DH` | Merged union territory | Do not assume it replaces `DD` and `DN` |

For example, the supplementary state-code guide lists `CG`, while actual FileSure records use `CT`. This is exactly why a single secondary reference should not determine the validator's entire dataset. ([CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com), [Active, Raipur](https://www.filesure.in/company/daurau-technologies-private-limited/U58201CT2025PTC017325?utm_source=chatgpt.com))

### Handling unknown state codes

Consider:

`L17110ZZ1973PLC019786`

The state segment is structurally correct because it contains two letters. However, `ZZ` is absent from the supported mapping.

**Recommended result for the assignment**

> Unrecognized state code 'ZZ' at positions 7-8. This code is not present in the supported CIN state-code list.

Classify it as invalid under the application's supported-code validation policy, while avoiding a definitive claim that MCA has never issued it.

Recognized historical codes should remain valid.

---

# 5. Incorporation Year

**Position:** 9-12  
**Length:** 4 digits

This segment represents the calendar year in which the company was incorporated.

Examples:

| Value | Meaning |
|---|---|
| `1863` | Incorporated in 1863 |
| `1973` | Incorporated in 1973 |
| `2000` | Incorporated in 2000 |
| `2026` | Incorporated in 2026 |

## 5.1 Should we impose a minimum incorporation year?

A common mistake would be to enforce a minimum year of:

- 1956, based on the Companies Act, 1956.
- 2013, based on the Companies Act, 2013.
- 1900, based on an arbitrary assumption.
- 2000, based on modern CIN usage.

These restrictions would incorrectly reject historical companies.

For example:

`L99999MH1863PLC000002`

This company record contains an incorporation year of 1863. ([Active](https://www.filesure.in/company/the-bombay-burmah-trading-corporation-limited/L99999MH1863PLC000002?utm_source=chatgpt.com))

### Recommended application-level rules

| Condition | Decision |
|---|---|
| Exactly four digits | Required |
| Year equals `0000` | Invalid |
| Year exceeds current year | Invalid |
| Year between 1850 and current year | Accept |
| Year earlier than 1850 | Flag for historical verification |
| Year before 1900 | Do not automatically reject |
| Year before the formation of the current state | Do not automatically reject |

The year 1850 is proposed only as a historical plausibility threshold for additional review. I did not find an official MCA rule establishing it as a universal minimum CIN year.

### Future-year example

`U72900KA2099PTC123456`

**Expected error**

> Invalid incorporation year '2099'. The incorporation year cannot be later than the current year, 2026.

The current year should be determined dynamically.

### Important historical edge case

Consider:

`U72200TG1998PTC029141`

Telangana became a separate state much later than 1998, yet this CIN appears in MCA records. ([COMPANY NAME](https://www.mca.gov.in/Ministry/pdf/RocHydstk5_25092017scanned.pdf?utm_source=chatgpt.com#page=149))

Therefore, validating the incorporation year against the state's formation year would produce incorrect results.

---

# 6. Company Type and Ownership Codes

**Position:** 13-15  
**Length:** 3 alphabetic characters

This segment describes the company's ownership or classification category.

The government CIN documentation provides several classifications beyond the commonly known `PLC` and `PTC` values. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24))

## 6.1 Recommended company type mapping

| Code | Meaning | Category | Evidence |
|---|---|---|---|
| `PLC` | Public Limited Company | Public, Indian non-government | Government manual |
| `PTC` | Private Limited Company | Private, Indian non-government | Government manual |
| `OPC` | One Person Company | Single-member company | MCA and company records |
| `GOI` | Union Government Company | Central government | Government manual |
| `SGC` | State Government Company | State government | Government manual |
| `FTC` | Private limited foreign-company classification incorporated in India | Foreign ownership | Government manual |
| `FLC` | Public limited foreign-company classification incorporated in India | Foreign ownership | Government manual |
| `NPL` | Non-profit Company | Section 8 / former Section 25 | Government manual and MCA |
| `ULL` | Unlimited Liability Public Company | Unlimited liability | Government manual |
| `ULT` | Unlimited Liability Private Company | Unlimited liability | Government manual |
| `GAP` | Guarantee and Association Public Company | Guarantee / association | Government manual |
| `GAT` | Guarantee and Association Private Company | Guarantee / association | Government manual |

### Total recommended initial classifications: 12

The government manual documents eleven of these classifications. `OPC` is additionally supported by MCA's One Person Company documentation and company records. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [mca.gov.in](https://www.mca.gov.in/MCA21/dca/help/instructionkit/NCA/Form_INC-5_help.pdf?utm_source=chatgpt.com#page=4), [Active](https://www.filesure.in/company/patakhanda-enterprises-private-limited-opc/U18101OR2015OPC019280?utm_source=chatgpt.com))

## 6.2 Important classifications explained

### PLC - Public Limited Company

A public limited company can be listed or unlisted.

The `PLC` segment alone should never determine listing status.

### PTC - Private Limited Company

Represents the private limited company classification.

Example:

`U62013TS2025PTC203383`

### OPC - One Person Company

A company incorporated with a single member under the applicable Companies Act provisions.

Example:

`U61200OD2025OPC050830`

This example appears in FileSure's records. ([Active, Bhubaneswar](https://www.filesure.in/company/zupay-india-opc-private-limited/U61200OD2025OPC050830?utm_source=chatgpt.com))

### GOI - Government of India Company

Represents a Union Government company classification.

Example:

`U74999LH2021GOI011282`

### SGC - State Government Company

Represents a State Government company classification.

Example:

`U40109UR2001SGC025867`

### NPL - Non-profit Company

Older government documentation describes `NPL` as a Section 25 company under the Companies Act, 1956.

The corresponding modern non-profit company framework is Section 8 of the Companies Act, 2013. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [UNDERSTANDING THE BASICS](https://mca.gov.in/content/dam/mca/pdf/mca-services/company-e-filing/incorporation-change-services/Incorporating%20a%20Section%208%20Company%20in%20India.pdf?utm_source=chatgpt.com#page=2))

Recommended decoded description:

> Non-profit Company (Section 8 / former Section 25)

### FTC and FLC - Foreign ownership classifications

There is a terminology difference between references.

- The government manual distinguishes private and public foreign-company classifications incorporated in India.
- Some secondary resources describe `FTC` more generally as a subsidiary of a foreign company.

For the checker, retain the government classification as the primary mapping. Avoid claiming that the code independently proves the company's current shareholding or parent-company relationship. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com))

---

## 6.3 Company types that should not be invented

A company's detailed legal or operational classification cannot always be identified from the three-letter segment alone.

Examples include:

- Producer companies.
- Nidhi companies.
- Holding companies.
- Subsidiary companies.
- Small companies.
- Dormant companies.
- Startups.
- Section 8 subcategories.

These classifications may require additional company master data.

Avoid creating unsupported mappings such as `PDC`, `NID`, `GOV` or `S8C` simply because they appear logically suitable.

## 6.4 Unknown company type

Example:

`L17110MH1973XYZ019786`

**Expected error**

> Unrecognized company type 'XYZ' at positions 13-15. This code is not present in the supported company-type list.

As with state codes, this is an application-level reference-data validation failure.

A recognized legacy code should be accepted even if it is uncommon today.

---

# 7. Registration Number

**Position:** 16-21  
**Length:** 6 digits

The final six characters represent the registration number assigned under the relevant Registrar of Companies.

MCA's Find CIN service also requests a six-digit registration number. ([mca.gov.in](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html?utm_source=chatgpt.com))

### Examples

| Value | Structural result |
|---|---|
| `019786` | Valid |
| `000001` | Valid |
| `123456` | Valid |
| `999999` | Valid format |
| `12345` | Invalid length |
| `12A456` | Invalid character |
| `000000` | Structurally valid, issuance unconfirmed |

### Important implementation consideration

Registration numbers must be preserved as text.

For example:

`019786` should remain `019786`.

Converting it into a number would remove its leading zero and produce `19786`.

### Should `000000` be rejected?

I could not verify a publicly documented MCA rule explicitly establishing that every all-zero registration segment must be rejected by a format validator.

My recommendation is to flag it as suspicious or requiring verification.

### Invalid example

`L17110MH1973PLC01978A`

**Expected error**

> Invalid registration number '01978A' at positions 16-21. Registration number must contain exactly 6 digits.

---

# 8. LLPIN Research

## 8.1 What is an LLPIN?

LLPIN stands for **Limited Liability Partnership Identification Number**.

It is assigned to an LLP registered with the Ministry of Corporate Affairs.

It serves as the identifier for the registered partnership.

## 8.2 LLPIN structure

Example:

**`AAA-1234`**

The standard domestic LLPIN consists of three alphabetic characters, a hyphen and four digits.

MCA's published LLP registration records contain identifiers such as `AAA-0001`, supporting this format. ([mca.gov.in](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf?utm_source=chatgpt.com#page=1), [datagalactica.com](https://datagalactica.com/blog/llpin-number-format-check-india?utm_source=chatgpt.com))

| Segment | Value | Position | Length | Meaning |
|---|---|---|---:|---|
| 1 | `AAA` | 1-3 | 3 | Alphabetic series |
| 2 | `-` | 4 | 1 | Separator |
| 3 | `1234` | 5-8 | 4 | Numeric serial component |
| **Total** | | | **8** | |

### Allowed characters

| Position | Allowed value |
|---|---|
| 1-3 | English letters A-Z |
| 4 | ASCII hyphen `-` |
| 5-8 | Digits 0-9 |

An LLPIN has seven alphanumeric characters and eight total characters when the hyphen is included.

### Research limitation

MCA registration records establish the format in practice. I did not locate a public MCA technical specification guaranteeing every possible alphabetic series, serial allocation range or reserved combination.

Therefore, the checker should validate the established structure without inventing restrictions on which alphabetic series have been issued.

---

## 8.3 What information can be extracted from an LLPIN?

Unlike a CIN, an LLPIN does not expose separate fields for state, industry, listing status or incorporation year.

The alphabetic prefix should not be interpreted as a state code or incorporation-year code. ([datagalactica.com](https://datagalactica.com/blog/llpin-number-format-check-india?utm_source=chatgpt.com))

For `AAA-1234`, the correct decoded information would be:

| Property | Expected result |
|---|---|
| Identifier | AAA-1234 |
| Format validity | Valid |
| Entity type | LLP |
| Listing status | Not applicable |
| State | Not encoded in LLPIN |
| Incorporation year | Not encoded in LLPIN |
| Company type | Limited Liability Partnership |
| Alphabetic series | AAA |
| Numeric serial | 1234 |
| MCA registration verified | No |

### Why use different unavailable-value descriptions?

| Description | Meaning |
|---|---|
| Not applicable | The requested company classification does not apply to this entity |
| Not encoded | The information exists but cannot be determined from the identifier |
| Unknown | A code is present but unavailable in the reference data |
| Not verified | Registry verification has not been performed |

An LLP should not automatically be labelled as an unlisted company.

---

## 8.4 LLPIN validation examples

| Input | Result | Reason |
|---|---|---|
| `AAA-1234` | Valid format | Correct structure |
| `AAA-0001` | Valid format | Leading zeros allowed |
| `ABC-9876` | Valid format | Correct structure |
| `abc-1234` | Valid after normalization | Convert to uppercase |
| `AAA1234` | Invalid | Missing hyphen |
| `AA-1234` | Invalid | Alphabetic prefix too short |
| `AAAA-1234` | Invalid | Alphabetic prefix too long |
| `AAA-123` | Invalid | Numeric segment too short |
| `AAA-12345` | Invalid | Numeric segment too long |
| `A1A-1234` | Invalid | Digit in alphabetic prefix |
| `AAA-12A4` | Invalid | Letter in numeric segment |
| `AAA_1234` | Invalid | Incorrect separator |
| `AAA-0000` | Structural match with warning | Issuance restriction unconfirmed |

### Scope clarification

Foreign company registration numbers (FCRN) and foreign LLP identification numbers (FLLPIN) should be treated as outside the assignment's stated domestic CIN and LLPIN scope.

FileSure's search service itself distinguishes CIN, LLPIN and FCRN as separate searchable identifiers. ([FileSure](https://www.filesure.in/search?utm_source=chatgpt.com))

---

# 9. Is Regex Sufficient for Validation?

**No. Regex is useful for structural validation, but insufficient for complete validation and meaningful error reporting.**

## 9.1 What regex can validate

- Total character count.
- Alphabetic positions.
- Numeric positions.
- Listing status characters.
- Hyphen placement.
- Basic identifier structure.

## 9.2 What regex alone cannot reliably validate

- Whether a state code is recognized.
- Whether a company classification is supported.
- Whether an incorporation year is in the future.
- Whether an industry code belongs to a historical classification.
- Whether an identifier is duplicated.
- Whether the company actually exists.
- Whether the registered entity remains active.
- Whether an unusual code is historical or newly introduced.

Technically, some of these constraints could be embedded in a large regular expression, but doing so would make maintenance and precise error reporting unnecessarily difficult.

## 9.3 Recommended validation approach

Use multiple independent validation stages.

```mermaid
flowchart TD
    A["Receive input lines"] --> B["Normalize each line"]
    B --> C["Identify likely identifier type"]
    C --> D{"CIN or LLPIN?"}
    D -->|CIN| E["Check CIN structure"]
    D -->|LLPIN| F["Check LLPIN structure"]
    D -->|Unknown| G["Report identification error"]
    E --> H["Validate individual CIN fields"]
    F --> I["Validate LLPIN fields"]
    H --> J["Check reference codes and year"]
    I --> K["Collect results and warnings"]
    J --> K
    G --> K
    K --> L["Return one result per input"]
```

This describes validation responsibilities only. No implementation or UI design is involved at this research stage.

---

# 10. Exact and Meaningful Error Reporting

One of the most important requirements in the FileSure assignment is:

> Valid or not, and if not, exactly what is wrong.

A generic message such as "Invalid CIN" does not fully satisfy that requirement.

## 10.1 Recommended error information

Each validation error should contain:

- Input line number.
- Affected field.
- Character position or range.
- Received value.
- Expected format or value.
- A human-readable explanation.

### Examples

| Input problem | Recommended error message |
|---|---|
| Incorrect CIN length | Expected 21 characters for a CIN, received 20. |
| Incorrect LLPIN length | Expected 8 characters for an LLPIN, received 7. |
| Invalid listing status | Position 1 must contain 'L' or 'U'. Received 'X'. |
| Invalid industry code | Positions 2-6 must contain exactly 5 digits. |
| Unknown state | State code 'ZZ' is not recognized in the supported CIN reference data. |
| Invalid year | Incorporation year must contain exactly 4 digits. |
| Future year | Incorporation year 2099 exceeds the current year 2026. |
| Unknown company type | Company type 'XYZ' is not recognized. |
| Invalid registration number | Positions 16-21 must contain exactly 6 digits. |
| Missing hyphen | Expected a hyphen after the first 3 letters of the LLPIN. |
| Incorrect LLPIN prefix | The first 3 characters must be letters A-Z. |
| Invalid LLPIN suffix | The last 4 characters must be digits. |
| Unsupported identifier | Input does not match a supported CIN or LLPIN structure. |

## 10.2 Multiple errors in a single identifier

Consider:

`X17A10ZZ2099XYZ01978A`

This identifier contains multiple independent problems.

| Field | Error |
|---|---|
| Listing status | `X` is unsupported |
| Industry code | `17A10` contains a letter |
| State code | `ZZ` is unrecognized |
| Incorporation year | `2099` is in the future |
| Company type | `XYZ` is unrecognized |
| Registration number | `01978A` contains a letter |

### Recommendation

Report all independently identifiable errors in a single validation attempt.

This allows the user to correct multiple mistakes together.

However, if a character is missing in the middle of a CIN, subsequent segments may shift. In that situation, prioritize length and structural diagnostics to avoid reporting misleading errors.

---

# 11. Edge Cases and Recommended Handling

## 11.1 Input normalization

| Input | Recommended behaviour |
|---|---|
| `l17110mh1973plc019786` | Convert to uppercase and validate |
| `  L17110MH1973PLC019786  ` | Trim surrounding whitespace |
| `aaa-1234` | Convert to `AAA-1234` |
| `L17110 MH1973PLC019786` | Reject internal whitespace |
| `AAA - 1234` | Reject internal whitespace |
| `AAA-1234` | Report incorrect Unicode dash |
| `AAA_1234` | Report incorrect separator |
| Empty line | Ignore |
| Whitespace-only line | Ignore |

### Recommended normalization policy

- Trim leading and trailing whitespace.
- Normalize ASCII lowercase letters to uppercase.
- Preserve the original input for diagnostic purposes.
- Preserve leading zeros.
- Reject internal spaces.
- Reject unexpected punctuation.
- Reject non-ASCII lookalike characters.

Avoid silently repairing identifiers, such as inserting missing hyphens or removing internal punctuation, because this could conceal genuine input errors.

---

## 11.2 Duplicate identifiers

Example input:

```text
L17110MH1973PLC019786
AAA-1234
l17110mh1973plc019786
AAA-1234
```

Expected behaviour:

| Line | Result | Duplicate |
|---:|---|---|
| 1 | Valid CIN | No |
| 2 | Valid LLPIN | No |
| 3 | Valid CIN | Yes, duplicate of line 1 |
| 4 | Valid LLPIN | Yes, duplicate of line 2 |

### Recommendation

- Detect duplicates after normalization.
- Preserve the original line order.
- Return a result for every non-empty input line.
- Identify the first occurrence.
- Treat duplication as a warning.

A duplicate identifier remains structurally valid.

---

## 11.3 Empty input

If the user submits an empty input or only whitespace:

> Please enter at least one CIN or LLPIN.

Empty lines between valid identifiers should be ignored while preserving original line numbers for error reporting.

---

## 11.4 Very large inputs

A frontend-only application can efficiently validate large batches without network requests.

### Recommended application-level limits

| Constraint | Initial recommendation |
|---|---|
| Maximum non-empty lines | 10,000 |
| Maximum input size | 1 MB |
| Processing order | Original input order |
| Duplicate handling | Single-pass detection |
| Large result handling | Avoid rendering every result simultaneously |

These are proposed engineering limits, not MCA regulations. They should be finalized after browser performance testing.

The expected validation complexity should be approximately **O(n)**, where `n` represents the total amount of input text.

---

## 11.5 Historical identifiers

Historical CINs require special consideration.

| Scenario | Recommended behaviour |
|---|---|
| Incorporation year before 1900 | Accept if otherwise valid |
| Older state abbreviation | Resolve through historical mapping |
| Older industry classification | Preserve industry code |
| Historical company ownership code | Accept if recognized |
| State established after incorporation | Do not reject |
| Older CIN belonging to a changed company | Format can remain valid, current status unverified |

---

## 11.6 Structurally valid but potentially nonexistent identifiers

Consider this synthetic example:

`U12345KA2020PTC987654`

It satisfies the expected structure:

- Valid listing status.
- Five-digit industry segment.
- Recognized state.
- Plausible year.
- Recognized company type.
- Six-digit registration number.

However, local validation cannot establish whether this CIN was actually issued.

Recommended result:

| Property | Value |
|---|---|
| Format validity | Valid |
| Reference code validation | Passed |
| Registration existence | Not verified |
| Current status | Not verified |

---

# 12. Data Sources and Application Limitations

## 12.1 Can the application work without an external API?

Yes, for the assignment's local validation and decoding requirements, subject to transparently identifying unavailable LLPIN fields.

| Feature | Local validation | External registry data |
|---|---|---|
| CIN format | Supported | Unnecessary |
| LLPIN format | Supported | Unnecessary |
| Listing status encoded in CIN | Supported | Unnecessary |
| CIN state decoding | Supported | Unnecessary |
| CIN incorporation year | Supported | Unnecessary |
| CIN company classification | Supported | Unnecessary |
| Duplicate detection | Supported | Unnecessary |
| Actual company name | Unavailable | Required |
| Actual registration existence | Unavailable | Required |
| Current company status | Unavailable | Required |
| LLP state | Unavailable | Required |
| LLP incorporation year | Unavailable | Required |
| Registered office address | Unavailable | Required |
| Director or partner information | Unavailable | Required |

MCA provides company and LLP master-data services containing information based on registered filings. FileSure also provides company and LLP search capabilities. ([Online Help](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=24), [FileSure](https://www.filesure.in/search?utm_source=chatgpt.com))

An external API is one possible method of accessing registry information. An authorized, sufficiently current local registry dataset could also support existence checks.

Neither is necessary for the proposed format checker.

---

## 12.2 Format validation vs registration verification

| Aspect | Format validation | Registration verification |
|---|---|---|
| Purpose | Check identifier structure and supported values | Confirm an issued registration |
| Data required | Rules and reference mappings | Government or reliable registry records |
| Internet required | No | Usually, unless a local dataset is available |
| Can detect malformed input | Yes | Yes, depending on the service |
| Confirms company existence | No | Yes, within dataset coverage |
| Confirms current status | No | Yes, subject to data freshness |
| Suitable for frontend-only assignment | Yes | Requires additional data access |

### Recommended user-facing disclaimer

> This tool validates the format of CINs and LLPINs and decodes information contained in the identifiers. It does not verify registration existence, current company status or live MCA records. LLPINs do not encode state or incorporation year.

This disclaimer should also be included in the project documentation.

---

# 13. Research Sources

## 13.1 Primary government and MCA sources

| Source | Information supported |
|---|---|
| [India Code - Companies Act, 2013](https://www.indiacode.nic.in/) | Legal basis for CIN allocation under Section 7(3) |
| [Government ASI Instruction Manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) | CIN structure and ownership codes |
| [MoSPI - ASI Manual 2020-21](https://mospi.gov.in/sites/default/files/publication_reports/ASI%2BManual%2B2020-211649844161758_0.pdf#page=23) | Government classification reference |
| [MCA - Find CIN](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) | Registration-number lookup |
| [MCA - SPICe+ Incorporation FAQs](https://www.mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf) | NIC-2008 activity classification |
| [MCA - LLP Registration Records](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf) | Actual LLPIN structure and registration examples |
| [MCA - OPC Instruction Kit](https://www.mca.gov.in/MCA21/dca/help/instructionkit/NCA/Form_INC-5_help.pdf) | One Person Company classification |
| [MCA - Section 8 Company Guide](https://mca.gov.in/content/dam/mca/pdf/mca-services/company-e-filing/incorporation-change-services/Incorporating%20a%20Section%208%20Company%20in%20India.pdf) | Modern non-profit classifications |
| [MCA21 Online Help](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf) | Company and LLP master-data services |

## 13.2 Supplementary sources

| Source | Research use |
|---|---|
| [FileSure Company Search](https://www.filesure.in/search) | Real-world CIN and LLPIN examples, alternate state codes |
| [CS Pratik Shah - CIN Format Guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) | Supplementary state and company mappings |
| [LLPIN Format Reference](https://datagalactica.com/blog/llpin-number-format-check-india) | LLPIN structure and decoding limitations |

FileSure's publicly searchable records were useful for verifying actual identifier examples. I did not locate a comprehensive public FileSure technical specification defining its own complete validation rules.

### Remaining research uncertainties

The following should be explicitly documented as unresolved rather than assumed.

1. An exhaustive, current MCA state-code registry covering every historical jurisdiction.
2. An exhaustive company classification registry covering every discontinued code.
3. An official universal minimum incorporation year.
4. Whether `00000` is universally prohibited as an industry segment.
5. Whether `000000` is universally prohibited as a registration segment.
6. Whether `0000` is universally prohibited as an LLPIN numeric suffix.
7. Whether all theoretically possible LLPIN alphabetic series are available for issuance.
8. Whether a particular historical industry classification is applicable without additional registry information.

I also found no documented CIN or LLPIN checksum algorithm that this checker should implement.

---

# 14. Final Consolidated Validation Rule Table

### Classification

- **Official** - Supported by government documentation.
- **Record-supported** - Supported through published identifier records.
- **Application** - Recommended project-specific decision.

| ID | Field | Validation rule | Failure behaviour | Basis |
|---|---|---|---|---|
| R01 | Input | At least one non-empty line | Error | Application |
| R02 | Whitespace | Trim surrounding whitespace | Normalize | Application |
| R03 | Letter case | Convert lowercase ASCII to uppercase | Normalize | Application |
| R04 | Internal spaces | No internal whitespace | Invalid | Application |
| R05 | CIN length | Exactly 21 characters | Invalid | Official |
| R06 | CIN listing | Only `L` or `U` | Invalid | Official |
| R07 | Industry code | Exactly 5 digits | Invalid | Official |
| R08 | Industry mapping | Avoid latest-only NIC restrictions | Preserve code | Application |
| R09 | State structure | Exactly 2 letters | Invalid | Official |
| R10 | State mapping | Recognized current or historical code | Invalid under supported-list policy | Application |
| R11 | Incorporation year | Exactly 4 digits | Invalid | Official |
| R12 | Zero year | Reject `0000` | Invalid | Application |
| R13 | Future year | Must not exceed current year | Invalid | Application |
| R14 | Historical year | Do not impose arbitrary modern cutoff | Accept or warn | Application |
| R15 | Company type structure | Exactly 3 letters | Invalid | Official |
| R16 | Company type mapping | Recognized classification | Invalid under supported-list policy | Application |
| R17 | Registration number | Exactly 6 digits | Invalid | Official |
| R18 | Leading zeros | Preserve original digits | Accept | Record-supported |
| R19 | All-zero registration | Issuance uncertain | Warning | Application |
| R20 | LLPIN length | Exactly 8 characters | Invalid | Record-supported |
| R21 | LLPIN prefix | Exactly 3 alphabetic characters | Invalid | Record-supported |
| R22 | LLPIN separator | Hyphen at position 4 | Invalid | Record-supported |
| R23 | LLPIN suffix | Exactly 4 digits | Invalid | Record-supported |
| R24 | LLPIN state | Cannot be locally decoded | Not encoded | Record-supported |
| R25 | LLPIN year | Cannot be locally decoded | Not encoded | Record-supported |
| R26 | LLP listing | Company listing classification unavailable | Not applicable | Application |
| R27 | Duplicate input | Compare normalized identifiers | Warning | Application |
| R28 | Blank lines | Ignore and retain original line numbering | Skip | Application |
| R29 | Multiple errors | Report independent detectable errors | Detailed errors | Application |
| R30 | Registration existence | Cannot be established by format | Not verified | Application |
| R31 | Large batches | Apply documented processing limits | Clear limit message | Application |
| R32 | Unknown entity | Unsupported identifier structure | Invalid | Application |

---

# 15. Sample Test Cases with Expected Results

## 15.1 Valid CIN test cases

The following examples are drawn from the assignment or published records discussed above.

| ID | Input | Expected result | State | Year | Company type |
|---|---|---|---|---:|---|
| T01 | `L17110MH1973PLC019786` | Valid, Listed | Maharashtra | 1973 | Public Limited |
| T02 | `U56290PN2025PTC249679` | Valid, Unlisted | Maharashtra | 2025 | Private Limited |
| T03 | `U62013TZ2025PTC035624` | Valid, Unlisted | Tamil Nadu | 2025 | Private Limited |
| T04 | `U61200OD2025OPC050830` | Valid, Unlisted | Odisha | 2025 | One Person Company |
| T05 | `U45201OR2012PTC015249` | Valid, Unlisted | Odisha | 2012 | Private Limited |
| T06 | `U74999LH2021GOI011282` | Valid, Unlisted | Ladakh | 2021 | Union Government |
| T07 | `U40109UR2001SGC025867` | Valid, Unlisted | Uttarakhand | 2001 | State Government |
| T08 | `U85490LD2025NPL024421` | Valid, Unlisted | Lakshadweep | 2025 | Non-profit |
| T09 | `L99999MH1863PLC000002` | Valid, Listed | Maharashtra | 1863 | Public Limited |
| T10 | `U62013TS2025PTC203383` | Valid, Unlisted | Telangana | 2025 | Private Limited |
| T11 | `U72200TG1998PTC029141` | Valid, Unlisted | Telangana | 1998 | Private Limited |
| T12 | `U58201CT2025PTC017325` | Valid, Unlisted | Chhattisgarh | 2025 | Private Limited |

## 15.2 Valid LLPIN test cases

| ID | Input | Expected result | State | Year |
|---|---|---|---|---|
| T13 | `AAA-1234` | Valid LLPIN format | Not encoded | Not encoded |
| T14 | `AAA-0001` | Valid LLPIN format | Not encoded | Not encoded |
| T15 | `ABC-9876` | Valid LLPIN format | Not encoded | Not encoded |
| T16 | `ACW-6148` | Valid LLPIN format | Not encoded | Not encoded |
| T17 | `abc-1234` | Valid after normalization | Not encoded | Not encoded |

These expected results concern format validity, including synthetic test identifiers.

## 15.3 Invalid CIN test cases

| ID | Input | Expected error |
|---|---|---|
| T18 | `L17110MH1973PLC01978` | Expected 21 characters, received 20 |
| T19 | `L17110MH1973PLC0197867` | Expected 21 characters, received 22 |
| T20 | `X17110MH1973PLC019786` | Invalid listing status `X` |
| T21 | `L17A10MH1973PLC019786` | Industry code must contain 5 digits |
| T22 | `L17110M11973PLC019786` | State code must contain 2 letters |
| T23 | `L17110ZZ1973PLC019786` | Unrecognized state code `ZZ` |
| T24 | `L17110MH19A3PLC019786` | Incorporation year must contain 4 digits |
| T25 | `L17110MH2099PLC019786` | Future incorporation year |
| T26 | `L17110MH0000PLC019786` | Invalid incorporation year `0000` |
| T27 | `L17110MH1973XYZ019786` | Unrecognized company type `XYZ` |
| T28 | `L17110MH1973P1C019786` | Company type must contain 3 letters |
| T29 | `L17110MH1973PLC01978A` | Registration number must contain 6 digits |
| T30 | `L17110 MH1973PLC019786` | Unexpected internal whitespace |
| T31 | `L17110MH1973PLC01978@` | Invalid registration number character |
| T32 | `X17A10ZZ2099XYZ01978A` | Six independent field errors |

## 15.4 Invalid LLPIN test cases

| ID | Input | Expected error |
|---|---|---|
| T33 | `AAA1234` | Missing hyphen after first 3 letters |
| T34 | `AA-1234` | Prefix must contain 3 letters |
| T35 | `AAAA-1234` | Prefix must contain 3 letters |
| T36 | `AAA-123` | Numeric suffix must contain 4 digits |
| T37 | `AAA-12345` | Numeric suffix must contain 4 digits |
| T38 | `A1A-1234` | Invalid numeric character in prefix |
| T39 | `AAA-12B4` | Invalid alphabetic character in suffix |
| T40 | `AAA_1234` | Expected hyphen at position 4 |
| T41 | `AAA-1234` | Invalid dash character |
| T42 | `AAA 1234` | Incorrect separator and internal whitespace |

## 15.5 Special behaviour test cases

| ID | Input scenario | Expected result |
|---|---|---|
| T43 | Lowercase CIN | Normalize and validate |
| T44 | Surrounding spaces | Trim and validate |
| T45 | Empty input | Request at least one identifier |
| T46 | Empty lines between identifiers | Ignore blank lines |
| T47 | Repeated CIN | Valid with duplicate warning |
| T48 | Repeated LLPIN with different case | Duplicate after normalization |
| T49 | `L17110MH1973PLC000000` | Format valid with verification warning |
| T50 | `AAA-0000` | Format valid with verification warning |
| T51 | `U12345KA2020PTC987654` | Format valid, existence unverified |
| T52 | `HELLO WORLD` | Unsupported identifier |
| T53 | More than configured batch limit | Clear batch-limit error |
| T54 | Windows-style line endings | Process correctly |
| T55 | Mixed valid and invalid identifiers | Independent result for each non-empty line |

---

# 16. Final Research Recommendation

For the FileSure assignment, I recommend adopting the following decisions before moving to implementation.

| Research decision | Recommendation |
|---|---|
| Validation approach | Structural and field-level validation |
| Backend | Unnecessary for local validation |
| External APIs | Unnecessary for the core format checker |
| AI model during validation | Unnecessary |
| State lookup | Local, maintainable reference dataset |
| Company type lookup | Local mapping with 12 initial classifications |
| Historical codes | Explicitly supported |
| Industry validation | Five-digit structural validation |
| Incorporation year | Dynamic future-year validation |
| Duplicate identifiers | Preserve and flag |
| LLPIN unavailable fields | Explicitly identify as not encoded |
| Error reporting | Field-specific, actionable messages |
| Registration verification | Clearly disclose as unverified |
| Automated testing | Cover the 55 proposed scenarios and expand based on findings |

### Most important findings for the assessment

1. **CIN validation requires more than a single regular expression.**
2. **LLPIN does not encode state or incorporation year.**
3. **Historical codes such as `PN`, `TZ`, `OR`, `TG` and `UR` must be considered.**
4. **Public limited and listed are independent classifications.**
5. **Historical companies must not be rejected using an arbitrary modern incorporation-year cutoff.**
6. **Industry codes should not be restricted to a single modern NIC version.**
7. **Format validity and actual MCA registration must remain clearly distinguished.**
8. **Unsupported assumptions should be documented rather than presented as official rules.**

These findings give the project a defensible research foundation and demonstrate the technical judgment involved in building a reliable checker.

---

**Phase 2 status:** Research completed with documented uncertainties.

**Suggested conversation export:** `ai-chats/02-research.md`

**Next phase:** Architecture and implementation, after reviewing these research decisions.

No application code or UI design has been started.
