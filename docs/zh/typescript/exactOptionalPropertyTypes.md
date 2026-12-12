# 精确的可选属性类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/exactOptionalPropertyTypes.md) · [译文目录](../README.md)
启用 `exactOptionalPropertyTypes` 后，TypeScript 会更严格地检查类型别名和接口中用 `?` 标记的可选属性。

例如，下面的接口声明了一个可选属性。它可以取字符串 `"dark"` 或 `"light"`，也可以不出现在对象中。省略它表示使用系统主题。

```ts
interface UserDefaults {
  // The absence of a value represents 'system'
  colorThemeOverride?: "dark" | "light";
}
```

关闭这个选项时，可以给 `colorThemeOverride` 赋三个值，分别是 `"dark"`、`"light"` 和 `undefined`。

如果把值设为 `undefined`，大多数基于真值的运行时检查都会判定它为假。但属性存在且值为 `undefined` 与属性缺失有区别。例如，`"colorThemeOverride" in settings` 在这两种情况下会给出不同的结果。

启用 `exactOptionalPropertyTypes` 后，TypeScript 会严格执行可选属性的定义。下面最后一行赋值会报错。

```ts twoslash
// @exactOptionalPropertyTypes
// @errors: 2322 2412
interface UserDefaults {
  colorThemeOverride?: "dark" | "light";
}
declare function getUserSettings(): UserDefaults;
// ---cut---
const settings = getUserSettings();
settings.colorThemeOverride = "dark";
settings.colorThemeOverride = "light";

// But not:
settings.colorThemeOverride = undefined;
```
