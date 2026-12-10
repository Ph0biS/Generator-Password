export function isValidLength(length: number): boolean {
  return length >= 8 && length <= 128 && Number.isInteger(length);
}
export function isValidCount(count: number): boolean {
  return count >= 1 && count <= 250 && Number.isInteger(count);
}
export function isValidSelection(
  lowercase: boolean,
  uppercase: boolean,
  digits: boolean,
  specialChars: boolean,
) {
    return lowercase||uppercase||digits||specialChars;
}
