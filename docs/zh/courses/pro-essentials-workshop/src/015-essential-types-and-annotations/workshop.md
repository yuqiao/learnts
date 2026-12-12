# Pro Essentials · 015-essential-types-and-annotations

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/015-essential-types-and-annotations/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 021 · 为缺少标注的形参补上类型

给 `concatTwoStrings` 函数中的参数一些类型标注，让错误消失。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#parameter-type-annotations

### 023 · 可选函数参数

研究如何使 `concatName` 函数中的 `last` 参数可选性。

https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters

### 025 · 对象字面量类型

将 `concatName` 函数中 `user` 的正确类型分解出来。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#object-types

### 026 · 可选属性类型

找出如何使 `concatName` 函数中的 `user` 参数中的 `last` 属性可选性。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#optional-properties

## 第 2 节

### 027 · type 关键字

`getRectangleArea` 和 `getRectanglePerimeter` 的类型之间有些重复。 查看是否可以使用 `type` 关键字来删除此重复。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases

### 028 · 数组

`ShoppingCart` 类型中 `items` 加一个类型。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays

### 032.5 · any 的行为

这个代码在 IDE 中似乎工作精细，但测试被打破(运行 `pnpm run exercise 032.5` 以检查)。  看看能不能找出原因修补虫子

一旦你找到虫子，尝试解决 WHYTypeScript 不是在对你大喊大叫。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any

## 第 3 节

### 033 · 函数类型

`modifyUser` 在 `users` 的数组和函数中取名为 `makeChange`.  `makeChange` 函数使用 `user` 并返回该用户的修改版本。

`modifyUser` 函数中，在 `makeChange` 参数中加入一个类型定义。

https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions

### 035 · 指定 Set 的类型参数

想办法告诉 `userIds`，它应该是一组数字，但别无其他。 这样做，通过一个类型实参传递到 `Set` 函数。

https://www.totaltypescript.com/no-such-thing-as-a-generic#type-arguments

### 038 · 异步函数的类型

在 `fetchData` 函数上添加一个返回类型标注，使其返回 `number` 的 `Promise`。

因为是 `async`，你可能需要 `Promise` 的帮助类型。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions-which-return-promises
