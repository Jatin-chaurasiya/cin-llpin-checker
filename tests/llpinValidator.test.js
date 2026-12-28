import { describe, it, expect } from "vitest";
import { validateLLPIN } from "../src/core/validators/llpinValidator.js";

describe("LLPIN Validator", () => {
  describe("Valid LLPINs", () => {
    it.each(["AAA-1234", "ABC-5678", "AAB-0001", "XYZ-9999", "ZZZ-0000"])(
      "should accept %s",
      (llpin) => {
        const result = validateLLPIN(llpin);

        expect(result.isValid).toBe(true);
        expect(result.errors).toEqual([]);
      },
    );

    it("should extract LLPIN segments correctly", () => {
      const result = validateLLPIN("ABC-0123");

      expect(result.parts).toEqual({
        prefix: "ABC",
        separator: "-",
        serialNumber: "0123",
      });
    });
  });

  describe("Length validation", () => {
    it.each(["", "ABC", "AB-1234", "ABC-123", "ABCD-1234", "ABC-12345"])(
      "should reject incorrect length: %s",
      (llpin) => {
        const result = validateLLPIN(llpin);

        expect(result.isValid).toBe(false);
        expect(result.errors[0].code).toBe("INVALID_LENGTH");
      },
    );
  });

  describe("Separator validation", () => {
    it("should identify a missing hyphen", () => {
      const result = validateLLPIN("ABC1234");

      expect(result.isValid).toBe(false);

      expect(result.errors[0]).toMatchObject({
        code: "MISSING_SEPARATOR",
        field: "separator",
        actual: "",
        expected: "a hyphen (-)",
        positions: {
          from: 4,
          to: 4,
        },
      });
    });

    it.each(["ABC_1234", "ABC/1234", "ABC 1234", "ABC.1234"])(
      "should reject invalid separators: %s",
      (llpin) => {
        const result = validateLLPIN(llpin);

        expect(result.isValid).toBe(false);

        expect(result.errors[0]).toMatchObject({
          code: "INVALID_FORMAT",
          field: "separator",
        });
      },
    );
  });

  describe("Prefix validation", () => {
    it.each(["12A-1234", "A1C-1234", "@BC-1234", "AB#-1234"])(
      "should reject invalid prefix: %s",
      (llpin) => {
        const result = validateLLPIN(llpin);

        expect(result.isValid).toBe(false);
        expect(result.errors[0].field).toBe("prefix");
      },
    );
  });

  describe("Serial number validation", () => {
    it.each(["ABC-12A4", "ABC-ABCD", "ABC-12@4", "ABC-1 34"])(
      "should reject invalid serial number: %s",
      (llpin) => {
        const result = validateLLPIN(llpin);

        expect(result.isValid).toBe(false);

        expect(result.errors[0]).toMatchObject({
          field: "serialNumber",
          expected: "4 digits",
          positions: {
            from: 5,
            to: 8,
          },
        });
      },
    );
  });

  describe("Multiple validation errors", () => {
    it("should detect three independent field errors", () => {
      const result = validateLLPIN("A1C_12X4");

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(3);

      expect(result.errors.map((error) => error.field)).toEqual([
        "prefix",
        "separator",
        "serialNumber",
      ]);
    });
  });
});
describe("Unicode character handling", () => {
  it("should count emoji as one character", () => {
    const result = validateLLPIN("ABC-12😀4");

    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);

    expect(result.errors[0]).toMatchObject({
      code: "UNSUPPORTED_CHARACTER",
      field: "serialNumber",
      actual: "😀",
      expected: "4 digits",
      positions: {
        from: 7,
        to: 7,
      },
    });
  });

  it.each([
    ["ABÉ-1234", "prefix", "É"],
    ["ABC–1234", "separator", "–"],
    ["ABC-12१4", "serialNumber", "१"],
    ["ABC-12\t4", "serialNumber", "\t"],
  ])(
    "should reject unsupported characters in %s",
    (input, field, character) => {
      const result = validateLLPIN(input);

      expect(result.isValid).toBe(false);

      expect(result.errors[0]).toMatchObject({
        code: "UNSUPPORTED_CHARACTER",
        field,
        actual: character,
      });
    },
  );

  it("should report multiple unsupported characters", () => {
    const result = validateLLPIN("A😀C-12😀4");

    expect(result.errors).toHaveLength(2);

    expect(result.errors.map((error) => error.positions.from)).toEqual([2, 7]);
  });

  it("should continue validating other fields", () => {
    const result = validateLLPIN("A😀C_12X4");

    expect(result.errors.map((error) => error.code)).toEqual([
      "UNSUPPORTED_CHARACTER",
      "INVALID_FORMAT",
      "INVALID_FORMAT",
    ]);
  });
});
it("counts an emoji once and reports characters beyond position eight", () => {
  const result = validateLLPIN("ABC-😀1234\u200B");

  expect(result.isValid).toBe(false);

  expect(result.errors).toMatchObject([
    {
      code: "INVALID_LENGTH",
      field: "length",
      actual: 10,
      positions: null,
    },
    {
      code: "UNSUPPORTED_CHARACTER",
      field: "input",
      actual: "😀",
      positions: { from: 5, to: 5 },
    },
    {
      code: "UNSUPPORTED_CHARACTER",
      field: "input",
      actual: "\u200B",
      positions: { from: 10, to: 10 },
    },
  ]);
});
