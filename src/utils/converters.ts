/**
 * Core mathematical conversion & validation engine for the Digital Code Lab.
 * Uses BigInt for arbitrary-precision integer base conversions and exact lookup
 * tables for decimal, weighted, error-detecting, and logic codes.
 */

export type FieldId =
  | 'decimal'
  | 'binary'
  | 'octal'
  | 'hex'
  | 'bcd8421'
  | 'excess3'
  | 'aiken2421'
  | 'code8421neg'
  | 'twoOfFive'
  | 'biquinary'
  | 'gray'
  | 'onesComp'
  | 'twosComp';

export type BitWidth = 8 | 16;

export type ValidationErrorCode =
  | 'INVALID_DECIMAL'
  | 'INVALID_BINARY'
  | 'INVALID_OCTAL'
  | 'INVALID_HEX'
  | 'INVALID_BCD_GROUP'
  | 'INVALID_EXCESS3_GROUP'
  | 'INVALID_AIKEN_GROUP'
  | 'INVALID_8421NEG_GROUP'
  | 'INVALID_2OF5_CHARS'
  | 'INVALID_2OF5_LEN'
  | 'INVALID_2OF5_WEIGHT'
  | 'INVALID_2OF5_TABLE'
  | 'INVALID_BIQUINARY_LEN'
  | 'INVALID_BIQUINARY_PATTERN'
  | 'INVALID_GRAY'
  | 'INVALID_COMPLEMENT_CHARS'
  | 'INVALID_COMPLEMENT_LEN'
  | 'NUMBER_TOO_LARGE';

export interface ParseResult {
  ok: boolean;
  value: bigint | null;
  errorCode?: ValidationErrorCode;
  errorDetail?: string;
}

// Lookup tables mapping decimal digits 0–9 to exact bit patterns
export const CODE_TABLES = {
  bcd8421: [
    '0000', '0001', '0010', '0011', '0100',
    '0101', '0110', '0111', '1000', '1001',
  ],
  excess3: [
    '0011', '0100', '0101', '0110', '0111',
    '1000', '1001', '1010', '1011', '1100',
  ],
  // Self-complementing Aiken (2-4-2-1) code
  aiken2421: [
    '0000', '0001', '0010', '0011', '0100',
    '1011', '1100', '1101', '1110', '1111',
  ],
  // Self-complementing 8-4-(-2)-(-1) weighted code
  code8421neg: [
    '0000', '0111', '0110', '0101', '0100',
    '1011', '1010', '1001', '1000', '1111',
  ],
  // Weighted 2-out-of-5 code (7-4-2-1-0): exactly two 1s and three 0s
  twoOfFive: [
    '11000', '00011', '00101', '00110', '01001',
    '01010', '01100', '10001', '10010', '10100',
  ],
  // 7-bit Biquinary code (50-43210)
  biquinary: [
    '0100001', '0100010', '0100100', '0101000', '0110000',
    '1000001', '1000010', '1000100', '1001000', '1010000',
  ],
} as const;

// Maximum safe magnitude for instant UI computation (128-bit unsigned max)
const MAX_MAGNITUDE = (1n << 128n) - 1n;

// Reverse lookup maps for fast O(1) decoding
function buildReverseMap(table: readonly string[]): Record<string, string> {
  const map: Record<string, string> = {};
  table.forEach((pattern, digit) => {
    map[pattern] = String(digit);
  });
  return map;
}

const REVERSE_TABLES = {
  bcd8421: buildReverseMap(CODE_TABLES.bcd8421),
  excess3: buildReverseMap(CODE_TABLES.excess3),
  aiken2421: buildReverseMap(CODE_TABLES.aiken2421),
  code8421neg: buildReverseMap(CODE_TABLES.code8421neg),
  twoOfFive: buildReverseMap(CODE_TABLES.twoOfFive),
  biquinary: buildReverseMap(CODE_TABLES.biquinary),
};

// Format binary string into 4-bit nibbles from the right (LSB aligned)
export function formatNibbles(bin: string, padToMultipleOf4 = false): string {
  if (!bin) return '';
  let clean = bin.replace(/\s+/g, '');
  if (padToMultipleOf4 && clean.length % 4 !== 0) {
    clean = clean.padStart(Math.ceil(clean.length / 4) * 4, '0');
  }
  const chunks: string[] = [];
  for (let i = clean.length; i > 0; i -= 4) {
    chunks.unshift(clean.slice(Math.max(0, i - 4), i));
  }
  return chunks.join(' ');
}

// Parse base string safely into BigInt
export function parseBase(raw: string, base: 2 | 8 | 10 | 16): ParseResult {
  const cleaned = raw.replace(/[\s_]+/g, '').toUpperCase();
  if (!cleaned) return { ok: true, value: null };

  const regexMap: Record<number, { valid: RegExp; bad: RegExp; err: ValidationErrorCode }> = {
    10: { valid: /^[0-9]+$/, bad: /[^0-9]/, err: 'INVALID_DECIMAL' },
    2: { valid: /^[01]+$/, bad: /[^01]/, err: 'INVALID_BINARY' },
    8: { valid: /^[0-7]+$/, bad: /[^0-7]/, err: 'INVALID_OCTAL' },
    16: { valid: /^[0-9A-F]+$/, bad: /[^0-9A-F]/, err: 'INVALID_HEX' },
  };

  const rule = regexMap[base];
  if (!rule.valid.test(cleaned)) {
    const match = cleaned.match(rule.bad);
    return { ok: false, value: null, errorCode: rule.err, errorDetail: match?.[0] ?? cleaned };
  }

  try {
    let val: bigint;
    if (base === 10) val = BigInt(cleaned);
    else if (base === 2) val = BigInt('0b' + cleaned);
    else if (base === 8) val = BigInt('0o' + cleaned);
    else val = BigInt('0x' + cleaned);

    if (val > MAX_MAGNITUDE) {
      return { ok: false, value: null, errorCode: 'NUMBER_TOO_LARGE' };
    }
    return { ok: true, value: val };
  } catch {
    return { ok: false, value: null, errorCode: rule.err, errorDetail: cleaned };
  }
}

// Encode a decimal integer string digit-by-digit using a lookup table
export function encodeDigitCode(
  value: bigint | null,
  table: readonly string[]
): string {
  if (value === null) return '';
  return value
    .toString(10)
    .split('')
    .map((ch) => table[Number(ch)])
    .join(' ');
}

// Generic helper to split whitespace-separated or contiguous fixed-width bit groups
function splitBitGroups(raw: string, groupWidth: number): { groups: string[]; hasInvalidChars: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) return { groups: [], hasInvalidChars: null };

  const badChar = trimmed.replace(/\s+/g, '').match(/[^01]/);
  if (badChar) return { groups: [], hasInvalidChars: badChar[0] };

  if (/\s+/.test(trimmed)) {
    return { groups: trimmed.split(/\s+/).filter(Boolean), hasInvalidChars: null };
  }

  const groups: string[] = [];
  for (let i = 0; i < trimmed.length; i += groupWidth) {
    groups.push(trimmed.slice(i, i + groupWidth));
  }
  return { groups, hasInvalidChars: null };
}

// Decode digit-wise binary code tables with detailed validation
export function parseDigitCode(
  raw: string,
  kind: keyof typeof CODE_TABLES
): ParseResult {
  const width = kind === 'twoOfFive' ? 5 : kind === 'biquinary' ? 7 : 4;
  const { groups, hasInvalidChars } = splitBitGroups(raw, width);

  if (!raw.trim()) return { ok: true, value: null };

  if (hasInvalidChars) {
    if (kind === 'twoOfFive') {
      return { ok: false, value: null, errorCode: 'INVALID_2OF5_CHARS', errorDetail: hasInvalidChars };
    }
    return { ok: false, value: null, errorCode: 'INVALID_BINARY', errorDetail: hasInvalidChars };
  }

  const reverseMap = REVERSE_TABLES[kind];
  let decimalStr = '';

  for (const group of groups) {
    if (group.length !== width) {
      if (kind === 'twoOfFive') {
        return { ok: false, value: null, errorCode: 'INVALID_2OF5_LEN', errorDetail: group };
      }
      if (kind === 'biquinary') {
        return { ok: false, value: null, errorCode: 'INVALID_BIQUINARY_LEN', errorDetail: group };
      }
      const errMap = {
        bcd8421: 'INVALID_BCD_GROUP',
        excess3: 'INVALID_EXCESS3_GROUP',
        aiken2421: 'INVALID_AIKEN_GROUP',
        code8421neg: 'INVALID_8421NEG_GROUP',
      } as const;
      return { ok: false, value: null, errorCode: errMap[kind], errorDetail: group };
    }

    if (kind === 'twoOfFive') {
      const onesCount = (group.match(/1/g) || []).length;
      if (onesCount !== 2) {
        return { ok: false, value: null, errorCode: 'INVALID_2OF5_WEIGHT', errorDetail: `${group} (${onesCount}×1)` };
      }
      if (!(group in reverseMap)) {
        return { ok: false, value: null, errorCode: 'INVALID_2OF5_TABLE', errorDetail: group };
      }
    } else if (kind === 'biquinary') {
      if (!(group in reverseMap)) {
        return { ok: false, value: null, errorCode: 'INVALID_BIQUINARY_PATTERN', errorDetail: group };
      }
    } else if (!(group in reverseMap)) {
      const errMap = {
        bcd8421: 'INVALID_BCD_GROUP',
        excess3: 'INVALID_EXCESS3_GROUP',
        aiken2421: 'INVALID_AIKEN_GROUP',
        code8421neg: 'INVALID_8421NEG_GROUP',
      } as const;
      return { ok: false, value: null, errorCode: errMap[kind], errorDetail: group };
    }

    decimalStr += reverseMap[group];
  }

  const val = BigInt(decimalStr || '0');
  if (val > MAX_MAGNITUDE) {
    return { ok: false, value: null, errorCode: 'NUMBER_TOO_LARGE' };
  }
  return { ok: true, value: val };
}

// Reflected Binary Gray Code conversions (BigInt exact)
export function binaryToGray(n: bigint): bigint {
  return n ^ (n >> 1n);
}

export function grayToBinary(g: bigint): bigint {
  let result = g;
  let mask = g >> 1n;
  while (mask > 0n) {
    result ^= mask;
    mask >>= 1n;
  }
  return result;
}

export function parseGray(raw: string): ParseResult {
  const cleaned = raw.replace(/[\s_]+/g, '');
  if (!cleaned) return { ok: true, value: null };
  if (!/^[01]+$/.test(cleaned)) {
    const match = cleaned.match(/[^01]/);
    return { ok: false, value: null, errorCode: 'INVALID_GRAY', errorDetail: match?.[0] ?? cleaned };
  }
  const grayVal = BigInt('0b' + cleaned);
  if (grayVal > MAX_MAGNITUDE) {
    return { ok: false, value: null, errorCode: 'NUMBER_TOO_LARGE' };
  }
  return { ok: true, value: grayToBinary(grayVal) };
}

// 1's and 2's complement helpers for fixed bit width (8-bit or 16-bit)
export function computeComplements(value: bigint | null, width: BitWidth) {
  if (value === null) {
    return {
      fits: true,
      paddedBinary: '',
      onesComp: '',
      twosComp: '',
      signedTwosValue: null as bigint | null,
      signedOnesValue: null as bigint | null,
    };
  }

  const mod = 1n << BigInt(width);
  const maxUnsigned = mod - 1n;
  const fits = value >= 0n && value <= maxUnsigned;

  if (!fits) {
    return {
      fits: false,
      paddedBinary: '',
      onesComp: '',
      twosComp: '',
      signedTwosValue: null,
      signedOnesValue: null,
    };
  }

  const paddedBinary = value.toString(2).padStart(width, '0');
  const onesVal = (~value) & maxUnsigned;
  const twosVal = (onesVal + 1n) & maxUnsigned;
  const msb = 1n << BigInt(width - 1);

  // Interpret the original register value as a signed number if MSB is 1
  const signedTwosValue = value >= msb ? value - mod : value;
  const signedOnesValue = value >= msb ? -(maxUnsigned - value) : value;

  return {
    fits: true,
    paddedBinary,
    onesComp: onesVal.toString(2).padStart(width, '0'),
    twosComp: twosVal.toString(2).padStart(width, '0'),
    signedTwosValue,
    signedOnesValue,
  };
}

export function parseComplement(raw: string, width: BitWidth, mode: 'ones' | 'twos'): ParseResult {
  const cleaned = raw.replace(/[\s_]+/g, '');
  if (!cleaned) return { ok: true, value: null };
  if (!/^[01]+$/.test(cleaned)) {
    const match = cleaned.match(/[^01]/);
    return { ok: false, value: null, errorCode: 'INVALID_COMPLEMENT_CHARS', errorDetail: match?.[0] ?? cleaned };
  }
  if (cleaned.length > width) {
    return { ok: false, value: null, errorCode: 'INVALID_COMPLEMENT_LEN', errorDetail: String(width) };
  }

  const mod = 1n << BigInt(width);
  const maxUnsigned = mod - 1n;
  const compVal = BigInt('0b' + cleaned.padStart(width, '0'));
  const original = mode === 'ones' ? (~compVal) & maxUnsigned : (mod - compVal) & maxUnsigned;
  return { ok: true, value: original };
}

// Even and Odd Parity Bit calculation from binary representation
export function computeParity(value: bigint | null) {
  if (value === null) {
    return {
      onesCount: 0,
      isEven: true,
      evenParityBit: '',
      oddParityBit: '',
      evenFrame: '',
      oddFrame: '',
    };
  }
  const bin = value.toString(2);
  let onesCount = 0;
  for (const ch of bin) {
    if (ch === '1') onesCount++;
  }
  const isEven = onesCount % 2 === 0;
  const evenParityBit = isEven ? '0' : '1';
  const oddParityBit = isEven ? '1' : '0';
  return {
    onesCount,
    isEven,
    evenParityBit,
    oddParityBit,
    evenFrame: `${bin} ${evenParityBit}`,
    oddFrame: `${bin} ${oddParityBit}`,
  };
}

// ASCII control character names (0..31 and 127)
const ASCII_CONTROL_NAMES: Record<number, string> = {
  0: 'NUL (Null)',
  1: 'SOH (Start of Heading)',
  2: 'STX (Start of Text)',
  3: 'ETX (End of Text)',
  4: 'EOT (End of Transmission)',
  5: 'ENQ (Enquiry)',
  6: 'ACK (Acknowledge)',
  7: 'BEL (Bell)',
  8: 'BS (Backspace)',
  9: 'HT (Horizontal Tab)',
  10: 'LF (Line Feed)',
  11: 'VT (Vertical Tab)',
  12: 'FF (Form Feed)',
  13: 'CR (Carriage Return)',
  14: 'SO (Shift Out)',
  15: 'SI (Shift In)',
  16: 'DLE (Data Link Escape)',
  17: 'DC1 (Device Control 1)',
  18: 'DC2 (Device Control 2)',
  19: 'DC3 (Device Control 3)',
  20: 'DC4 (Device Control 4)',
  21: 'NAK (Negative Ack)',
  22: 'SYN (Synchronous Idle)',
  23: 'ETB (End of Trans. Block)',
  24: 'CAN (Cancel)',
  25: 'EM (End of Medium)',
  26: 'SUB (Substitute)',
  27: 'ESC (Escape)',
  28: 'FS (File Separator)',
  29: 'GS (Group Separator)',
  30: 'RS (Record Separator)',
  31: 'US (Unit Separator)',
  32: 'SPACE (Space)',
  127: 'DEL (Delete)',
};

export interface AsciiInfo {
  inRange: boolean;
  printable: boolean;
  display: string;
  description: string;
}

export function getAsciiInfo(value: bigint | null): AsciiInfo | null {
  if (value === null) return null;
  if (value < 0n || value > 127n) {
    return { inRange: false, printable: false, display: '—', description: '' };
  }
  const code = Number(value);
  if (code === 32) {
    return { inRange: true, printable: true, display: '␣', description: ASCII_CONTROL_NAMES[32] };
  }
  if (code >= 33 && code <= 126) {
    return { inRange: true, printable: true, display: String.fromCharCode(code), description: `ASCII ${code}` };
  }
  const ctrlName = ASCII_CONTROL_NAMES[code] || `CTRL ${code}`;
  return { inRange: true, printable: false, display: ctrlName.split(' ')[0], description: ctrlName };
}

// UTF-8 safe Text ↔ Bytes & Base64 encoder/decoder
export function encodeText(text: string) {
  if (!text) {
    return {
      bytes: [] as number[],
      binary: '',
      hex: '',
      decimal: '',
      base64: '',
    };
  }
  const encoder = new TextEncoder();
  const bytes = Array.from(encoder.encode(text));
  const binary = bytes.map((b) => b.toString(2).padStart(8, '0')).join(' ');
  const hex = bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
  const decimal = bytes.map((b) => String(b)).join(' ');

  let binaryStr = '';
  for (const b of bytes) binaryStr += String.fromCharCode(b);
  const base64 = btoa(binaryStr);

  return { bytes, binary, hex, decimal, base64 };
}

export function decodeBase64ToText(b64: string): string | null {
  try {
    const cleaned = b64.trim();
    if (!cleaned) return '';
    const binaryStr = atob(cleaned);
    const bytes = Uint8Array.from(binaryStr, (ch) => ch.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  } catch {
    return null;
  }
}

// Step-by-step visualization data structures
export interface DivisionStep {
  dividend: string;
  divisor: number;
  quotient: string;
  remainder: string;
  remainderDigit: string;
}

export function getDivisionSteps(value: bigint, base: 2 | 8 | 16): DivisionStep[] {
  const b = BigInt(base);
  if (value === 0n) {
    return [{ dividend: '0', divisor: base, quotient: '0', remainder: '0', remainderDigit: '0' }];
  }
  const steps: DivisionStep[] = [];
  let current = value;
  const maxSteps = 64;
  while (current > 0n && steps.length < maxSteps) {
    const quotient = current / b;
    const remainder = current % b;
    steps.push({
      dividend: current.toString(10),
      divisor: base,
      quotient: quotient.toString(10),
      remainder: remainder.toString(10),
      remainderDigit: remainder.toString(16).toUpperCase(),
    });
    current = quotient;
  }
  return steps;
}

export interface WeightTerm {
  bit: '0' | '1';
  power: number;
  weight: string;
  contribution: string;
}

export function getBinaryWeightTerms(value: bigint): WeightTerm[] {
  const bin = value.toString(2);
  const terms: WeightTerm[] = [];
  for (let i = 0; i < bin.length; i++) {
    const bit = bin[i] as '0' | '1';
    const power = bin.length - 1 - i;
    const weight = 1n << BigInt(power);
    terms.push({
      bit,
      power,
      weight: weight.toString(10),
      contribution: bit === '1' ? weight.toString(10) : '0',
    });
  }
  return terms;
}

export interface GrayXorStep {
  index: number;
  formula: string;
  leftBit: string;
  rightBit: string | null;
  resultBit: string;
}

export function getGrayXorSteps(value: bigint): GrayXorStep[] {
  const bin = value.toString(2);
  const steps: GrayXorStep[] = [];
  for (let i = 0; i < bin.length; i++) {
    if (i === 0) {
      steps.push({
        index: 0,
        formula: `G₀ = B₀`,
        leftBit: bin[0],
        rightBit: null,
        resultBit: bin[0],
      });
    } else {
      const a = Number(bin[i - 1]);
      const b = Number(bin[i]);
      const res = a ^ b;
      steps.push({
        index: i,
        formula: `G${toSubscript(i)} = B${toSubscript(i - 1)} ⊕ B${toSubscript(i)}`,
        leftBit: String(a),
        rightBit: String(b),
        resultBit: String(res),
      });
    }
  }
  return steps;
}

function toSubscript(n: number): string {
  const subs = '₀₁₂₃₄₅₆₇₈₉';
  return String(n)
    .split('')
    .map((d) => subs[Number(d)] ?? d)
    .join('');
}

// Compute all display values from a single BigInt source
export interface AllConvertedValues {
  decimal: string;
  binaryRaw: string;
  binaryNibbles: string;
  octal: string;
  hex: string;
  bcd8421: string;
  excess3: string;
  aiken2421: string;
  code8421neg: string;
  twoOfFive: string;
  biquinary: string;
  gray: string;
  grayNibbles: string;
  complements: ReturnType<typeof computeComplements>;
  parity: ReturnType<typeof computeParity>;
  ascii: AsciiInfo | null;
}

export function computeAllValues(value: bigint | null, bitWidth: BitWidth): AllConvertedValues {
  if (value === null) {
    return {
      decimal: '',
      binaryRaw: '',
      binaryNibbles: '',
      octal: '',
      hex: '',
      bcd8421: '',
      excess3: '',
      aiken2421: '',
      code8421neg: '',
      twoOfFive: '',
      biquinary: '',
      gray: '',
      grayNibbles: '',
      complements: computeComplements(null, bitWidth),
      parity: computeParity(null),
      ascii: null,
    };
  }

  const bin = value.toString(2);
  const gray = binaryToGray(value).toString(2).padStart(bin.length, '0');

  return {
    decimal: value.toString(10),
    binaryRaw: bin,
    binaryNibbles: formatNibbles(bin, true),
    octal: value.toString(8),
    hex: value.toString(16).toUpperCase(),
    bcd8421: encodeDigitCode(value, CODE_TABLES.bcd8421),
    excess3: encodeDigitCode(value, CODE_TABLES.excess3),
    aiken2421: encodeDigitCode(value, CODE_TABLES.aiken2421),
    code8421neg: encodeDigitCode(value, CODE_TABLES.code8421neg),
    twoOfFive: encodeDigitCode(value, CODE_TABLES.twoOfFive),
    biquinary: encodeDigitCode(value, CODE_TABLES.biquinary),
    gray,
    grayNibbles: formatNibbles(gray, true),
    complements: computeComplements(value, bitWidth),
    parity: computeParity(value),
    ascii: getAsciiInfo(value),
  };
}

// Reference Cheat Sheet Rows (0..15)
export interface CheatSheetRow {
  dec: number;
  bin: string;
  oct: string;
  hex: string;
  gray: string;
  bcd8421: string;
  excess3: string;
  aiken2421: string;
  code8421neg: string;
  twoOfFive: string;
  biquinary: string;
  ascii: string;
}

export function buildCheatSheetRows(): CheatSheetRow[] {
  const rows: CheatSheetRow[] = [];
  for (let i = 0; i <= 15; i++) {
    const big = BigInt(i);
    const ascii = getAsciiInfo(big);
    rows.push({
      dec: i,
      bin: i.toString(2).padStart(4, '0'),
      oct: i.toString(8),
      hex: i.toString(16).toUpperCase(),
      gray: binaryToGray(big).toString(2).padStart(4, '0'),
      bcd8421: encodeDigitCode(big, CODE_TABLES.bcd8421),
      excess3: encodeDigitCode(big, CODE_TABLES.excess3),
      aiken2421: encodeDigitCode(big, CODE_TABLES.aiken2421),
      code8421neg: encodeDigitCode(big, CODE_TABLES.code8421neg),
      twoOfFive: encodeDigitCode(big, CODE_TABLES.twoOfFive),
      biquinary: encodeDigitCode(big, CODE_TABLES.biquinary),
      ascii: ascii?.display ?? '—',
    });
  }
  return rows;
}
