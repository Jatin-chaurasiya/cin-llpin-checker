# CIN & LLPIN Checker

A web application for validating and decoding Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

Built as part of the **FileSure AI Builder Internship** assessment.

**[Live Demo](https://cin.jatindev.xyz/)**

[![CIN and LLPIN Checker application screenshot](screenshots/application-dark.png)](https://cin.jatindev.xyz/)
[![CIN and LLPIN Checker application screenshot](screenshots/application-light.png)](https://cin.jatindev.xyz/)

## Overview

CIN & LLPIN Checker allows users to paste multiple identifiers, one per line, and understand what each identifier represents.

The application checks the structure of each identifier, highlights validation errors and extracts available information such as listing status, state, incorporation year and company type.

All validation and decoding happen locally in the browser, without requiring a backend service or external API.

> **Important:** A valid result means that the identifier passes the application's format and validation rules. It does not confirm that the company or LLP is registered with the Ministry of Corporate Affairs (MCA).

## Key Features

- **Batch validation** — Check multiple CINs and LLPINs in a single submission.
- **Automatic identification** — Detect CINs, LLPINs and unrecognized identifiers.
- **Detailed validation errors** — Identify incorrect lengths, unsupported characters, invalid fields and unrecognized codes.
- **CIN decoding** — Extract listing status, state, incorporation year and company type.
- **Input normalization** — Handle surrounding whitespace and lowercase input while preserving the original value.
- **Duplicate detection** — Identify repeated entries and reference their first occurrence.
- **Results summary** — Display total, valid and invalid identifiers along with warnings.
- **Filtering and pagination** — Navigate large result sets and filter entries by validation status.
- **Clipboard support** — Copy individual identifiers directly from the results table.
- **Light and dark mode** — Respect system preferences and remember the selected theme.
- **Responsive interface** — Support desktop and mobile screen sizes.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| JavaScript | Validation, decoding and batch processing |
| Vite | Development server and production builds |
| Tailwind CSS | Styling, responsive layouts and theme support |
| Lucide React | Interface icons |
| React Hot Toast | User feedback and notifications |
| Vitest | Unit and regression testing |
| ESLint | Static code analysis and linting |

## System Architecture

The application separates the validation engine from the user interface. The core logic is implemented in JavaScript and can be tested independently of React.

```mermaid
flowchart TD
    A[Multiline Input] --> B[Batch Processor]
    B --> C[Input Normalization]
    C --> D[Identifier Detection]
    D --> E[CIN Validator]
    D --> F[LLPIN Validator]
    D --> G[Unknown Identifier]
    E --> H[CIN Decoder]
    F --> I[LLPIN Decoder]
    H --> J[Results and Summary]
    I --> J
    G --> J
    E -->|Validation errors| J
    F -->|Validation errors| J
    J --> K[React Interface]
```

The main responsibilities are divided into four areas.

- **Core logic** handles normalization, identifier detection, validation, decoding and batch processing.
- **Constants** maintain reusable validation rules, state codes and company type mappings.
- **React hooks** manage application state, batch execution and theme preferences.
- **UI components** handle user input, summaries, result presentation and interactions.

This separation keeps validation rules independent of presentation logic and makes them easier to maintain and test.

### Project Structure

```text
cin-llpin-checker/
├── ai-chats/
├── screenshots/
├── src/
│   ├── components/
│   │   ├── AboutChecker.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── HowToUse.jsx
│   │   ├── InputSection.jsx
│   │   ├── ResultSummary.jsx
│   │   └── ResultsTable.jsx
│   ├── constants/
│   │   ├── companyTypes.js
│   │   ├── stateCodes.js
│   │   └── validationRules.js
│   ├── core/
│   │   ├── decoders/
│   │   │   ├── cinDecoder.js
│   │   │   └── llpinDecoder.js
│   │   ├── validators/
│   │   │   ├── cinValidator.js
│   │   │   ├── llpinValidator.js
│   │   │   └── validateFields.js
│   │   ├── detectIdentifier.js
│   │   ├── normalizeInput.js
│   │   ├── processBatch.js
│   │   └── resultBuilder.js
│   ├── hooks/
│   │   ├── useChecker.js
│   │   └── useTheme.js
│   ├── utils/
│   │   └── formatIssue.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Validation and Decoding

### CIN Validation

A Corporate Identity Number is a 21-character alphanumeric identifier assigned to an Indian company.

Consider the following example.

```text
L17110MH1973PLC019786
```

The application divides the CIN into six segments.

| Position | Value | Field | Interpretation |
|---|---|---|---|
| 1 | `L` | Listing status | Listed |
| 2–6 | `17110` | Industry code | Five-digit industry code |
| 7–8 | `MH` | State code | Maharashtra |
| 9–12 | `1973` | Incorporation year | 1973 |
| 13–15 | `PLC` | Company type | Public Limited Company |
| 16–21 | `019786` | Registration number | Six-digit registration number |

The validator checks each segment individually.

- The identifier must contain exactly 21 characters.
- The listing status must be `L` or `U`.
- The industry code must contain five digits.
- The state code must exist in the application's state code mapping.
- The incorporation year must contain four digits and cannot be zero or a future year.
- The company type must match a recognized company type code.
- The registration number must contain six digits.

Field-level validation allows the application to explain which part of an identifier is incorrect.

### LLPIN Validation

An LLPIN identifies a Limited Liability Partnership.

Example:

```text
AAA-1234
```

| Position | Value | Field | Validation rule |
|---|---|---|---|
| 1–3 | `AAA` | Alphabetical prefix | Three uppercase English letters |
| 4 | `-` | Separator | Hyphen |
| 5–8 | `1234` | Numeric suffix | Four digits |

An LLPIN does not encode the state, incorporation year, listing status or company type. These fields are treated as unavailable instead of being inferred.

### Input Processing

Each submitted line is processed independently.

1. Preserve the original input and line number.
2. Normalize surrounding whitespace and letter casing.
3. Detect the likely identifier type using its structure.
4. Apply the corresponding validation rules.
5. Decode available information for valid identifiers.
6. Collect errors, warnings and summary statistics.

Normalization warnings are kept separate from validation errors. For example, `aaa-1234` can be normalized to `AAA-1234` and accepted with a warning.

### Example Input

```text
L17110MH1973PLC019786
AAA-1234
L17110ZZ1973PLC019786
aaa-1234
123-1234
```

### Example Results

| Identifier | Entity | Status | Details |
|---|---|---|---|
| `L17110MH1973PLC019786` | Company | Valid | Listed, Maharashtra, 1973, Public Limited Company |
| `AAA-1234` | LLP | Valid | Matches the LLPIN format |
| `L17110ZZ1973PLC019786` | Company | Invalid | Unrecognized state code `ZZ` |
| `aaa-1234` | LLP | Valid with warning | Normalized to `AAA-1234` |
| `123-1234` | LLP | Invalid | Prefix must contain three letters |

## Local Installation and Setup

### Prerequisites

- Node.js (a recent LTS version compatible with Vite)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/cin-llpin-checker.git
cd cin-llpin-checker
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal, typically [http://localhost:5173](http://localhost:5173).

The validation engine runs locally and does not require database configuration or external API credentials.

## Testing and Code Quality

The project uses Vitest to test the validation and decoding logic independently of the user interface.

The test suite covers the following areas.

- Input normalization and identifier detection.
- Valid and malformed CINs and LLPINs.
- State and company type code validation.
- Incorporation year validation.
- Unsupported characters and incorrect field lengths.
- Error and warning generation.
- Mixed batches, empty inputs and duplicate entries.
- Large batches containing 10,000 and 50,000 identifiers.
- Regression cases for previously identified issues.

### Recorded Test Results

The test run recorded during the code review phase produced the following results.

| Metric | Result |
|---|---:|
| Tests passed | 218 |
| Tests failed | 0 |

Additional regression cases were introduced during the subsequent bug-fixing phase.

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npx vitest` | Run tests in watch mode |
| `npx vitest run` | Run the complete test suite once |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

### Production Build

```bash
npm run build
```

Vite generates the optimized production files inside the `dist/` directory.

To preview the production build locally, run the following command.

```bash
npm run preview
```

## Known Limitations

- **Registration verification** — The application does not query official MCA records or confirm whether a company or LLP actually exists.
- **LLPIN metadata** — State, incorporation year, listing status and company type cannot be determined from the LLPIN format alone.
- **Reference data** — State and company type codes are maintained locally. Changes to recognized codes may require updates to these mappings.
- **Industry and registration codes** — The application checks their structure without verifying whether the codes were officially assigned.
- **Large input batches** — Batch processing runs synchronously in the browser. Very large inputs may temporarily affect interface responsiveness depending on the device.

For official registration details and company master data, refer to the [Ministry of Corporate Affairs](https://www.mca.gov.in/).

## AI-Assisted Development Workflow

AI was used throughout the development process to support requirements analysis, technical research, implementation, testing and code review.

The work was divided into separate conversations for each development phase. This made it easier to evaluate suggestions, revisit earlier decisions and maintain a record of how the implementation evolved.

| Phase | Focus | Conversation |
|---|---|---|
| 01 | Requirements analysis and technical approach | [Requirements](ai-chats/01-requirements.md) |
| 02 | CIN and LLPIN format research and validation rules | [Research](ai-chats/02-research.md) |
| 03 | Core architecture, validation, decoding and unit tests | [Implementation](ai-chats/03-implementation.md) |
| 04 | UI integration, responsiveness and theme support | [UI Design](ai-chats/04-ui-design.md) |
| 05 | Code review, edge cases and issue prioritization | [Code Review](ai-chats/05-code-review.md) |
| 06 | Bug fixes, regression testing and linting | [Bug Fixing](ai-chats/06-bug-fixing.md) |

The conversations are organized in the [`ai-chats/`](ai-chats/) directory as original, unedited Markdown exports.

Several implementation decisions came from reviewing and refining AI-generated suggestions.

- Keeping validation and decoding independent of React.
- Using local validation to avoid unnecessary backend dependencies.
- Identifying malformed identifiers using structural evidence instead of length alone.
- Separating normalization warnings from validation errors.
- Avoiding unsupported assumptions about incorporation years and LLPIN metadata.
- Adding regression tests for issues discovered during code review.
- Retaining synchronous processing until performance measurements justify additional complexity.

The final implementation reflects the decisions made through this iterative development and review process.