# Pro Essentials · 040-deriving-types-from-values

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/040-deriving-types-from-values/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 125 · keyof 运算符

`inputs` 和 `FormValues` 的定义有些重复。  `name`，`email` 和 `password` 在它们之间重复。

查看是否可以使用 `keyof` 从另一个中获取一个。

https://www.typescriptlang.org/docs/handbook/2/keyof-types.html

### 126 · typeof 关键字

`Environment` 的定义是类型，包含 `development`，`staging` 和 `production`.  `configurations` 是同一键的天体。

查看是否可以使用 `typeof` 和 `keyof` 来从 `configurations` 中获取 `Environment`。

https://www.typescriptlang.org/docs/handbook/2/typeof-types.html

## 第 2 节

### 132 · Parameters 工具类型

想象一下你并不控制 `makeQuery` 函数，但你想提取它的参数到 `MakeQueryParameters` 的类型。

使用 `Parameters` 类型帮助器(和 `typeof` )来完成此任务。

https://www.typescriptlang.org/docs/handbook/utility-types.html#parameterstype

### 133 · ReturnType 工具类型

想象一下，你并不控制 `createUser` 函数，但你想提取它的返回值的类型到 `User`。

使用 `ReturnType` 类型帮助器(和 `typeof` )来完成此任务。

https://www.typescriptlang.org/docs/handbook/utility-types.html#returntypetype

### 134 · Awaited 工具类型

我们想提取 `fetchUser` 的返回值，但它被 `Promise` 包裹。 查看是否可以使用 `Awaited` 类型帮助器 WITH `ReturnType` 来提取返回值。

https://www.typescriptlang.org/docs/handbook/utility-types.html#awaitedtype

## 第 3 节

### 135 · 索引访问类型

我们希望 `Group` 是类型 `"group"`。但我们也希望确保它与 `programModeEnumMap` 保持同步。

查看是否可以使用索引访问类型从 `programModeEnumMap` 中获取 `Group`。

https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html

### 136 · 向索引访问类型传入联合类型

现在，我们想能够创建 `programModeEnumMap` - `planned1on1` 和 `plannedSelfDirected` 中所有"计划"程序的联合类型。

查看是否可以使用索引访问类型从 `programModeEnumMap` 中获取 `PlannedPrograms`。

提示 - 你可以通过联合类型到索引访问类型！

### 137 · 将 keyof 用于索引访问类型

最后，让我们从 `programModeEnumMap` 中提取所有值，变成联合类型。

查看是否可以使用带有 `keyof` 的索引访问类型从 `programModeEnumMap` 中获取 `AllPrograms`。
