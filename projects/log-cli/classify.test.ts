import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { classify, type Classification } from "./classify.ts";

const sample = await readFile(new URL("./sample.jsonl", import.meta.url), "utf8");
const lines = sample.trimEnd().split(/\r?\n/);
const expected: Classification[] = ["info", "warn", "error", "info", "invalid", "invalid"];

test("样例数据 · 每行都是 JSON，且各有一条预期结果", () => {
  assert.equal(lines.length, expected.length);
  for (const line of lines) JSON.parse(line);
});

test("第 1 关 · 逐行识别日志", (t) => {
  if (classify === undefined) {
    return t.skip("等待你在 classify.ts 中写出函数");
  }
  assert.deepEqual(lines.map(classify), expected);

  const cases: [string, Classification][] = [
    ['{"message":"","level":"warn"}', "warn"],
    ['{"level":"ERROR","message":"oops"}', "invalid"],
    ['{"level":"info"}', "invalid"],
    ['{"message":"info"}', "invalid"],
    ['{"level":"error","message":null}', "invalid"],
    ['[{"level":"info","message":"ok"}]', "invalid"],
    ['"info"', "invalid"],
    ["null", "invalid"],
    ["{", "invalid"],
    ["", "invalid"],
  ];
  for (const [line, result] of cases) {
    assert.equal(classify(line), result, `输入 ${JSON.stringify(line)}`);
  }
});
