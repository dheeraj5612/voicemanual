import assert from "node:assert/strict";
import { test } from "node:test";
import { toCsv } from "../src/lib/export.ts";

test("CSV escapes delimiters and formulas", () => {
  assert.equal(
    toCsv(["a", "b"], [{ a: 'x,"y"', b: "=1" }]),
    'a,b\r\n"x,""y""",\'=1',
  );
});
