# Pro Essentials · 050-the-weird-parts

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/050-the-weird-parts/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 150 · 空对象类型

查看你是否可以找到一个 `input` 的类别注释，该注释接受除 `null` 或 `undefined` 之外的任何类型。

https://www.totaltypescript.com/the-empty-object-type-in-typescript

### 152 · 多余属性检查

在我们的 `options` 对象内，我们指定一个 `search` 属性。然后我们把它传给 `myFetch`，它不接受 `search` 属性(在 `FetchOptions` 接口上)。

为什么 TypeScript 没有出错？如何通过添加一些标注 / 更改代码来将其弄错？

### 153 · 函数中的多余属性检查

我们正在绘制 `users.map` 的一些用户的地图。绘图得到的变量，`usersWithIds`，只期望每个用户的 `id` 和 `name` 属性。

但在地图内部，我们能够通过额外的 `age` 属性，没有 TypeScript 错误。 怎样？

查看你是否可以通过添加一些标注 / 更改代码来修正此代码。

## 第 2 节

### 154 - 对象。 键和对象。 连体

现在我们要从 `usersWithIds` 上取回我们的用户，并再次绘制地图。这次，每个用户，我们给每个用户打电话 `Object.keys`。

我们知道键是 `id` 和 `name`，但 TypeScript 认为 `Object.keys` 的结果是 `string[]`.  为什么不是 `Array<"id" | "name">`？

### 154.6 · 遍历对象

在我们的 `printUser` 函数内部，看看你是否可以在 `user` 对象中的所有键上进行斜拉，并将它们相应的值记录到控制台上。

一些基本规则 - 你不能使用 `Object.values`，或者 `Object.entries`. 尝试使用 `for` 环，或 `Object.keys`。

你可能需要更改一些类型，或者使用类型断言。`keyof` 也可能有用。

## 第 3 节

### 155 · 比较函数参数

我们的 `listenToEvent` 函数使用 `callback`，该键被打成 `CallbackType`。

似乎函数传到 `listenToEvent` 的机型可以收录无参数，1 参数(`event`)，或最多 4 个参数(`event`，`x`，`y` 和 `screenId`)。

查看能否找到正确的类型 `CallbackType` 方法，使 TypeScript 错误消失。

### 156 · 接收对象参数的函数联合类型

我们的 `loggers` 数组中有两个函数一个取在 `id` 属性的对象上，另一个取在 `name` 属性的对象上。

将 `logAll` 中的 `obj` 参数的正确类型分解出来。

### 157 · 函数的联合类型

我们现在有一个函数的对象——每个对象处理不同的基本类型。

在我们的 `format` 函数中，我们得到 `typeof` `input`，它可以是 `string | number | boolean`(我们使用 `as` 来缩小到那些类型)。

然后我们从函数的对象上抓住我们的 `formatter`。

但 TypeScript 在 `formatter(input)` 线上出现错误。  为什么？查看你是否可以添加一个标注来修正此选项。
