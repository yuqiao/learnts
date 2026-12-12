# typeof 类型运算符

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/typeof-type-operator.md) · [译文目录](../README.md)

## `typeof` 类型运算符

JavaScript 已经有一个 `typeof` 运算符，你可以在 _ expression_ 上下文中使用：

```ts twoslash
// Prints "string"
console.log(typeof "Hello world");
```

> 代码注释译文　印刷 " 字符串 "

TypeScript 添加一个 `typeof` 运算符，你可以在 _type_ 上下文中使用，以指代变量或属性的 _type_：

```ts twoslash
let s = "hello";
let n: typeof s;
//  ^?
```

这对基本的类型并不十分有用，但是结合其他类型运算符，可以使用 `typeof` 来方便地表达许多模式。  例如，让我们先看预定义的类型 `ReturnType<T>`.  它需要_函数类型_并生成它的返回类型：

```ts twoslash
type Predicate = (x: unknown) => boolean;
type K = ReturnType<Predicate>;
//   ^?
```

如果我们尝试在函数名称上使用 `ReturnType`，我们就会看到一个启发性错误：

```ts twoslash
// @errors: 2749
function f() {
  return { x: 10, y: 3 };
}
type P = ReturnType<f>;
```

记住，_values_和_types_不是同一件事。 使用 `typeof` 来表示 _value `f` _ 的 _type_：

```ts twoslash
function f() {
  return { x: 10, y: 3 };
}
type P = ReturnType<typeof f>;
//   ^?
```

### 限制

TypeScript 有意限制你可以使用 `typeof` 的表达式类型。

具体来说，在识别器(即变量名称)或其属性上使用 `typeof` 是合法的做法。 这有助于避免你认为正在执行的代码的模糊陷阱，但并非：

```ts twoslash
// @errors: 1005
declare const msgbox: (prompt: string) => boolean;
// type msgbox = any;
// ---cut---
// Meant to use = ReturnType<typeof msgbox>
let shouldContinue: typeof msgbox("Are you sure you want to continue?");
```

> 代码注释译文　类型 msgbox = 任意; ｜ 使用意向 = 返回类型 <typeof msgbox>
