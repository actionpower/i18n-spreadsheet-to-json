import { numberToAlphabet } from "./utils.mjs";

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
