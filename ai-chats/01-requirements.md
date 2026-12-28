---
title: "CIN Checker Requirements Review"
source: "https://chatgpt.com/c/6b315359-3218-83e8-bfdf-9805860c7d44"
model: "gpt-6.3-astra-wm"
model_slug: "gpt-6.3-astra-wm"
create_time: "2026-12-27T18:05:16.653Z"
update_time: "2026-12-27T18:08:05.428Z"
exported_at: "2026-12-28T10:20:42.147Z"
author: "ChatGPT"
word_count: 6013
line_count: 1194
message_count: 3
---
# CIN Checker Requirements Review

---

## User

Act as a senior software engineer and technical researcher.

I recently received a take-home assignment from FileSure for an AI Builder Internship.

Before starting development, I want to understand the requirements properly and discuss the best approach to complete this project. Here below task requirement:

The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project: AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

Here my Approach : 
I have experience with Java, Spring Boot, React.js, JavaScript, MySQL and REST APIs.

I am thinking of using React.js, Vite, JavaScript and Tailwind CSS for this project, but I am confused about whether I need a backend, database or external API.

here I Want to Understand through you:

- What exactly does FileSure expect me to build?
- What are the functional and non-functional requirements?
- Where will the response data come from?
- Can we complete this project using only frontend technologies?
- What are the advantages and limitations of different approaches?
- What challenges might we face?
- How should we divide the project into development phases?

Don't simply agree with my technology choices. Evaluate them and suggest a better approach if needed. Clearly distinguish the actual assignment requirements from your recommendations.

Don't start coding yet. First, I want to understand the requirements and finalize the right approach. After that, I will research the CIN and LLPIN formats in detail.

---

## ChatGPT

I’ll separate FileSure’s requirements from design choices and check the one format question that affects the architecture most closely — what the identifiers can tell us on their own.

---

## ChatGPT

# Phase 1 - Requirements Analysis & System Architecture

Jatin, my recommendation is to build this project as a **frontend-only, rule-based CIN and LLPIN validation and decoding application** using React.js, Vite, JavaScript and Tailwind CSS.

However, before finalizing the technology stack, we need to understand one important distinction that will determine the entire architecture.

**Validating an identification number and verifying whether a company actually exists are two different problems.**

Let's evaluate the assignment from both a software engineering and a product development perspective.

---

# 1. What exactly does FileSure expect you to build?

FileSure wants a web-based utility where users can paste multiple Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs) and understand their meaning without manually researching each identifier.

### Target users

- Chartered Accountants (CAs)
- Lawyers
- Business owners
- Compliance professionals

These users may have limited technical knowledge. They want accurate, understandable results with minimum effort.

### Expected user journey

1. User opens the website.
2. User pastes multiple identification numbers.
3. User clicks a validation button.
4. Application processes each identifier independently.
5. Application displays validation results and decoded information.
6. User identifies incorrect entries and understands how to correct them.

### Example input

```text
L17110MH1973PLC019786
AAA-1234
U12345DL2020PTC123456
X17110MH1973PLC019786
ABC-12
```

### Example expected output

| Identifier | Format | Entity | Listing | State | Year | Company type |
|---|---|---|---|---|---|---|
| L17110MH1973PLC019786 | ✅ Valid | Company | Listed | Maharashtra | 1973 | Public Limited |
| AAA-1234 | ✅ Valid | LLP | N/A | Not encoded | Not encoded | N/A |
| U12345DL2020PTC123456 | ✅ Valid | Company | Unlisted | Delhi | 2020 | Private Limited |
| X17110MH1973PLC019786 | ❌ Invalid | Company (likely) | - | - | - | - |
| ABC-12 | ❌ Invalid | LLP (likely) | - | - | - | - |

The examples above illustrate structural validation only. They do not establish whether these identifiers belong to registered entities.

### Expected error messages

| Invalid input | Error message |
|---|---|
| `X17110MH1973PLC019786` | Invalid listing status at position 1. Expected L or U, received X. |
| `ABC-12` | LLPIN must contain exactly 4 digits after the hyphen. Found 2. |
| `AAA1234` | Missing hyphen after the first 3 letters. |
| `L17110MH1973PLC01978` | CIN must contain exactly 21 characters. Found 20. |

The assignment explicitly says **“if not, exactly what is wrong.”**

This makes detailed error reporting one of the most important functionality requirements.

A generic message like `Invalid CIN` would be insufficient.

---

# 2. Understanding the evaluation criteria

Before choosing technologies, we should understand where FileSure is allocating marks.

| Evaluation category | Marks | Recommended focus |
|---|---:|---|
| AI Steering | 35 | Effective prompting, research, critical evaluation, iterations and verification |
| System Architecture | 20 | Modular design, separation of concerns, maintainability and appropriate technology choices |
| Functionality | 20 | Accurate validation, decoding, error handling and edge cases |
| Presentation | 15 | Clear documentation, communication, deployment and demonstration |
| Design | 10 | Professional UI, responsiveness and accessibility |
| **Total** | **100** | |

The marks are explicitly provided by FileSure. The recommended focus is my interpretation of how to demonstrate each category. Their exact automated checks and internal scoring rules are unknown.

## Most important observation

**AI steering carries 35% of the total assessment.**

This suggests that FileSure is particularly interested in how you work with AI throughout the development process.

You should demonstrate that you can:

- Break a problem into smaller tasks.
- Ask AI focused questions.
- Challenge incorrect AI-generated information.
- Verify research using reliable sources.
- Evaluate architectural alternatives.
- Review generated code.
- Identify and fix bugs.
- Explain your engineering decisions.

You are already taking a good first step by analyzing the requirements before asking AI to generate the application.

There is also no explicit requirement to integrate an AI model into the final application.

---

# 3. Functional requirements

Functional requirements describe **what the application must do**.

## 3.1 Mandatory functional requirements

These come directly from the assignment.

| ID | Requirement | Description |
|---|---|---|
| FR-01 | Bulk input | Accept multiple identifiers, one per line. |
| FR-02 | Identifier detection | Differentiate between CIN and LLPIN. |
| FR-03 | CIN validation | Validate CIN according to researched format rules. |
| FR-04 | LLPIN validation | Validate LLPIN according to researched format rules. |
| FR-05 | Detailed errors | Explain exactly why an identifier is invalid. |
| FR-06 | Entity classification | Identify whether the entity is a company or LLP. |
| FR-07 | Listing status | Display listed or unlisted status where applicable. |
| FR-08 | State identification | Decode the state where available. |
| FR-09 | Incorporation year | Extract the incorporation year where available. |
| FR-10 | Company type | Identify public, private, OPC, government and other supported company types. |
| FR-11 | Individual results | Return a result for every submitted identifier. |
| FR-12 | Public deployment | Make the application accessible through a publicly hosted URL. |

## 3.2 Recommended additional features

These are my recommendations. FileSure has not explicitly requested them.

| Feature | Priority | Benefit |
|---|---|---|
| Clear input button | High | Allows users to start again quickly. |
| Try sample data | High | Helps first-time users understand the application. |
| Validation summary | High | Shows total, valid and invalid counts. |
| Trim surrounding whitespace | High | Handles data copied from Excel or documents. |
| Lowercase normalization | High | Improves usability while preserving the original input. |
| Original line numbers | High | Helps users locate incorrect entries. |
| Multiple errors per identifier | High | Helps users correct mistakes in one attempt. |
| Duplicate identification | Medium | Useful when processing large lists. |
| Filter valid and invalid results | Medium | Helps users review problematic entries. |
| Export results as CSV | Medium | Useful for CAs and compliance professionals. |
| Copy results | Medium | Simplifies subsequent work. |
| CIN breakdown visualization | Medium | Explains how the identifier is decoded. |
| Dark mode | Low | Optional visual preference. |

I would implement all high-priority recommendations before considering additional features.

---

# 4. Non-functional requirements

Non-functional requirements describe **how well the application should work**.

## 4.1 Explicitly expected by FileSure

| Requirement | Expected behaviour |
|---|---|
| Usability | A first-time user understands the application without instructions. |
| Responsiveness | Works properly on mobile phones and laptops. |
| Visual quality | Professional typography, spacing, layout and colours. |
| Empty input handling | Provides a helpful empty state. |
| Invalid input handling | Displays understandable feedback without crashing. |
| Long input handling | Remains usable when processing large amounts of data. |
| Availability | Accessible through a public website. |

## 4.2 Additional engineering recommendations

| Requirement | Recommendation |
|---|---|
| Performance | Test with 1,000 and 10,000 identifiers. |
| Maintainability | Keep validation logic independent of React components. |
| Scalability | Make it easy to introduce new codes and validation rules. |
| Reliability | Ensure identical inputs produce consistent results under the same rules. |
| Accessibility | Support keyboard navigation, readable contrast and screen readers. |
| Privacy | Process identifiers locally without uploading them unnecessarily. |
| Testability | Write automated tests for validation and decoding. |
| Browser compatibility | Test modern desktop and mobile browsers. |
| Transparency | Explain the difference between format validation and registration verification. |

The suggested test sizes are engineering targets, not limits specified by FileSure.

---

# 5. Where will the response data come from?

This is the most important technical question in this assignment.

There are two potential data sources.

- Information encoded within the identifier itself.
- Information retrieved from an external company registry.

## 5.1 Information available inside a CIN

Consider the example provided by FileSure.

**`L17110MH1973PLC019786`**

A CIN contains multiple meaningful sections. Government survey documentation describes its structure, including listing status, industry, state, incorporation year, ownership type and registration number. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [delhiplanning.delhi.gov.in](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/asi_instruction_manual_2015-16.pdf?utm_source=chatgpt.com#page=24))

| Position | Value | Meaning | Decoded information |
|---|---|---|---|
| 1 | `L` | Listing status | Listed |
| 2-6 | `17110` | Industry code | Industry classification |
| 7-8 | `MH` | State code | Maharashtra |
| 9-12 | `1973` | Incorporation year | 1973 |
| 13-15 | `PLC` | Company type | Public Limited Company |
| 16-21 | `019786` | Registration number | 019786 |

This means the application can extract much of the requested information directly from the input.

For example:

| Extracted code | Application displays |
|---|---|
| L | Listed |
| U | Unlisted |
| MH | Maharashtra |
| DL | Delhi |
| KA | Karnataka |
| PTC | Private Limited Company |
| PLC | Public Limited Company |

These mappings can be maintained in local JavaScript modules or JSON files.

You do not need to send an API request every time someone enters a CIN.

We will verify the complete mappings, historical codes and exceptions during the research phase.

## 5.2 Information available inside an LLPIN

Consider the second example.

**`AAA-1234`**

An LLPIN follows a different identification system. It is assigned sequentially and does not provide the same embedded information as a CIN. ([CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com), [TaxTMI](https://www.taxtmi.com/acts?id=11203&page=2&utm_source=chatgpt.com))

| Information | Available from LLPIN alone? |
|---|---|
| Format validity | Yes |
| Entity type | Yes |
| Listing status | Not applicable to this classification |
| State | No |
| Incorporation year | No |
| Company type | Not applicable |
| Actual registration existence | No |

This is an important limitation that many candidates could overlook.

### Recommended LLPIN result

| Field | Result |
|---|---|
| Identifier | AAA-1234 |
| Format status | ✅ Valid |
| Entity type | Limited Liability Partnership |
| Listing status | Not applicable |
| State | Not encoded in LLPIN |
| Incorporation year | Not encoded in LLPIN |
| Company type | Not applicable |

We should never generate a random state or incorporation year for an LLPIN.

We should also distinguish between:

- **Not applicable** - the field does not apply to this entity classification.
- **Not encoded** - the information exists but cannot be obtained from the identifier alone.
- **Unknown** - the application cannot confidently interpret a particular value.

That distinction is particularly valuable for professional users.

---

# 6. Format validation vs actual company verification

Suppose a user enters:

```text
U12345DL2020PTC123456
```

Even if this identifier satisfies every structural validation rule, we cannot automatically conclude that a company with this CIN exists.

| Capability | Format validation | Registry verification |
|---|---|---|
| Check identifier length | Yes | Yes |
| Check character positions | Yes | Yes |
| Identify entity type | Yes | Yes |
| Decode CIN state | Yes | Yes |
| Decode CIN year | Yes | Yes |
| Decode company type | Yes | Yes |
| Confirm company existence | No | Yes, with appropriate registry data |
| Retrieve company name | No | Yes |
| Retrieve current company status | No | Yes |
| Retrieve LLP incorporation year | No | Yes |
| Retrieve LLP state | No | Yes |

Actual registration verification would require access to authoritative registry data, such as MCA master data or an appropriate authorized data provider. MCA provides services for looking up company and LLP information. ([mca.gov.in](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html?utm_source=chatgpt.com), [mca.gov.in](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html?utm_source=chatgpt.com))

### What does FileSure actually require?

The assignment says:

> Research the CIN format yourself.

It also explicitly allows deployment on GitHub Pages, which supports a static frontend approach.

Both points suggest that the intended scope is likely structural validation and decoding.

However, the assignment does not explicitly define whether "valid" includes registration verification or whether LLP registry details are required.

**My recommendation is to treat structural validation as the project scope and document this assumption clearly.**

Include a small disclosure in the application:

> This tool validates identifier formats and decodes embedded information. Registration status is not verified against MCA records.

This prevents misleading users about the application's capabilities.

---

# 7. Do we need a backend, database or external API?

## Short answer

For the recommended scope:

| Technology | Required? | Reason |
|---|---|---|
| React.js | Optional, recommended | Interactive UI and component management |
| Vite | Optional, recommended | Lightweight development and build setup |
| JavaScript | Yes, for the proposed stack | Validation and decoding logic |
| Tailwind CSS | Optional, recommended | Responsive and consistent styling |
| Spring Boot | No | No server-side processing requirement |
| MySQL | No | No persistent application data requirement |
| REST API | No | Results can be calculated locally |
| External API | No | Required only for additional registry information |
| Authentication | No | Public utility |
| Gemini / OpenAI API | No | Validation is deterministic |
| Redux | No | Application state is relatively simple |

A common engineering mistake is introducing infrastructure before establishing its purpose.

Your Spring Boot and MySQL experience is valuable, but using them here without a genuine requirement would increase complexity.

Recognizing when a backend is unnecessary is itself a good architectural decision.

---

# 8. Comparison of different technical approaches

## Approach A - Vanilla JavaScript, HTML and CSS

Build the entire application using standard browser technologies.

### Advantages

- Minimal dependencies.
- Small application size.
- Straightforward deployment.
- Suitable for simple validation tools.

### Limitations

- More manual DOM management.
- Managing filters, summaries and dynamic results may require additional effort.
- UI maintenance becomes more involved as features increase.

**Verdict:** A perfectly reasonable solution for this assignment.

## Approach B - React + Vite + JavaScript + Tailwind CSS

Build a component-based application with independent validation modules.

### Advantages

- Easy management of dynamic results.
- Reusable components.
- Clear separation between UI and business logic.
- Straightforward responsive design.
- Easy automated testing.
- Static deployment.
- Matches your existing experience.

### Limitations

- Additional dependencies compared with vanilla JavaScript.
- Requires a build process.
- JavaScript provides limited compile-time type checking.
- Careless component design can cause unnecessary rendering for large inputs.

**Verdict:** My recommended approach for you.

## Approach C - React + TypeScript + Vite + Tailwind CSS

Similar to Approach B, with TypeScript for type safety.

### Advantages

- Clearly defined validation result structures.
- Better handling of optional and unavailable fields.
- Reduces certain development errors.
- Makes future maintenance easier.

### Limitations

- Additional learning effort if you are unfamiliar with TypeScript.
- Requires understanding type definitions and narrowing.
- Does not automatically guarantee correct validation logic.

**Verdict:** Technically attractive if you are comfortable explaining TypeScript during an interview. Otherwise, use JavaScript with JSDoc and comprehensive tests.

## Approach D - React + Spring Boot + MySQL

The frontend sends identifiers to a Spring Boot backend, which performs validation and returns a response.

### Advantages

- Centralized business logic.
- Easier future integration with external data providers.
- Supports persistent history and user accounts if needed.
- Can protect private external API credentials.

### Limitations

- Additional deployment complexity.
- Network latency and possible server downtime.
- Requires API design and maintenance.
- Introduces unnecessary persistence for the current requirements.
- May create avoidable privacy concerns.

**Verdict:** Overengineering for the current scope.

## Approach E - React + external registry API

Use an authorized external service to retrieve actual company and LLP details.

### Advantages

- Can verify registration existence.
- Can retrieve additional LLP information.
- Can potentially return company names and current status.

### Limitations

- API availability and licensing.
- Potential cost.
- Rate limits.
- External service dependency.
- Privacy implications.
- May require a secure backend or serverless function.

**Verdict:** Appropriate only if registry verification becomes a confirmed requirement.

## Overall comparison

| Criteria | Vanilla JS | React + JS | React + TS | Spring Boot + React | Registry integration |
|---|---|---|---|---|---|
| Development simplicity | High | High | Medium | Low | Low |
| Maintainability | Medium | High | High | High | Medium |
| Deployment simplicity | High | High | High | Medium | Medium |
| Format validation | Yes | Yes | Yes | Yes | Yes |
| Actual registration verification | No | No | No | No, by itself | Yes, with suitable data |
| External dependency for validation | No | No | No | No | Yes |
| Suitability for current scope | Very good | Excellent | Excellent | Low | Conditional |

---

# 9. Recommended system architecture

I recommend a **modular, client-side architecture**.

The application should have three main responsibilities:

1. Presentation and user interaction.
2. Validation and decoding.
3. Reference data management.

```mermaid
flowchart TD
    A[User Input] --> B[React Input Component]
    B --> C[Input Processing]
    C --> D[Identifier Detection]

    D --> E[CIN Validator]
    D --> F[LLPIN Validator]
    D --> G[Unrecognized Input]

    E --> H[CIN Decoder]
    F --> I[LLPIN Decoder]

    J[State and Company Type Mappings] --> E
    J --> H

    H --> K[Structured Results]
    I --> K
    G --> K
    E -->|Validation errors| K
    F -->|Validation errors| K

    K --> L[Summary and Filters]
    K --> M[Results Display]
```

## 9.1 Presentation layer

Responsible for:

- Input textarea.
- Validation button.
- Clear button.
- Summary cards.
- Results table.
- Mobile result cards.
- Error messages.
- Empty states.

React should primarily handle presentation and interaction.

## 9.2 Validation and decoding layer

Responsible for:

- Input normalization.
- Identifier classification.
- CIN validation.
- LLPIN validation.
- Detailed error generation.
- Information extraction.
- Bulk processing.

This logic should be written as independent JavaScript functions.

It should work even if React is removed from the application.

That will make the application easier to test, maintain and extend.

## 9.3 Reference data layer

Responsible for maintaining:

- State codes.
- Company type codes.
- Listing status codes.
- Supported validation rules.
- Other verified reference mappings.

Keeping this information separate makes future updates easier.

For example, if we discover an additional legitimate company type code during research, we should be able to update the relevant mapping without changing the UI.

## 9.4 Testing layer

Responsible for verifying:

- Valid identifiers.
- Invalid identifiers.
- Error messages.
- Historical and exceptional formats.
- Unknown codes.
- Bulk processing.
- Input normalization.
- UI interactions.

I recommend **Vitest** for unit testing because it fits naturally with a Vite-based project.

---

# 10. How should the validation process work?

One architectural decision I strongly recommend is **segment-by-segment validation**.

A single regular expression can tell us whether an identifier matches a pattern, but it is insufficient by itself for explaining exactly what went wrong.

## Example

Suppose the user enters:

```text
X17A10ZZ20B3XYZ01978A
```

There may be multiple independent problems.

| Segment | Input | Problem |
|---|---|---|
| Listing status | X | Expected L or U. |
| Industry code | 17A10 | Contains a non-numeric character. |
| State code | ZZ | Unrecognized state code. |
| Incorporation year | 20B3 | Must contain four digits. |
| Company type | XYZ | Unrecognized company type code. |
| Registration number | 01978A | Contains a non-numeric character. |

The application should collect all confidently identifiable errors and display them together.

Unknown codes should be handled according to the reliability and completeness of our researched mappings. We should avoid rejecting legitimate historical identifiers based on an incomplete reference list.

### Recommended validation workflow

1. Preserve the original input and line number.
2. Remove surrounding whitespace.
3. Normalize supported lowercase input.
4. Determine the likely identifier type.
5. Check the expected length and structure.
6. Validate individual segments where their positions are reliable.
7. Validate supported reference codes.
8. Collect errors and warnings.
9. Decode trustworthy information.
10. Return a consistent result.

This approach supports actionable error reporting and makes individual validation rules easier to test.

---

# 11. What challenges might we face?

## Challenge 1 - Accurate research

Different websites may provide conflicting or incomplete information regarding CIN structures and company type codes.

### Recommendation

Prioritize:

1. Ministry of Corporate Affairs (MCA).
2. Government documentation and notifications.
3. ICAI and ICSI publications.
4. Reliable professional compliance resources.
5. Other educational websites for supplementary information.

Document every important validation rule with its source.

## Challenge 2 - Historical state codes

Some registered companies may contain historical or legacy codes that differ from modern state abbreviations.

### Recommendation

Research actual CIN state codes independently. Avoid assuming they are always identical to vehicle registration codes, GST codes or modern postal abbreviations.

## Challenge 3 - Company type codes

Supporting only `PLC`, `PTC` and `OPC` could lead to incorrect rejection of legitimate companies.

### Recommendation

Research the complete supported set and establish how unknown or legacy codes should be handled.

## Challenge 4 - LLPIN information limitations

State and incorporation year cannot be reliably extracted from an LLPIN alone.

### Recommendation

Clearly communicate the unavailable fields and avoid guessing.

## Challenge 5 - Identifying malformed identifiers

Consider these inputs:

```text
AAA1234
AA-1234
L17110MH1973PLC01978
HELLO
123456
```

Some are recognizable attempts at a CIN or LLPIN, while others are ambiguous.

### Recommendation

Use flexible identification followed by strict validation. Return an unrecognized identifier result when there is insufficient evidence to determine the intended format.

## Challenge 6 - Input copied from Excel

Users may paste:

```text
  L17110MH1973PLC019786

aaa-1234
L17110MH1973PLC019786
```

### Recommended behaviour

| Situation | Behaviour |
|---|---|
| Leading or trailing spaces | Trim automatically |
| Lowercase characters | Normalize to uppercase |
| Empty lines | Ignore while preserving original line numbers |
| Duplicate identifiers | Preserve and optionally flag |
| Internal spaces | Report an appropriate error |
| Missing hyphen | Explain the expected format |
| Special characters | Identify invalid characters |

## Challenge 7 - Incorrect year validation

Examples include:

- Future incorporation years.
- Year `0000`.
- Very old incorporation years.
- Non-numeric year values.

### Recommendation

Research historical rules before imposing a minimum incorporation year. Keep any current-year comparison dynamic.

## Challenge 8 - Very large inputs

Processing thousands of identifiers may be straightforward, but rendering thousands of rows can slow down the browser.

### Recommendation

- Process identifiers in a single pass where practical.
- Avoid updating React state separately for every identifier.
- Use pagination for large result sets.
- Benchmark realistic large inputs.
- Introduce chunked processing or Web Workers only if performance testing demonstrates a need.
- Handle exceptionally long individual lines gracefully.

## Challenge 9 - Automated assessment

FileSure mentions automated checks, but the actual test cases are unknown.

### Recommendation

Prepare for a wide range of realistic inputs instead of attempting to predict the assessment scripts.

Important test categories include:

- Valid listed companies.
- Valid unlisted companies.
- Public and private companies.
- One-person companies.
- Government companies.
- Valid LLPINs.
- Incorrect lengths.
- Incorrect character positions.
- Unknown codes.
- Missing hyphens.
- Mixed valid and invalid lists.
- Empty input.
- Repeated identifiers.
- Very large inputs.

---

# 12. Recommended UI/UX approach

FileSure explicitly asks you to design the product as if it were going live on its website tomorrow.

I would approach this as a professional compliance utility.

## Suggested page structure

| Section | Contents |
|---|---|
| Header | Product name and simple branding |
| Introduction | Clear heading and one-line description |
| Input section | Multiline textarea with illustrative examples |
| Action section | Check identifiers, clear and try sample data |
| Summary section | Total, valid and invalid counts |
| Results section | Decoded information and detailed errors |
| Information section | Format explanation and validation limitations |
| Footer | Reference sources and privacy information |

## Suggested design direction

- White or subtle off-white background.
- Professional navy or blue primary colour.
- Green for valid results.
- Red for validation errors.
- Amber for warnings.
- Readable typography.
- Consistent spacing.
- Subtle borders and shadows.
- Monospace font for identification numbers.
- Icons accompanied by text labels.

During the dedicated UI phase, we should review FileSure's existing website and adapt the visual direction accordingly.

## Desktop experience

Use a structured results table that allows users to compare multiple identifiers quickly.

## Mobile experience

Use individual result cards or an appropriately responsive table to prevent excessive horizontal scrolling.

## Application states

| State | Expected experience |
|---|---|
| Initial | Clear input area with examples |
| Empty submission | Helpful message asking for identifiers |
| All valid | Positive summary with decoded results |
| All invalid | Clear error summary and correction guidance |
| Mixed results | Separate valid and invalid counts |
| Large input | Responsive processing and manageable result navigation |
| No matching filter results | Helpful message and filter reset option |

### Features I would avoid initially

- Unnecessary animations.
- Large decorative illustrations.
- Login and registration.
- Complex navigation.
- Multiple pages without a clear purpose.
- AI chatbots.
- Excessive dashboards.
- Unnecessary loading animations.

The user should be able to understand the application within a few seconds.

---

# 13. Recommended development phases

I suggest dividing the project into six focused phases, followed by deployment and submission.

Each phase should have a clear objective, deliverable and completion criteria.

## Phase 1 - Requirements and architecture

**Current phase**

### Tasks

- Understand the assignment.
- Identify functional and non-functional requirements.
- Evaluate technology choices.
- Establish project scope.
- Identify assumptions and limitations.
- Plan system architecture.
- Identify potential challenges.

### Deliverables

- Requirements analysis.
- Architecture decisions.
- Proposed technology stack.
- Development roadmap.

### AI conversation record

`ai-chats/01-requirements.md`

---

## Phase 2 - CIN and LLPIN research

**Next phase**

This is the most important domain research phase.

### Tasks

- Research the official CIN structure.
- Research LLPIN formatting.
- Identify valid listing status codes.
- Research state and union territory codes.
- Research historical state codes.
- Research company type classifications.
- Investigate industry code validation.
- Investigate incorporation year restrictions.
- Investigate registration number restrictions.
- Identify exceptional formats.
- Determine which fields can be decoded.
- Collect reliable references.
- Define expected results for valid and invalid examples.

### Deliverables

- Research documentation.
- Verified mapping tables.
- Validation rules.
- Known limitations.
- Initial test cases.

### AI conversation record

`ai-chats/02-research.md`

Do not begin implementation until the important validation rules are researched and documented.

---

## Phase 3 - Core implementation

### Tasks

- Initialize React and Vite.
- Configure Tailwind CSS.
- Establish the project structure.
- Create reference data modules.
- Implement identifier detection.
- Implement CIN validation.
- Implement LLPIN validation.
- Implement decoding.
- Implement error handling.
- Implement bulk processing.
- Write unit tests.

### Deliverables

- Working validation engine.
- Structured result handling.
- Automated tests.
- Basic functional interface.

### AI conversation record

`ai-chats/03-implementation.md`

---

## Phase 4 - UI and UX design

### Tasks

- Review FileSure's visual identity.
- Establish typography, colours and spacing.
- Design the input section.
- Design validation summaries.
- Design desktop results.
- Design mobile results.
- Implement empty and error states.
- Improve accessibility.
- Add selected usability features.

### Deliverables

- Responsive application.
- Professional visual design.
- Complete user interaction flow.

### AI conversation record

`ai-chats/04-ui-design.md`

---

## Phase 5 - Code review and testing

### Tasks

- Review system architecture.
- Check separation of concerns.
- Review validation accuracy against sources.
- Identify unnecessary complexity.
- Review naming and readability.
- Check edge cases.
- Review accessibility.
- Benchmark large inputs.
- Test different screen sizes.
- Review privacy and security considerations.

### Deliverables

- Code review findings.
- Test coverage report.
- Prioritized list of issues.

### AI conversation record

`ai-chats/05-code-review.md`

---

## Phase 6 - Bug fixing and optimization

### Tasks

- Reproduce identified bugs.
- Determine root causes.
- Correct validation errors.
- Fix responsive design problems.
- Improve performance where necessary.
- Add regression tests.
- Remove unused dependencies.
- Verify fixes.

### Deliverables

- Stable application.
- Passing test suite.
- Documented fixes.

### AI conversation record

`ai-chats/06-bug-fixing.md`

---

## Final stage - Deployment and submission

### Tasks

- Create a production build.
- Deploy to Vercel, Netlify or GitHub Pages.
- Test the deployed version.
- Verify mobile behaviour.
- Verify all sample inputs.
- Prepare the README.
- Document architectural decisions.
- Document research sources and limitations.
- Include AI conversation records.
- Verify repository and deployment links.

### Final deliverables

- Live application URL.
- Source code repository.
- README documentation.
- Research documentation.
- Automated tests.
- AI conversation history.

The assignment explicitly requires the live application. The additional submission materials are my recommendations unless FileSure separately specifies them.

---

# 14. AI steering strategy for the assessment

Considering the 35 marks allocated to AI steering, I recommend maintaining separate AI conversations for each development phase.

| File | Conversation purpose |
|---|---|
| `ai-chats/01-requirements.md` | Requirements analysis and architecture decisions |
| `ai-chats/02-research.md` | Domain research and source verification |
| `ai-chats/03-implementation.md` | Core development and testing |
| `ai-chats/04-ui-design.md` | UI/UX development and refinement |
| `ai-chats/05-code-review.md` | Independent critical review |
| `ai-chats/06-bug-fixing.md` | Debugging and optimization |

Preserve the original conversations unedited, including your prompts, follow-up questions, disagreements and corrections.

Avoid artificially recreating conversations after completing the project.

### Examples of good AI steering

Instead of simply asking:

> Build a complete CIN checker for me.

Use focused prompts such as:

> Review the proposed validation rules against authoritative sources. Identify assumptions that could reject legitimate historical CINs.

Or:

> Evaluate whether our identifier detection logic can distinguish between a malformed CIN and a malformed LLPIN. Identify ambiguous cases before suggesting changes.

Or:

> Review the existing implementation for correctness, maintainability and performance. Prioritize findings by severity and explain each issue before modifying the code.

This demonstrates that you are directing the development process and exercising engineering judgment.

---

# 15. Final recommended technology stack

After evaluating the alternatives, I would finalize the following stack.

| Category | Technology |
|---|---|
| Frontend | React.js |
| Build tool | Vite |
| Programming language | JavaScript ES6+ with JSDoc |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| State management | React Hooks |
| Validation | Independent JavaScript functions |
| Reference data | Local JavaScript modules or JSON |
| Unit testing | Vitest |
| Component testing | React Testing Library |
| Version control | Git and GitHub |
| Deployment | Vercel |
| Backend | Not required |
| Database | Not required |
| External API | Not required for format validation |
| AI integration | Not required |

I would also avoid React Router, Redux, Axios and additional validation libraries unless a specific requirement emerges.

---

# 16. Final architectural decision

| Decision | Selected approach |
|---|---|
| Application type | Single-page web utility |
| Architecture | Modular client-side architecture |
| Validation method | Rule-based, segment-by-segment validation |
| Data source | Identifier contents and verified local mappings |
| Processing | Browser-based |
| Data persistence | None |
| Bulk input | Supported |
| Error reporting | Detailed, field-specific errors |
| LLPIN unavailable information | Explicitly explained |
| Registration verification | Outside the assumed scope |
| Testing | Automated unit tests and manual UI testing |
| Deployment | Static hosting |
| AI usage | Research, development assistance, review and debugging |

## My final recommendation

Your proposed technology stack is appropriate for this assignment. I would retain React.js, Vite, JavaScript and Tailwind CSS while adding proper automated testing and a well-separated validation engine.

The strongest submission will demonstrate five things:

1. **Accurate and well-researched validation rules.**
2. **Precise and actionable error messages.**
3. **Simple, maintainable system architecture.**
4. **Professional and intuitive user experience.**
5. **Thoughtful and transparent AI-assisted development.**

The biggest unresolved requirement is the interpretation of validity and unavailable LLPIN information. We have established a reasonable working assumption, which should be documented and revisited if further assignment instructions provide clarification.

**Phase 1 is complete from a planning perspective. No implementation has been started.**

The next step should be **Phase 2 - Detailed CIN and LLPIN Format Research**, where we establish the authoritative validation rules before writing any application code.
