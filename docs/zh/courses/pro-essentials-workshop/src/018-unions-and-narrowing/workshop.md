# Pro Essentials · 018-unions-and-narrowing

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/018-unions-and-narrowing/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 053 · 联合类型入门

`username` 在 `getUsername` 内部的定义方式似乎不正确。 看看你能否找到一个不同的标注，它也会让我们通过 `null` 进入函数。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types

### 054 · 字面量类型

尝试在 `move` 函数内部为 `direction` 找到更好的类型定义。

你只能通过 `up`，`down`，`left` 或 `right`。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types

### 058 - 类型收窄联合类型与 typeof 相通：

注意 `if` 语句中 `time` 如何是 `string`，而 `else` 语句中 `number`。

`if` 声明之外，它作为 `string | number` 的代表。

### 059 · 用 if 语句收窄类型

重写函数以让错误消失。

https://www.typescriptlang.org/docs/handbook/2/narrowing.html#truthiness-narrowing

## 第 2 节

### 060 - 类型收窄与布尔值齐

为何 `Boolean` 表达式不类型收窄？。

尝试更改代码以使用 `!!` 代替。为什么这样能行？

### 062 · 抛出错误以收窄类型

在 `appElement` 后(但在类型测试前)尝试添加一些运行时代码，如果 `appElement` 没有定义，则会抛出一个错误。

看那些错误会怎样！

### 064 · 用 in 检查属性并收窄类型

更改 `if (true)` 线，以检查 `response` 上是否有 `data` 键。

https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing

## 第 3 节

### 065 - 未知介绍(由马特主演)。

### 065.5 · 用 instanceof 收窄类型

通过改变 `if (true)` 线，使类型错误号线消失。

https://www.typescriptlang.org/docs/handbook/2/narrowing.html#instanceof-narrowing

### 066 · 将 unknown 收窄为具体的值

更改 `if (true)` 线，以检查 `value.data.id` 是否为字符串。别变 `value: unknown`

(你需要写很多代码才能让它工作！)

## 第 4 节

### 067 - 永远的介绍

`never` 是不应该存在的类型。 没有什么是可以转让给 `never` 的，但是 `never` 是可以转让给任何东西的！

https://www.typescriptlang.org/docs/handbook/2/functions.html#never

### 068 · 使用返回 never 的函数收窄类型

更改 `throwError` 的类型定义，使 `handleSearchParams` 内部的类型错误消失。

### 071 · 不同作用域里的类型收窄

更改 `findUsersByName` 内部的代码，使类型错误消失。不可更改 `searchParams` 的定义。

何必先发生类型错误？

## 第 5 节

### 074 · 可辨识联合类型入门

寻找不同的方法定义 `Shape`，使类型错误在 `calculateArea` 函数中消失。

https://www.totaltypescript.com/discriminated-unions-are-a-devs-best-friend

### 075 · 解构可辨识联合类型

调查类型错误为何在 `calculateArea` 函数内部发生。 换掉 `calculateArea` 函数

## 第 6 节

### 076 · 用 switch 收窄可辨识联合类型

重构，`calculateArea` 函数使用 `switch` 语句而不是 `if` 语句。

### 079 · 布尔值作为判别字段

改变 `ApiResponse` 被声明使用可辨识元组的方式，使类型错误消失。

一旦你得到这个工作，注意 TypeScript 能够根据检查 `exampleFunc` 内部 `succeeded` 的大小缩小 `value` 的反应，这是多么令人印象深刻。

### 080 · 可辨识联合类型的默认值

如果 `kind` 没有传递到 `calculateArea`，则改变声明 `Circle` 或 `Square` 的方式，使 `Circle` 成为默认。

你可能还需要改变 `calculateArea` 函数。
