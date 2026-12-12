# Pro Essentials · 065-types-you-dont-control

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/065-types-you-dont-control/plan.md) · [译文目录](../../../../README.md)

# 标题

标题在这里！

## 练习

- 声明文件 - `.d.ts` 文件
- 里面的任何东西都占据了全球作用域
- 只包含类型信息，没有可执行代码
- 手工写作、工具生成或下载自类似绝对 Typed 的重置
- TypeScript 声明的四个空格
- `lib.d.ts`
- `target` tsconfig.json 财产
- 编译器选项，指定代码的 JS 将运行在哪个版本
- 默认包含的 `lib` 文件的缺陷
- 目标 ES5 将不包括 `startsWith` 仅可输入 ES6 或以后时间
- `@types/*`
- `@types/react` 等 TypeScript 中未写入的 npm 软件包的声明文件命名常规
- `npm install --save-dev @types/react` 之后可以导入
- `lib.dom.d.ts`
- 包含标准浏览器 DOM APIs 的类型
- 解释 TypeScript 核心团队如何根据最新的规格和浏览器执行来更新 DOM 的打字功能
- `lib` tsconfig.json 财产
- 指定要包含哪些 `lib` 文件的编译器选项，不论 `target` 设置如何
- `lib: ["ES2015", "DOM"]`
- 类型运至库
- TS 写的库将包括类型，作为其 npm 捆绑的一部分
