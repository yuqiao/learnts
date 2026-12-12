import assert from "node:assert/strict";

type Log = { message: string; tags: string[] };

// 返回一条新日志，保留消息和已有标签，把 tag 追加到末尾。
// 原日志和它的标签数组都应保持不变。
function addTag(log: Log, tag: string): Log {
  return { ...log, tags: [...log.tags, tag] };
}

// 在仓库根目录运行 node exercises/03-add-tag.ts 验证。
const original = { message: "GET /health", tags: ["api"] };
const originalTags = original.tags;
const updated = addTag(original, "slow");

assert.deepEqual(updated, { message: "GET /health", tags: ["api", "slow"] });
assert.deepEqual(original, { message: "GET /health", tags: ["api"] });
assert.strictEqual(original.tags, originalTags);
assert.notStrictEqual(updated, original);
assert.notStrictEqual(updated.tags, original.tags);
assert.deepEqual(addTag({ message: "Start", tags: [] }, "init"), {
  message: "Start",
  tags: ["init"],
});
console.log("新日志、原日志和空标签用例均通过");
