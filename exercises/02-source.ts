import assert from "node:assert/strict";

type Log = {
  source?: { name: string };
};

// 缺少来源时显示 "local"，有名称时原样保留，包括空字符串。
function sourceName(log: Log): string {
  return log?.source?.name ?? "local";
}

// 在仓库根目录运行 node exercises/02-source.ts 验证。
assert.equal(sourceName({}), "local");
assert.equal(sourceName({ source: { name: "api" } }), "api");
assert.equal(sourceName({ source: { name: "" } }), "");
console.log("三种日志来源均通过");
