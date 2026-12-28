---
title: "CIN LLPIN Architecture Review"
source: "https://chatgpt.com/c/6b31605c-be98-83ee-912f-e72966f25f95"
model: "gpt-6.3-astra-wm"
model_slug: "gpt-6.3-astra-wm"
create_time: "2026-12-27T19:00:47.487Z"
update_time: "2026-12-28T07:38:08.875Z"
exported_at: "2026-12-28T10:22:30.812Z"
author: "ChatGPT"
word_count: 9017
line_count: 3003
message_count: 18
---
# CIN LLPIN Architecture Review

---

## User

Act as a senior software architect and JavaScript developer.


I am building a CIN and LLPIN Checker for the FileSure AI Builder Internship. I have completed the requirements analysis and technical research.


Now I want to finalize the system architecture before starting development.

## Finalized Technology Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Vitest
- VS Code

## Architecture Constraints

- Publicly accessible without login, signup or authentication.
- No backend, database or external API.
- Core validation and decoding logic independent of React components.
- Modular, reusable and maintainable code.
- Efficient handling of large input batches.

## Expected Output

- High-level system architecture diagram.
- Project folder structure.
- Responsibilities of each layer and module.
- Complete data flow from raw input to structured results.
- Consistent result structure for CIN and LLPIN.
- Required dependencies and their purpose.
- Section-wise core implementation plan.

Use the verified research findings as the basis for architectural decisions.


Keep your response concise, practical and focused on architecture. Avoid repeating the requirements analysis, technology comparisons, backend discussions, research findings or development time allocation already covered in previous phases.


Avoid overengineering and unnecessary abstractions.


Do not start implementation or UI design yet. First, I want to review and approve the architecture. After that, we will implement the core functionality step by step in the same conversation.

---

## ChatGPT

# CIN & LLPIN Checker — System Architecture

## 1. High-Level System Architecture

I recommend a **layered frontend architecture** with pure JavaScript functions for validation, decoding and batch processing. React will manage user interaction and display results.

```mermaid
flowchart TD
    A[User Input] --> B[React Presentation Layer]
    B --> C[Batch Processor]
    C --> D[Input Normalizer]
    D --> E[Identifier Detector]
    E --> F[CIN Validator]
    E --> G[LLPIN Validator]
    E --> H[Unknown Identifier]
    F --> I[CIN Decoder]
    G --> J[LLPIN Decoder]
    K[Constants and Lookup Maps] --> F
    K --> I
    F -->|Invalid| L[Result Builder]
    G -->|Invalid| L
    H --> L
    I --> L
    J --> L
    L --> M[Structured Results]
    M --> B
```

**Key architectural decision:** The entire core processing layer will be independently executable and testable without React.

---

## 2. Project Folder Structure

```text
cin-llpin-checker/
├── ai-chats/
├── public/
├── src/
│   ├── components/
│   │   ├── InputSection.jsx
│   │   ├── ResultsTable.jsx
│   │   └── ResultSummary.jsx
│   │
│   ├── core/
│   │   ├── validators/
│   │   │   ├── cinValidator.js
│   │   │   └── llpinValidator.js
│   │   │
│   │   ├── decoders/
│   │   │   ├── cinDecoder.js
│   │   │   └── llpinDecoder.js
│   │   │
│   │   ├── normalizeInput.js
│   │   ├── detectIdentifier.js
│   │   ├── resultBuilder.js
│   │   └── processBatch.js
│   │
│   ├── constants/
│   │   ├── stateCodes.js
│   │   ├── companyTypes.js
│   │   └── validationRules.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── tests/
│   ├── cinValidator.test.js
│   ├── llpinValidator.test.js
│   ├── cinDecoder.test.js
│   ├── llpinDecoder.test.js
│   └── processBatch.test.js
│
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 3. Layer and Module Responsibilities

### A. Presentation Layer

| Module | Responsibility |
|---|---|
| `App.jsx` | Manage application state and coordinate processing |
| `InputSection.jsx` | Collect multiline input and trigger validation |
| `ResultsTable.jsx` | Display structured results |
| `ResultSummary.jsx` | Display total, valid and invalid counts |

### B. Core Processing Layer

| Module | Responsibility |
|---|---|
| `normalizeInput.js` | Trim surrounding whitespace and normalize case |
| `detectIdentifier.js` | Identify CIN, LLPIN or unknown input |
| `cinValidator.js` | Perform segment-wise CIN validation |
| `llpinValidator.js` | Validate LLPIN structure and characters |
| `cinDecoder.js` | Extract and resolve CIN information |
| `llpinDecoder.js` | Return available LLPIN information |
| `resultBuilder.js` | Maintain a consistent output structure |
| `processBatch.js` | Coordinate the complete processing pipeline |

### C. Configuration and Reference Data Layer

| Module | Responsibility |
|---|---|
| `stateCodes.js` | Verified state and UT code mappings |
| `companyTypes.js` | Verified company type mappings |
| `validationRules.js` | Patterns, segment boundaries and validation rules |

### D. Testing Layer

Vitest will independently test validators, decoders and the complete batch processing pipeline.

---

## 4. Complete Data Flow

Consider the following input.

```text
L17110MH1973PLC019786
aaa-1234
U12345XX2020PTC123456
ABC@123
```

| Step | Operation |
|---|---|
| 1. Input | Receive multiline text from React |
| 2. Split | Separate identifiers by newline |
| 3. Normalize | Trim whitespace and convert to uppercase |
| 4. Filter | Ignore empty lines while preserving original line numbers |
| 5. Detect | Classify each identifier as CIN, LLPIN or unknown |
| 6. Validate | Execute identifier-specific validation |
| 7. Decode | Extract information from valid identifiers |
| 8. Build | Generate standardized result objects |
| 9. Aggregate | Calculate total, valid and invalid counts |
| 10. Display | Return results to React |

### Important processing decisions

- Preserve original input order.
- Preserve duplicate identifiers.
- Process each identifier independently.
- Return specific validation errors.
- Preserve malformed identifiers for error reporting.
- Avoid silently correcting invalid characters or missing separators.
- Use structural hints during detection so malformed CINs and LLPINs can receive meaningful errors.

---

## 5. Consistent Result Structure

Both identifiers will follow the same result contract.

### Valid CIN

```json
{
  "lineNumber": 1,
  "originalInput": "L17110MH1973PLC019786",
  "normalizedInput": "L17110MH1973PLC019786",
  "identifierType": "CIN",
  "isValid": true,
  "entityType": "Company",
  "listingStatus": "Listed",
  "state": "Maharashtra",
  "incorporationYear": 1973,
  "companyType": "Public Limited Company",
  "errors": []
}
```

### Valid LLPIN

```json
{
  "lineNumber": 2,
  "originalInput": "aaa-1234",
  "normalizedInput": "AAA-1234",
  "identifierType": "LLPIN",
  "isValid": true,
  "entityType": "LLP",
  "listingStatus": null,
  "state": null,
  "incorporationYear": null,
  "companyType": null,
  "errors": []
}
```

### Invalid CIN

```json
{
  "lineNumber": 3,
  "originalInput": "U12345XX2020PTC123456",
  "normalizedInput": "U12345XX2020PTC123456",
  "identifierType": "CIN",
  "isValid": false,
  "entityType": "Company",
  "listingStatus": null,
  "state": null,
  "incorporationYear": null,
  "companyType": null,
  "errors": [
    "Unrecognized state code 'XX' at positions 7-8."
  ]
}
```

### Result contract decisions

- `null` represents unavailable or undecodable information.
- `errors` is an array to support multiple validation failures.
- `identifierType` supports `CIN`, `LLPIN` and `UNKNOWN`.
- `isValid` represents local format and rule validation. Registration existence remains unverified.
- LLPIN metadata that cannot be derived from the identifier will never be guessed.

---

## 6. Core Function Contracts

Define these contracts before implementation to keep modules independent.

| Function | Input | Output |
|---|---|---|
| `normalizeInput()` | Raw string | Normalized string |
| `detectIdentifier()` | Normalized string | Identifier type |
| `validateCIN()` | CIN string | Validation status and errors |
| `validateLLPIN()` | LLPIN string | Validation status and errors |
| `decodeCIN()` | Valid CIN | Decoded metadata |
| `decodeLLPIN()` | Valid LLPIN | Available metadata |
| `buildResult()` | Processing information | Standardized result |
| `processBatch()` | Multiline string | Results and summary |

React will primarily interact with `processBatch()`, keeping internal processing details isolated.

---

## 7. Validation Strategy

Use **segment-wise validation** instead of relying on a single large regular expression.

```mermaid
flowchart TD
    A[CIN Input] --> B[Length Check]
    B -->|Correct length| C[Segment Validation]
    B -->|Incorrect length| H[Return Length Error]
    C --> D[Character and Pattern Checks]
    D --> E[Reference Code Checks]
    E --> F[Year Validation]
    F --> G{Errors Found?}
    G -->|Yes| I[Return Specific Errors]
    G -->|No| J[Decode CIN]
```

For correct-length identifiers, collect independent errors in a predictable order. Skip dependent checks when the underlying segment is malformed.

This approach improves error accuracy, maintainability and test coverage.

---

## 8. Large Batch Processing Strategy

| Concern | Architectural decision |
|---|---|
| Processing complexity | Linear in total input length, O(N) |
| Lookup performance | Object or Map-based lookups |
| Memory usage | O(N) for input and results |
| Duplicate entries | Preserve each occurrence |
| React rendering | Update results once per completed batch |
| Large result sets | Client-side pagination |
| Validation | Process on explicit submission |

Start with synchronous processing. Introduce chunked processing or Web Workers only if performance testing demonstrates noticeable UI blocking.

---

## 9. Required Dependencies

| Dependency | Category | Purpose |
|---|---|---|
| `react` | Runtime | Component and state management |
| `react-dom` | Runtime | Browser rendering |
| `vite` | Development | Development server and production build |
| `@vitejs/plugin-react` | Development | React integration |
| `tailwindcss` | Development | Utility-based styling |
| `@tailwindcss/vite` | Development | Tailwind integration with Vite |
| `vitest` | Development | Automated unit and integration testing |
| `eslint` | Development | Code quality and static analysis |

Native JavaScript is sufficient for the core validation and decoding logic.

---

## 10. Section-Wise Core Implementation Plan

| Section | Implementation | Expected outcome |
|---|---|---|
| 1 | Project initialization and configuration | Working development environment |
| 2 | Constants and lookup mappings | Centralized verified reference data |
| 3 | Input normalization and detection | Reliable identifier classification |
| 4 | CIN validation | Segment-specific validation errors |
| 5 | LLPIN validation | Accurate format validation |
| 6 | CIN and LLPIN decoding | Structured metadata |
| 7 | Result builder | Consistent output contract |
| 8 | Batch processing | Complete processing pipeline |
| 9 | Integration and edge-case testing | Verified core functionality |
| 10 | Performance testing | Reliable large-batch handling |

Unit tests will be written alongside each core module.

## 11. Architecture Principles

- **Separation of concerns** — Presentation, validation, decoding and reference data remain independent.
- **Single responsibility** — Each module performs one clearly defined task.
- **Pure functions** — Core logic avoids React dependencies and hidden state.
- **Single source of truth** — Validation rules and mappings are centralized.
- **Testability** — Every core module can be tested independently.
- **Data integrity** — Unavailable information remains explicitly unavailable.

**Architecture status — Proposed, awaiting approval.**

Once approved, we will begin with **Section 1 — Project Initialization and Configuration**, then implement and test each core section sequentially before moving to UI design.

---

## User

The proposed architecture and folder structure look suitable. Let's start with the project setup.

I will use VS Code on Windows for development.


Please provide:

- create the React and Vite project using JavaScript usinVS code terminal.
- Installation commands for all required dependencies, including Tailwind CSS and Vitest.
- Required configuration files.
- Commands to create the approved folder structure.
- Steps to remove unnecessary Vite boilerplate.
- Commands to run the development server, tests and production build.

Explain the purpose of each dependency briefly. Use compatible package versions and avoid outdated configuration commands.


Follow our finalized architecture.

Do not implement the core business logic or final UI yet. Keep this section limited to project setup and configuration.

Keep your response concise and practical.

---

## ChatGPT

I’ll check the current Vite, Tailwind CSS and Vitest setup instructions, then give you PowerShell commands for the VS Code terminal.

---

## ChatGPT

# Section 1 - Project Setup and Configuration

## 1. Check Prerequisites

Open VS Code → Terminal → New Terminal (`Ctrl + Shift + ~`) and select **PowerShell**.

Check installed versions.

```powershell
node -v
npm -v
```

Recommended environment

- Node.js 24 LTS
- npm 11.x

## 2. Create React + Vite Project

Navigate to your preferred development directory and execute:

```powershell
npm create vite@latest cin-llpin-checker -- --template react
```

If prompted for automatic installation and server startup, select **No** so we can configure everything manually.

```powershell
cd cin-llpin-checker
npm install
code .
```

The `react` template uses JavaScript. ([Vite](https://vite.dev/guide/?utm_source=chatgpt.com))

## 3. Install Required Dependencies

Open the terminal inside the project directory.

### Tailwind CSS v4

```powershell
npm install -D tailwindcss@4 @tailwindcss/vite@4
```

### Vitest

```powershell
npm install -D vitest@4
```

### Dependency overview

| Dependency | Purpose | Installation |
|---|---|---|
| `react` | Component-based development | Vite template |
| `react-dom` | Render React components | Vite template |
| `vite` | Development server and production build | Vite template |
| `@vitejs/plugin-react` | React integration and Fast Refresh | Vite template |
| `eslint` | Code quality checks | Vite template |
| `tailwindcss` | Utility-based styling | Manual |
| `@tailwindcss/vite` | Tailwind integration with Vite | Manual |
| `vitest` | Unit and integration testing | Manual |

Keep the generated `package-lock.json` under version control to ensure reproducible installations.

## 4. Configure Vite and Vitest

### `vite.config.js`

Replace the existing content with:

```javascript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
  },
})
```

The Node environment is sufficient for testing our independent JavaScript core modules.

A separate `vitest.config.js` is unnecessary.

### `src/index.css`

Remove existing CSS and add:

```css
@import "tailwindcss";
```

Tailwind CSS v4 with the Vite plugin requires no additional configuration for this setup. ([Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite?utm_source=chatgpt.com))

Avoid these older Tailwind v3 setup steps:

- `npx tailwindcss init -p`
- `tailwind.config.js`
- `postcss.config.js`
- Separate Autoprefixer installation

## 5. Configure Testing Scripts

Run these commands to update `package.json` without modifying existing dependencies.

```powershell
npm pkg set "scripts.test=vitest run"
npm pkg set "scripts.test:watch=vitest"
```

Your `scripts` section should contain:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

## 6. Remove Unnecessary Vite Boilerplate

Run the following commands from the project root.

```powershell
Remove-Item src/App.css -ErrorAction SilentlyContinue
Remove-Item src/assets -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item public/vite.svg -ErrorAction SilentlyContinue
Remove-Item public/favicon.svg -ErrorAction SilentlyContinue
```

### `src/App.jsx`

Replace the default counter application with a minimal placeholder.

```jsx
function App() {
  return (
    <main>
      <h1>CIN & LLPIN Checker</h1>
    </main>
  )
}

export default App
```

### `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />
    <title>CIN &amp; LLPIN Checker</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Keep the generated `eslint.config.js` and `.gitignore`.

## 7. Create the Approved Folder Structure

### Create directories

Copy and execute the complete PowerShell block.

```powershell
$folders = @(
    "ai-chats",
    "public",
    "src/components",
    "src/core/validators",
    "src/core/decoders",
    "src/constants",
    "tests"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Path $folder -Force | Out-Null
}
```

### Create empty source files

```powershell
$files = @(
    "src/components/InputSection.jsx",
    "src/components/ResultsTable.jsx",
    "src/components/ResultSummary.jsx",

    "src/core/validators/cinValidator.js",
    "src/core/validators/llpinValidator.js",

    "src/core/decoders/cinDecoder.js",
    "src/core/decoders/llpinDecoder.js",

    "src/core/normalizeInput.js",
    "src/core/detectIdentifier.js",
    "src/core/resultBuilder.js",
    "src/core/processBatch.js",

    "src/constants/stateCodes.js",
    "src/constants/companyTypes.js",
    "src/constants/validationRules.js"
)

foreach ($file in $files) {
    if (!(Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
    }
}
```

### Create test files

Use pending test placeholders because Vitest reports empty test files as failed suites.

```powershell
$modules = @(
    "cinValidator",
    "llpinValidator",
    "cinDecoder",
    "llpinDecoder",
    "processBatch"
)

foreach ($module in $modules) {
    $path = "tests/$module.test.js"

    if (!(Test-Path $path)) {
        @"
import { test } from 'vitest'

test.todo('$module')
"@ | Set-Content -Path $path -Encoding utf8
    }
}
```

These placeholders will be replaced with actual tests during implementation.

## 8. Verify Project Structure

```powershell
tree src /F
tree tests /F
```

Expected structure:

```text
cin-llpin-checker/
├── ai-chats/
├── public/
├── src/
│   ├── components/
│   │   ├── InputSection.jsx
│   │   ├── ResultsTable.jsx
│   │   └── ResultSummary.jsx
│   ├── core/
│   │   ├── validators/
│   │   │   ├── cinValidator.js
│   │   │   └── llpinValidator.js
│   │   ├── decoders/
│   │   │   ├── cinDecoder.js
│   │   │   └── llpinDecoder.js
│   │   ├── normalizeInput.js
│   │   ├── detectIdentifier.js
│   │   ├── resultBuilder.js
│   │   └── processBatch.js
│   ├── constants/
│   │   ├── stateCodes.js
│   │   ├── companyTypes.js
│   │   └── validationRules.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tests/
│   ├── cinValidator.test.js
│   ├── llpinValidator.test.js
│   ├── cinDecoder.test.js
│   ├── llpinDecoder.test.js
│   └── processBatch.test.js
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 9. Run and Verify the Application

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests continuously |
| `npm run lint` | Check code quality |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build locally |
| `npm list --depth=0` | Verify installed dependencies |

Start the development server.

```powershell
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or the URL displayed in your terminal.

In another terminal, verify the remaining configuration.

```powershell
npm run lint
npm test
npm run build
```

### Setup completion checklist

- [ ] Development server starts successfully.
- [ ] Browser displays the placeholder heading.
- [ ] Tailwind CSS plugin loads without errors.
- [ ] ESLint reports no errors.
- [ ] Vitest discovers five pending tests.
- [ ] Production build generates the `dist/` directory.
- [ ] Approved folder structure is created.

**Section 1 ends here.** No business logic or final UI has been implemented. These commands are ready for you to run in your Windows environment.

**Next section:** Constants and lookup mappings - `stateCodes.js`, `companyTypes.js` and `validationRules.js`.

---

## User

The project setup is complete. Now let's implement the complete core functionality according to our finalized architecture and folder structure.


Implement the following:

- Static data mappings and validation rules.
- Input normalization and identifier detection.
- CIN and LLPIN validators.
- CIN and LLPIN decoders.
- Consistent result builder.
- Batch processing.
- Structured error and warning handling.

Provide the exact file paths, complete code for all core modules and brief explanations of the important logic.


Use our verified research findings for state codes, company types and validation rules. Do not introduce unsupported assumptions.


For error handling, don't just return generic messages like "Invalid CIN" or "Invalid LLPIN". Provide the exact reason, affected field, actual value and expected value wherever applicable. Handle multiple validation errors where possible without interrupting the entire batch.


Follow these constraints:

- Keep the core logic independent of React components.
- Keep the code clean, modular, reusable and maintainable.
- Handle malformed inputs and large batches efficiently.
- Clearly distinguish format validation from actual registration verification.
- Do not infer information that is not encoded in an identifier.
- Avoid unnecessary dependencies and overengineering.

Implement all core modules in this response. Do not implement UI components, React Hooks, toast notifications or unit tests yet. We will handle those separately.


Keep explanations concise and avoid repeating previous architecture and research discussions.

---

## ChatGPT

I’ll check the available project files and research sources, then implement the core modules and verify them with sample batches.

---

## ChatGPT

The workspace doesn’t contain your Windows project or the earlier research file, so I’ll deliver a ZIP with the approved paths and a readable copy of all the code. I found published CIN examples using `CT`, `UR`, `LH` and `PN`, which the general reference table omits. I’ll include those mappings and flag the limits of local verification.

---

## ChatGPT

The mixed sample returned two valid rows, three invalid rows and one normalization warning. A separate 50,000-row run preserved every entry. I’ll check the field-level diagnostics and package the source files with a path-by-path guide.

---

## ChatGPT

# Section 2 - Complete Core Implementation

All 12 JavaScript modules are implemented, following our approved architecture.

- **[CIN-Core.zip](sandbox:/mnt/data/CIN-Core.zip)** - Complete source files with the approved folder structure.
- **[CIN-Core.md](sandbox:/mnt/data/CIN-Core.md)** - Complete code for every module, exact file paths and explanations.

Extract the ZIP into your project root, alongside `package.json`, replacing the empty placeholder files.

## 1. Implemented modules

| File path | Responsibility |
|---|---|
| `src/constants/stateCodes.js` | State, UT and regional code mappings |
| `src/constants/companyTypes.js` | Company ownership classifications |
| `src/constants/validationRules.js` | Patterns, lengths and segment positions |
| `src/core/normalizeInput.js` | Whitespace removal and case normalization |
| `src/core/detectIdentifier.js` | CIN, LLPIN and unknown classification |
| `src/core/validators/validateFields.js` | Shared segment validation |
| `src/core/validators/cinValidator.js` | CIN-specific validation |
| `src/core/validators/llpinValidator.js` | LLPIN-specific validation |
| `src/core/decoders/cinDecoder.js` | CIN metadata extraction |
| `src/core/decoders/llpinDecoder.js` | LLP identification |
| `src/core/resultBuilder.js` | Standardized results and diagnostics |
| `src/core/processBatch.js` | Complete batch processing pipeline |

I added one shared helper, `validateFields.js`, to prevent duplication between validators.

## 2. Validation and reference data

The implementation covers:

- CIN length and individual segment validation.
- Listing status, industry code and registration number syntax.
- Recognized state and company type codes.
- Zero and future incorporation years as local plausibility checks.
- LLPIN prefix, separator and numeric suffix validation.
- Missing hyphen detection.
- Historical and regional codes, including `CT`, `UR`, `LH` and `PN`.

The earlier research document was unavailable in this workspace, so I independently checked the mappings against published references, including the government ASI manual and published CIN examples. The local mapping remains subject to future updates. ([mahaces.maharashtra.gov.in](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf?utm_source=chatgpt.com#page=25), [CS Pratik K Shah](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com), [zaubacorp.com](https://www.zaubacorp.com/companies-list/city-RAIPUR/pincode-492004/status-Active/roc-ROC%20Chhattisgarh-company.html?utm_source=chatgpt.com), [zaubacorp.com](https://www.zaubacorp.com/companies-list/city-DEHRADUN/state-UTTARAKHAND/status-Active/roc-RoC-Uttarakhand-company.html?utm_source=chatgpt.com), [cdnbbsr.s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf?utm_source=chatgpt.com#page=1), [dpiit.gov.in](https://www.dpiit.gov.in/static/uploads/2025/07/f3bbc50c841d5f4f824d38b709f93ec0.pdf?utm_source=chatgpt.com#page=94))

## 3. Structured error handling

For the following malformed CIN:

```text
X12A45XX9999ZZZ12345X
```

The implementation detects six independent errors in a single validation pass.

| Field | Position | Actual | Expected |
|---|---|---|---|
| Listing status | 1 | X | L or U |
| Industry code | 2-6 | 12A45 | Five digits |
| State | 7-8 | XX | Recognized state code |
| Incorporation year | 9-12 | 9999 | Nonzero year through 2026 |
| Company type | 13-15 | ZZZ | Recognized company type |
| Registration number | 16-21 | 12345X | Six digits |

Each error follows a consistent structure.

```json
{
  "code": "UNKNOWN_STATE",
  "field": "state",
  "actual": "XX",
  "expected": "a state code in the local CIN table",
  "positions": {
    "from": 7,
    "to": 8
  },
  "message": "state at 7-8: expected a state code in the local CIN table, received \"XX\"."
}
```

Warnings are maintained separately from errors. For example, lowercase input or surrounding whitespace generates a normalization warning without invalidating an otherwise valid identifier.

## 4. Core integration

The entire processing pipeline is accessible through one function.

```javascript
import { processBatch } from './src/core/processBatch.js'

const input = `L17110MH1973PLC019786
aaa-1234
U12345XX2020PTC123456
ABC1234`

const { results, summary, errors } = processBatch(input)

console.log(results)
console.log(summary)
console.log(errors)
```

Expected summary:

```json
{
  "total": 4,
  "valid": 2,
  "invalid": 2,
  "warnings": 1
}
```

Every result explicitly includes:

```json
{
  "registrationVerification": "NOT_CHECKED"
}
```

This distinguishes local validation from actual registration verification.

## 5. Implementation verification

I executed the core modules directly using Node.js.

| Verification | Result |
|---|---|
| Valid CIN decoding | Passed |
| Valid LLPIN processing | Passed |
| Multiple simultaneous CIN errors | Passed |
| Missing LLPIN separator | Passed |
| Unknown state code | Passed |
| Original line preservation | Passed |
| Mixed valid and invalid batch | Passed |
| 50,000-entry valid batch | Passed |

The large-batch check verifies processing correctness. Browser responsiveness still needs separate performance evaluation.

**No additional dependencies, React components, hooks, toast notifications or unit tests have been introduced.**

The implementation is complete for the core functionality phase. Your local Windows project remains unchanged until you extract the supplied files.

---

## User

The core implementation is complete. Now let's write unit tests using Vitest according to our existing project structure.


Cover the following:

- Valid and invalid CINs and LLPINs.
- Input normalization and identifier detection.
- Field-level validation and decoding accuracy.
- State codes, company types and incorporation years.
- Structured error messages and warnings.
- Empty inputs, duplicates and malformed identifiers.
- Mixed and large input batches.

Use our verified research findings to determine the expected results.


Provide the exact file paths and complete test code directly in the response according to our project structure. Do not generate a ZIP file or downloadable project.


Include the commands to run all tests and check test coverage.


If you identify any issues in the existing core logic, explain them and suggest targeted fixes.


Do not implement UI components or modify the existing architecture unnecessarily.


Keep explanations concise and practical. I will run the tests locally in VS Code and share the actual results.

---

## ChatGPT

I’ll check the tests against the saved core code and verify the Vitest coverage commands. I’ll keep the full test suite inline and separate any known failures from the passing cases.

---

## ChatGPT

# Section 3 - Unit Testing with Vitest

We will use the existing five test files and cover normalization, detection and result building through `processBatch.test.js`.

Replace the existing `test.todo()` placeholders with the following code.

## 1. Install the coverage dependency

Since we installed Vitest v4 during setup, install the corresponding V8 coverage provider. ([Vitest](https://vitest.dev/guide/coverage?utm_source=chatgpt.com))

```powershell
npm install -D @vitest/coverage-v8@4
```

Add the coverage script.

```powershell
npm pkg set "scripts.test:coverage=vitest run --coverage"
```

## 2. CIN Validator Tests

**File:** `tests/cinValidator.test.js`

```javascript
import { describe, it, expect } from 'vitest'
import { validateCIN } from '../src/core/validators/cinValidator.js'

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
```

**Important:** Synthetic CINs are used to verify structural rules. Their registration existence is not assumed.

---

## 3. LLPIN Validator Tests

**File:** `tests/llpinValidator.test.js`

```javascript
import { describe, it, expect } from 'vitest'
import { validateLLPIN } from '../src/core/validators/llpinValidator.js'

describe('LLPIN Validator', () => {
  describe('Valid LLPINs', () => {
    it.each([
      'AAA-1234',
      'ABC-5678',
      'AAB-0001',
      'XYZ-9999',
      'ZZZ-0000',
    ])('should accept %s', (llpin) => {
      const result = validateLLPIN(llpin)

      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('should extract LLPIN segments correctly', () => {
      const result = validateLLPIN('ABC-0123')

      expect(result.parts).toEqual({
        prefix: 'ABC',
        separator: '-',
        serialNumber: '0123',
      })
    })
  })

  describe('Length validation', () => {
    it.each([
      '',
      'ABC',
      'AB-1234',
      'ABC-123',
      'ABCD-1234',
      'ABC-12345',
    ])('should reject incorrect length: %s', (llpin) => {
      const result = validateLLPIN(llpin)

      expect(result.isValid).toBe(false)
      expect(result.errors[0].code).toBe('INVALID_LENGTH')
    })
  })

  describe('Separator validation', () => {
    it('should identify a missing hyphen', () => {
      const result = validateLLPIN('ABC1234')

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'MISSING_SEPARATOR',
        field: 'separator',
        actual: '',
        expected: 'a hyphen (-)',
        positions: {
          from: 4,
          to: 4,
        },
      })
    })

    it.each([
      'ABC_1234',
      'ABC/1234',
      'ABC 1234',
      'ABC.1234',
      'ABC-1234',
    ])('should reject invalid separators: %s', (llpin) => {
      const result = validateLLPIN(llpin)

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'INVALID_FORMAT',
        field: 'separator',
      })
    })
  })

  describe('Prefix validation', () => {
    it.each([
      '12A-1234',
      'A1C-1234',
      '@BC-1234',
      'AB#-1234',
    ])('should reject invalid prefix: %s', (llpin) => {
      const result = validateLLPIN(llpin)

      expect(result.isValid).toBe(false)
      expect(result.errors[0].field).toBe('prefix')
    })
  })

  describe('Serial number validation', () => {
    it.each([
      'ABC-12A4',
      'ABC-ABCD',
      'ABC-12@4',
      'ABC-1 34',
    ])('should reject invalid serial number: %s', (llpin) => {
      const result = validateLLPIN(llpin)

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        field: 'serialNumber',
        expected: '4 digits',
        positions: {
          from: 5,
          to: 8,
        },
      })
    })
  })

  describe('Multiple validation errors', () => {
    it('should detect three independent field errors', () => {
      const result = validateLLPIN('A1C_12X4')

      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(3)

      expect(result.errors.map(error => error.field)).toEqual([
        'prefix',
        'separator',
        'serialNumber',
      ])
    })
  })
})
```

`ZZZ-0000` tests the existing format-only validation policy. It makes no claim about whether that number has been issued.

---

## 4. CIN Decoder Tests

**File:** `tests/cinDecoder.test.js`

```javascript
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
```

The expected values are explicitly defined in the tests. Importing the same lookup maps to generate expected results could hide incorrect mappings.

---

## 5. LLPIN Decoder Tests

**File:** `tests/llpinDecoder.test.js`

```javascript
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
```

The LLPIN decoder returns only available metadata. The result builder supplies `null` for unavailable fields.

---

## 6. Normalization, Detection and Batch Processing Tests

**File:** `tests/processBatch.test.js`

```javascript
import { describe, it, expect } from 'vitest'
import { normalizeInput } from '../src/core/normalizeInput.js'
import { detectIdentifier } from '../src/core/detectIdentifier.js'
import { processBatch } from '../src/core/processBatch.js'

const validCIN = 'L17110MH1973PLC019786'
const validLLPIN = 'AAA-1234'
const invalidCIN = 'U12345XX2020PTC123456'

describe('Input Normalization', () => {
  it.each([
    ['aaa-1234', 'AAA-1234'],
    ['  ABC-1234  ', 'ABC-1234'],
    ['\tABC-1234\t', 'ABC-1234'],
    ['l17110mh1973plc019786', validCIN],
    ['  l17110mh1973plc019786  ', validCIN],
    ['', ''],
    ['    ', ''],
  ])('should normalize "%s"', (input, expected) => {
    expect(normalizeInput(input)).toBe(expected)
  })

  it('should preserve internal whitespace', () => {
    expect(normalizeInput('ABC 1234')).toBe('ABC 1234')
  })

  it('should preserve invalid special characters', () => {
    expect(normalizeInput('abc@1234')).toBe('ABC@1234')
  })

  it('should not automatically insert a missing hyphen', () => {
    expect(normalizeInput('abc1234')).toBe('ABC1234')
  })

  it('should not convert Unicode letters into ASCII codes', () => {
    expect(normalizeInput('aß-1234')).toBe('Aß-1234')
  })

  it('should be idempotent', () => {
    const input = '  abc-1234  '
    const normalized = normalizeInput(input)

    expect(normalizeInput(normalized)).toBe(normalized)
  })
})

describe('Identifier Detection', () => {
  it.each([
    [validCIN, 'CIN'],
    ['U12345MH2020PTC123456', 'CIN'],
    ['X17110MH1973PLC019786', 'CIN'],
    ['U12345MH2020PTC12345', 'CIN'],
    [validLLPIN, 'LLPIN'],
    ['ABC1234', 'LLPIN'],
    ['ABC_1234', 'LLPIN'],
    ['ABC-123', 'LLPIN'],
    ['ABC-12345', 'LLPIN'],
    ['ABC', 'UNKNOWN'],
    ['?', 'UNKNOWN'],
    ['', 'UNKNOWN'],
  ])('should classify %s as %s', (input, expected) => {
    expect(detectIdentifier(input)).toBe(expected)
  })

  it('should distinguish detection from validity', () => {
    expect(detectIdentifier(invalidCIN)).toBe('CIN')

    const { results } = processBatch(invalidCIN)

    expect(results[0].isValid).toBe(false)
  })
})

describe('Batch Processing', () => {
  describe('Empty input', () => {
    it.each([
      '',
      '   ',
      '\n\n',
      '\t',
      ' \n\t\n ',
    ])('should return empty results for whitespace input', (input) => {
      const result = processBatch(input)

      expect(result).toEqual({
        results: [],
        summary: {
          total: 0,
          valid: 0,
          invalid: 0,
          warnings: 0,
        },
        errors: [],
      })
    })
  })

  describe('Invalid input types', () => {
    it.each([
      [null, 'null'],
      [undefined, 'undefined'],
      [123, 'number'],
      [true, 'boolean'],
      [{}, 'object'],
      [[], 'object'],
    ])('should handle invalid batch input %s', (input, type) => {
      const result = processBatch(input)

      expect(result.results).toEqual([])
      expect(result.summary.total).toBe(0)

      expect(result.errors[0]).toMatchObject({
        code: 'INVALID_INPUT_TYPE',
        field: 'batch',
        actual: type,
        expected: 'string',
      })
    })
  })

  describe('Valid CIN result', () => {
    it('should return the complete structured CIN result', () => {
      const { results } = processBatch(validCIN)

      expect(results[0]).toEqual({
        lineNumber: 1,
        originalInput: validCIN,
        normalizedInput: validCIN,
        identifierType: 'CIN',
        isValid: true,
        registrationVerification: 'NOT_CHECKED',
        entityType: 'Company',
        listingStatus: 'Listed',
        state: 'Maharashtra',
        incorporationYear: 1973,
        companyType: 'Public Limited Company',
        errors: [],
        warnings: [],
      })
    })
  })

  describe('Valid LLPIN result', () => {
    it('should return null for unavailable metadata', () => {
      const { results } = processBatch(validLLPIN)

      expect(results[0]).toEqual({
        lineNumber: 1,
        originalInput: validLLPIN,
        normalizedInput: validLLPIN,
        identifierType: 'LLPIN',
        isValid: true,
        registrationVerification: 'NOT_CHECKED',
        entityType: 'LLP',
        listingStatus: null,
        state: null,
        incorporationYear: null,
        companyType: null,
        errors: [],
        warnings: [],
      })
    })
  })

  describe('Invalid results', () => {
    it('should avoid decoding invalid CIN metadata', () => {
      const { results } = processBatch(invalidCIN)

      expect(results[0]).toMatchObject({
        identifierType: 'CIN',
        isValid: false,
        entityType: null,
        listingStatus: null,
        state: null,
        incorporationYear: null,
        companyType: null,
      })

      expect(results[0].errors[0].code).toBe('UNKNOWN_STATE')
    })

    it('should report an unknown identifier', () => {
      const { results } = processBatch('???')

      expect(results[0].identifierType).toBe('UNKNOWN')
      expect(results[0].isValid).toBe(false)

      expect(results[0].errors[0]).toMatchObject({
        code: 'UNKNOWN_IDENTIFIER',
        field: 'input',
        actual: '???',
      })
    })

    it('should handle multiple field errors in one row', () => {
      const { results } = processBatch('X12A45XX9999ZZZ12345X')

      expect(results[0].errors).toHaveLength(6)
      expect(results[0].isValid).toBe(false)
    })
  })

  describe('Warnings', () => {
    it('should warn when lowercase input is normalized', () => {
      const { results, summary } = processBatch('aaa-1234')

      expect(results[0].isValid).toBe(true)
      expect(results[0].warnings).toHaveLength(1)

      expect(results[0].warnings[0]).toMatchObject({
        code: 'NORMALIZED_INPUT',
        field: 'input',
        actual: 'aaa-1234',
        expected: 'AAA-1234',
      })

      expect(summary.warnings).toBe(1)
    })

    it('should preserve original input after normalization', () => {
      const input = '  aaa-1234  '
      const { results } = processBatch(input)

      expect(results[0].originalInput).toBe(input)
      expect(results[0].normalizedInput).toBe('AAA-1234')
    })

    it('should not warn for already normalized input', () => {
      const { results, summary } = processBatch(validCIN)

      expect(results[0].warnings).toEqual([])
      expect(summary.warnings).toBe(0)
    })

    it('should allow errors and warnings together', () => {
      const { results } = processBatch('abc_1234')

      expect(results[0].isValid).toBe(false)
      expect(results[0].warnings).toHaveLength(1)
      expect(results[0].errors).toHaveLength(1)
    })
  })

  describe('Duplicate handling', () => {
    it('should preserve duplicate identifiers', () => {
      const input = [
        validCIN,
        validCIN,
        validLLPIN,
        validLLPIN,
      ].join('\n')

      const { results, summary } = processBatch(input)

      expect(results).toHaveLength(4)
      expect(summary.valid).toBe(4)

      expect(results.map(row => row.lineNumber)).toEqual([
        1, 2, 3, 4,
      ])
    })

    it('should preserve duplicates after normalization', () => {
      const { results } = processBatch('AAA-1234\naaa-1234')

      expect(results).toHaveLength(2)

      expect(results[0].normalizedInput).toBe(
        results[1].normalizedInput,
      )

      expect(results[0]).not.toBe(results[1])
    })
  })

  describe('Line handling', () => {
    it('should ignore blank lines and preserve line numbers', () => {
      const input = `\n${validCIN}\n\n${validLLPIN}\n`

      const { results } = processBatch(input)

      expect(results).toHaveLength(2)
      expect(results[0].lineNumber).toBe(2)
      expect(results[1].lineNumber).toBe(4)
    })

    it.each([
      ['Windows', '\r\n'],
      ['Unix', '\n'],
      ['Classic Mac', '\r'],
    ])('should support %s line endings', (_, separator) => {
      const input = [validCIN, validLLPIN].join(separator)

      const { results } = processBatch(input)

      expect(results).toHaveLength(2)
      expect(results[1].lineNumber).toBe(2)
    })
  })

  describe('Mixed input batches', () => {
    it('should calculate summary counts correctly', () => {
      const input = [
        validCIN,
        'aaa-1234',
        invalidCIN,
        'ABC1234',
        '???',
        validLLPIN,
      ].join('\n')

      const { results, summary, errors } = processBatch(input)

      expect(results).toHaveLength(6)

      expect(summary).toEqual({
        total: 6,
        valid: 3,
        invalid: 3,
        warnings: 1,
      })

      expect(errors).toEqual([])
    })

    it('should preserve the original input order', () => {
      const identifiers = [
        validLLPIN,
        invalidCIN,
        validCIN,
        '???',
      ]

      const { results } = processBatch(identifiers.join('\n'))

      expect(results.map(row => row.originalInput)).toEqual(
        identifiers,
      )
    })

    it('should continue processing after invalid rows', () => {
      const input = `???\n${validCIN}\nABC1234\n${validLLPIN}`

      const { results } = processBatch(input)

      expect(results.map(row => row.isValid)).toEqual([
        false,
        true,
        false,
        true,
      ])
    })

    it('should never claim registration verification', () => {
      const input = `${validCIN}\n${validLLPIN}\n???`

      const { results } = processBatch(input)

      for (const row of results) {
        expect(row.registrationVerification).toBe('NOT_CHECKED')
      }
    })
  })

  describe('Malformed input', () => {
    it.each([
      'ABC@1234',
      'ABC-12A4',
      'ABC 1234',
      'ABC1234',
      '12345678',
      'ABC-12😀4',
      'U12345MH2020PTC12345!',
      '<script>alert(1)</script>',
    ])('should safely reject %s', (input) => {
      const { results } = processBatch(input)

      expect(results).toHaveLength(1)
      expect(results[0].isValid).toBe(false)
      expect(results[0].errors.length).toBeGreaterThan(0)
    })

    it('should handle an excessively long identifier', () => {
      const input = 'A'.repeat(100000)

      const { results } = processBatch(input)

      expect(results).toHaveLength(1)
      expect(results[0].isValid).toBe(false)
    })
  })

  describe('Large batch processing', () => {
    it('should process 10,000 valid identifiers', () => {
      const input = Array.from(
        { length: 10000 },
        (_, index) => index % 2 === 0 ? validCIN : validLLPIN,
      ).join('\n')

      const { results, summary } = processBatch(input)

      expect(results).toHaveLength(10000)

      expect(summary).toEqual({
        total: 10000,
        valid: 10000,
        invalid: 0,
        warnings: 0,
      })

      expect(results[0].lineNumber).toBe(1)
      expect(results[9999].lineNumber).toBe(10000)
    }, 15000)

    it('should process 50,000 mixed identifiers', () => {
      const identifiers = [
        validCIN,
        validLLPIN,
        invalidCIN,
        'ABC1234',
        'aaa-1234',
      ]

      const input = Array.from(
        { length: 50000 },
        (_, index) => identifiers[index % identifiers.length],
      ).join('\n')

      const { results, summary } = processBatch(input)

      expect(results).toHaveLength(50000)

      expect(summary).toEqual({
        total: 50000,
        valid: 30000,
        invalid: 20000,
        warnings: 10000,
      })

      expect(results.at(-1).lineNumber).toBe(50000)

      expect(summary.valid + summary.invalid).toBe(
        summary.total,
      )
    }, 20000)
  })
})
```

The large-batch tests verify correctness and completeness. Their timeouts provide execution headroom across different machines.

---

## 7. Configure Test Coverage

**File:** `vite.config.js`

Update the existing configuration to include coverage for all core modules and constants.

```javascript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  test: {
    environment: 'node',

    include: ['tests/**/*.test.js'],

    coverage: {
      provider: 'v8',

      include: [
        'src/core/**/*.js',
        'src/constants/**/*.js',
      ],

      reporter: [
        'text',
        'html',
        'json-summary',
      ],

      reportsDirectory: './coverage',
    },
  },
})
```

Add the generated coverage directory to `.gitignore`.

```gitignore
coverage/
```

## 8. Run Tests Using VS Code Terminal

### Run all tests

```powershell
npm test
```

### Run tests in watch mode

```powershell
npm run test:watch
```

### Run with detailed test results

```powershell
npm test -- --reporter=verbose
```

### Run individual test files

```powershell
npx vitest run tests/cinValidator.test.js
```

```powershell
npx vitest run tests/llpinValidator.test.js
```

```powershell
npx vitest run tests/cinDecoder.test.js
```

```powershell
npx vitest run tests/llpinDecoder.test.js
```

```powershell
npx vitest run tests/processBatch.test.js
```

### Generate coverage report

```powershell
npm run test:coverage
```

Open the HTML coverage report in your browser using PowerShell.

```powershell
Start-Process .\coverage\index.html
```

### Recommended coverage targets

| Metric | Target |
|---|---:|
| Statements | ≥ 95% |
| Branches | ≥ 90% |
| Functions | 100% |
| Lines | ≥ 95% |

These are recommended targets. Actual coverage will be determined after execution.

---

## 9. Issues Identified in Existing Core Logic

During review, I identified the following improvements.

### Issue 1 - Identifier detection relies too heavily on length

**File:** `src/core/detectIdentifier.js`

Currently:

```javascript
if (value.length === CIN.length) return 'CIN'
if (value.length === LLPIN.length) return 'LLPIN'
```

This produces potentially misleading classifications.

| Input | Current detection | Recommended detection |
|---|---|---|
| `12345678` | LLPIN | UNKNOWN |
| `!!!!!!!!` | LLPIN | UNKNOWN |
| `ABCDEFGHIJKLMNOPQRSTU` | CIN | UNKNOWN |
| `U1234567` | LLPIN | CIN candidate |
| `ABC_1234` | LLPIN | LLPIN candidate |

**Suggested fix:** Prioritize recognizable structural patterns before applying length-based fallback rules. Require some structural evidence before classifying arbitrary strings.

### Issue 2 - Length counting is inconsistent for Unicode characters

**Files:** `detectIdentifier.js`, `validateFields.js`

Detection uses JavaScript's `.length`, while validation counts Unicode code points for non-ASCII input.

```javascript
'ABC-12😀4'.length
// 9

Array.from('ABC-12😀4').length
// 8
```

**Suggested fix:** Use consistent character counting between detection and validation, or explicitly reject unsupported Unicode characters with precise diagnostics.

### Issue 3 - Mutable validation rules

**File:** `src/constants/validationRules.js`

The state and company type maps are frozen, but the validation rule objects and their nested field definitions remain mutable.

**Suggested fix:** Freeze the rule objects and their nested field definitions if accidental modification is a concern.

### Issue 4 - Large batches may block the browser

**File:** `src/core/processBatch.js`

The current synchronous implementation processes all identifiers on the main thread.

**Suggested fix:** Retain the current implementation until browser performance measurements demonstrate a responsiveness problem. Introduce chunked processing only when justified.

### Issue 5 - Historical incorporation year validation

The current implementation accepts any nonzero four-digit year that is not in the future, including `0001`.

**Suggested fix:** Establish a reliable, documented minimum incorporation year before introducing a lower-bound restriction. Avoid arbitrary cutoffs.

---

## 10. Testing Summary

| Test file | Coverage area |
|---|---|
| `cinValidator.test.js` | CIN structure, segments, codes, years and errors |
| `llpinValidator.test.js` | Prefix, separator, serial number and malformed inputs |
| `cinDecoder.test.js` | State mappings, company types and metadata |
| `llpinDecoder.test.js` | LLP identification and unavailable metadata |
| `processBatch.test.js` | Normalization, detection, warnings, integration and large batches |

I checked representative inputs against the existing core implementation using Node.js. The complete Vitest suite and coverage report have not been executed yet. No core modules have been modified.

**Run these two commands first and share the terminal output:**

```powershell
npm test
npm run test:coverage
```

We can then investigate actual failures, address uncovered branches and apply targeted fixes before moving to UI development.

---

## User

I reviewed the five issues you identified.


Let's fix issues 1, 2 and 3:

- Improve identifier detection using structural evidence rather than length alone, while still recognizing malformed CIN and LLPIN candidates.
- Make character counting consistent between detection and validation, with meaningful errors for unsupported characters.
- Freeze validation rules and their nested field definitions.

For issue 4, retain synchronous batch processing until actual performance measurements justify optimization.


For issue 5, do not introduce an arbitrary minimum incorporation year without reliable evidence. Document the current limitation.


Provide only the necessary code changes, exact file paths and the functions or blocks that need to be replaced. Do not regenerate complete files or unrelated code.


Preserve the existing architecture and result structure. Also add or update relevant regression tests to verify these fixes.


Briefly explain each change and keep the response concise.

---

## ChatGPT

I’ll check the saved core code so the replacement blocks match your files, then verify the detection and Unicode edge cases.

---

## ChatGPT

## 1. Improve identifier detection

**File:** `src/core/detectIdentifier.js`

Remove the unused `CIN` and `LLPIN` import and replace the `detectIdentifier()` function.

```javascript
export function detectIdentifier(value) {
  // CIN prefix or recognizable internal segments
  const cinCandidate =
    /^[LU][0-9]{5}/u.test(value) ||
    /^.[0-9]{5}[A-Z]{2}/u.test(value) ||
    /^.{6}[A-Z]{2}[0-9]{4}[A-Z]{3}/u.test(value)

  if (cinCandidate) return 'CIN'

  // LLPIN prefix, separator or recognizable serial structure
  const llpinCandidate =
    /^[A-Z]{3}[-0-9]/u.test(value) ||
    /^[A-Z]{3}.[0-9]{4}$/u.test(value) ||
    /^.{3}-/u.test(value) ||
    /^[A-Z].{3}[0-9]{2}.[0-9]$/u.test(value)

  if (llpinCandidate) return 'LLPIN'

  return 'UNKNOWN'
}
```

Detection now uses structural evidence. The `u` flag ensures positional matching operates on Unicode code points.

| Input | Detection |
|---|---|
| `12345678` | UNKNOWN |
| `!!!!!!!!` | UNKNOWN |
| `ABCDEFGHIJKLMNOPQRSTU` | UNKNOWN |
| `U1234567` | CIN |
| `ABC_1234` | LLPIN |
| `ABC1234` | LLPIN |
| `X17110MH1973PLC019786` | CIN |

These are candidate classifications. Validators still determine validity.

---

## 2. Consistent character counting and unsupported characters

**File:** `src/core/validators/validateFields.js`

Replace the `validateFields()` function. Keep the existing `issue` import.

```javascript
export function validateFields(value, rule) {
  const errors = []
  const parts = {}

  const characters = Array.from(value)
  const length = characters.length

  if (length !== rule.length) {
    errors.push(
      issue(
        'INVALID_LENGTH',
        'length',
        length,
        `${rule.length} characters`,
      ),
    )

    return { parts, errors }
  }

  for (const { field, from, to, pattern, expected } of rule.fields) {
    const segment = characters.slice(from - 1, to)
    const actual = segment.join('')

    let hasUnsupportedCharacter = false

    for (const [index, character] of segment.entries()) {
      if (/[^\x20-\x7E]/u.test(character)) {
        const position = from + index

        errors.push(
          issue(
            'UNSUPPORTED_CHARACTER',
            field,
            character,
            expected,
            position,
            position,
          ),
        )

        hasUnsupportedCharacter = true
      }
    }

    if (hasUnsupportedCharacter) continue

    if (!pattern.test(actual)) {
      errors.push(
        issue(
          'INVALID_FORMAT',
          field,
          actual,
          expected,
          from,
          to,
        ),
      )

      continue
    }

    parts[field] = actual
  }

  return { parts, errors }
}
```

**Improvements**

- Counts Unicode code points consistently with detection.
- Reports the exact unsupported character and position.
- Prevents duplicate format errors for the same affected field.
- Continues validating independent fields.

For example, `ABC-12😀4` now produces:

```json
{
  "code": "UNSUPPORTED_CHARACTER",
  "field": "serialNumber",
  "actual": "😀",
  "expected": "4 digits",
  "positions": {
    "from": 7,
    "to": 7
  },
  "message": "serialNumber at 7: expected 4 digits, received \"😀\"."
}
```

Length mismatches still return a length error first to avoid misleading positional diagnostics.

---

## 3. Freeze validation rules

**File:** `src/constants/validationRules.js`

Add this helper immediately after the existing `LISTING` constant.

```javascript
function freezeRule(rule) {
  for (const field of rule.fields) {
    Object.freeze(field.pattern)
    Object.freeze(field)
  }

  Object.freeze(rule.fields)

  return Object.freeze(rule)
}
```

### Update the CIN declaration

Replace:

```javascript
export const CIN = {
```

With:

```javascript
export const CIN = freezeRule({
```

Replace its closing:

```javascript
}
```

With:

```javascript
})
```

### Update the LLPIN declaration

Replace:

```javascript
export const LLPIN = {
```

With:

```javascript
export const LLPIN = freezeRule({
```

Replace its closing:

```javascript
}
```

With:

```javascript
})
```

Keep all existing field definitions unchanged.

This protects the rule objects, field arrays, individual field definitions and regular expressions against accidental modification.

---

## 4. Regression tests

### 4.1 Identifier detection

**File:** `tests/processBatch.test.js`

Add inside the existing `describe('Identifier Detection', ...)` block.

```javascript
it.each([
  ['12345678', 'UNKNOWN'],
  ['!!!!!!!!', 'UNKNOWN'],
  ['ABCDEFGHIJKLMNOPQRSTU', 'UNKNOWN'],
  ['123456789012345678901', 'UNKNOWN'],
  ['U1234567', 'CIN'],
  ['X17110MH1973PLC019786', 'CIN'],
  ['X12A45XX9999ZZZ12345X', 'CIN'],
  ['ABC_1234', 'LLPIN'],
  ['ABC1234', 'LLPIN'],
  ['ABC-12😀4', 'LLPIN'],
  ['A1C_12X4', 'LLPIN'],
])('should structurally classify %s as %s', (input, expected) => {
  expect(detectIdentifier(input)).toBe(expected)
})
```

### 4.2 Unicode and unsupported characters

**File:** `tests/llpinValidator.test.js`

Add a new `describe` block inside the existing validator suite.

```javascript
describe('Unicode character handling', () => {
  it('should count emoji as one character', () => {
    const result = validateLLPIN('ABC-12😀4')

    expect(result.isValid).toBe(false)
    expect(result.errors).toHaveLength(1)

    expect(result.errors[0]).toMatchObject({
      code: 'UNSUPPORTED_CHARACTER',
      field: 'serialNumber',
      actual: '😀',
      expected: '4 digits',
      positions: {
        from: 7,
        to: 7,
      },
    })
  })

  it.each([
    ['ABÉ-1234', 'prefix', 'É'],
    ['ABC–1234', 'separator', '–'],
    ['ABC-12१4', 'serialNumber', '१'],
    ['ABC-12\t4', 'serialNumber', '\t'],
  ])('should reject unsupported characters in %s',
    (input, field, character) => {
      const result = validateLLPIN(input)

      expect(result.isValid).toBe(false)

      expect(result.errors[0]).toMatchObject({
        code: 'UNSUPPORTED_CHARACTER',
        field,
        actual: character,
      })
    },
  )

  it('should report multiple unsupported characters', () => {
    const result = validateLLPIN('A😀C-12😀4')

    expect(result.errors).toHaveLength(2)

    expect(result.errors.map(error => error.positions.from))
      .toEqual([2, 7])
  })

  it('should continue validating other fields', () => {
    const result = validateLLPIN('A😀C_12X4')

    expect(result.errors.map(error => error.code)).toEqual([
      'UNSUPPORTED_CHARACTER',
      'INVALID_FORMAT',
      'INVALID_FORMAT',
    ])
  })
})
```

**Important:** Remove `'ABC–1234'` from the existing invalid separator parameterized test because the Unicode en dash now produces `UNSUPPORTED_CHARACTER` instead of `INVALID_FORMAT`. The new test covers it separately.

### 4.3 CIN Unicode validation

**File:** `tests/cinValidator.test.js`

Add inside the existing CIN validator suite.

```javascript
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
```

### 4.4 Validation rule immutability

**File:** `tests/cinValidator.test.js`

Add this import at the top.

```javascript
import {
  CIN,
  LLPIN,
} from '../src/constants/validationRules.js'
```

Add the following test suite.

```javascript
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
```

---

## 5. Document existing limitations

**File:** `README.md`

Append the following section.

```markdown
## Known Limitations

- Validation checks identifier structure and recognized local
  reference codes. Registration existence is not verified.

- Incorporation year validation rejects zero and future years.
  No historical minimum year is enforced without an authoritative
  reference. Consequently, some historically implausible years
  may pass structural validation.

- Identifier detection uses structural heuristics. Severely
  malformed identifiers may be classified as UNKNOWN.

- Batch processing is synchronous. Very large inputs may temporarily
  affect browser responsiveness. Further optimization will be
  considered after browser performance measurements.
```

## 6. Run regression tests

```powershell
npm test
npm run test:coverage
npm run lint
npm run build
```

I checked representative detection cases against the revised patterns. The complete regression suite still needs to be executed locally.

**No changes are required to `processBatch.js`, incorporation year validation, decoders, result structure or project architecture.**

---

## User

I want to add light and dark mode support to the application.


Implement reusable theme management logic using React Hooks and Tailwind CSS.

- Support both light and dark themes.
- Use the system theme preference on the first visit.
- Save the user's selected theme in localStorage.
- Restore the selected theme after a page refresh.
- Prevent theme flashing during initial page load.

Keep theme management separate from the core validation logic. Use the existing project structure and add new files only if necessary.


Do not implement the theme toggle button or redesign the UI yet. We will handle that in the UI/UX phase.


Provide only the necessary new files and code changes with exact file paths. Do not regenerate existing files or unrelated code.


Keep explanations concise.

---

## ChatGPT

## 1. Configure Tailwind CSS dark mode

**File:** `src/index.css`

Add immediately after `@import "tailwindcss";`

```css
@custom-variant dark (&:where(.dark, .dark *));

:root {
  color-scheme: light;
}

:root.dark {
  color-scheme: dark;
}
```

This enables class-based dark mode in Tailwind CSS v4 and ensures native browser controls respect the selected theme.

## 2. Prevent initial theme flashing

**File:** `index.html`

Add inside `<head>`, immediately after the charset declaration and before stylesheets or application scripts.

```html
<script>
  (() => {
    let savedTheme = null

    try {
      savedTheme = localStorage.getItem('theme')
    } catch {
      // Storage may be unavailable.
    }

    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches

    const isDark =
      savedTheme === 'dark' ||
      (savedTheme !== 'light' && prefersDark)

    document.documentElement.classList.toggle('dark', isDark)
  })()
</script>
```

This applies the correct theme before React initializes and the browser renders the application.

## 3. Create a reusable theme hook

**New file:** `src/hooks/useTheme.js`

Create the directory and file using PowerShell.

```powershell
New-Item -ItemType Directory -Path src/hooks -Force
New-Item -ItemType File -Path src/hooks/useTheme.js
```

Add the following code.

```javascript
import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'theme'
const THEME_EVENT = 'theme-change'

const mediaQuery = window.matchMedia(
  '(prefers-color-scheme: dark)',
)

let manualTheme = null

function getStoredTheme() {
  try {
    const theme = localStorage.getItem(STORAGE_KEY)

    return theme === 'light' || theme === 'dark'
      ? theme
      : null
  } catch {
    return manualTheme
  }
}

function getTheme() {
  return document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light'
}

function applyTheme(theme) {
  document.documentElement.classList.toggle(
    'dark',
    theme === 'dark',
  )
}

function setTheme(theme) {
  if (theme !== 'light' && theme !== 'dark') return

  manualTheme = theme

  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Keep the selected theme for the current session.
  }

  applyTheme(theme)

  window.dispatchEvent(new Event(THEME_EVENT))
}

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

function subscribe(callback) {
  function handleSystemChange(event) {
    if (manualTheme || getStoredTheme()) return

    applyTheme(event.matches ? 'dark' : 'light')
    callback()
  }

  function handleStorageChange(event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return

    manualTheme = null

    const theme =
      getStoredTheme() ??
      (mediaQuery.matches ? 'dark' : 'light')

    applyTheme(theme)
    callback()
  }

  window.addEventListener(THEME_EVENT, callback)
  window.addEventListener('storage', handleStorageChange)
  mediaQuery.addEventListener('change', handleSystemChange)

  return () => {
    window.removeEventListener(THEME_EVENT, callback)
    window.removeEventListener('storage', handleStorageChange)
    mediaQuery.removeEventListener('change', handleSystemChange)
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  }
}
```

### Hook API

| Property | Purpose |
|---|---|
| `theme` | Current theme, `light` or `dark` |
| `isDark` | Boolean indicating dark mode |
| `setTheme()` | Explicitly select a theme |
| `toggleTheme()` | Switch between themes |

`useSyncExternalStore` keeps multiple components synchronized without introducing a Context provider or additional dependencies.

## 4. Expected behaviour

| Scenario | Behaviour |
|---|---|
| First visit | Uses system preference |
| User selects dark mode | Saves dark mode |
| User refreshes browser | Restores saved preference |
| System theme changes | Follows system until manually overridden, while the hook is mounted |
| Theme changes in another tab | Synchronizes mounted hook consumers |
| localStorage unavailable | Continues working for the current session |
| Invalid stored preference | Falls back to system preference |

## 5. Files changed

```text
index.html               Modified
src/index.css            Modified
src/hooks/useTheme.js    New
```

No changes to `App.jsx`, `main.jsx`, validation modules or existing components are required at this stage.

The theme management logic is ready for UI integration. The header toggle, theme-specific colours and smooth visual transitions remain part of the UI/UX phase.
