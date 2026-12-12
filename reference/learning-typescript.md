# 有 Java、Python 经验，怎么学 TypeScript

**建议用同一段程序练两种判断。** 先预测 JavaScript 实际会做什么，再预测 TypeScript 在运行前能发现什么。分别运行程序和类型检查，把预测和实际结果对照。下面的团队复盘记录了工程师怎样上手 TypeScript，不能据此排出一条适合所有人的最优路线。

## 从其他程序员的做法中学什么

| 一手资料与实践 | 对日志分析器的建议 |
| --- | --- |
| [TypeScript 给 Java / C# 程序员的指南](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)建议 JavaScript 新手先试一小段无类型代码。普通对象与接口能否匹配，主要看成员结构，无需显式声明实现关系。 | 沿用 Java 里先想清函数契约的习惯。先用普通对象和独立函数描述日志处理，再判断是否需要类。遇到运行结果与预期不同，先在 Node 中复现。 |
| [Etsy](https://www.etsy.com/codeascraft/etsys-journey-to-typescript) 用交互练习打基础，团队成员结对迁移真实文件，推广初期还有专人审查涉及 TypeScript 的改动。[Sentry](https://blog.sentry.io/slow-and-steady-converting-sentrys-entire-frontend-to-typescript/) 也用代码审查帮助新人上手。 | 每完成一个小功能，请同伴或 AI 只审查这次改动。让对方指出一个未经验证的假设，自己找反例、补测试、修正实现。 |
| [Slack 桌面团队的迁移复盘](https://slack.engineering/typescript-at-slack/)提到，基础类型检查就暴露了属性拼写等错误。团队建议逐步引入泛型和高级类型。 | 做统计时，先让编辑器显示每一步的推断类型。等第二个统计需求出现，再看泛型能否表达两个函数共有的输入输出关系。 |
| [Google TypeScript 风格指南](https://google.github.io/styleguide/tsguide.html)对容易推断的局部变量省略标注，对导出的 API 有更明确的标注要求。这是 Google 的团队约定。 | 试着只读导出函数的签名，描述调用者能传入什么、要处理哪些结果。再看函数内部哪些标注只是在重复已有信息。 |
| [Total TypeScript 基础课](https://www.totaltypescript.com/tutorials/beginners-typescript)把练习分为 problem 和 solution，建议先查文档并自己尝试。 | 只在某个概念卡住时选一道同主题题。看完讲解后关闭答案，换一份没见过的日志独立重做。 |

## 用反例检查从 Python 带来的直觉

[一项跨语言学习研究](https://www.microsoft.com/en-us/research/publication/here-we-go-again/)分析了 450 个 Stack Overflow 问题并访谈了 16 名职业程序员，发现旧语言的经验有时会让开发者对新语言作出错误假设。

例如，筛选日志后得到空数组时，能否用集合本身判断是否有匹配结果？本地实测 [Python](https://docs.python.org/3/library/stdtypes.html#truth-value-testing) 的 `bool([])` 为 `False`，[JavaScript](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) 的 `Boolean([])` 为 `true`。做筛选功能时，专门加一个「没有任何匹配」的用例，就能检查这种差异是否影响输出。

## 分开验证静态类型和运行时数据

和 [Python 的类型注解](https://docs.python.org/3/library/typing.html)类似，TypeScript 的类型标注不会自动验证外部输入。[类型断言](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions)也不会增加运行时检查。代码实际做了检查后，编译器可以沿控制流[收窄类型](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)。

到[日志统计阶段](../projects/log-cli/README.md)时，可以在临时副本里分别制造两种错误。每次先预测哪个环节会发现它，再验证并撤销改动。

1. 让一个调用方把明显不符合函数签名的值传进去。查看类型报错，指出调用方违反了哪项约定。
2. 保持代码不变，让输入文件多一条 JSON 语法正确、业务字段不合规的日志。先算出预期统计，再检查程序输出，补一条能识别统计错误的测试。

[Node.js 直接运行 TypeScript](https://nodejs.org/docs/latest-v24.x/api/typescript.html)时默认不做类型检查。本仓库的 [`pnpm check`](../package.json) 先执行 `tsc --noEmit`，通过后才运行 `node --test`。要核对测试名称和跳过数，确认目标用例确实执行。

## AI 教练怎么用

[Anthropic 的随机对照实验](https://www.anthropic.com/research/AI-assistance-coding-skills)让 52 名工程师学习 Python 的 Trio 库，允许使用 AI 的组在随后的测验中平均得分更低。实验考察的是短期学习，无法据此推断 TypeScript 的长期学习效果。

本项目建议把第一次实现和第一次排错留给自己。卡住时可以请 AI 只给一个能暴露问题的输入。按[项目目标](../MISSION.md)验收时，换一份陌生日志，独立定位故障、补回归测试，并讲清类型检查和测试各自发现了什么。
