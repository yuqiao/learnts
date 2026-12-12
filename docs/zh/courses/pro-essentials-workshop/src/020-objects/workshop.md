# Pro Essentials · 020-objects

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/020-objects/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 081 · 用交叉类型扩展对象

`id` 和 `createdAt` 在 `User` 和 `Product` 之间重复使用。  请检查是否可以创建 `BaseEntity` 类型并使用 `&` 运算符去除此重复。

https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types

### 082 · 用接口扩展对象

与其使用 `&`，不如尝试将 `BaseEntity`，`User` 和 `Product` 重新定义为接口，并使用 `extends` 来结合它们。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces

## 第 2 节

### 084 · 索引签名

寻找方法对 `scores` 对象的类型进行注释，使 TypeScript 错误消失。  你可以使用索引签名或 Record 类型。

索引签名：https://www.typescriptlang.org/docs/handbook/2/objects.html#index-signatures

记录类型：https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type

### 087 · 用联合类型约束 Record 的键

找到一个方法去类型，`configurations` 对象。  它应该以 `Environment` 为键，以 `{ apiBaseUrl: string; timeout: number }` 为值。

### 088 · 接口的声明合并

试着理解为什么 `myLogger.log` 呼叫错误。那就试着修好它

https://www.typescriptlang.org/docs/handbook/declaration-merging.html#merging-interfaces

## 第 3 节

### 089 · 使用 Pick 选取属性

我们期望 `fetchUser` 的结果只是包含 `name` 和 `email` 的对象。 查看是否可以重新定义 `fetchUser` 的返回类型，使 TypeScript 错误消失。

提示 - `Pick` 类型帮助器将有用！

https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys

### 095 · 使用 Partial 将属性变为可选

我们希望能够将部分 `Product` 对象传递给 `updateProduct`. 查看是否可以重新定义 `productInfo` 的定义，使错误消失。

https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype
