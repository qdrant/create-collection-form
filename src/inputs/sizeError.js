/**
 * What is wrong with a size entered in an element that has a `max`, or null.
 * An empty size is not an error here: `required` covers it.
 */
export const sizeError = (value, max) => {
  if (max === undefined || value === undefined || value === "") {
    return null;
  }
  if (!Number.isInteger(value)) {
    return "Size must be a whole number";
  }
  if (value < 1 || value > max) {
    return `Size must be 1 to ${max}`;
  }
  return null;
};
