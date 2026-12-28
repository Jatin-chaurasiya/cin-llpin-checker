import { describe, it, expect } from "vitest";
import { normalizeInput } from "../src/core/normalizeInput.js";
import { detectIdentifier } from "../src/core/detectIdentifier.js";
import { processBatch } from "../src/core/processBatch.js";
import { formatIssue } from "../src/utils/formatIssue.js";

const validCIN = "L17110MH1973PLC019786";
const validLLPIN = "AAA-1234";
const invalidCIN = "U12345XX2020PTC123456";

describe("Input Normalization", () => {
  it.each([
    ["aaa-1234", "AAA-1234"],
    ["  ABC-1234  ", "ABC-1234"],
    ["\tABC-1234\t", "ABC-1234"],
    ["l17110mh1973plc019786", validCIN],
    ["  l17110mh1973plc019786  ", validCIN],
    ["", ""],
    ["    ", ""],
  ])('should normalize "%s"', (input, expected) => {
    expect(normalizeInput(input)).toBe(expected);
  });

  it("should preserve internal whitespace", () => {
    expect(normalizeInput("ABC 1234")).toBe("ABC 1234");
  });

  it("should preserve invalid special characters", () => {
    expect(normalizeInput("abc@1234")).toBe("ABC@1234");
  });

  it("should not automatically insert a missing hyphen", () => {
    expect(normalizeInput("abc1234")).toBe("ABC1234");
  });

  it("should not convert Unicode letters into ASCII codes", () => {
    expect(normalizeInput("aß-1234")).toBe("Aß-1234");
  });

  it("should be idempotent", () => {
    const input = "  abc-1234  ";
    const normalized = normalizeInput(input);

    expect(normalizeInput(normalized)).toBe(normalized);
  });
});

describe("Identifier Detection", () => {
  it.each([
    ["12345678", "UNKNOWN"],
    ["!!!!!!!!", "UNKNOWN"],
    ["ABCDEFGHIJKLMNOPQRSTU", "UNKNOWN"],
    ["123456789012345678901", "UNKNOWN"],
    ["U1234567", "CIN"],
    ["X17110MH1973PLC019786", "CIN"],
    ["X12A45XX9999ZZZ12345X", "CIN"],
    ["ABC_1234", "LLPIN"],
    ["ABC1234", "LLPIN"],
    ["ABC-12😀4", "LLPIN"],
    ["A1C_12X4", "LLPIN"],
  ])("should structurally classify %s as %s", (input, expected) => {
    expect(detectIdentifier(input)).toBe(expected);
  });

  it("should distinguish detection from validity", () => {
    expect(detectIdentifier(invalidCIN)).toBe("CIN");

    const { results } = processBatch(invalidCIN);

    expect(results[0].isValid).toBe(false);
  });
});

describe("Batch Processing", () => {
  describe("Empty input", () => {
    it.each(["", "   ", "\n\n", "\t", " \n\t\n "])(
      "should return empty results for whitespace input",
      (input) => {
        const result = processBatch(input);

        expect(result).toEqual({
          results: [],
          summary: {
            total: 0,
            valid: 0,
            invalid: 0,
            warnings: 0,
          },
          errors: [],
        });
      },
    );
  });

  describe("Invalid input types", () => {
    it.each([
      [null, "null"],
      [undefined, "undefined"],
      [123, "number"],
      [true, "boolean"],
      [{}, "object"],
      [[], "object"],
    ])("should handle invalid batch input %s", (input, type) => {
      const result = processBatch(input);

      expect(result.results).toEqual([]);
      expect(result.summary.total).toBe(0);

      expect(result.errors[0]).toMatchObject({
        code: "INVALID_INPUT_TYPE",
        field: "batch",
        actual: type,
        expected: "string",
      });
    });
  });

  describe("Valid CIN result", () => {
    it("should return the complete structured CIN result", () => {
      const { results } = processBatch(validCIN);

      expect(results[0]).toEqual({
        lineNumber: 1,
        originalInput: validCIN,
        normalizedInput: validCIN,
        identifierType: "CIN",
        isValid: true,
        registrationVerification: "NOT_CHECKED",
        entityType: "Company",
        listingStatus: "Listed",
        state: "Maharashtra",
        incorporationYear: 1973,
        companyType: "Public Limited Company",
        errors: [],
        warnings: [],
      });
    });
  });

  describe("Valid LLPIN result", () => {
    it("should return null for unavailable metadata", () => {
      const { results } = processBatch(validLLPIN);

      expect(results[0]).toEqual({
        lineNumber: 1,
        originalInput: validLLPIN,
        normalizedInput: validLLPIN,
        identifierType: "LLPIN",
        isValid: true,
        registrationVerification: "NOT_CHECKED",
        entityType: "LLP",
        listingStatus: null,
        state: null,
        incorporationYear: null,
        companyType: null,
        errors: [],
        warnings: [],
      });
    });
  });

  describe("Invalid results", () => {
    it("should avoid decoding invalid CIN metadata", () => {
      const { results } = processBatch(invalidCIN);

      expect(results[0]).toMatchObject({
        identifierType: "CIN",
        isValid: false,
        entityType: null,
        listingStatus: null,
        state: null,
        incorporationYear: null,
        companyType: null,
      });

      expect(results[0].errors[0].code).toBe("UNKNOWN_STATE");
    });

    it("should report an unknown identifier", () => {
      const { results } = processBatch("???");

      expect(results[0].identifierType).toBe("UNKNOWN");
      expect(results[0].isValid).toBe(false);

      expect(results[0].errors[0]).toMatchObject({
        code: "UNKNOWN_IDENTIFIER",
        field: "input",
        actual: "???",
      });
    });

    it("should handle multiple field errors in one row", () => {
      const { results } = processBatch("X12A45XX9999ZZZ12345X");

      expect(results[0].errors).toHaveLength(6);
      expect(results[0].isValid).toBe(false);
    });
  });

  describe("Warnings", () => {
    it("should warn when lowercase input is normalized", () => {
      const { results, summary } = processBatch("aaa-1234");

      expect(results[0].isValid).toBe(true);
      expect(results[0].warnings).toHaveLength(1);

      expect(results[0].warnings[0]).toMatchObject({
        code: "NORMALIZED_INPUT",
        field: "input",
        actual: "aaa-1234",
        expected: "AAA-1234",
      });

      expect(summary.warnings).toBe(1);
    });

    it("should preserve original input after normalization", () => {
      const input = "  aaa-1234  ";
      const { results } = processBatch(input);

      expect(results[0].originalInput).toBe(input);
      expect(results[0].normalizedInput).toBe("AAA-1234");
    });

    it("should not warn for already normalized input", () => {
      const { results, summary } = processBatch(validCIN);

      expect(results[0].warnings).toEqual([]);
      expect(summary.warnings).toBe(0);
    });

    it("should allow errors and warnings together", () => {
      const { results } = processBatch("abc_1234");

      expect(results[0].isValid).toBe(false);
      expect(results[0].warnings).toHaveLength(1);
      expect(results[0].errors).toHaveLength(1);
    });
  });

  describe("Duplicate handling", () => {
    it("should preserve duplicate identifiers", () => {
      const input = [validCIN, validCIN, validLLPIN, validLLPIN].join("\n");

      const { results, summary } = processBatch(input);

      expect(results).toHaveLength(4);
      expect(summary.valid).toBe(4);

      expect(results.map((row) => row.lineNumber)).toEqual([1, 2, 3, 4]);
    });

    it("should preserve duplicates after normalization", () => {
      const { results } = processBatch("AAA-1234\naaa-1234");

      expect(results).toHaveLength(2);

      expect(results[0].normalizedInput).toBe(results[1].normalizedInput);

      expect(results[0]).not.toBe(results[1]);
    });
  });

  describe("Line handling", () => {
    it("should ignore blank lines and preserve line numbers", () => {
      const input = `\n${validCIN}\n\n${validLLPIN}\n`;

      const { results } = processBatch(input);

      expect(results).toHaveLength(2);
      expect(results[0].lineNumber).toBe(2);
      expect(results[1].lineNumber).toBe(4);
    });

    it.each([
      ["Windows", "\r\n"],
      ["Unix", "\n"],
      ["Classic Mac", "\r"],
    ])("should support %s line endings", (_, separator) => {
      const input = [validCIN, validLLPIN].join(separator);

      const { results } = processBatch(input);

      expect(results).toHaveLength(2);
      expect(results[1].lineNumber).toBe(2);
    });
  });

  describe("Mixed input batches", () => {
    it("should calculate summary counts correctly", () => {
      const input = [
        validCIN,
        "aaa-1234",
        invalidCIN,
        "ABC1234",
        "???",
        validLLPIN,
      ].join("\n");

      const { results, summary, errors } = processBatch(input);

      expect(results).toHaveLength(6);

      expect(summary).toEqual({
        total: 6,
        valid: 3,
        invalid: 3,
        warnings: 1,
      });

      expect(errors).toEqual([]);
    });

    it("should preserve the original input order", () => {
      const identifiers = [validLLPIN, invalidCIN, validCIN, "???"];

      const { results } = processBatch(identifiers.join("\n"));

      expect(results.map((row) => row.originalInput)).toEqual(identifiers);
    });

    it("should continue processing after invalid rows", () => {
      const input = `???\n${validCIN}\nABC1234\n${validLLPIN}`;

      const { results } = processBatch(input);

      expect(results.map((row) => row.isValid)).toEqual([
        false,
        true,
        false,
        true,
      ]);
    });

    it("should never claim registration verification", () => {
      const input = `${validCIN}\n${validLLPIN}\n???`;

      const { results } = processBatch(input);

      for (const row of results) {
        expect(row.registrationVerification).toBe("NOT_CHECKED");
      }
    });
  });

  describe("Malformed input", () => {
    it.each([
      "ABC@1234",
      "ABC-12A4",
      "ABC 1234",
      "ABC1234",
      "12345678",
      "ABC-12😀4",
      "U12345MH2020PTC12345!",
      "<script>alert(1)</script>",
    ])("should safely reject %s", (input) => {
      const { results } = processBatch(input);

      expect(results).toHaveLength(1);
      expect(results[0].isValid).toBe(false);
      expect(results[0].errors.length).toBeGreaterThan(0);
    });

    it("should handle an excessively long identifier", () => {
      const input = "A".repeat(100000);

      const { results } = processBatch(input);

      expect(results).toHaveLength(1);
      expect(results[0].isValid).toBe(false);
    });
  });

  describe("Large batch processing", () => {
    it("should process 10,000 valid identifiers", () => {
      const input = Array.from({ length: 10000 }, (_, index) =>
        index % 2 === 0 ? validCIN : validLLPIN,
      ).join("\n");

      const { results, summary } = processBatch(input);

      expect(results).toHaveLength(10000);

      expect(summary).toEqual({
        total: 10000,
        valid: 10000,
        invalid: 0,
        warnings: 0,
      });

      expect(results[0].lineNumber).toBe(1);
      expect(results[9999].lineNumber).toBe(10000);
    }, 15000);

    it("should process 50,000 mixed identifiers", () => {
      const identifiers = [
        validCIN,
        validLLPIN,
        invalidCIN,
        "ABC1234",
        "aaa-1234",
      ];

      const input = Array.from(
        { length: 50000 },
        (_, index) => identifiers[index % identifiers.length],
      ).join("\n");

      const { results, summary } = processBatch(input);

      expect(results).toHaveLength(50000);

      expect(summary).toEqual({
        total: 50000,
        valid: 30000,
        invalid: 20000,
        warnings: 10000,
      });

      expect(results.at(-1).lineNumber).toBe(50000);

      expect(summary.valid + summary.invalid).toBe(summary.total);
    }, 20000);
  });
});
it.each([
  ["17110MH1973PLC019786", "CIN", "INVALID_LENGTH", "length", null],
  ["L1711MH1973PLC019786", "CIN", "INVALID_LENGTH", "length", null],
  ["123-foo", "UNKNOWN", "UNKNOWN_IDENTIFIER", "input", null],
  ["123-1234", "LLPIN", "INVALID_FORMAT", "prefix", { from: 1, to: 3 }],
  ["ABC1234", "LLPIN", "MISSING_SEPARATOR", "separator", { from: 4, to: 4 }],
  ["ABC-12A4", "LLPIN", "INVALID_FORMAT", "serialNumber", { from: 5, to: 8 }],
])(
  "reports the specific failure for %s",
  (input, identifierType, code, field, positions) => {
    expect(processBatch(input).results).toMatchObject([
      {
        identifierType,
        isValid: false,
        errors: [{ code, field, positions }],
      },
    ]);
  },
);
it("explains an invisible character in a shifted CIN", () => {
  const [row] = processBatch("L17\u200B110MH1973PLC019786").results;

  expect(row.identifierType).toBe("CIN");

  expect(formatIssue(row.errors[1])).toContain(
    "(character 4) contains unsupported character U+200B",
  );
});
it("preserves line numbers across mixed separators and empty lines", () => {
  const { results } = processBatch(
    "AAA-1234\r\n\u2028BBB-1234\u2029CCC-1234\rDDD-1234\nEEE-1234",
  );

  expect(results.map((row) => row.lineNumber)).toEqual([1, 3, 4, 5, 6]);

  expect(results.every((row) => row.isValid)).toBe(true);
});
