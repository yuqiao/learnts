# 出版社第 4 章样章 · 逐页译稿

Matt Pocock、Taylor Bell · [本地原始 PDF](../../../original/courses/essentials-chapter-4-sample.pdf) · [英文原文](../../../original/courses/sample/chapter-4.md) · [译文目录](../../README.md)

## 第 1 页

前面已经讲过为什么要用 TypeScript，现在开始学习怎么用。本章介绍类型标注和类型推断等关键概念，并带你写出类型安全的函数。

这一章值得花时间打好基础，后面学到的知识都会用到这里的内容。

### 类型标注

TypeScript 开发中最常见的工作之一是给代码加上类型标注。类型标注告诉 TypeScript 某个值应该具有什么类型。我们通常用冒号（`:`）标明变量或函数参数的类型。

### 4

```ts
E S S E N T I A L T Y PE S A N D 
```

```ts
A N NOTAT ION S
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 2 页

### 基本类型

TypeScript 有多个基本类型，你可以用来注释你的代码。 现列出几个最常见的：

```ts
let example1: string = "Hello World!";
let example2: number = 42;
let example3: boolean = true;
let example4: symbol = Symbol();
let example5: bigint = 123n;
let example6: null = null;
let example7: undefined = undefined;
```

这些类型中的每一款都用来告诉 TypeScript 什么是类型 a 变量或函数参数。基本类型如 `string`，`boolean`，`number` 等都覆盖。但是 TypeScript 对于 JavaScript 的特性也有你可能没有听说过的类型，例如 `bigint` 和 `symbol`。其还分别为 `null` 和 `undefined` 的类型。你可以在 TypeScript 中表达更为复杂的类型，如数组，对象，函数，以及更多(我们将在后面的章节中涵盖这些内容)。

### 函数参数类型标注

你将使用的最重要标注之一，是函数参数。例如，这里有一个 `logAlbumInfo` 函数，它包含一个 `title string`，一个 `trackCount number`，和一个 `isReleased boolean`：

```ts
const logAlbumInfo = (
  title: string,
```

```ts
  trackCount: number,
```

```ts
  isReleased: boolean,
) => {
  // implementation
};
```

每个参数的类型标注使 TypeScript 能够检查实参传递到函数的是否正确类型。如果类型不匹配，TypeScript 将会在任何违法的实参下显示一条红的横线：

```ts
logAlbumInfo("Black Gold", false, 15); // red squiggly line first under false, then under 15
```

> 代码注释译文　红线先在假线下，再在 15 线下

在前一个例子中，你首先会在 `false` 下获得一个错误，因为 `boolean` 无法被替换为数字。TypeScript 的错误说，这不能 " 转让 " `boolean`。如果你能这样修

```ts
logAlbumInfo("Black Gold", 20, 15); // red squiggly line under 15
```

> 代码注释译文　15 岁以下红斑线

你在 `15` 下仍然会有一个错误，因为数字不能被指定给 `boolean`。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 3 页

### 变量类型标注

和函数参数一样，你也可以给变量做注释。  你使用变量标注来明确告诉 TypeScript 你期望变量中的类型是什么呢。以下是一些变量及其相关类型的例子：

```ts
let albumTitle: string = "Midnights";
let isReleased: boolean = true;
let trackCount: number = 13;
```

注意每个变量名称在设定值前如何后面有一个 `:` 及其基本类型。

变量一旦被声明为带有特定的类型标注，TypeScript 将确保变量与你指定的类型保持兼容。  例如，这种重新安排将发挥作用：

```ts
let albumTitle: string = "Midnights";
```

```ts
albumTitle = "1989"; // albumTitle has been reassigned without error
```

> 代码注释译文　albumTitle 已无错误地重新赋值

但这一项会显示错误：

```ts
let isReleased: boolean = true;
```

```ts
isReleased = "yes"; // red squiggly line under isReleased
```

> 代码注释译文　isReleased 下的红色斜线

TypeScript 的静态类型检查可以在编译时间发现错误，这发生在你写代码时的幕后。

在前一个 `isReleased` 例中，错误消息为：

```ts
Type 'string' is not assignable to type 'boolean'.
```

换句话说，TypeScript 说它期望 `isReleased` 是 `boolean`，而是收到了 `string`。也有人警告你这些错误，

### 类型推断

TypeScript 赋予你几乎任何值的注释能力，变量，或代码中的函数。  你可能会想，“等等，我需要说明一切吗？如此多的代码。不用担心。在许多情况下，TypeScript 足够聪明，可以推断一个不存在的类型。  这叫类型推断

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 4 页

### 何时可以省略变量标注

让我们再看看变量标注的例子，但放弃标注：

```ts
let albumTitle = "Midnights";
let isReleased = true;
let trackCount = 13;
```

却没有加入说明，TypeScript 也并非抱怨。到底发生了什么？

尝试悬停光标在变量上，你可以看到以下内容：

```ts
// hovering over each variable name shows:
```

> 代码注释译文　悬停在每个变量名称上显示：

```ts
let albumTitle: string;
let isReleased: boolean;
let trackCount: number;
```

即便没有注解，TypeScript 也能推断出每个类型。

TypeScript 仍然表现为已附加注释的变量，警告你是否尝试指定它与它最初指定的类型不同。例如，如果你指定 `isReleased` 的 `boolean true` 并尝试将其重新指定为 `string`，TypeScript 将会给你一个错误消息：

```ts
let isReleased = true;
isReleased = "yes"; // red squiggly line under isReleased
// hovering over isReleased shows:
Type 'string' is not assignable to type 'boolean'.
```

> 代码注释译文　isReleased 下的红色斜线 ｜ 悬停显示于 isReleased：

TypeScript 推断一个变量的类型时，也会在其关联的方法上提供自动补全。  在这种情况下，由于 `albumTitle` 被推断为 `string`，所以打 `albumTitle.toUpper` 就可以为 `toUpperCase` 输入自动补全。

这是 TypeScript 中一个极强的部位。  这意味着你基本上不能给变量做注释，而你的 IDE 仍然会知道类型是什么。

### 函数形参的标注要求

推论不能在任何地方都有效。来看看如果从 `logAlbumInfo` 函数的参数中移除类型标注会怎样：

```ts
const logAlbumInfo = (
  title, // error: Parameter 'title' implicitly has an 'any' type.
  trackCount, // error: Parameter 'trackCount' implicitly has an 'any' type.
  isReleased, // error: Parameter 'isReleased' implicitly has an 'any' type.
) => {
  // rest of function body
};
```

> 代码注释译文　错误：参数标题含蓄地含有“ any” 类型。 ｜ 错误：参数 ' trackCount' 含蓄地具有“ any” 类型。 ｜ 错误：参数 ' isReleased' 含蓄地具有“ any” 类型。 ｜ 函数机体的其余部分

没有类型标注的函数参数，TypeScript 现在显示错误。 这是因为函数与变量有很大的不同。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 5 页

TypeScript 可以看到变量被分配到哪个值，因此可以对类型进行很好的猜测，但 TypeScript 单从函数参数中无法分辨出它应该是什么类型。

无法从使用中检测类型。如果你有一个 `add` 函数，它用了两个参数，TypeScript 将无法告诉它们应该是数字：

```ts
function add(a, b) {
  return a + b;
}
```

`a` 和 `b` 可以是字符串，布尔值，或者其他任何东西。  TypeScript 无法从函数机构得知他们应该是什么类型。因此，虽然推论在大多数情况下都有效，但函数参数是一个例外。 需要用 TypeScript 来说明。

NO T E 此规则有几种例外。 假设你正在绘制字符串的数组图。你将函数传递到 `.map`，它接收你目前绘制的字符串的实参：

```ts
const strings = ['a', 'b'];
strings.map(str => str.toUppercase());
```

如此，参数 `str` 不需要附加说明，因为 TypeScript 可以推断它是一个字符串。非常聪明！

### any 类型

`logAlbumInfo` 函数的参数上你刚刚遇到的错误相当可怕：

```ts
Parameter 'title' implicitly has an 'any' type.
```

当 TypeScript 不知道类型是什么时，它会给它分配 `any` 类型。

`any` 类型禁用 TypeScript 的类型系统。它可以关闭类型安全，因为它被分配到，这意味着任何可以被分配到它，任何属性都可以访问或分配到它，并且可以被称为函数：

```ts
let anyVariable: any = "This can be anything!";
```

```ts
anyVariable(); // no error
```

> 代码注释译文　无错误

```ts
anyVariable.deep.property.access; // no error
```

> 代码注释译文　无错误

运行时的代码会出错，但 TypeScript 并没有警告你！

你可以使用 `any` 类型关闭 TypeScript 中的错误消息，这可以是一个类型过于复杂无法描述时的有用的逃生舱门。 也有利于将遗产 JavaScript 代码库迁移到 TypeScript。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 6 页

使用 `any` 会破坏使用 TypeScript 的目的，

### 练习 4-1 · 函数参数的基本类型

让我们先用一个 `add` 函数，它需要两个布尔值参数，`a` 和 `b`，然后返回 `a` `+` `b`：

```ts
export const add = (a: boolean, b: boolean) => {
  return a + b; // red squiggly line under a + b
};
```

> 代码注释译文　a+b 下的红色线

调用 `add` 函数创建 `result` 变量，然后检查其是否等于 `number`：

```ts
const result = add(1, 2); // red squiggly line under 1
```

> 代码注释译文　1 以下的红色斜线

```ts
type test = Expect<Equal<typeof result,
  number>>; // red squiggly line under Equal through number
```

> 代码注释译文　等号下的红色斜线

使用库 `@totaltypescript/helpers` 的类型标注、`Expect` 和 `Equal` 来做练习测试。在这种情况下，你期望结果是一个数字。

目前，代码中有一些错误用红色的线标注。 第一条在 `add` 函数的 `return` 线上，这里有 `a` `+` `b`：

```ts
// hovering over a + b shows:
```

> 代码注释译文　悬停显示于 a +b 上：

```ts
Operator '+' cannot be applied to types 'boolean' and 'boolean'
```

`add` 函数呼叫中的 `1` 实参之后也出现错误：

```ts
Argument of type 'number' is not assignable to parameter of type 'boolean'
```

最后，你可以看到 `test` 结果存在错误，因为 `result` 目前被打成 `any`，这不等于 `number`。

你的挑战是考虑如何改变类型以让错误消失，并确保 `result` 是 `number`。过 `result` 去检查一下

见 https://totalts​.link​/essentials​-4​-1​/.

### 解答

常识告诉你，`add` 函数中的布尔值应该被某种 `number` 类型所取代。  如果你来自另一种语言，你可能会被诱惑尝试使用 `int` 或 `float`，但 TypeScript 只有 `number` 类型：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 7 页

```ts
function add(a: number, b: number) {
  return a + b;
}
```

做这个改变可以解决错误也给你一些其他奖金

如果你尝试用字符串而不是一个数字调用 `add` 函数，你将会得到一个错误，类型 `string` 无法指定给类型 `number`：

```ts
add("something", 2); // red squiggly line under something
```

> 代码注释译文　红色的线条在某物下

不仅如此，现在函数的结果也为大家推断：

```ts
const result = add(1, 2); // result is a number!
```

> 代码注释译文　结果是数字！

TypeScript 不仅可以推断变量，还可以推断函数的返回类型。

### 练习 4-2 · 为缺少标注的形参添加类型

在这个练习中，你有一个 `concatTwoStrings` 函数，形状与 `add` 函数类似。  它需要两个参数，`a` 和 `b`，并返回一个字符串：

```ts
const concatTwoStrings = (a, b) => {. // red squiggly line under a and b
  return [a, b].join(" ");
};
```

> 代码注释译文　a 和 b 下的红色斜线

`a` 和 `b` 参数有错误，没有用类型附加注释：

```ts
Parameter 'a' implicitly has an 'any' type.
```

```ts
Parameter 'b' implicitly has an 'any' type.
```

`result` 使用 `"Hello"` 和 `"World"` 调用 `concatTwoStrings` 并检查它是否为字符串时，不显示任何错误：

```ts
const result = concatTwoStrings("Hello", "World");
```

```ts
type test = Expect<Equal<typeof result, string>>;
```

你的工作是将一些函数参数标注加入 `concatTwo​` `Strings` 函数，让错误消失。

见 https://totalts​.link​/essentials​-4​-2​/.

### 解答

函数参数在 TypeScript 中总是需要标注。鉴此，让我们更新函数声明参数，使 `a` 和 `b` 都被指定为 `string`：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 8 页

```ts
const concatTwoStrings = (a: string, b: string) => {
  return [a, b].join(" ");
};
```

这一更改修复了错误。

对于加分项，返回类型将被推断为哪种类型？

```ts
const result = concatTwoStrings("Hello", "World"); // result is a string!
```

> 代码注释译文　结果是字符串！

### 练习 4-3 · 基本类型

TypeScript 显示类型不匹配时出错。以下一组例子显示 TypeScript 给你描述 JavaScript 的基本类型：

```ts
export let example1: string = "Hello World!";
export let example2: string = 42; // red squiggly line under example2
export let example3: string = true; // red squiggly line under example3
export let example4: string = Symbol(); // red squiggly line under example4
export let example5: string = 123n; // red squiggly line under example5
```

> 代码注释译文　例 2 下的红色斜线 ｜ 例下红色斜线 3 ｜ 实例 4 下的红色斜线 ｜ 例下红色斜线 5

也注意到有几处错误。悬停显示每条下划线变量上的任何相关错误消息。例如，悬停相对于 `example2` 显示此：

```ts
Type 'number' is not assignable to type 'string'.
```

`example3` 的类型错误告诉你：

```ts
Type 'boolean' is not assignable to type 'string'.
```

更改每个变量上的标注的类型，使错误消失。

见 https://totalts​.link​/essentials​-4​-3​/.

### 解答

以下每个例子代表 TypeScript 的基本类型之一，并附加说明如下：

```ts
let example1: string = "Hello World!";
let example2: number = 42;
let example3: boolean = true;
let example4: symbol = Symbol();
let example5: bigint = 123n;
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 9 页

已经看过 `string`、`number` 和 `boolean` 了。`symbol` 类型用于符号，用于保证属性键是独一无二的。  `bigint` 类型用于 JavaScript 比金特。

NO T EJavaScript 对数量可能有多大有一些限制。 超过 `Number.MAX_SAFE_INTEGER` 的数字无法可靠地加在一起。比金斯通过让我们在 JavaScript 中代表大量数字来解决了这个问题。

通常你不会这样给变量做注释。如果你删除了类型标注的清晰值，则不会有任何错误：

```ts
let example1 = "Hello World!";
let example2 = 42;
let example3 = true;
let example4 = Symbol();
let example5 = 123n;
```

这些基本的类型对于了解是有用的，即使你并不总需要这些来声明变量。

### 练习 4-4 · any 类型

以下称为 `handleFormData` 的函数，接受一个 `e` 键入为 `any`.  函数防止默认的形式提交行为，然后从形式数据创建对象并返回它：

```ts
const handleFormData = (e: any) => {
  e.preventDefault();
```

```ts
  const data = new FormData(e.terget);
```

```ts
  const value = Object.fromEntries(data.entries());
```

```ts
  return value;
};
```

以下是函数的测试，它创建了窗体，设置了 `innerHTML` 以添加一个输入，然后手动提交窗体。 提交时，你期望值等于你在那里所移植的形体值：

```ts
it("Should handle a form submit", () => {
  const form = document.createElement("form");
```

```ts
  form​.innerHTML = `
```

```ts
`;
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 10 页

```ts
  form.onsubmit = (e) => {
    const value = handleFormData(e);
```

```ts
    expect(value).toEqual({ name: "John Doe" });
  };
```

```ts
  form.requestSubmit();
```

```ts
  expect.assertions(1);
});
```

测试表格的方式并不一般，`handleFormData` 函数范围更广。

在代码的当前状态下，不存在红色的模糊线条。然而，在与 Vitest 一起运行测试时，会得到一个类似于以下错误：

```ts
This error originated in "any.problem.ts" test file.
It doesn't mean the error was thrown inside the file itself, but while it was running.
The latest test that might've caused the error is "Should handle a form submit".
It might mean one of the following:
- The error was thrown, while Vitest was running this test.
- This was the last recorded test before the error was thrown,
if error originated after test finished its execution.
```

为什么这个错误会发生？TypeScript 为何不给你一个错误？

也给大家一个线索。我们把一个恶心的字迹藏在里面。你能修好吗？见 https://totalts​.link​/essentials​-4​-4​/.

### 解答

在这种情况下，使用 `any` 完全没有帮助。事实上，`any` 标注似乎实际上关闭了类型检查！`any` 类型的，你可以随意对变量做任何你想做的事，TypeScript 也不会阻止它。使用 `any` 也可以禁用自动补全等有用的特性，这可以帮助你避免打字。操作代码错误是由 `e.terget` 的字号而不是 `e.target` 在创建 `FormData` 时造成的：

```ts
const handleFormData = (e: any) => {
  e.preventDefault();
```

```ts
  const data = new FormData(e.terget); // e.terget! Whoops!
```

```ts
  const value = Object.fromEntries(data.entries());
```

```ts
  return value;
};
```

如果 `e` 被正确打入，TypeScript 会立刻抓住错误。 未来我们会回到这个例子，

使用 `any` 可能看起来是一个快速的修复当你有困难如何正确类型的东西，但它可以回来咬你以后。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 11 页

### 对象字面量类型

接下来我们再讨论一些基本类型，对象类型用于描述对象的形状。 对象的每个属性都可以拥有自己的类型标注。  在定义对象类型时，你使用卷括号来包含属性及其类型：

```ts
const talkToAnimal = (animal: { name: string; type: string; age: number }) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

这种卷括号语法称为对象字面量类型。

### 对象的可选属性

你可以使用 `?` 操作符标记 `age` 属性的可选性：

```ts
const talkToAnimal = (animal: { name: string; type: string; age?: number }) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

这意味着你在拨打函数时不需要提供 `age` 属性。

类型标注与对象字面量的其中一个很酷之处是，它们为属性名称提供自动补全，同时你正在打字。例如，在调用 `talkToAnimal` 时，它会提供一个自动补全下拉菜单，其中包含 `name`，`type`，和 `age` 属性的建议。这可以节省很多时间，在有多个属性与类似名字时，它也帮助你避免打字。

### 练习 4-5 · 对象字面量类型

你在此拥有一个 `concatName` 函数，它接受 `first` 和 `last` 键的 `user` 对象：

```ts
const concatName = (user) => { // red squiggly line under user
  return `${user.first} ${user.last}`;
};
```

> 代码注释译文　用户下方的红色斜线

测试中期望将全名还原。  由于全名被退回，测试通过：

```ts
it("should return the full name", () => {
  const result = concatName({
    first: "John",
    last: "Doe",
  });
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 12 页

```ts
  type test = Expect<Equal<typeof result, string>>;
```

```ts
  expect(result).toEqual("John Doe");
});
```

然而，`concatName` 函数中的 `user` 参数上有一个熟悉的错误：

```ts
Parameter 'user' implicitly has an 'any' type.
```

从 `concatName` 函数体中可以得知它期望 `user.first` 和 `user.last` 是字符串。  你怎能确保类型的 `user` 参数拥有这些属性，并且它们是正确的类型？

见 https://totalts​.link​/essentials​-4​-5​/.

### 解答

要将 `user` 参数标注为对象，你可以使用卷括号语法。  让我们首先将 `user` 参数标注为空对象：

```ts
const concatName = (user: {}) => {
  return `${user.first} ${user.last}`; // red squiggly line under .first and .last
};
```

> 代码注释译文　红线在.first 和.last 下

错误会改变，这就是进步。错误现在出现在函数返回的 `.first` 和 `.last` 下：

```ts
Property 'first' does not exist on type '{}'.
Property 'last' does not exist on type '{}'.
```

要纠正这些错误，你需要将 `first` 和 `last` 属性添加到类型标注中：

```ts
const concatName = (user: { first: string; last: string }) => {
  return `${user.first} ${user.last}`;
};
```

现在 TypeScript 知道 `user` 的 `first` 和 `last` 属性都是字符串，测试通过。

### 练习 4-6 · 可选属性的类型

以下是 `concatName` 函数版本，更新后如果没有提供姓氏，只返回第一个名字：

```ts
const concatName = (user: { first: string; last: string }) => {
  if (!user.last) {
    return user.first;
  }
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 13 页

```ts
  return `${user.first} ${user.last}`;
};
```

和以前一样，TypeScript 在测试函数只返回第一个名字时会给你一个错误：

```ts
it("should return only the first name if last name not provided", () => {
  const result = concatName({
    first: "John",
  }); // red squiggly line under {first: "John"}
```

> 代码注释译文　{first: "John"} 下的红色斜线

```ts
  type test = Expect<Equal<typeof result, string>>;
```

```ts
  expect(result).toEqual("John");
});
```

这次整个 `{first: "John"}` 对象用红色下划线，错误消息写着：

```ts
Argument of type '{ first: string; }' is not assignable to
  parameter of type '{ first: string; last: string; }'.
Property 'last' is missing in type '{ first: string; }' but
  required in type '{ first: string; last: string; }'.
```

错误告诉你你缺少一个属性，但错误是不正确的。你确实想要支持只包含 `first` 属性的对象。换句话说，`last` 需要可选。

你将如何更新此函数以修正错误？见 https://totalts​.link​/essentials​-4​-6​/.

### 解答

类似设置函数参数作为可选性时，你可以使用问号(`?`)指定对象的属性是可选性：

```ts
function concatName(user: { first: string; last?: string }) {
  // implementation
}
```

添加 `?:` 表示 TypeScript 不需要存在属性。

如果你在函数机体的 `last` 属性上悬停，你会看到 `last` 属性是 `string | undefined`：

```ts
// hovering over user.last shows:
(property) last?: string | undefined
```

> 代码注释译文　悬停超过用户。 last 显示：

也就是说，这是 `string` 或 `undefined`。也有点用 TypeScript 将来你会看到更多词汇。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 14 页

### 类型别名

至今为止，你一直在声明你的类型内含，这对这些简单的例子是好的，但在一个真正的应用中，你将会有类型在整个应用中重复很多。可能他们是用户、产品或其他特定域的类型，你不需要在每一个需要它的文件里重复同样的类型定义。

`type` 关键词就在这里出现。  它允许你定义类型一次，并在多个地方使用：

```ts
type Animal = {
  name: string;
  type: string;
  age?: number;
};
```

也用这个名字来称呼你需要使用的类型。

要用 `Animal` 类型创建新的变量，你将在变量名称后添加为类型标注：

```ts
let pet: Animal = {
  name: "Karma",
  type: "cat",
};
```

也可以使用函数中的 `Animal` 类型别名代替对象类型标注

```ts
const getAnimalDescription = (animal: Animal) => {};
```

并用你的 `pet` 变量调用函数：

```ts
const desc = getAnimalDescription(pet);
```

类型别名可以是对象，但也可以使用基本类型：

```ts
type Id = string | number;
```

以后我们会更详细地讨论这个语法(这叫做联合类型)，`Id` 可以是 `string` 或单 `number`。

使用类型别名是保证类型定义有单一的真理来源的好办法，这让将来更方便地做出改变。

### 跨模块共享类型

类型别名可以在自己的.ts 文件中创建，并导入到你需要它们的文件，当多处共享类型或当类型定义变得太大时，此功能是有用的：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 15 页

```ts
// In shared-types.ts
```

> 代码注释译文　共享的类型个。 ts

```ts
export type Animal = {
  width: number;
  height: number;
};
```

```ts
// In index.ts
import type { Animal } from "./shared-types";
```

> 代码注释译文　指数

作为一个惯例，你甚至可以创建自己的。 类型 .ts 文件，这有助于将你的类型定义与其它代码分开。

### 练习 4-7 · type 关键字

以下代码在多个地方使用相同的类型：

```ts
const getRectangleArea = (rectangle: { width: number; height: number }) => {
  return rectangle.width * rectangle.height;
};
```

```ts
const getRectanglePerimeter = (rectangle: {
  width: number;
  height: number;
}) => {
  return 2 * (rectangle.width + rectangle.height);
};
```

`getRectangleArea` 和 `getRectanglePerimeter` 函数都与 `width` 和 `height` 属性在一个 \\ `rectangle` 对象中。

所有函数的测试都通过了：

```ts
it("should return the area of a rectangle", () => {
  const result = getRectangleArea({
    width: 10,
    height: 20,
  });
```

```ts
  type test = Expect<Equal<typeof result, number>>;
```

```ts
  expect(result).toEqual(200);
});
```

```ts
it("should return the perimeter of a rectangle", () => {
  const result = getRectanglePerimeter({
    width: 10,
    height: 20,
  });
```

```ts
  type test = Expect<Equal<typeof result, number>>;
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 16 页

```ts
  expect(result).toEqual(60);
});
```

也有机会让重构清理干净。你怎么能使用 `type` 关键词来让这个代码更可读？

见 https://totalts​.link​/essentials​-4​-7​/.

### 解答

你可以使用 `type` 关键词创建 `Rectangle` 类型，其中 `width` 和 `height` 属性：

```ts
type Rectangle = {
  width: number;
  height: number;
};
```

使用 `type` 别名创建后，可以更新 `getRectangleArea` 和\`getRectanglePerimeter` 函数，使用 `Rectangle` 类型：

```ts
const getRectangleArea = (rectangle: Rectangle) => {
  return rectangle.width * rectangle.height;
};
```

```ts
const getRectanglePerimeter = (rectangle: Rectangle) => {
  return 2 * (rectangle.width + rectangle.height);
};
```

这使得代码更加简洁，并给你一个 `Rectangle` 类型的单一的真理来源。

### 数组

也可以描述 TypeScript 中的数组的类型。 做这个有两种不同的语法。  第一个选项是方形括号语法，它与你迄今为止的类型标注相似，但结尾处加上两个方括号(`[ ]`)以表示数组：

```ts
let albums: string[] = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];
```

```ts
let dates: number[] = [1965, 1966, 1967];
```

第二个选择是明确使用带有角括号的 `Array` 类型(`< >`)，其中包含数组将持有的数据的类型：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 17 页

```ts
typescript
let albums: Array<string> = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];
```

这两个语法都等同，但方形括号语法在创建数组时更为简洁。  TypeScript 发布错误消息的方式也如此。将这个角度括号的语法放在心上;

### 对象数组

你在注释数组对象时有多个选择。你可以指定内在对象：

```ts
type ArrayOfAlbums = { artist: string; title: string; year: number }[]
```

或者可以使用 `type` 别名，用 `Array<>` 或附件的方括号包扎：

```ts
type Album = { artist: string; title: string; year: number }
type ArrayOfAlbums = Array<Album>; // option 1
type ArrayOfAlbums = Album[]; // option 2
```

> 代码注释译文　备选案文 1 ｜ 备选案文 2

最后，你可以像这样使用类型：

```ts
// create an array of Albums
let selectedDiscography: ArrayOfAlbums = [
  {
    artist: "The Beatles",
    title: "Rubber Soul",
    year: 1965,
  },
  {
    artist: "The Beatles",
    title: "Revolver",
    year: 1966,
  },
];
```

> 代码注释译文　创建专辑的数组

如果你尝试用一个与类型不符的项目更新数组，TypeScript 将会给你一个错误：

```ts
selectedDiscography.push({name: "Karma", type: "cat"};) // red squiggly line under name
// error message:
// Argument of type '{ name: string; type: string; }' is not
   assignable to parameter of type 'Album'.
```

> 代码注释译文　名称下的红色斜线 ｜ 错误消息： ｜ 类型'{名称：字符串;类型：字符串;}中的实参不是

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 18 页

### 元组

元组允许你指定一个具有固定元素数的数组，其中每个元素都有自己的类型。创建元组类似于数组的平方括号语法，但方括号中包含类型而不是辅以变量名称：

```ts
// Tuple
let album: [string, number] = ["Rubber Soul", 1965];
```

```ts
// Array
let albums: string[] = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];
```

元组对组合相关信息有用，而无需创建新的类型。  例如，如果你想用其剧本计数来组一张专辑，你可以做这样的事情：

```ts
let albumWithPlayCount: [Album, number] = [
  {
    artist: "The Beatles",
    title: "Revolver",
    year: 1965,
  },
  10000,
];
```

现在 `albumWithPlayCount` 元组可以和数组类似地进行索引——在指数 `0` 是 `Album`，在指数 `1` 是 `1000`。

### 具名元组

为增加元组的清晰度，可以在方括号内为类型的每个字母添加名称：

```ts
type MyTuple = [album: Album, playCount: number];
```

这在你拥有一个具有大量元素的元组或者想要使代码更可读时会有帮助。

元组的名字在运行时时没有做任何事情;

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 19 页

### 练习 4-8 · 数组类型

考虑以下购物车代码：

```ts
type ShoppingCart = {
  userId: string;
};
```

```ts
const processCart = (cart: ShoppingCart) => {
  // Do something with the cart in here
};
```

> 代码注释译文　帮我把车开过来

```ts
processCart({
  userId: "user123",
  items: ["item1", "item2", "item3"], // red squiggly line under items
});
```

> 代码注释译文　项下红色的斜线

我们有一个 `ShoppingCart` 的 `type` 别名，目前有一个 `userId` 属性的类型 `string`.  `processCart` 函数采用类型 `ShoppingCart` 的 `cart` 参数。 执行此计划目前并不重要。重要的是，当你呼叫 `processCart` 时，你正在用 `userId` 和 `items` 属性的对象中通过，而字符串的数组是一个对象。

在 `items`` 下有错误信息：

```ts
Argument of type '{ userId: string; items: string[]; }' is not
  assignable to parameter of type 'ShoppingCart'.
Object literal may only specify known properties, and
  'items' does not exist in type 'ShoppingCart'.
```

如错误消息指出，目前 `ShoppingCart` 类型上没有名为 `items` 的属性。  你将如何修改类型以修正此错误？

见 https://totalts​.link​/essentials​-4​-8​/.

### 解答

对于 `ShoppingCart` 例子，在使用平方括号语法时，定义 `item` 字符串中的数组将类似以下：

```ts
type ShoppingCart = {
  userId: string;
  items: string[];
};
```

有了这个，你必须用 `items` 作为数组通过。 单字符串或其他类型会导致类型错误。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 20 页

另一个语法是明确地写 `Array`，并在括号中通过一个类型：

```ts
type ShoppingCart = {
  userId: string;
  items: Array<string>;
};
```

### 练习 4-9 · 对象数组

考虑这个 `processRecipe` 函数，包含 `Recipe` 类型：

```ts
type Recipe = {
  title: string;
  instructions: string;
};
```

```ts
const processRecipe = (recipe: Recipe) => {
  // Do something with the recipe in here
};
```

> 代码注释译文　做点什么，在这里的食谱

```ts
processRecipe({
  title: "Chocolate Chip Cookies",
  ingredients: [
    { name: "Flour", quantity: "2 cups" },
    { name: "Sugar", quantity: "1 cup" },
    // other ingredients here...
  ],
  instructions: "...",
});
```

> 代码注释译文　这里还有其它成分..。

函数的称谓包含 `title`，`instructions`，和 `ingredients` 属性的天体，但因为 `Recipe` 类型目前没有 `ingredients` 属性，所以有错误：。

```ts
Argument of type '{title: string; ingredients: {
  name: string;
  quantity: string; }[];
  instructions: string;
}' is not assignable to parameter of type 'Recipe'.
```

```ts
Object literal may only specify known properties, and 'ingredients'
does not exist in type 'Recipe'.
```

通过将你所看到的与打字对象属性合并，并与数组工作，你将如何指定 `Recipe` 类型的成分？

见 https://totalts​.link​/essentials​-4​-9​/.

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 21 页

### 解答

表达一个数组对象有几种不同的方式。 一种方法是创建一个新的 `Ingredient` 类型，你可以用它来表示数组中的对象：

```ts
type Ingredient = {
  name: string;
  quantity: string;
};
```

然后，`Recipe` 类型可以更新，以包含类型 `Ingredient[]` 中的 `ingredients` 属性：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Ingredient[];
};
```

这个解决方案读得很好，修正错误，并帮助创建一个你域模型的心理映射。

如前所示，使用 `Array<Ingredient>` 语法也会起作用：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Array<Ingredient>;
};
```

也可以使用方括号指定 `Recipe` 类型上的 `ingredients` 属性作为内置对象字面量：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: {
    name: string;
    quantity: string;
  }[];
};
```

或使用带有对象字面量的 `Array<>` 内置：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Array<{
    name: string;
    quantity: string;
  }>;
};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 22 页

内在办法是有益的，但我们倾向于提取，而不是新的类型。这意味着如果你的应用程序中的另一部分需要使用 `Ingredient` 类型，它可以。

### 练习 4-10 · 元组

这里有一个 `setRange` 函数，它用数组的数字：

```ts
const setRange = (range: Array) => {
  const x = range[0];
  const y = range[1];
```

```ts
  // Do something with x and y in here
  // x and y should both be numbers!
```

> 代码注释译文　做一些与 x 和 y 在这里 ｜ 两者都应该是数字！

```ts
  type tests = [
    Expect<Equal<typeof x, number>>, // red squiggly line under Equal<> statement
    Expect<Equal<typeof y, number>>, // red squiggly line under Equal<> statement
  ];
};
```

> 代码注释译文　Equal_QQ 语句下的红色斜线

在函数中，你抓数组的第一个元素并指定给 `x`，你抓数组的第二个元素并指定给 `y`.  `setRange` 函数的两次测试目前都失败了。

使用 `// @ts-expect-error` 指令，你会发现更多需要修复的错误。记得这个指令告诉 TypeScript 你知道下一行会出现错误，它应该忽略它。 将获得 `// @ts-expect-error` 线下的红线：

```ts
// both of these show a red squiggly line under the ts-expect-error directive
```

> 代码注释译文　这两条都显示在 Ts -expect -error 指令下一条红线

```ts
// @ts-expect-error too few arguments
setRange([0]);
```

```ts
// @ts-expect-error too many arguments
setRange([0, 10, 20]);
```

`setRange` 函数的代码需要更新的类型标注来指定它只接受两个数字的元组。

见 https://totalts​.link​/essentials​-4​-10​/.

### 解答

在这种情况下，你会更新 `setRange` 函数，使用元组语法，而不是数组语法：

```ts
const setRange = (range: [number, number]) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 23 页

如果想要给元组添加更多的清晰度，你可以为类型中每个添加名称：

```ts
const setRange = (range: [x: number, y: number]) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

### 练习 4-11 · 元组的可选成员

这个 `goToLocation` 函数取用坐标的数组。  每个坐标都有 `latitude` 和 `longitude`，两者均为数字，还有一个可选的 `elevation`，也是数字：

```ts
const goToLocation = (coordinates: Array) => {
  const latitude = coordinates[0];
  const longitude = coordinates[1];
  const elevation = coordinates[2];
```

```ts
  // Do something with latitude, longitude, and elevation in here
```

> 代码注释译文　做点什么，有纬度，经度，高地在这里

```ts
  type tests = [
    Expect<Equal<typeof latitude, number>>, // red squiggly line under Equal<> statement
    Expect<Equal<typeof longitude, number>>, // red squiggly line under Equal<> statement
    Expect<Equal<typeof elevation, number | undefined>>,
  ];
};
```

> 代码注释译文　Equal_QQ 语句下的红色斜线

你的挑战是更新 `coordinates` 参数的类型标注，以指定它应该是三个数字的元组，其中第三个数字是可选的。

见 https://totalts​.link​/essentials​-4​-11​/.

### 解答

这里的固定是向元组的成员提供可选的修饰(`?`)：

```ts
const goToLocation = (
  coordinates: [latitude: number, longitude: number, elevation?: number],
) => {};
```

数值是明确的，使用 `?` 修改符指定 `elevation` 是一个可选的数字。 几乎看起来像一个对象，

或者，如果你不想使用命名为元组的修改符，可以在定义后使用 `?` 修改符：

```ts
const goToLocation = (coordinates: [number, number, number?]) => {};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 24 页

### 向函数传递类型

让我们回顾一下前面讨论的 `Array` 类型：

```ts
Array<string>;
```

这个类型描述字符串的数组。 以实参为例，你将传递类型( `string`)到另一个类型( `Array`)。

有很多其他类型可以作为实参接收类型，如 `Promise<string>`，`Record<string, string>` 等，等等。  在其中的每一个中，你使用角括号将一个类型传递给另一个类型，但你也可以使用该语法将类型传递给函数。

### 向 Set 传入类型实参

`Set` 是 JavaScript 特性，代表着一个独特的值集合。  要创建 `Set`，请使用 `new` 关键词并呼叫 `Set`：

```ts
const formats = new Set();
```

如果在 `formats` 变量上悬停，可以看到它被打成 `Set<unknown>`：

```ts
// hovering over formats shows:
const formats: Set<unknown>;
```

> 代码注释译文　悬停格式显示：

也因为 `Set` 不知道类型应该是什么！你还没有通过任何值，因此它默认为 `unknown` 类型。下一章将更深入地审视 `unknown`。

让 TypeScript 知道类型你想要 `Set` 持有的其中一个方法是通过一些初始值：

```ts
const formats = new Set(["CD", "DVD"]);
```

在这种情况下，由于你在创建 `Set` 时指定了两个字符串，TypeScript 知道 `formats` 是字符串中的 `Set`：

```ts
// hovering over formats shows:
const formats: Set<string>;
```

> 代码注释译文　悬停格式显示：

却并非总能确切知道自己在创建时想要传递给 `Set` 的价值观。你可能想要创建一个空的 `Set`，你知道它会稍后持有字符串。

为此，你可以使用角度括号语法将类型传递到 `Set`：

```ts
const formats = new Set<string>();
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 25 页

现在 `formats` 并且加入一个字符串以外的任何内容都会失败：

```ts
formats.add("Digital"); // this works
```

> 代码注释译文　这个有用

```ts
formats.add(8); // red squiggly line under 8
```

> 代码注释译文　8 以下的红色斜线

```ts
// hovering over 8 shows:
```

> 代码注释译文　悬停显示于 8：

```ts
Argument of type 'number' is not assignable to parameter of type 'string'
```

这在 TypeScript 中是一件很重要的事你可以将类型以及值传递到函数。

### 哪些函数可以接受类型实参

大部分 TypeScript 的函数无法接收类型。  例如，让我们看看 DOM 打字时出现的 `document.getElementById`。通常情况下，你可能想要通过类型时，请拨打 `document.get​` `ElementById`。你想要获取一个音频元素：

```ts
const audioElement = document.getElementById("player");
```

你知道 `audioElement` 会变成 `HTMLAudioElement`，所以似乎你应该能够把它传给 `document.getElementById`。无法在芬兰生活，

```ts
const audioElement = document.getElementById<HTMLAudioElement>("player");
// red squiggly line under HTMLAudioElement
```

> 代码注释译文　HTML 音频元素下红色的斜线

当你在 `HTMLAudioElement` 上悬停时，错误告诉你它期望 0 类型实参，但你通过了它 1——在这种情况下，`player`。

你可以看到函数能否通过悬停接收类型实参。让我们试试悬停和 `.getElementById`：

```ts
// hovering over .getElementById shows:
(method) Document.getElementById(elementId: string): HTMLElement | null
```

> 代码注释译文　悬停完毕。  getElementById 显示：

注意 `.getElementById` 在悬浮中没有角括号，

让我们把它与一个能够接收类型参数的函数对比，比如：`document.querySelector`：

```ts
const audioElement = document.querySelector("#player");
```

```ts
// hovering over .querySelector shows:
(method) ParentNode.querySelector<Element>(selectors: string): Element | null
```

> 代码注释译文　悬停完毕。  querySelector 显示：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 26 页

这个类型定义显示 `.querySelector` 在括号前有一些角括号。 括号中为默认值——在此情况下为 `Element`.  要修正代码，你可以用 `.querySelector` 替换 `.getElementById`，并使用 `#player` 选择器来查找音频元素：

```ts
const audioElement = document.querySelector<HTMLAudioElement>("#player");
```

所有事情都正常工作。

要确定函数能否收到类型实参，请在它上面悬停，并检查它是否有角括号。

### 练习 4-12 · 向 Map 传入类型

你正在创建 `Map`，JavaScript 特性，代表字典。在这种情况下，你想要通过一个键的编号和一个值的对象：

```ts
const userMap = new Map();
```

```ts
userMap.set(1, { name: "Max", age: 30 });
```

```ts
userMap.set(2, { name: "Manuel", age: 31 });
```

```ts
// @ts-expect-error // red squiggly line under @ts-expect-error
userMap.set("3", { name: "Anna", age: 29 });
```

> 代码注释译文　@ts-expect-error 下红线

```ts
// @ts-expect-error // red squiggly line under @ts-expect-error
userMap.set(3, "123");
```

> 代码注释译文　@ts-expect-error 下红线

`@ts-expect-error` 指令下有红线，因为目前 `Map` 允许任何键值和值的类型：

```ts
// hovering over Map shows:
var Map: MapConstructor
```

> 代码注释译文　悬停显示地图：

```ts
new () => Map<any, any> (+3 overloads)
```

你将如何使用类型的 `userMap` 键使密钥必须是数字，而值是带有 `name` 和 `age` 属性的对象？

见 https://totalts​.link​/essentials​-4​-12​/.

### 解答

解决这个难题有几种不同的方法，首先要创建一个 `User` 类型：

```ts
type User = {
  name: string;
  age: number;
};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 27 页

遵循你迄今看到的规律，你可以将 `number` 和 `User` 作为 `Map` 的类型：

```ts
const userMap = new Map<number, User>();
```

某些函数可以收到多个类型实参。在这种情况下，`Map` 构造函数可以收到两个类型：一个是键，一个是值。

有了这个变化，错误就会消失，你不能再将不正确的类型传递到 `userMap.set` 函数中。

你也可以在代码中直接表达 `User` 类型：

```ts
const userMap = new Map<number, { name: string; age: number }>();
```

### 练习 4-13 · JSON.parse() 不接受类型实参

考虑以下代码，该代码使用 `JSON.parse()` 来解析一些 JSON：

```ts
const parsedData = JSON.parse<{
  name: string; // red squiggly line under the full {} argument
  age: number;
}>('{"name": "Alice", "age": 30}');
```

> 代码注释译文　完全的 QQ 参数下的红色斜线

`JSON.parse` 类型参数下目前存在一个错误：

```ts
Expected 0 type arguments, but got 1.
```

检查 `parsedData` 中的类型的测试目前失败，因为输入为 `any` 而不是预期的类型：

```ts
type test = Expect<
  Equal<
    // red squiggly line under the full Equal<>
    typeof parsedData,
    {
      name: string;
      age: number;
    }
  >
>;
```

> 代码注释译文　完全平等下红色的斜线 QQ

```ts
it("Should be the correct shape", () => {
  expect(parsedData).toEqual({
    name: "Alice",
    age: 30,
  });
});
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 28 页

也试图通过类型实参到 `JSON.parse` 函数，测试错误告诉你，`parsed` 的类型并不是你所期望的。  属性 `name` 和 `age` 没有被识别。

为什么这样？什么样的方法可以纠正这些类型错误？

见 https://totalts​.link​/essentials​-4​-13​/.

### 解答

让我们更仔细地看看你在通过类型实参到 `JSON.parse` 时得到的错误信息：

```ts
Expected 0 type arguments, but got 1.
```

此信件表明，TypeScript 在呼叫 `JSON.parse` 时不会期望在括号中有任何任何内容。要解决这个错误，可以删除角括号：

```ts
const parsedData = JSON.parse('{"name": "Alice", "age": 30}');
```

现在 `.parse` 正收到类型实参的正确数字，TypeScript 是高兴的。  然而，你想要你解析的数据有正确的类型。悬停超过 `JSON.parse`，你可以看到它的类型定义：

```ts
JSON.parse(text: string, reviver?: ((this:
  any, key: string, value: any) => any) undefined): any
```

它总是返回 `any`，这有点问题。

为了绕过这个问题，你可以给 `parsedData` a 变量类型标注与 `name: string` 和 `age: number`：

```ts
const parsedData: {
  name: string;
  age: number;
} = JSON.parse('{"name": "Alice", "age": 30}');
```

现在，你已经按自己的意愿输入了 `parsedData`。

之所以能成功，是因为 `any` 禁用类型检查。  所以，你可以分配它任何你想要的类型。也可以指派一些不合理的东西，`number`，以及 TypeScript 也不愿抱怨：

```ts
const parsedData: number = JSON.parse('{"name": "Alice", "age": 30}');
```

这比“类型安全”更“类型信仰”。你希望 `parsed​` `Data` 是你期望的类型。这取决于我们保持类型标注与实际数据的最新数据。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 29 页

### 为函数标注类型

也请我们再研究一些说明函数参数的更多方法。

### 可选参数

对于函数参数是可选的，可以在 `:` 之前添加 `?` 修改符。 说你想在 `logAlbumInfo` 函数上加一个可选的 `releaseDate` 参数。  你可以这样做：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  releaseDate?: string,
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

现在可以给 `logAlbumInfo` 打电话，并包括发布日期字符串或者将其排除在外：

```ts
logAlbumInfo("Midnights", 13, true, "2022-10-21");
```

```ts
logAlbumInfo("American Beauty", 10, true);
```

悬停在可选 `releaseDate` 参数上显示，它现在被打入 `string | undefined`。

讨论一下 `|` 符号，但这意味着参数可以是 `string` 或或时间 `undefined`。 完全通过 `undefined` 作为第二个实参是可以接受的，或者可以完全省略。

### 默认参数

除了将参数标记为可选性外，还可以通过使用 `=` 运算符来设定参数的默认值。

例如，如果没有提供格式，你可以将 `format` 设置为默认为 `"CD"`：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  format: string = "CD",
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 30 页

`: string` 的标注也可以省略，因为它可以从提供的值中推断 `format` 参数的类型，这是类型推断的又一个很好的例子：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  format = "CD",
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

### 函数返回类型

除了设置参数类型外，还可以设置函数的返回类型。  你可以在参数列表的括号结尾后放置一个 `:` 和类型，以此对函数的返回类型进行注释。  `logAlbumInfo` 函数的函数返回字符串：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
): string => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

如果函数返回的值与指定的类型不符，TypeScript 将显示一个错误：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
): string => {
  return 123; // red squiggly line under 123
};
```

> 代码注释译文　123 线以下的红色斜线

返回类型用于当你想要确保函数返回一个特定的类型值时。

### 剩余参数

和 JavaScript 一样，TypeScript 通过使用 `...` 语法支持剩余参数，用于最终参数，这使得你可以将任意编号的实参传递到函数。  例如，这个 `printAlbumFormats` 的设置是为了接受一个 `album` 和任意一个编号的 `formats`：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 31 页

```ts
function getAlbumFormats(album: Album, ...formats: string[]) {
  return `${album.title} is available in the following formats: ${formats.join(
    ", ",
  )}`;
}
```

以 `...formats` 语法和一系列字符串组合宣告参数，让我们在任意数量的字符串中传递到函数

```ts
getAlbumFormats(
  { artist: "Radiohead", title: "OK Computer", year: 1997 },
  "CD",
  "LP",
  "Cassette",
);
```

或甚至以字符串的数组扩散：

```ts
const albumFormats = ["CD", "LP", "Cassette"];
```

```ts
getAlbumFormats(
  { artist: "Radiohead", title: "OK Computer", year: 1997 },
  ...albumFormats,
);
```

这意味着 `formats` 将作为数组传递给函数。

作为替代，你可以使用 `Array<>` 语法：

```ts
function getAlbumFormats(album: Album, ...formats: Array<string>) {
  // function body
}
```

> 代码注释译文　函数车体

### 函数类型

我们已演示过如何使用类型标注来指定函数参数的类型，但你也可以使用 TypeScript 来描述函数本身的类型。 使用下列语法可以做到这一点：

```ts
type Mapper = (item: string) => number;
```

这是对一个接受 `string` 且返回 `number` 的函数的类型别名。

然后，你可以使用这个来描述一个回调函数函数传递到另一个函数：

```ts
const mapOverItems = (items: string[], map: Mapper) => {
  return items.map(map);
};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 32 页

或者，你可以声明它内在：

```ts
const mapOverItems = (items: string[], map: (item: string) => number) => {
  return items.map(map);
};
```

这使得你可以通过一个函数到 `mapOverItems`，更改数组中项目值：

```ts
const arrayOfNumbers = mapOverItems(["1", "2", "3"], (item) => {
  return parseInt(item) * 100;
});
```

函数类型与函数定义一样灵活。  你可以声明多个参数，剩余参数，和可选参数：

```ts
// Optional parameters
type WithOptional = (index?: number) => number;
```

> 代码注释译文　备选参数

```ts
// Rest parameters
type WithRest = (...rest: string[]) => number;
```

> 代码注释译文　剩余参数

```ts
// Multiple parameters
type WithMultiple = (first: string, second: string) => number;
```

> 代码注释译文　多个参数

### void 类型

某些函数不归还任何东西。但他们并没有产生价值。一个伟大的例子是 `console.log`：

```ts
const logResult = console.log("Hello!");
```

你期望 `logResult` 是什么类型吗？在 JavaScript 中，值为 `undefined`。  如果你使用 `console.log(logResult)`，那你就会在控制台上看到。但是，TypeScript 对于这些情形有特殊的类型，因为函数的返回值应该被故意忽略。 也叫 `void`，如果你在 `console.log` 的 `.log` 上悬停，你会看到它返回 `void`：

```ts
(method) Console.log(...data: any[]): void
```

所以，`logResult` 也是 `void` 的。  TypeScript 的口号是“无视函数呼叫的结果 ”。

### 异步函数

你已经看到如何强烈地输入函数通过返回类型返回的值：

```ts
const getUser = (id: string): User => {
  // function body
};
```

> 代码注释译文　函数车体

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 33 页

但当函数是异步时，情况会怎样呢？

```ts
const getUser = async (id: string): User => { // red squiggly line under User
  // function body
};
// hovering over User shows:
The return type of an async function or method must be
the global Promise type. Did you mean to write 'Promise'?
```

> 代码注释译文　用户下红色的斜线 ｜ 函数车体 ｜ 悬停显示用户：

幸运的是，TypeScript 的错误信息在这里很有帮助。告诉你一个星系函数的返回类型必须是 `Promise`，这样你就可以通过 `User` 改为：`Promise`：

```ts
const getUser = async (id: string): Promise<User> => {
  const user = await db​.users​.get(id);
```

```ts
  return user;
};
```

现在，你的函数必须返回一个 `Promise`，它会解决到 `User`。

### 练习 4-14 · 可选函数参数

这儿有一个 `concatName` 函数，它的执行需要两个 `string` 参数，`first` 和 `last`。

如果 `last` 没有通过，返回的只是 `first` 名称。否则，它会返回 `first`，与 `last` 合体：

```ts
const concatName = (first: string, last: string) => {
  if (!last) {
    return first;
  }
```

```ts
  return `${first} ${last}`;
};
```

在给 `concatName` 打电话时，先姓后名，函数工作如预期，没有错误：

```ts
const result = concatName("John", "Doe");
```

然而，在给 `concatName` 打电话时，只要有一个名字，就会发现错误：

```ts
const result2 = concatName("John"); // red squiggly line under concatName("John")
```

> 代码注释译文　concatName ("约翰") 下的红色斜线

错误消息为：

```ts
Expected 2 arguments, but got 1.
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 34 页

尝试使用可选参数标注来修正错误。  见 https://totalts​.link​/essentials​-4​-14​/.

### 解答

通过在参数的结尾添加一个问号，将标记为可选：

```ts
function concatName(first: string, last?: string) {
  // ...implementation
}
```

### 练习 4-15 · 默认函数参数

这里你有与以前相同的 `concatName` 函数，其中 `last` 名称是可选的：

```ts
const concatName = (first: string, last?: string) => {
  if (!last) {
    return first;
  }
```

```ts
  return `${first} ${last}`;
};
```

你们还有几件测试第一次测试检查函数在通过第一个和最后一个名字时返回全名：

```ts
it("should return the full name", () => {
  const result = concatName("John", "Doe");
```

```ts
  type test = Expect<Equal<typeof result, string>>;
```

```ts
  expect(result).toEqual("John Doe");
});
```

然而，第二次测试预计，当 `concatName` 被仅仅以一个名字叫作实参时，函数应该使用 `Pocock` 作为默认的姓氏：

```ts
it("should return the first name", () => {
  const result = concatName("John");
```

```ts
  type test = Expect<Equal<typeof result, string>>;
```

```ts
  expect(result).toEqual("John Pocock");
});
```

此测试目前失败，Vitest 的输出显示错误在 `expect` 线上：

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 35 页

```ts
AssertionError: expected 'John' to deeply equal 'John Pocock'
```

```ts
- Expected
```

```ts
+ Received
- John Pocock
```

```ts
+ John
```

```ts
expect(result).toEqual("John Pocock");
```

更新 `concatName` 函数，如果不提供 `Pocock` 作为默认姓氏。

见 https://totalts​.link​/essentials​-4​-15​/.

### 解答

要在 TypeScript 中添加默认的参数，你使用 JavaScript 中也使用的 `=` 语法。  在这种情况下，如果没有提供值，则你将 `last` 更新为默认值 `"Pocock"`：

```ts
export const concatName = (first: string, last?: string = "Pocock") => {
  return `${first} ${last}`;
};
```

虽然这通过你的运行时测试，它实际上失败在 TypeScript 中：

```ts
Parameter cannot have question mark and initializer.
```

这是因为 TypeScript 不允许我们同时拥有一个可选的参数和一个默认值。 默认值已经暗示了可选性。

要修正错误，请从 `last` 参数中移除问号：

```ts
export const concatName = (first: string, last = "Pocock") => {
  return `${first} ${last}`;
};
```

### 练习 4-16 · 剩余参数

你这里有一个 `concatenate` 函数，其变量数字为字符串：

```ts
export function concatenate(...strings) {
  // red squiggly line under `...strings`
  return strings.join("");
}
```

> 代码注释译文　`...strings` 下的红色斜线

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 36 页

代码运行如预期，但 `...strings` 休息参数上出现错误：

```ts
// hovering over ...strings shows:
Rest parameter 'strings' implicitly has an 'any[]' type.
```

> 代码注释译文　悬停显示..。 字符串显示：

你将如何更新剩余参数以指定它应该是字符串的数组？

见 https://totalts​.link​/essentials​-4​-16​/.

### 解答

当使用剩余参数时，所有传到函数的实参会被收集成数组。  这意味着 `strings` 参数可以打入字符串的数组：

```ts
export function concatenate(...strings: string[]) {
  return strings.join("");
}
```

或者，当然，它可以使用 `Array<>` 语法进行打字：

```ts
export function concatenate(...strings: Array<string>) {
  return strings.join("");
}
```

### 练习 4-17 · 函数类型

你这里有一个 `modifyUser` 函数，它在 `users` 的数组中，一个你想要更改的用户的 `id`，和一个使该更改的 `makeChange` 函数：

```ts
type User = {
  id: string;
  name: string;
};
```

```ts
const modifyUser = (user: User[], id: string, makeChange) => {
  // red squiggly line under `makeChange`
```

> 代码注释译文　`makeChange` 下的红色斜线

```ts
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }
```

```ts
    return u;
  });
};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 37 页

目前 `makeChange` 下存在一个错误：

```ts
Parameter `makeChange` implicitly has an `any` type.
```

以下是函数如何称呼的例子：

```ts
const users: User[] = [
  { id: "1", name: "John" },
  { id: "2", name: "Jane" },
];
```

```ts
modifyUser(users, "1", (user) => {
  // red squiggly line under user
  return { .​.​.user, name: "Waqas" };
});
```

> 代码注释译文　用户下方的红色斜线

在前一个例子中，`user` 参数到错误函数也有"隐性 `any`"错误。

`makeChange` 函数的 `modifyUser` 类型标注需要更新，以便返回一个修改过的用户。  例如，你不应该返回 `123` 的 `name`，因为 `User` 类型中 `name` 是 `string`：

```ts
modifyUser(
  users,
  "1",
  // @ts-expect-error
  (user) => {
    return { ...user, name: 123 };
  },
);
```

类型 `makeChange` 作为一个函数，你如何将它带入 `User` 并返回 `User`？

见 https://totalts​.link​/essentials​-4​-17​/.

### 解答

以 `makeChange` 参数为函数。你现在要指定它返回 `any`：

```ts
const modifyUser = (user: User[], id: string, makeChange: () => any) => {
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u); // red squiggly line under `u`
    }
```

> 代码注释译文　`u` 下的红色斜线

```ts
    return u;
  });
};
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 38 页

有了这个第一次更改，在 `u` 下，你给 `makeChange` 打电话时会遇到一个错误，因为你说过 `makeChange` 没有实参：

```ts
// In the user.map() function
```

> 代码注释译文　在用户.map() 函数中

```ts
return makeChange(u)
```

```ts
// hovering over u shows:
```

> 代码注释译文　悬停显示：

```ts
Expected 0 arguments, but got 1.
```

这上面说，你需要增加一个参数在 `makeChange` 函数类型。在这种情况下，你将指定 `user` 的为类型 `User`：

```ts
const modifyUser = (
  user: User[],
  id: string,
  makeChange: (user: User) => any,
) => {
  // function body
};
```

> 代码注释译文　函数车体

这很好，但你还需要确保你的 `makeChange` 函数返回一个 `User`：

```ts
const modifyUser = (
  user: User[],
  id: string,
  makeChange: (user: User) => User,
) => {
  // function body
};
```

> 代码注释译文　函数车体

现在错误已经解决，你在写入一个 `makeChange` 函数时，有自动补全的 `User` 属性。

可选的，你可以通过为 `makeChange` 函数类型创建类型别名来清理代码的一点：

```ts
type MakeChangeFunc = (user: User) => User;
```

```ts
const modifyUser = (user: User[], id: string, makeChange: MakeChangeFunc) => {
  // function body
};
```

> 代码注释译文　函数车体

两种技术都表现相同，但如果需要再使用 `make​` `Change` 函数类型，则一个类型别名就是前进的路。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 39 页

### 练习 4-18 · 返回 void 的函数

在这里，你探索一个经典的网络开发实例。  你有一台 `add​` `ClickEvent​Listener` 函数，它接收到一个收听器函数，并添加到文档中：

```ts
const addClickEventListener = (listener) => {
  // red squiggly line under `listener`
```

> 代码注释译文　`listener` 下的红色斜线

```ts
  document.addEventListener("click", listener);
};
```

```ts
addClickEventListener(() => {
  console.log("Clicked!");
});
```

`listener` 下目前存在一个错误，因为它没有类型签名。你在给 `addClickEventListener` 传递错误值时也不会遇到错误：

```ts
addClickEventListener(
  // @ts-expect-error // red squiggly line under @ts-expect-error
  "abc",
);
```

> 代码注释译文　@ts-expect-error 下红线

这触发了你的 `@ts-expect-error` 指令。

`addClickEventListener` 如何打出，才能解决每个错误？见 https://totalts​.link​/essentials​-4​-18​/.

### 解答

以 `listener` 参数为函数。你现在要指定它返回字符串：

```ts
const addClickEventListener = (listener: () => string) => {
  document.addEventListener("click", listener);
};
```

问题是，你现在使用函数调用 `addClick​Event` `Listener` 时出现一个错误，它不会返回任何信息：

```ts
addClickEventListener(() => {
  // red squiggly line under `() => {`
```

> 代码注释译文　`() => {` 下的红色斜线

```ts
  console.log("Clicked!");
});
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 40 页

悬停在错误上时，可以看到以下消息：

```ts
Argument of type '() => void' is not assignable to parameter of type '() => string'.
Type 'void' is not assignable to type 'string'.
```

错误消息告诉你，`listener` 函数正在返回 `void`，无法指定给 `string`。这表明，与其将 `listener` 参数输入为返回字符串的函数，不如将类型输入为返回 `void` 的函数：

```ts
const addClickEventListener = (listener: () => void) => {
  document.addEventListener("click", listener);
};
```

如此一来，告诉 TypeScript 你不在乎 `listener` 函数的返回值。

### 练习 4-19 · void 与 undefined

假设你有一个接受回调的功能，回调函数不返回任何东西，所以你输入了 `()` `=>` `undefined`：

```ts
const acceptsCallback = (callback: () => undefined) => {
  callback();
};
```

但是，当你尝试通过 `returnString` 时，你就会发现一个错误，这个函数确实返回了某个东西：

```ts
const returnString = () => {
  return "Hello!";
};
```

```ts
// Argument of type '() => string' is not
// assignable to parameter of type '() => undefined'.
acceptsCallback(returnString); // red squiggly line under `returnString`
```

> 代码注释译文　类型 ' () 字符串 ' 中的实参不属于 ｜ 可指定为类型 '() 的参数，QQ 未定义。 ｜ `returnString` 下的红色斜线

为什么这样？你能否修改 `acceptsCallback` 的类型以修正此错误？

见 https://totalts​.link​/essentials​-4​-19​/.

### 解答

其解决方案是将 `callback` 的类型改为 `()` `=>` `void`：

```ts
const acceptsCallback = (callback: () => void) => {
  callback();
};
```

现在你可以不用任何问题就通过 `returnString` 了。 这是因为 `returnString` 返回一个 `string`，`void` 告诉 TypeScript 忽略返回

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 41 页

比较时值。如果你真的不在乎某个函数的结果，请输入为 `()` `=>` `void`。

### 练习 4-20 · 异步函数

`fetchData` 函数等待 `response` 从一个呼叫到 `fetch`，然后通过呼叫 `response.json()` 得到 `data`：

```ts
async function fetchData() {
  const response = await fetch("https://api​.example​.com​/data");
```

```ts
  const data = await response.json();
```

```ts
  return data;
}
```

值得一提的是，悬停超过 `response`，你可以看到它有一个 `Response` 的类型，这是一个全球可用的类型：

```ts
// hovering over response shows:
const response: Response;
```

> 代码注释译文　悬停超过响应显示：

悬停超过 `response.json()` 时，你可以看到它返回 `Promise<any>`：

```ts
// hovering over response.json() shows:
const response.json(): Promise<any>
```

> 代码注释译文　悬停超过响应。 json () 显示：

如果你要将调用中的 `await` 关键词删除到 `fetch`，返回类型也会变成 `Promise<any>`：

```ts
const response = fetch("https://api​.example​.com​/data");
```

```ts
// hovering over response shows:
const response: Promise<any>;
```

> 代码注释译文　悬停超过响应显示：

考虑这个 `example` 和其测试：

```ts
typescript
const example = async () => {
  const data = await fetchData();
```

```ts
  type test = Expect<Equal<typeof data, number>>;
};
```

目前测试失败，因为 `data` 被打成 `any` 而不是 `number`。

类型 `data` 作为一个数字，不把电话改为 `fetch` 或 `response.json()`，你怎么能做到？有两个可能的解决办法。

见 https://totalts​.link​/essentials​-4​-20​/.

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 42 页

### 解答

你可能会尝试通过一个类型实参到 `fetch`，类似于你对 `Map` 或 `Set` 的处理方式。却在 `fetch` 上悬停，

```ts
// this won't work!
```

> 代码注释译文　这行不通的！

```ts
const response = fetch<number>("https://api​.example​.com​/data");
// red squiggly line under number
```

> 代码注释译文　数字下红色的斜线

```ts
// hovering over fetch shows:
```

> 代码注释译文　悬停获取显示：

```ts
function fetch(
  input: RequestInfo | URL,
  init?: RequestInit | undefined,
): Promise;
```

你也不能在 `response.json()` 中添加类型标注，因为它也不接受类型实参：

```ts
// this won't work!
```

> 代码注释译文　这行不通的！

```ts
const data: number = await response.json<number>();
// red squiggly line under number
```

> 代码注释译文　数字下红色的斜线

```ts
// hovering over number shows:
```

> 代码注释译文　悬停数字显示：

```ts
Expected 0 type arguments, but got 1.
```

一个可行的做法是指定 `data` 是一个 `number`：

```ts
const data: number = await response.json();
```

它之所以有效，是因为 `data` 在之前是 `any`，`await response.json()` 返回 `any`.  所以，现在你把 `any` 放到一个需要 `number` 的插槽里。

然而，解决这一问题的最好办法是在函数中添加一个返回类型。  在这种情况下，它应该是一个 `number`：

```ts
// red squiggly line under number
async function fetchData(): number {
  // function body
}
```

> 代码注释译文　数字下红色的斜线 ｜ 函数车体

现在 `data` 被打成 `number`，除了你返回类型标注下有一个错误：

```ts
The return type of an async function or method must be the global Promise type.
Did you mean to write 'Promise'?
```

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```

## 第 43 页

因此，你应该将返回类型改为 `Promise<number>`：

```ts
async function fetchData(): Promise<number> {
  const response = await fetch("https://api​.example​.com​/data");
```

```ts
  const data = await response.json();
```

```ts
  return data;
}
```

通过将 `number` 包在 `Promise<>` 中，确保 `data` 在类型解析前等待。

### 小结

本章介绍了 TypeScript 的类型系统的基础概念，重点是类型标注和推论。  你学会了何时明确注释你的代码，何时 TypeScript 可以自动解析类型。

TypeScript 提供了与 JavaScript 的基本类型值相对应的基本类型，如 `string`，`number`，`boolean`，`symbol`，`bigint`，`null`，和 `undefined`.  这些构成更复杂的类型标注的构件。

函数参数总是需要类型说明，因为 TypeScript 无法推断它们应该接受何类型。  变量标注往往是可选的，因为 TypeScript 可以从指定值中推断类型，但函数参数需要明确的打字。

`any` 类型完全禁用 TypeScript 的类型检查，允许任何指定或访问没有错误。虽然作为逃生舱门有用，但过度使用 `any` 却挫败了使用 TypeScript 的目的。

对象字面量类型使用卷括号语法来描述对象形状，可选属性用 `?` 操作符标记。  类型别名创建时使用 `type` 关键词，允许你定义可重复使用的类型，并共享到模块。

数组可以使用方形括号语法进行打字，如 `string[]`，也可以使用泛型 `Array<string>` 语法。  元组指定了固定长度数组，每个位置都有自己的类型，这对分组相关数据而不创建新的类型是有用的。

有些函数，如 `Set` 和 `Map`，可以使用角括号接收类型实参，而其他如 `JSON.parse`，则不能接收。  你可以在悬停上查看函数是否接受类型参数。

函数类型描述函数本身的形状，包括参数和返回类型。  可选参数使用 `?`，默认参数使用 `=`，剩余参数使用与数组类型的分布式语法。

`void` 类型表示不返回有意义的值的函数，而 ASync 函数则必须返回 `Promise<T>`，其中 `T` 是解析值类型。这些概念构成了与 TypeScript 的类型系统有效工作的必要基础。

```ts
Total TypeScript (Sample Chapter) © 01/29/2026 by Matt Pocock
```
