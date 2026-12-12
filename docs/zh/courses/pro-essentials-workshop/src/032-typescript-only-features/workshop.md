# Pro Essentials · 032-typescript-only-features

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/032-typescript-only-features/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 118 · 枚举

我们声明 `LogLevel` 是包含一堆数字的对象。  这些显示我们想要多少伐木信息。

在函数内部，我们再将电位比作 globalLogLevel，看看我们是否应该登录。

注意上次测试 - 允许通过__任意_随机数进入 `level` 属性。

用 `enum` 替换 `LogLevel`，以迫使我们在传递值到 `log` 函数时总是使用 `LogLevel` 对象。

搜索术语：enum，数字 enum

### 119 · 字符串枚举

我们正在声明一个包含一组具有相同值的密钥的 `Method` 对象，这描述了一组 REST 方法。

在 `request` 函数中，我们声明 `method` 是字面量的一组对应的。

BUT - 我们决定只希望用户使用 `Method` 对象，NOT 通过随机字符串绕圈。

因此，这应该是有效的：

```ts
// GOOD
request("https://example.com", Method.GET);
```

但不应这样做：

```ts
// BAD
request("https://example.com", "GET");
```

使 `Method` 成为字符串 enum，并更改 `request` 函数中 `method` 的定义使其发挥作用。

搜索条件：字符串 enum

### 124 - ES 特性对 TS 特性

`index.ts` 文件中，我们有一个 `enum`，一个 `namespace` 和一个 `class`，有一个特殊的 `constructor` 属性(`private`)。

这些特性在 JavaScript 中不支持——是语法上只能在 TypeScript 中工作。

运行练习会告诉 TypeScript 将这个 TypeScript 编译为 `./dist/index.js`。

查看输出代码。 和你想的一样吗？还是更复杂？
