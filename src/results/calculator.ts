// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Client-side calculator answer for the "calculator" server plugin: when the
 * query is a plain arithmetic expression, evaluate it and append an answer.
 * Evaluated by a pure recursive-descent parser — NEVER `Function`/`eval` —
 * so it runs cleanly under strict Content-Security-Policy (no `unsafe-eval`)
 * and rejects arbitrary JS identifiers by grammar, not string filtering alone.
 */

export interface CalculationAnswer {
  expr: string;
  value: number;
}

type Token =
  | { type: "num"; value: number }
  | { type: "op"; value: "+" | "-" | "*" | "/" | "%" | "^" }
  | { type: "lparen" }
  | { type: "rparen" };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i] ?? "";
    if (ch === " ") {
      i += 1;
      continue;
    }
    if (ch === "(") {
      tokens.push({ type: "lparen" });
      i += 1;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen" });
      i += 1;
      continue;
    }
    if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "%" || ch === "^") {
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      const start = i;
      let dots = 0;
      while (i < input.length && /[0-9.]/.test(input[i] ?? "")) {
        if (input[i] === ".") dots += 1;
        i += 1;
      }
      if (dots > 1) throw new SyntaxError("Invalid number literal");
      const text = input.slice(start, i);
      if (text === ".") throw new SyntaxError("Bare decimal point");
      const value = Number(text);
      if (!Number.isFinite(value)) throw new SyntaxError("Number out of range");
      tokens.push({ type: "num", value });
      continue;
    }
    throw new SyntaxError(`Unexpected character: ${ch}`);
  }
  return tokens;
}

/** Recursive descent with standard arithmetic precedence:
 *  expr   := term (("+" | "-") term)*
 *  term   := unary (("*" | "/" | "%") unary)*      (% is binary remainder, as before)
 *  unary  := ("+" | "-") unary | power
 *  power  := primary ("^" unary)?                  (right-associative: 2^3^2 = 2^(3^2))
 *  primary:= number | "(" expr ")"
 */
function parseTokens(tokens: Token[]): number {
  let pos = 0;

  const peek = (): Token | undefined => tokens[pos];

  function parsePrimary(): number {
    const token = tokens[pos];
    if (!token) throw new SyntaxError("Unexpected end of expression");
    if (token.type === "num") {
      pos += 1;
      return token.value;
    }
    if (token.type === "lparen") {
      pos += 1;
      const inner = parseExpr();
      const close = tokens[pos];
      if (close?.type !== "rparen") throw new SyntaxError("Missing closing parenthesis");
      pos += 1;
      return inner;
    }
    throw new SyntaxError("Expected number or parenthesis");
  }

  function parseUnary(): number {
    const token = peek();
    if (token?.type === "op" && (token.value === "-" || token.value === "+")) {
      pos += 1;
      const operand = parseUnary();
      return token.value === "-" ? -operand : operand;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePrimary();
    const token = peek();
    if (token?.type === "op" && token.value === "^") {
      pos += 1;
      const exponent = parseUnary();
      return base ** exponent;
    }
    return base;
  }

  function parseTerm(): number {
    let value = parseUnary();
    for (;;) {
      const token = peek();
      if (token?.type !== "op" || (token.value !== "*" && token.value !== "/" && token.value !== "%")) {
        return value;
      }
      pos += 1;
      const rhs = parseUnary();
      if (token.value === "*") value *= rhs;
      else if (token.value === "/") value /= rhs;
      else value %= rhs;
    }
  }

  function parseExpr(): number {
    let value = parseTerm();
    for (;;) {
      const token = peek();
      if (token?.type !== "op" || (token.value !== "+" && token.value !== "-")) {
        return value;
      }
      pos += 1;
      const rhs = parseTerm();
      value = token.value === "+" ? value + rhs : value - rhs;
    }
  }

  const result = parseExpr();
  if (pos !== tokens.length) {
    throw new SyntaxError("Unexpected trailing tokens");
  }
  return result;
}

/** Pure arithmetic evaluator (exported for tests / direct callers): accepts
 *  numbers (decimals), `+ - * / % ^`, unary signs and parentheses; returns
 *  `null` on syntax errors, incomplete input, or non-finite results (e.g.
 *  division by zero yields `null`, never `Infinity`). */
export function evaluateArithmetic(input: string): number | null {
  const cleaned = input.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-").replaceAll(",", "").trim();
  if (!cleaned) return null;
  try {
    const value = parseTokens(tokenize(cleaned));
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return null;
    }
    return Math.round(value * 1e10) / 1e10;
  } catch {
    return null;
  }
}

export function tryEvaluateExpression(rawQuery: string): CalculationAnswer | null {
  const expr = rawQuery
    .trim()
    .replace(/[=?=\s]+$/, "")
    .trim();
  if (expr.length === 0 || expr.length > 80) {
    return null;
  }
  // Query-detection gate: a plain arithmetic answer carries at least one digit
  // and one arithmetic operator, and only arithmetic glyphs (letters rejected).
  if (!/[0-9]/.test(expr) || !/[+\-*/^%]/.test(expr)) {
    return null;
  }
  if (!/^[0-9+\-*/().,%^×÷−\s]+$/.test(expr)) {
    return null;
  }
  const value = evaluateArithmetic(expr);
  if (value === null) {
    return null;
  }
  return { expr, value };
}
