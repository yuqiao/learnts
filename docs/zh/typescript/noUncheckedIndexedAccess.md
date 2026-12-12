# 检查索引访问

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/noUncheckedIndexedAccess.md) · [译文目录](../README.md)
如果事先不知道对象的所有键名，但知道这些键所对应的值的类型，可以用索引签名来描述对象。

```ts twoslash
interface EnvironmentVars {
  NAME: string;
  OS: string;

  // Unknown properties are covered by this index signature.
  [propName: string]: string;
}

declare const env: EnvironmentVars;

// Declared as existing
const sysName = env.NAME;
const os = env.OS;
//    ^?

// Not declared, but because of the index
// signature, then it is considered a string
const nodeEnv = env.NODE_ENV;
//    ^?
```

> `NAME` 和 `OS` 都有显式声明。`NODE_ENV` 没有单独声明，但根据索引签名，编译器会把它当作 `string`。

打开 `noUncheckedIndexedAccess` 后，读取未显式声明的字段时，结果类型中会包含 `undefined`。

```ts twoslash
interface EnvironmentVars {
  NAME: string;
  OS: string;

  // Unknown properties are covered by this index signature.
  [propName: string]: string;
}
// @noUncheckedIndexedAccess
// ---cut---
declare const env: EnvironmentVars;

// Declared as existing
const sysName = env.NAME;
const os = env.OS;
//    ^?

// Not declared, but because of the index
// signature, then it is considered a string
const nodeEnv = env.NODE_ENV;
//    ^?
```

> 第二段示例中，已声明的字段依然是 `string`。尽管原文沿用了第一段的注释，此时 `env.NODE_ENV` 实际推断为 `string | undefined`。
