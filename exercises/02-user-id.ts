import assert from "node:assert/strict";

type Log = {
  request: {
    user?: { id: number };
  };
};

// 没有用户时返回 -1。用户 ID 为 0 时仍要保留。
function userId(log: Log): number {
  return log.request.user?.id ?? -1;
}

// 在仓库根目录运行 node exercises/02-user-id.ts 验证。
assert.equal(userId({ request: {} }), -1);
assert.equal(userId({ request: { user: { id: 0 } } }), 0);
assert.equal(userId({ request: { user: { id: 42 } } }), 42);
console.log("三种用户 ID 用例均通过");
