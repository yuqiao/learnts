# Pro Essentials · 028-mutability

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/028-mutability/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 097 · let 和 const 的类型推断

调查为何出现这个错误。看看这个 `type` 的类型尝试将 `let` 更改为 `const`。

### 098 · 对象属性的类型推断

调查 `buttonAttributes.type` 传递到 `modifyButton` 时为何出现错误。尝试通过添加类型标注来修正它。

调查 `buttonsToChange` 传递到 `modifyButtons` 时为何出现错误。尝试通过添加类型标注来修正它。

### 099 · 对象的只读属性

更改 `User` 的类型，以便不能指定 `id`。

https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties

## 第 2 节

### 101 · as const 入门

使用 `buttonAttributes` 上的 `as const` 标注，使 TypeScript 错误消失。

调查一下为什么这样有用

https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions

### 102 · as const 与 Object.freeze

调查为什么 `buttonAttributes` 不能被指派到 `modifyButtons`。尝试用 `as const` 替换 `Object.freeze`。

为什么这样能行？

## 第 3 节

### 103 · 只读数组

为 `names` 找到不同的类型标注来制作数组只读。

https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type

### 104 - 只读数组可分配性

通过实例读取，以更好地了解只读数组如何可被指定给可变的数组。
