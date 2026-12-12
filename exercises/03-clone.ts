import assert from "node:assert/strict";

// 运行 node exercises/03-clone.ts，比较三个副本与原日志共享的引用。
const log = { tags: ["api"], meta: { attempts: 1 } };

const shallow = { ...log };
const tagsOnly = { ...log, tags: [...log.tags] };
const deep = structuredClone(log);

console.table(
  [shallow, tagsOnly, deep].map((copy, i) => ({
    复制方式: ["对象展开", "另复制 tags", "structuredClone"][i],
    共享标签数组: copy.tags === log.tags,
    共享元数据: copy.meta === log.meta,
  })),
);

deep.tags.push("slow");
deep.meta.attempts++;
assert.deepEqual(log, { tags: ["api"], meta: { attempts: 1 } });
assert.deepEqual(deep, { tags: ["api", "slow"], meta: { attempts: 2 } });
console.log("原日志", log);
console.log("深拷贝", deep);
