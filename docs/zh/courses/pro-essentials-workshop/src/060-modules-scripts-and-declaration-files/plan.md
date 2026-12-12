# Pro Essentials · 060-modules-scripts-and-declaration-files

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/060-modules-scripts-and-declaration-files/plan.md) · [译文目录](../../../../README.md)

# 标题

标题在这里！

## 练习

- `declare` 关键词
- _ 用于在模块作用域中声明实际不存在的函数(用于第三方包等) _
- `declare global`
- 可用于模块声明文件内部修改全局作用域
- `declare global { interface String { startsWithHello(): boolean; } }` 在全球作用域中字符串接口中增加了一个新的方法
- 命名空间可以在 `declare global` 中用于分组相关声明或避免名称冲突。
- `declare module '*'`
- 模块声明中用于声明匹配任意字符串的模块语法
- `declare module '*' { export var x: number; }` 声明模块表示导出 a 变量 `x` 用于任何导入路径
- `.d.ts` 文件和 `.ts` 文件内部的差异
