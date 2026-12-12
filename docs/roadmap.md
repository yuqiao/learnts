# TypeScript 学习路线图

以 Matt Pocock 的 [Total TypeScript Essentials](zh/essentials.md) 串起类型知识，以 [JSONL 日志分析器](../projects/log-cli/README.md) 验证能否独立应用。用 [MDN 中文文档](zh/README.md#mdn-javascript) 补 JavaScript 行为，用 [TypeScript Handbook](zh/README.md#typescript) 查语言规则。需要变式时，从 [Pro Essentials 或 Beginner's TypeScript](zh/README.md#练习) 挑一道题。

## 从当前断点接上

第 3 课「对象展开与浅拷贝」已经完成预测，下一步是独立完成 [添加标签](../exercises/03-add-tag.ts)。运行 `node exercises/03-add-tag.ts` 和 `pnpm check`，对照[结构化克隆算法](zh/mdn/structured-clone.md)、[Node.js 的 structuredClone](zh/node/structured-clone.md) 和 Python 字典浅拷贝，解释新旧日志的对象与数组引用。后续实际断点以 [PROGRESS.md](../PROGRESS.md) 为准。

## 里程碑

| 阶段 | 资料与选题 | 项目产出与独立验收 |
| --- | --- | --- |
| 1. 补齐 JavaScript 行为 | MDN [展开语法](zh/mdn/spread-syntax.md)。等到文件读取时查 [`await`](zh/mdn/await.md)，拆模块时查 [JavaScript 模块](zh/mdn/modules.md)。 | 完成添加标签。用不同输入复测对象和嵌套集合的引用，分别预测改动前后的内容和引用关系。空值合并与可选链按进度穿插复习。 |
| 2. 描述一条日志的契约 | Essentials 第 4、5、6 章。Pro 025 或 054，或用 Beginner 02 或 06 复测。[题目](zh/exercises.md#beginners-typescript) | 从需求中提炼输入、分类结果、必填字段与可选字段。用普通对象对照 Java `interface`，能解释为什么一个值满足或违反契约。 |
| 3. 验证一行外部数据 | Essentials 第 5、11 章。[Narrowing 与类型断言](zh/handbook.md#控制流分析和-narrowing)。需要换题时选 Pro 066 或 Beginner 12。 | 参照 [JSON Lines 格式](zh/project/json-lines.md) 完成仓库里的逐行分类函数。能处理语法损坏和字段不合规两类输入。目标测试实际运行并通过。给一行未见过的脏数据，能预测分类并指出运行时依据。 |
| 4. 汇总与回归测试 | Essentials 第 6、7 章。Pro 087 练固定键集合，099 用于比较静态只读和运行时对象引用。查 [Node.js 测试](zh/node.md#nodejs-测试)。 | 按级别计数并报告坏行行号。验证空文件、末尾换行、多条坏行及行号规则。故意制造一次回归，独立定位并用新断言捕获。 |
| 5. 读取文件并交付 CLI | Essentials 第 3、13、14 章，[MDN Promise](zh/mdn/using-promises.md) 和 [Node.js 中文速查](zh/node.md)。 | 读取 JSONL，接收路径和可选 `--level`。分别验证正常输出、单行损坏、文件读取失败、参数非法及对应退出码。能预测 `await` 前后顺序，能说明 type-only import 的用途。 |
| 6. 独立阅读与排错 | Essentials 第 2、11、15 章。[Solving TypeScript Errors](zh/exercises.md#solving-typescript-errors)，先挑 001 或 005。 | 先从测试和入口读一个没见过的 TypeScript 小模块。再用陌生日志定位一个实际故障，补回归测试，独立交付一个功能变式并解释取舍。 |
| 7. 按需求扩展类型设计 | 有第二处相似的函数时读第 16 章与 [Generics](zh/handbook.md#泛型关联输入与输出)。需要从已有值推导类型时回读第 10 章。 | 选一个真实的重复契约，尝试重构并保留公开行为，能解释泛型参数连接了哪些类型。后续再按项目需要进入 Type Transformations、Advanced TypeScript Patterns 或 React 专题。 |

第 8、9、12 章可随项目需求用作查阅。第 7 阶段可以在 CLI 独立验收后再开始。

## 一次学习怎样结束

1. 复测一道到期题，确定今天只推进一个可验证目标。
2. 先预测实际输出与 compiler diagnostics，自己写核心实现或定位故障。卡住时先看 IDE hover 和报错链，按需查原文或请教练给一级提示。
3. 对照实际差异，运行 `pnpm check`，核对目标测试名称和跳过数。单独编写的练习按文件注释用 `node` 运行。
4. 对做完的功能请教练审查一个假设，再独立做一个新变式并解释结果。根据 [AGENTS.md](../AGENTS.md) 把证据、提示程度和复测项记入 [PROGRESS.md](../PROGRESS.md)。

需要复习时直接复用已有练习。能独立完成新变式、让相关检查通过并解释原因，才记为掌握。
