// Version A identifies the original three daily puzzles. Keep that generator
// available for existing links if the daily puzzle format changes.
const version = "A";
const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const radix = alphabet.length;
const offset = Math.floor(radix ** 4 / 2);

export function challengeCode(day: number): string {
  if (!Number.isInteger(day) || Math.abs(day) > offset) {
    throw new RangeError("Ngày nằm ngoài phạm vi mã thử thách");
  }
  let value = day + offset;
  let digits = "";
  let checksum = alphabet.indexOf(version);
  // Distinct weights modulo 31 detect any single mistyped character
  // and any swap of two distinct digits, including the check digit.
  for (let weight = 1; weight <= 4; weight++) {
    const digit = value % radix;
    digits = alphabet[digit] + digits;
    checksum += digit * weight;
    value = Math.floor(value / radix);
  }
  return version + digits.slice(0, 2) + "-" + digits.slice(2) + alphabet[checksum % radix];
}

export function parseChallengeCode(input: string): number | null {
  if (typeof input !== "string" || input.length > 32) return null;
  const groups = /^([a-zA-Z2-9]{3})[- ]?([a-zA-Z2-9]{3})$/.exec(input.trim());
  if (!groups) return null;
  const code = (groups[1] + groups[2]).toUpperCase();
  if (!code.startsWith(version)) return null;
  let value = 0;
  for (const char of code.slice(1, 5)) {
    const digit = alphabet.indexOf(char);
    if (digit < 0) return null;
    value = value * radix + digit;
  }
  const day = value - offset;
  return challengeCode(day).replace("-", "") === code ? day : null;
}
