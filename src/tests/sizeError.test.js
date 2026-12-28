import { expect, test } from "vitest";
import { sizeError } from "../inputs/sizeError.js";

test.each([
  [undefined, null],
  ["", null],
  [1, null],
  [2560, null],
  [65536, null],
  [0, "Size must be 1 to 65536"],
  [99999, "Size must be 1 to 65536"],
  ["12a", "Size must be a whole number"],
  ["1.5", "Size must be a whole number"],
])("the error of the size %j is %j", (value, error) => {
  expect(sizeError(value, 65536)).toBe(error);
});

test("an element without a max accepts any value", () => {
  expect(sizeError("Cosine", undefined)).toBeNull();
});
