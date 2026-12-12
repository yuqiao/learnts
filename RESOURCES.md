# 随课资料

每次只选和当前问题有关的一节。先预测，验证后再查漏补缺。

## 从 Java / Python 过渡

- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html) · 对照 Java 的接口、类和运行时类型，理解 TypeScript 的结构类型。
- [MDN JavaScript Guide](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide) · 按诊断结果查对象、表达式、Promise 和模块。
- [MDN 空值合并运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) · 第 1 课对照日志中的零耗时、空字符串和缺失字段。
- [MDN 可选链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining) · 第 2 课练习在日志来源缺失时安全地访问嵌套字段。
- [MDN 展开语法](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax) · 第 3 课对照对象浅拷贝、修改嵌套数组和替换属性。
- [MDN 结构化克隆算法](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Structured_clone_algorithm) · 配合 [复制方式对比](./exercises/03-clone.ts)，判断哪些值可以用 [Node.js 的 structuredClone](https://nodejs.org/api/globals.html#structuredclonevalue-options) 深拷贝。
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) 和 [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · 第一次处理日志时，查联合类型、断言的限制和控制流收窄。

## 日志分析器

- [JSON Lines](https://jsonlines.org/) · 区分数据格式与业务字段约束，处理换行和空行。
- [Node.js 运行 TypeScript](https://nodejs.org/docs/latest-v24.x/api/typescript.html) 和 [TS 严格模式](https://www.typescriptlang.org/tsconfig/strict.html) · 理解为什么能运行的代码仍然可能报类型错误。
- [Node.js Test Runner](https://nodejs.org/docs/latest-v24.x/api/test.html) 和 [Readline](https://nodejs.org/docs/latest-v24.x/api/readline.html) · 为坏行写回归测试，随后练习逐行读取文件。
- [Total TypeScript 基础练习](https://www.totaltypescript.com/tutorials/beginners-typescript) · 需要同一概念的第二种练法时，先做 problem，再看讲解。

## 教练方法与可选技能

- [Jane Street · socratic-tutor](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) · 借鉴逐题诊断、分级提示与掌握度评估。
- [Matt Pocock · teach](https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md) · 借鉴按目标组织短课、记录证据和间隔复习的方法。
- [Anthropic 编程学习实验](https://www.anthropic.com/research/AI-assistance-coding-skills) · 研究对象是学习 Python 库的工程师，启发本课程保留独立编码和排错环节。
- [IES 学习实践指南](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf) · 设计主动回忆、间隔练习与变式题的依据。
