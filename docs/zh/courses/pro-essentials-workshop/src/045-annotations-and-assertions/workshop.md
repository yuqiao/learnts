# Pro Essentials · 045-annotations-and-assertions

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/045-annotations-and-assertions/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 139 · 避免多余的类型标注

在标记为 `CODE` 的两节中，请查看你可以移除多少个标注而不引起 TypeScript 错误。

### 141 · as 和 as any

`handleFormData` 函数内部，看看能否修复类型错误。

你可能需要使用 `as` 或 `as any`。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions

### 142 · 全局类型声明中的 any

更改 `getObj` 的打法，使其返回一个带有 `a` 和 `b` 属性的对象。

注意 `JSON.parse` 如何返回 `any`！

## 第 2 节

### 143 - `as` 的限制

注意 `as` 如何有一定限度 - 它不能将字符串转换成数字。  但注意你如何把 `as` 连在一起

### 143.5 · 非空断言

感觉像 TypeScript_应该_知道 `searchParams.name` 从不是 `undefined`.  但并没有，因为 `.filter` 函数在作用域中与 `searchParams.name` 检查不同。

查看是否可以使用非 null 断言运算符告诉 TypeScript，`searchParams.name` 永远不是 `undefined`。

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-

### 144 - `@ts-ignore`

`@ts-ignore` 可用于忽略错误。  但注意它如何忽略以下行上的_all_错误。

第二个例子，注意我们是如何将 `@ts-ignore` 置于括号内的。  这意味着它只忽略了以下一行的错误。

考虑这比 `as any` 好还是更糟？

### 145 - `@ts-expect-error`

`@ts-expect-error` 可用于_expect_错误。  这意味着如果在下一行出现_ not_ 错误，它就会出错。

哪个更好？`@ts-ignore` 还是 `@ts-expect-error`？

## 第 3 节

### 146 · satisfies 运算符

`config` 对象正使用变量标注(`:` )附加注释。

调查一下为什么出现错误。那么，看看你是否可以在变量的值上使用 `satisfies` 而不是 `:` 来修正它们。

https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator

### 146.5 · 结合 typeof、keyof 与 satisfies

在 `configurations` 中，我们增加了一个 `staging` 的钥匙，我们不想在那里——但是我们没有得到一个类型错误在上面。

看看你能不能找到一个方法给 `configurations` 做注释这样我们就能在 `staging.notAllowed` 上得到一个错误，但是这也并不能打破 `Environment` 类型。

### 147 · 比较 satisfies、as 和变量类型标注

此文件中有三个标注。  第一个是用"as"。 第二种使用变量标注。 第三个用途 `satisfies`。

但实际上，每个标注是不正确的！`as` 太不安全了，另外两个有类型错误。

重构他们让类型错误离开。 结尾处，其中一方应使用 `satisfies`，一方应使用 `as`，一方应使用变量标注(`:`)。

### 148 · 同时使用 satisfies 与 as const

我们期望 `routes['/']['component']` 是 `Home` 的字面量字符串，`routes['/about']['component']` 是 `About` 的字面量字符串。 但他们不工作。

我们也在等待一个错误当我们指定一个错误的属性在 `routes` 上。此处为 `search`。

记住我们学到的 `as const`，看看能不能把它和 `satisfies` 结合。

考虑一下如果我们用 `:` 标注，为什么这样不行
