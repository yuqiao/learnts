# Pro Essentials · 085-the-utils-folder

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/085-the-utils-folder/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 215 · 无类型推断的泛型函数

我们的 `createStringMap` 函数创建了以一定的类型作为其值的映射。

请检查 access-date=中的日期值 (帮助) `createStringMap` 函数中是否可添加一个类型参数，这样它所创建的 `Map` 将会是类型实参中传入的类型。

https://www.typescriptlang.org/docs/handbook/2/generics.html

### 216 · 泛型函数的默认类型参数

假设我们_不_提供类型实参到 `createStringMap`，我们希望 `Map` 以 `string` 作为值打字。

查看是否可以在 `createStringMap` 中添加默认的类型实参来完成此任务。

https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-parameter-defaults

### 217 · 使用类型推断的泛型函数

我们的 `uniqueArray` 函数将一个数组转换成一个集，然后又回到一个数组。

但由于其输入为 `any[]`，函数返回的任何东西也输入为 `any[]`。

查看是否可以在 `uniqueArray` 中添加一个类型参数来让错误消失。

注意你_ 不需要在 `uniqueArray([1, 2, 3])` 中添加类型参数，如何使推论有效！

https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics

## 第 2 节

### 218 · 泛型函数的类型参数约束

在我们的 `addCodeToError` 函数中，我们想要确保任何传入的错误都有可选的 `code` 属性。

我们还希望确保所有通过的错误都有一个 `message` 属性。

查看你是否可以在 `TError` 类型参数上添加一个约束，以使错误消失。

https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints

### 219 · 组合泛型类型与泛型函数

我们的 `safeFunction` 函数使用 `async` 函数，并返回函数的 `try/catch` 版。

但目前，它并没有推断 `result`——总是被打成 `any`。

查看是否可以使用你对泛型类型和泛型函数的了解来修正 `safeFunction` 的打字。

### 220 · 泛型函数的多个类型实参

现在我们得到了 `safeFunction` 打法的结果，我们还需要确保传到它的 `args` 打法。

注意我们如何在 `safeFunction` 函数上加入 `...args`。

请检查 date=中的日期值 (帮助) 是否可添加第二个类型参数到 `safeFunction` 和 `PromiseFunc` 上，使错误消失。  你还需要使用限制。
