# keyof 类型运算符

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/keyof-type-operator.md) · [译文目录](../README.md)

## `keyof` 类型运算符

`keyof` 运算符取一个对象类型，并产生一个字符串或数字的字面量联合类型的键。  以下类型 `P` 与 `type P = "x" | "y"` 相同：：

```ts twoslash
type Point = { x: number; y: number };
type P = keyof Point;
//   ^?
```

如果类型有一个 `string` 或 `number` 索引签名，`keyof` 会返回这些类型：

```ts twoslash
type Arrayish = { [n: number]: unknown };
type A = keyof Arrayish;
//   ^?

type Mapish = { [k: string]: boolean };
type M = keyof Mapish;
//   ^?
```

注意，在这个例子中，`M` 是 `string | number`——这是因为 JavaScript 对象键总是被强迫给字符串，所以 `obj[0]` 总是和 `obj["0"]` 一样。

`keyof` 类型与映射类型结合后变得特别有用，我们以后会了解更多。
