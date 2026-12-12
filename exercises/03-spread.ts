// 先预测最后一行的输出，再运行 node exercises/03-spread.ts 验证。
const original = { tags: ["api"] };
const copy = { ...original };

copy.tags.push("slow");
copy.tags = ["archived"];

console.log(original.tags);
