/** Pure linear-barcode encoders for Barcode. Every encoder returns a binary
 *  module pattern ("1" bar, "0" space — quiet zone excluded), the guard-module
 *  mask (EAN/UPC retail guards only), human-readable text and the symbology's
 *  ISO quiet-zone width. No React, no DOM, no external dependency. */

export const BARCODE_FORMATS = ["code128", "code39", "ean13", "ean8", "upca"] as const;

export type BarcodeFormat = (typeof BARCODE_FORMATS)[number];

export interface BarcodeSymbol {
  /** Module pattern: "1" = bar, "0" = space, quiet zone excluded */
  pattern: string;
  /** Per-module guard flag — true inside EAN/UPC start / center / end guards (and bar spaces) */
  guards: readonly boolean[];
  /** Human-readable text (EAN/UPC include the synthesized/validated check digit) */
  text: string;
  /** ISO quiet zone in narrow modules (each side) */
  quietZone: number;
}

/** Code 128 symbol patterns (indices 0–106, stop = 106). */
const CODE128_BARS = [
  "11011001100",
  "11001101100",
  "11001100110",
  "10010011000",
  "10010001100",
  "10001001100",
  "10011001000",
  "10011000100",
  "10001100100",
  "11001001000",
  "11001000100",
  "11000100100",
  "10110011100",
  "10011011100",
  "10011001110",
  "10111001100",
  "10011101100",
  "10011100110",
  "11001110010",
  "11001011100",
  "11001001110",
  "11011100100",
  "11001110100",
  "11101101110",
  "11101001100",
  "11100101100",
  "11100100110",
  "11101100100",
  "11100110100",
  "11100110010",
  "11011011000",
  "11011000110",
  "11000110110",
  "10100011000",
  "10001011000",
  "10001000110",
  "10110001000",
  "10001101000",
  "10001100010",
  "11010001000",
  "11000101000",
  "11000100010",
  "10110111000",
  "10110001110",
  "10001101110",
  "10111011000",
  "10111000110",
  "10001110110",
  "11101110110",
  "11010001110",
  "11000101110",
  "11011101000",
  "11011100010",
  "11011101110",
  "11101011000",
  "11101000110",
  "11100010110",
  "11101101000",
  "11101100010",
  "11100011010",
  "11101111010",
  "11001000010",
  "11110001010",
  "10100110000",
  "10100001100",
  "10010110000",
  "10010000110",
  "10000101100",
  "10000100110",
  "10110010000",
  "10110000100",
  "10011010000",
  "10011000010",
  "10000110100",
  "10000110010",
  "11000010010",
  "11001010000",
  "11110111010",
  "11000010100",
  "10001111010",
  "10100111100",
  "10010111100",
  "10010011110",
  "10111100100",
  "10011110100",
  "10011110010",
  "11110100100",
  "11110010100",
  "11110010010",
  "11011011110",
  "11011110110",
  "11110110110",
  "10101111000",
  "10100011110",
  "10001011110",
  "10111101000",
  "10111100010",
  "11110101000",
  "11110100010",
  "10111011110",
  "10111101110",
  "11101011110",
  "11110101110",
  "11010000100",
  "11010010000",
  "11010011100",
  "1100011101011",
] as const;

const CODE128_START_A = 103;
const CODE128_START_B = 104;
const CODE128_START_C = 105;
const CODE128_STOP = 106;
const CODE128_SHIFT_CODE_B = 100;
const CODE128_SHIFT_CODE_A = 101;
const CODE128_SHIFT_CODE_C = 99;
const CODE128_MODULO = 103;

function isDigit(code: number): boolean {
  return code >= 48 && code <= 57;
}

function code128DigitRun(codes: readonly number[], start: number): number {
  let run = 0;
  while (start + run < codes.length && isDigit(codes[start + run]!)) run++;
  return run;
}

/** Code 128 with greedy auto sub-code selection: Code C for even digit runs of
 *  4+ (pair packing), Code A/B for control and extended ASCII, Code B default. */
function encodeCode128(value: string): BarcodeSymbol {
  if (value.length === 0) throw new Error("Barcode: Code 128 value must not be empty");
  const codes = Array.from(value, (ch) => ch.charCodeAt(0));
  if (codes.some((code) => code > 127)) {
    throw new Error("Barcode: Code 128 supports ASCII characters only");
  }

  const leadDigits = code128DigitRun(codes, 0);
  const leadEven = leadDigits - (leadDigits % 2);
  let set: "A" | "B" | "C";
  let startCode: number;
  if (leadEven >= 4) {
    set = "C";
    startCode = CODE128_START_C;
  } else if (codes[0]! < 32) {
    set = "A";
    startCode = CODE128_START_A;
  } else {
    set = "B";
    startCode = CODE128_START_B;
  }

  const data: number[] = [];
  let i = 0;
  while (i < codes.length) {
    if (set === "C") {
      if (i + 1 < codes.length && isDigit(codes[i]!) && isDigit(codes[i + 1]!)) {
        data.push((codes[i]! - 48) * 10 + (codes[i + 1]! - 48));
        i += 2;
        continue;
      }
      if (codes[i]! < 32) {
        data.push(CODE128_SHIFT_CODE_A);
        set = "A";
      } else {
        data.push(CODE128_SHIFT_CODE_B);
        set = "B";
      }
      continue;
    }
    const run = code128DigitRun(codes, i);
    if (run >= 4) {
      data.push(CODE128_SHIFT_CODE_C);
      set = "C";
      continue;
    }
    const code = codes[i]!;
    if (set === "B" && code < 32) {
      data.push(CODE128_SHIFT_CODE_A);
      set = "A";
      continue;
    }
    if (set === "A" && code >= 96) {
      data.push(CODE128_SHIFT_CODE_B);
      set = "B";
      continue;
    }
    data.push(set === "A" ? (code < 32 ? code + 64 : code - 32) : code - 32);
    i++;
  }

  let checksum = startCode;
  for (let pos = 0; pos < data.length; pos++) checksum += data[pos]! * (pos + 1);
  const checkCode = checksum % CODE128_MODULO;
  const pattern = [startCode, ...data, checkCode, CODE128_STOP].map((symbol) => CODE128_BARS[symbol] ?? "").join("");
  return {
    pattern,
    guards: Array.from({ length: pattern.length }, () => false),
    text: value.replace(/[^\x20-\x7e]/g, ""),
    quietZone: 10,
  };
}

/** Code 39: 9 elements (5 bars / 4 spaces) per character, 3 wide at 3 modules,
 *  narrow at 1 module — 15 modules per character with a 1-module inter-character gap. */
const CODE39_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%";
const CODE39_PATTERNS = [
  "101000111011101",
  "111010001010111",
  "101110001010111",
  "111011100010101",
  "101000111010111",
  "111010001110101",
  "101110001110101",
  "101000101110111",
  "111010001011101",
  "101110001011101",
  "111010100010111",
  "101110100010111",
  "111011101000101",
  "101011100010111",
  "111010111000101",
  "101110111000101",
  "101010001110111",
  "111010100011101",
  "101110100011101",
  "101011100011101",
  "111010101000111",
  "101110101000111",
  "111011101010001",
  "101011101000111",
  "111010111010001",
  "101110111010001",
  "101010111000111",
  "111010101110001",
  "101110101110001",
  "101011101110001",
  "111000101010111",
  "100011101010111",
  "111000111010101",
  "100010111010111",
  "111000101110101",
  "100011101110101",
  "100010101110111",
  "111000101011101",
  "100011101011101",
  "100010001000101",
  "100010001010001",
  "100010100010001",
  "101000100010001",
] as const;
const CODE39_STAR = "100010111011101";

function encodeCode39(value: string): BarcodeSymbol {
  const text = value.toUpperCase();
  if (text.length === 0) throw new Error("Barcode: Code 39 value must not be empty");
  const patterns: string[] = [];
  for (const ch of text) {
    const index = CODE39_ALPHABET.indexOf(ch);
    if (index === -1) throw new Error(`Barcode: Code 39 cannot encode "${ch}"`);
    patterns.push(CODE39_PATTERNS[index]!);
  }
  let pattern = CODE39_STAR;
  for (const p of patterns) pattern += `0${p}`;
  pattern += `0${CODE39_STAR}`;
  return {
    pattern,
    guards: Array.from({ length: pattern.length }, () => false),
    text,
    quietZone: 10,
  };
}

const EAN_L = [
  "0001101",
  "0011001",
  "0010011",
  "0111101",
  "0100011",
  "0110001",
  "0101111",
  "0111011",
  "0110111",
  "0001011",
] as const;
const EAN_G = [
  "0100111",
  "0110011",
  "0011011",
  "0100001",
  "0011101",
  "0111001",
  "0000101",
  "0010001",
  "0001001",
  "0010111",
] as const;
const EAN_R = [
  "1110010",
  "1100110",
  "1101100",
  "1000010",
  "1011100",
  "1001110",
  "1010000",
  "1000100",
  "1001000",
  "1110100",
] as const;
/** Left-half L/G parity for the leading EAN-13 digit (0–9). */
const EAN13_PARITY = [
  "LLLLLL",
  "LLGLGG",
  "LLGGLG",
  "LLGGGL",
  "LGLLGG",
  "LGGLLG",
  "LGGGLL",
  "LGLGLG",
  "LGLGGL",
  "LGGLGL",
] as const;

function retailCheckDigit(payload: string): number {
  let sum = 0;
  let weight = 3;
  for (let i = payload.length - 1; i >= 0; i--) {
    sum += (payload.charCodeAt(i) - 48) * weight;
    weight = 4 - weight;
  }
  return (10 - (sum % 10)) % 10;
}

function normalizeRetailDigits(value: string, length: number, name: string): string {
  if (!/^\d+$/.test(value)) throw new Error(`Barcode: ${name} accepts digits only`);
  if (value.length === length - 1) return value + String(retailCheckDigit(value));
  if (value.length !== length) throw new Error(`Barcode: ${name} expects ${length - 1} or ${length} digits`);
  const expected = retailCheckDigit(value.slice(0, -1));
  if (Number(value[length - 1]) !== expected) {
    throw new Error(`Barcode: ${name} check digit should be ${expected}`);
  }
  return value;
}

function guardMask(length: number, ranges: readonly (readonly [number, number])[]): boolean[] {
  const guards = Array.from({ length }, () => false);
  for (const [start, end] of ranges) {
    for (let i = start; i < end; i++) guards[i] = true;
  }
  return guards;
}

function encodeEan13(value: string): BarcodeSymbol {
  const digits = normalizeRetailDigits(value, 13, "EAN-13");
  const parity = EAN13_PARITY[Number(digits[0])]!;
  let pattern = "101";
  for (let i = 0; i < 6; i++) {
    const digit = Number(digits[i + 1]);
    pattern += parity[i] === "G" ? EAN_G[digit]! : EAN_L[digit]!;
  }
  pattern += "01010";
  for (let i = 7; i < 13; i++) pattern += EAN_R[Number(digits[i])]!;
  pattern += "101";
  return {
    pattern,
    guards: guardMask(pattern.length, [
      [0, 3],
      [45, 50],
      [92, 95],
    ]),
    text: digits,
    quietZone: 11,
  };
}

function encodeEan8(value: string): BarcodeSymbol {
  const digits = normalizeRetailDigits(value, 8, "EAN-8");
  let pattern = "101";
  for (let i = 0; i < 4; i++) pattern += EAN_L[Number(digits[i])]!;
  pattern += "01010";
  for (let i = 4; i < 8; i++) pattern += EAN_R[Number(digits[i])]!;
  pattern += "101";
  return {
    pattern,
    guards: guardMask(pattern.length, [
      [0, 3],
      [31, 36],
      [64, 67],
    ]),
    text: digits,
    quietZone: 7,
  };
}

function encodeUpca(value: string): BarcodeSymbol {
  const digits = normalizeRetailDigits(value, 12, "UPC-A");
  let pattern = "101";
  for (let i = 0; i < 6; i++) pattern += EAN_L[Number(digits[i])]!;
  pattern += "01010";
  for (let i = 6; i < 12; i++) pattern += EAN_R[Number(digits[i])]!;
  pattern += "101";
  return {
    pattern,
    guards: guardMask(pattern.length, [
      [0, 3],
      [45, 50],
      [92, 95],
    ]),
    text: digits,
    quietZone: 9,
  };
}

/** Encode a payload into a linear barcode symbol. Invalid payloads throw. */
export function encodeBarcode(format: BarcodeFormat, value: string): BarcodeSymbol {
  switch (format) {
    case "code128":
      return encodeCode128(value);
    case "code39":
      return encodeCode39(value);
    case "ean13":
      return encodeEan13(value);
    case "ean8":
      return encodeEan8(value);
    case "upca":
      return encodeUpca(value);
  }
}
