# 写给编程新手

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/ts-for-the-new-programmer.md) · [译文目录](../README.md)

恭喜你选择 TypeScript 作为你的第一语言之一——你已经做了很好的决定！

你可能已经听说 TypeScript 是 JavaScript 的"香味"或"变种"。  TypeScript(TS)和 JavaScript(JS)之间的关系在现代编程语言中相当独特，因此，更多地了解这种关系将有助于你理解 TypeScript 如何加入 JavaScript。

## 什么是 JavaScript？简史

JavaScript(又称 ECMAScript)开始其生活，是浏览器的简单脚本语言。在发明时，它预计会被用于一个网页中嵌入的代码的代码片段短片——写出几十行以上的代码会有些不寻常。由于这个原因，早期的网页浏览器执行这种代码的速度相当缓慢。不过随着时间的推移，JS 越来越受欢迎，网络开发者开始使用它来创造互动体验。

网页浏览器开发者通过优化其执行引擎(动态编译)，扩展可以使用它的东西(添加 APIs)，从而应对了 JS 的这种增加使用，这反过来又使得网页开发者使用它的程度更高。在现代网站上，你的浏览器经常运行着跨越数十万行代码的应用程序。这是"网"的长而渐进的增长，从一个简单的静态页面网络开始，逐渐演变成丰富_应用_各类型的平台。

超过此，JS 已经变得足够流行，可以在浏览器的上下文之外使用，例如使用节点.js 执行 JS 服务器。  JS 的"跑到任何地方"性质使得它成为了跨平台开发的吸引人的选择。  现在有很多开发者使用_只使用_JavaScript 来编程他们的整个堆栈！

概括地说，我们有一个语言被设计为快速使用，然后发展为一种完整的工具，用数百万行写应用程序。  每个语言都有自己的_quirks_——奇异和惊喜，JavaScript 的谦卑的开始使它拥有了这些的_很多。 举例来说：

- JavaScript 的平等运算符 (`==`) _coerces_它的操作，导致出乎意料的行为：

  ```js
  if ("" == 0) {
    // It is! But why??
  }
  if (1 < x < 3) {
    // True for *any* value of x!
  }
  ```

> 代码注释译文　就是这样！为什么？ ｜ * * * 值为 x 的真！

- JavaScript 还允许访问未存在的属性：

  ```js
  const obj = { width: 10, height: 15 };
  // Why is this NaN? Spelling is hard!
  const area = obj.width * obj.heigth;
  ```

> 代码注释译文　为什么是纳恩？拼写很困难！

大多数编程语言都会在这些类型的错误发生时出现错误，有些人会在编译时出现错误——在任何代码运行之前。在写小程序时，这种怪事令人烦恼但可管理;在写有上百行或上千行代码的应用程序时，这些不断的惊喜是一个严重的问题。

## TypeScript：一个静态类型检查器

我们之前说过，有些语言根本不允许这些杂乱无章的程序运行。检测代码中不运行的错误，称为_static check_。 确定什么是错误，什么不是基于运行的数值类型，称为静态_类型_检查。

TypeScript 检查一个程序在执行前出现错误，并基于 _kins 值_，使其成为_static 类型检查器_。  例如，上一个例子由于 `obj` 的 _type_而存在错误。  以下是发现的 TypeScript 错误：

```ts twoslash
// @errors: 2551
const obj = { width: 10, height: 15 };
const area = obj.width * obj.heigth;
```

### JavaScript 的带类型超集

TypeScript 与 JavaScript 有何关系？

#### 语法

TypeScript 是一种语言，属于 JavaScript 的_superset_：JS 语法因此是合法的 TS. 语法是指我们写文字形成程序的方式。  例如，这个代码有一个_语法_错误，因为它缺少一个 `)`：

```ts twoslash
// @errors: 1005
let a = (4
```

TypeScript 并不认为任何 JavaScript 代码因其语法而存在错误。  这意味着你可以拿走任何工作 JavaScript 代码，放入 TypeScript 文件，而不用担心它是如何写的。

#### 类型

然而，TypeScript 是一个_typed_superset，意思是它增加了关于如何使用不同类型的值的规则。 早先关于 `obj.heigth` 的错误不是_syntax_错误：这是错误地使用某种值(a_type_)的错误。

另一个例子是，这是你可以在浏览器中运行的 JavaScript 代码，它_will_ 日志一个值：

```js
console.log(4 / []);
```

这个综合-法律程序日志 `Infinity`。TypeScript 虽然认为数组的编号划分是非感官操作，并将发出错误：

```ts twoslash
// @errors: 2363
console.log(4 / []);
```

可能你真的_did_打算用数组来除数字，也许只是为了看看会发生什么，但大多数时候，虽然，这是编程错误。TypeScript 的类型检查器设计允许正确的程序通过，同时尽可能多地捕捉常见错误。(稍后，我们将会了解你可以用来配置 TypeScript 如何严格检查你的代码的设置。)

如果你将一些代码从 JavaScript 文件移动到 TypeScript 文件，则你可能会看到_type 错误_，这取决于代码的写法。  这些可能是代码的合理问题，或者 TypeScript 过于保守。 在整个指南中，我们将演示如何添加各种 TypeScript 语法来消除这些错误。

#### 运行时行为

TypeScript 也是一种保留 JavaScript 的_runtime 行为_的编程语言。  例如，在 JavaScript 中除以 0，就产生 `Infinity`，而不是扔出运行时例外。 原则上，TypeScript ** 绝不** 改变 JavaScript 代码的运行时行为。

这意味着如果将代码从 JavaScript 移动到 TypeScript，则**保证**运行的方式相同，即使 TypeScript 认为代码有类型错误。

保持和 JavaScript 相同的运行时行为是 TypeScript 的基调 Promise，因为它意味着你可以轻松地在两种语言之间过渡，而不用担心微妙的区别，这可能会使你的程序停止工作。

#### 已擦除的类型

大致来说，一旦 TypeScript 的编译器完成了对你的代码的检查，它就会_erases_ the 类型生成由此产生的"编译"代码。  这意味着，一旦你的代码编译出来，产生的平原 JS 代码就没有类型信息。

这也意味着 TypeScript 从不改变基于它推断的类型程序上的_行为_。 底线是，虽然在编译过程中你可能会看到类型错误，但类型系统本身对程序运行时的操作方式没有影响。

最后，TypeScript 不提供任何额外的运行时库。  你的程序会使用与 JavaScript 程序相同的标准库(或外部库)，所以没有额外的 TypeScript —— 特定框架可以学习。

## 学习 JavaScript 和 TypeScript

我们经常看到一个问题，“我该学 JavaScript 还是 TypeScript？”

答案是，没有 JavaScript，你就不能学习 TypeScript！TypeScript 与 JavaScript 共享语法和运行时行为，所以你对 JavaScript 的学习，都是帮助你同时学习 TypeScript。

程序员可以学习 JavaScript，但有许多资源;如果你正在写 TypeScript，你应该_不要_忽略这些资源。  例如，标记为 `javascript` 的 Stack Overflow 问题比 `typescript` 多大约 20 倍，但 `javascript` 问题中的_all_也适用于 TypeScript。

如果你发现自己正在搜索类似“ 如何排序 TypeScript 中的列表”，请记住：** TypeScript 是 JavaScript 的运行时，并带有编译时间类型检查器 **。TypeScript 中列表的排序方式与 JavaScript 中排序的方式相同。如果你找到一个直接使用 TypeScript 的资源，那也很好，但不要把自己限制在认为你需要 TypeScript——对于日常问题如何完成运行时任务的具体答案。

## 下一步

这是对日常 TypeScript 使用的语法和工具的简要概述。  从这里，你可以：

- 我们建议学习一些 JavaScript 基本知识：

- [微软的 JavaScript 资源](https://developer.microsoft.com/javascript/) 或单倍径
- [Mozilla Web Docs 上的 JavaScript 指南](https://developer.mozilla.org/docs/Web/JavaScript/Guide)

- 继续到 [JavaScript 程序员的 TypeScript](ts-for-js-programmers.md)
- 读取完整的手册 [从开始到完成](the-handbook.md)
- 探索 [播放场景示例](https://www.typescriptlang.org/play#show-examples) 系统
