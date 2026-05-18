import { describe, test, expect } from "vitest";

import { numberToAlphabet, quoteSheetName } from "./utils.mjs";

describe("numberToAlphabet", () => {
  test("single-letter columns (1-26)", () => {
    expect(numberToAlphabet(1)).toBe("A");
    expect(numberToAlphabet(2)).toBe("B");
    expect(numberToAlphabet(26)).toBe("Z");
  });

  test("two-letter columns (27-702)", () => {
    expect(numberToAlphabet(27)).toBe("AA");
    expect(numberToAlphabet(28)).toBe("AB");
    expect(numberToAlphabet(52)).toBe("AZ");
    expect(numberToAlphabet(53)).toBe("BA");
    expect(numberToAlphabet(702)).toBe("ZZ");
  });

  test("three-letter columns (703+)", () => {
    expect(numberToAlphabet(703)).toBe("AAA");
    expect(numberToAlphabet(704)).toBe("AAB");
  });
});

describe("quoteSheetName", () => {
  test("alphanumeric and underscore names are not quoted", () => {
    expect(quoteSheetName("Hello")).toBe("Hello");
    expect(quoteSheetName("page_2024")).toBe("page_2024");
    expect(quoteSheetName("ABC123")).toBe("ABC123");
  });

  test("names with spaces are wrapped in single quotes", () => {
    expect(quoteSheetName("My Sheet")).toBe("'My Sheet'");
  });

  test("names with ampersand are wrapped (would otherwise break URL parsing)", () => {
    expect(quoteSheetName("Q1 & Q2")).toBe("'Q1 & Q2'");
  });

  test("non-ASCII names (e.g. Korean) are wrapped", () => {
    expect(quoteSheetName("한국어")).toBe("'한국어'");
  });

  test("inner single quotes are escaped by doubling", () => {
    expect(quoteSheetName("John's Sheet")).toBe("'John''s Sheet'");
  });
});
