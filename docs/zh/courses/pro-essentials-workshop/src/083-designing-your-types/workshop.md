# Pro Essentials · 083-designing-your-types

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/083-designing-your-types/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 204 · 泛型类型入门

`UserDataShape` 和 `PostDataShape` 内部有一些重复。 两者都是一些包含 `data` 的对象和 `ErrorShape` 之间的联合类型。

请检查 access-date=中的日期值 (帮助) 是否可以重构它创建一个名为 `DataShape` 的泛型类型，可以像这样使用：。

```ts
type UserDataShape = DataShape<{
  id: string;
  name: string;
  email: string;
}>;

type PostDataShape = DataShape<{
  id: string;
  title: string;
  body: string;
}>;
```

https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types

### 205 · 多个类型参数

`PromiseFunc` 类型目前没有多大用处。  我们想通过它两个类型实参。第一个应该是 `input` 实参中的类型。  第二部应该位于 `Promise` 内部，由函数返回。

在 `PromiseFunc` 中加入两个类型参数，使错误消失。

## 第 2 节

### 206 - 结果类型

避免在 TypeScript 中投掷错误的一种方法是使用 `Result` 类型。 查看一下 `createRandomNumber` 函数，并辩论你是否认为这个代码比 `try/catch` 更可读/维护。

### 207 · 类型参数的默认值

我们有 `Result` 类型，但我们想用它而不通过类型实参。查看是否可以在 `Result` 中添加默认的类型实参来让错误消失。

https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-parameter-defaults

## 第 3 节

### 208 · 类型参数约束

我们现在想要确保 `Error` 通过到 `Result` 的型号受 `{ message: string }` 的制约。

`BadExample` 显示了我们不想发生的事情——我们不希望我们的用户能够在没有 `message` 属性定义的情况下通过一些东西。

查看你是否可以在 `TError` 类型参数上添加一个约束，以使错误消失。

https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints

### 209 · 约束更严格的 Omit

默认情况下，TypeScript 的 `Omit` 类型将允许你从对象中省略 _不存在_的属性。

请检查是否你可以创建更严格的 `Omit` 版本，仅允许你省略对象上存在的 _ do_的属性。

要做到这一点，你需要增加一些限制在 `StrictOmit` 内部的类型参数之一 - 可能涉及 `keyof`。

## 第 4 节

### 210 · 模板字面量类型

我们希望限制我们的 `goToRoute` 函数，以便它只用从 `/` 开始的字符串来工作。

更改 `AbsoluteRoute` 的定义方式，以使用模板字面量类型来让错误消失。

https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html

### 211 · 在模板字面量类型中使用联合类型

更改 `Sandwich` 类型使其与下面测试中的三明治列表匹配。

提示 - 效果比你想象的要容易！

## 第 5 节

### 212 · 映射类型

定义 `AttributeGetters` 使其与下面的测试匹配。

你需要使用映射类型来映射 `Attributes`，将对象的每个值转换为返回对象的函数。

还要使用 `keyof`，和索引访问类型。

https://www.typescriptlang.org/docs/handbook/2/mapped-types.html

### 213 · 映射类型中的 as

现在，我们想要改变每个属性的密钥，以便它与 `get` 的前缀。

为此，我们需要使用"关键重映"，模板字面量字符串，以及 `Capitalize` 类型帮助器。

密钥重映射：https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as

资本化：https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html#capitalizestringtype
