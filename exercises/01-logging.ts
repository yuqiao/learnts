import assert from "node:assert/strict";

// 用户可以主动关闭日志。只有配置为 null 或 undefined 时，才默认开启。
function loggingEnabled(value: boolean | null | undefined): boolean {
  return value ?? true;
}

// 在仓库根目录运行 node exercises/01-logging.ts 验证。
assert.equal(loggingEnabled(false), false);
assert.equal(loggingEnabled(true), true);
assert.equal(loggingEnabled(null), true);
assert.equal(loggingEnabled(undefined), true);
console.log("四种配置均通过");
