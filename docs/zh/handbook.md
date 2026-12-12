# TypeScript Handbook 中文选译

选译 Microsoft 与 TypeScript 社区的 Handbook 段落，配合本项目调整部分示例，省略与 JSONL 项目无关的内容。配套的[英文原稿和许可](../original/README.md#typescript-handbook-英文原稿)可离线查阅，选译和改编按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。

[查看按原文逐篇配对的中文译稿](README.md#typescript)

## 类型推断与类型擦除

即使没有显式标注类型，TypeScript 在很多情况下也能推断出类型。例如，把一个字符串赋给新的局部变量，编辑器就可以显示推断到的类型。可以把鼠标悬停在变量上，核对编译器如何理解初始化表达式。

类型标注属于 TypeScript 语法。在为 JavaScript 运行时处理代码时，大部分 TypeScript 专有语法会被移除。删除参数的类型标注后，参数的取值与函数体的行为仍由 JavaScript 决定。在本项目中，Node 可以移除可擦除的类型语法，`tsc --noEmit` 则独立负责检查。原文可查 [The Basics](../original/typescript/basics.md) 与 [Node.js TypeScript](../original/node/typescript.md)。

## 联合类型、可选属性与类型断言

联合类型由两个或多个类型组成，值可以属于其中任意一个成员。对一个联合类型的值，只有每个成员都支持的操作才能直接执行。要执行仅对某个成员有效的操作，先检查当前值落入哪个分支。处理可能缺失的对象字段时，读取的值可能是 `undefined`，使用前要考虑这一情况。

类型断言 `as` 会告诉编译器你对值的类型有什么额外信息。断言在编译时会被移除，写错了也不会因此抛出异常或变成 `null`。例如，给外部读取的值附加对象类型，无法验证它在运行时是否真的具有这些字段。原文可查 [Everyday Types](../original/typescript/everyday-types.md)。

## 控制流分析和 Narrowing

编译器会沿着条件分支分析变量的类型。遇到 `typeof`、相等比较等检查，它可以在相应分支中剔除已经排除的类型。这种把类型收窄为更具体类型的过程称为 Narrowing。

真值检查也会参与收窄，但要考虑 falsy 值。例如，字符串 `""` 在条件中会走假分支。如果它在数据契约里是合法内容，测试应该覆盖它。多个对象类型拥有一个共同字段，且该字段各自采用不同的字面量值时，这个字段就能区分联合类型的成员。原文可查 [Narrowing](../original/typescript/narrowing.md)。

## 结构类型和对象引用

TypeScript 用成员的形状判断普通对象是否满足接口。Java 程序员常用 `implements` 显式声明类与接口的关系，TypeScript 中的普通对象可以直接满足同样的成员约束。直接写进一个具备目标类型的对象字面量时，还可能触发额外属性检查。使用变量传值时，要单独确认赋值方向和属性要求。

`readonly` 在类型检查中限制经由这个属性写入。对象引用依然可能被多个变量共享，通过一个可写的别名修改对象时，其他引用能看到变化。原文可查 [Object Types](../original/typescript/object-types.md) 和 [Java/C# 程序员指南](../original/typescript/java-csharp.md)。

## 阅读编译器诊断

TypeScript 的类型系统按结构比较，诊断有时会逐层展开，说明到底在哪里不满足要求。

- **assignable to（可赋值给）**。当源类型的值可以安全地用在目标类型的位置，源类型就可赋值给目标类型。赋值时从右侧看向左侧，函数调用时从实参看向形参。这个关系有方向。
- **逐层读原因**。若首行说某个对象不可赋值，继续看哪个属性不兼容。若属性是数组，再看元素类型。例如，期望 `number[]` 却得到 `string[]` 时，原因可以追到数组元素的类型。
- **对象多出属性与联合类型不匹配**。对象字面量出现未声明的键时，检查字段名称及对象的目标类型。目标是联合类型时，检查给出的值是否满足其中任何一个成员。

原文可查 [Understanding Errors](../original/typescript/understanding-errors.md)。

## 模块和值与类型

可以从一个模块导入运行时值，也可以导入只供检查使用的类型。写 `import type` 能明确说明这个名字不会出现在运行时的导入里。TypeScript 的模块检查受模块语法、解析规则和运行环境影响。当前项目用 ESM，查运行细节时对照 Node.js 文档。原文可查 [Modules](../original/typescript/modules.md)。

## 泛型关联输入与输出

一个类型参数可以把输入和值的结果类型联系起来。比如函数接收任意元素类型的数组并返回其中一个元素时，调用者应用于 `string[]` 与 `number[]` 会得到不同的元素类型。数组为空时也要按照函数契约表示可能的缺失。很多调用可以由编译器根据实参推断类型参数。若函数内部需要某个能力，可以用约束限定允许的类型参数。原文可查 [Generics](../original/typescript/generics.md)。

## 项目使用的严格选项

- **`strict`** 启用一组更严格的类型检查。用 IDE 和 `pnpm typecheck` 看诊断如何出现。原文可查 [strict](../original/typescript/strict.md)。
- **`noUncheckedIndexedAccess`** 对编译器无法确认一定存在的索引访问加上 `undefined` 的可能性。已显式声明为必填的属性仍按声明类型处理。原文可查 [noUncheckedIndexedAccess](../original/typescript/noUncheckedIndexedAccess.md)。
- **`exactOptionalPropertyTypes`** 区分缺少属性和属性存在但值为 `undefined`。写入时，可选属性只有显式允许 `undefined` 才能赋这个值。读取时仍要考虑属性缺失。原文可查 [exactOptionalPropertyTypes](../original/typescript/exactOptionalPropertyTypes.md)。
