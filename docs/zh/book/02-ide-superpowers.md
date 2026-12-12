# 第 2 章　IDE 的强大功能

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](01-setup-typescript.md) · [下一章](03-typescript-in-the-development-pipeline.md) · [英文原文](../../original/book/02-ide-superpowers.md) · [译文目录](../README.md)

无论使用哪款 IDE，TypeScript 的工作方式都相同。本书以 Visual Studio Code（VS Code）为例。

当你打开 VS Code 时，TypeScript 服务器在后台启动。只要还有 TypeScript 文件打开，它就会保持活动状态。

让我们看看一些由 TypeScript 服务器驱动的令人惊叹的Visual Studio Code功能。

## 自动补全

如果我必须说出我无法生活在没有的单个 TypeScript 特性，那将是自动完成。

TypeScript 知道你应用中 everything 的类型。因为这样，它可以在你输入时给你建议 - 大大加快你 typing 的速度。

在下面的例子中，输入 'p' 后，`audioElement` 就会显示所有以 'p' 开头的属性。

```typescript
const audioElement = document.createElement("audio");

audioElement.p; // play, pause, part etc
```

> 代码注释译文　播放、暂停、 部分等

这在探索你可能不熟悉的一些API时非常强大，比如这里的 `HTMLAudioElement` API。

### 手动触发自动补全

你常常需要手动触发自动完成。在 VS Code 中，`Ctrl + Space` 键盘快捷键会显示你正在输入时的建议列表。

例如，如果你在给一个元素添加事件监听器，你会看到可用事件的列表：

```typescript
document.addEventListener(
  "", // autocomplete here
);
```

> 代码注释译文　自动补全这里

用光标在引用中击中 `Ctrl + Space` 快捷键将显示一个可以被听取的事件列表：

```
DOMContentLoaded
abort
animationcancel
...
```

如果你想要缩小列表到你感兴趣的事件，可以输入“drag”后再按 `Ctrl + Space`，只有合适的事件才会显示：

```
drag
dragend
dragenter
dragleave
...
```

自动完成是编写 TypeScript 代码时必不可少的工具，VS Code 中已经内置了这一功能。

### 练习

#### 练习 1 · 自动补全

这里是一个示例，展示了一些代码，其中可以触发自动完成：

```typescript
const acceptsObj = (obj: { foo: string; bar: number; baz: boolean }) => {};

acceptsObj({
  // Autocomplete in here!
});
```

> 代码注释译文　进到自动补全！

练习使用自动完成快捷方式在调用 `acceptsObj` 时填写对象。

<Exercise title="练习 1: 自动补全" filePath="/src/016.5-ide-superpowers/044-manually-triggering-autocomplete.problem.ts"></Exercise>

#### 解答 1 · 自动补全

当您在`MyObj`类型下按下`Ctrl + Space`时，将看到该类型的所有可能属性列表。

```typescript
bar;
baz;
foo;
```

当你选择每个属性时，自动完成列表会更新以显示剩余的属性。

## TypeScript 错误检查

TypeScript 最著名的就是它的错误信息。这些是 TypeScript 使用以确保你的代码在做你认为它在做的事情。

对于你对文件所做的每一个更改，TypeScript 服务器都会检查你的代码。

如果 TypeScript 服务器发现任何错误，它会告诉 VS Code 在有问题的代码下方画一条红色的波浪线。悬停在波浪线上的代码上，会显示错误信息。一旦你做出更改，TypeScript 服务器会再次检查，并在错误被修复后删除红色的波浪线。

我倾向于把它想象成一位老师站在你的肩膀上，用红笔在你打字时进行批注。

让我们更深入地看一下这些错误。

### 发现运行时错误

有时 TypeScript 会警告你一些在运行时肯定失败的事情。

例如，考虑以下代码：

```ts twoslash
// @errors: 18047
const a = null;

a.toString();
```

TypeScript 指出 `a` 存在问题。这告诉我们问题出在哪里，但并不一定告诉我们问题具体是什么。在这种情况下，我们需要停下来并思考为什么不能对 `null` 调用 `toString()`。如果调用，将会在运行时抛出错误。

```
Uncaught TypeError: Cannot read properties of null (reading 'toString').
```

这里，TypeScript 告诉我们即使我们不需要检查它，也可能发生错误。非常有用。

### 提示不会引发运行时异常的问题

不是所有 TypeScript 告诉我们的问题，在运行时都会失败。

看一下这个例子，我们把一个属性赋给一个空对象：

```ts twoslash
// @errors: 2339
const obj = {};

const result = obj.foo;
```

TypeScript 在 `foo` 下面画了一条红色的波浪线。但如果考虑这一点，这段代码在运行时并不会引发错误。我们是在给这个对象中并不存在的属性 `foo` 赋值，这不会引发错误，只是结果会是未定义。

它看起来奇怪，TypeScript 会就一些不会导致错误的事情发出警告，但实际上这是一件好事。如果 TypeScript 没有发出这个警告，那就意味着我们可以在任何时间、任何对象上访问任何属性。在整个应用程序的生命周期中，这可能会导致很多bug。

最好把 TypeScript 的规则看作是有偏见的。它们是一系列有助于整体应用安全的有用提示。

### 在靠近问题源头的位置报错

TypeScript 将尽可能地给出与问题源码最接近的警告。

让我们来看一个例子。

```ts twoslash
// @errors: 2561
type Album = {
  artist: string;
  title: string;
  year: number;
};

const album: Album = {
  artsist: "Television",
  title: "Marquee Moon",
  year: 1977,
};
```

我们定义一个名为 'Album' 的类型 - 一个包含三个属性的对象。然后，我们说 const album 需要符合这个类型，通过 `const album: Album` 来实现。不用担心如果你还不理解所有语法，我们之后会详细讲解。

你能看到问题吗？在创建专辑时，`artist`属性出现了拼写错误。这是因为我们在声明 `album` 变量时指定了类型为 `Album`，但将 `artist` 错写成了 `artsist`。TypeScript 正在告诉我们我们犯了错误，甚至建议了正确的拼写。

### 处理多行错误信息

然而，有时 TypeScript 会在不帮助的位置给你一个错误。

在这一示例中，我们有一个名为 `logUserJobTitle` 的函数，用于记录用户的职位：

```typescript
const logUserJobTitle = (user: {
  job: {
    title: string;
  };
}) => {
  console.log(user.job.title);
};
```

暂时别担心语法 - 我们晚点再谈。 重要的一点是 `logUserJobTitle` 取了一个用户对象，其 `job` 属性具有 `title` 属性。

现在，让我们用一个用户对象调用 `logUserJobTitle`，其中 `job.title` 是一个数字，而不是字符串。

```ts twoslash
// @errors: 2345
const logUserJobTitle = (user: {
  job: {
    title: string;
  };
}) => {
  console.log(user.job.title);
};

// ---cut---
const exampleUser = {
  job: {
    title: 123,
  },
};

logUserJobTitle(exampleUser);
```

似乎 TypeScript 应该给我们一个 `exampleUser` 对象的 `title` 错误。  但是，它却给我们一个错误在 `exampleUser` 变量本身。

这段内容有多行，可能看起来有点吓人。在处理多行错误时，一个良好的规则是从下往上开始：

```
Type 'number' is not assignable to type 'string'.
```

这告诉我们一个 `number` 被传递到一个期望 `string` 的槽位，这是问题的根源。

让我们去下一行：

```
The types of 'job.title' are incompatible between these types.
```

这告诉我们，`job` 对象中的 `title` 属性是问题所在。

已经，我们无需查看顶部行，这通常是问题的长总结。

从下往上的读取错误可以成为处理多行 TypeScript 错误时的一个有帮助的策略。

## 查看变量与声明

你可以悬停在除了错误消息之外的更多内容上。任何时候你悬停在变量或声明上，Visual Studio Code都会显示有关它的信息。

在这一示例中，我们可以在 `thing` 上悬停，看到它为 `number` 类型：

```ts twoslash
let thing = 123;
//  ^?
```

hovering 适用于更复杂的例子也适用。这里 `otherObject` 也扩展了 `otherThing` 的属性，并添加了 `thing`:

```typescript
let otherThing = {
  name: "Alice",
};

const otherObject = {
  ...otherThing,
  thing: "abc",
};

otherObject.thing;
```

在`otherObject`上悬停将给出我们所有属性的计算读数：

```ts twoslash
let otherThing = {
  name: "Alice",
};

const otherObject = {
  ...otherThing,
  thing: "abc",
};

// ---cut---
console.log(otherObject);
//          ^?
```

根据你悬停的位置，VS Code会显示不同的信息。例如，悬停在`otherObject`上会显示其所有属性，而悬停在`thing`上会显示其类型。

习惯于在你的代码库中四处探索变量和声明，因为这是一种很好的方式来了解代码在做什么。

### 练习

#### 练习 1 · 悬停查看函数调用

在这一代码片段中，我们尝试使用 `document.getElementById` 获取一个 ID 为 `12` 的元素。然而，TypeScript 正在发出抱怨。

```ts twoslash
// @errors: 2345
let element = document.getElementById(12);
```

如何通过悬停来确定 `document.getElementById` 实际上需要的参数？此外，额外的分数，`element` 的类型是什么？

<Exercise title="练习 1: 鼠标悬停函数调用" filePath="/src/016.5-ide-superpowers/041-hovering-a-function-call.problem.ts"></Exercise>

#### 解答 1 · 悬停查看函数调用

首先，我们可以悬停在红色的波浪线错误本身。在这一情况下，悬停在 `12` 上，得到以下错误信息：

```
Argument of type 'number' is not assignable to parameter of type 'string'.
```

我们还将获得获取 `getElementById` 函数的读出：

```
(method) Document.getElementById(elementId: string): HTMLElement | null
```

在 `getElementById` 的情况下，我们看到它需要一个字符串作为参数，并返回一个 `HTMLElement | null`。我们稍后会看这个语法，它基本上意味着要么是 `HTMLElement`，要么是 `null`。

这告诉我们可以通过将参数改为字符串来修复错误：

```ts twoslash
let element = document.getElementById("12");
//  ^?
```

我们还知道，`element` 的类型将等于 `document.getElementById` 返回的类型，我们可以通过在 `element` 上悬停来确认这一点。

所以，停留在不同的位置会揭示不同的信息。当我使用 TypeScript 时，我不断悬停来更好地了解我的代码在做什么。

## JSDoc 注释

JSDoc 是一种语法，用于为代码中的类型和函数添加注释。它使 VS Code 在悬停时显示额外信息的弹出窗口。

这在与团队合作时非常有用。

这里是一个`logValues`函数如何进行文档化的例子：

````typescript
/**
 * Logs the values of an object to the console.
 *
 * @param obj - The object to log.
 *
 * @example
 * ```ts
 * logValues({ a: 1, b: 2 });
 * // Output:
 * // a: 1
 * // b: 2
 * ```
 */

const logValues = (obj: any) => {
  for (const key in obj) {
    console.log(`${key}: ${obj[key]}`);
  }
};
````

使用 `@param` 标签来描述函数的参数。使用 `@example` 标签来提供函数如何使用的示例，使用 markdown 语法。

有许多，还有更多的标签，供 JSDoc 评论使用。  你可以在 [JSDoc 文件](https://jsdoc.app/) 中找到完整的列表。

添加 JSDoc 注释是向他人说明你代码用途和用法的一种有用方式，无论你是在为库开发、在团队中工作，还是在个人项目中，这都是一种有用的技巧。

### 练习

#### 练习 1 · 为悬停提示添加文档

这里是一个简单的函数，用于将两个数相加：

```typescript
const myFunction = (a: number, b: number) => {
  return a + b;
};
```

为了理解这个函数的作用，你得读一下代码。

添加一些文档注释到函数，使得在悬停时可以读取它所做事情的描述。

<Exercise title="练习 1: 添加悬停时的注释" filePath="/src/016.5-ide-superpowers/042-adding-tsdoc-comments-for-hovers.problem.ts"></Exercise>

#### 解答 1 · 为悬停提示添加文档

在这种情况，我们将指定函数“将两个数相加”。我们也可以使用一个 `@example` 标签来展示该函数的使用方式：

```typescript
/**
 * Adds two numbers together.
 * @example
 * myFunction(1, 2);
 * // Will return 3
 */

const myFunction = (a: number, b: number) => {
  return a + b;
};
```

> 代码注释译文　将返回 3

现在，当你在这一函数上悬停时，该函数的签名，以及位于`@example`标签下方的所有内容的完整语法高亮和注释：

```
// hovering over myFunction shows:

const myFunction: (a: number, b: number) => number

Adds two numbers together.

@example

myFunction(1, 2);

// Will return 3
```

> 代码注释译文　悬停显示于 myFunction： ｜ 将返回 3

虽然这个例子很 trivial（我们当然可以更明确地命名函数），但这也是一个非常重要的工具，用于文档化你的代码。

## 跳转到定义与查找引用

TypeScript 服务器也提供了导航到变量或声明定义的能力。

在 VS Code 中，这个“定位定义”快捷键用于在 Mac 上按 `Command + Click`，在 Windows 上按 `F12`，以当前光标位置进行定位。你也可以右键点击，从上下文菜单中选择“定位定义”。为简洁起见，我们将使用 Mac 的快捷键。

一旦你到达了定义位置，重复使用 `Command + Click` 就可以查看该变量或声明被使用的所有地方。这被称为“Go To References”。这对于在大型代码库中导航特别有用。

该快捷方式也可用于查找内置类型和库的类型定义。例如，当你在使用 `getElementById` 方法时，用 `Command + Click` 点击 `document`，将被带到 `document` 自身的类型定义。

这是理解内置类型和库工作原理的一个很好的特性。

## 重命名符号

在某些情况下，你可能希望在整个代码库中重命名一个变量。让我们想象一下，一个数据库列从 'id' 改为 'entityId'。一个简单的查找和替换无法实现，因为 'id' 在很多地方被用来表示不同的用途。

一个由 TypeScript 支持的特性叫“重命名符号”，允许你用一个动作完成。

让我们来看一个例子。

```typescript
const filterUsersById = (id: string) => {
  return users.filter((user) => user.id === id);
};
```

右击 `findUsersById` 函数的 `id` 参数，选择“重命名符号”。

将显示一个显示新名称的面板。`userIdToFilterBy` 中的类型并命中 `enter`。  VS Code 足够聪明，可以意识到我们只想为函数重命名 `id` 参数，而不是 `user.id` 属性：

```typescript
const filterUsersById = (userIdToFilterBy: string) => {
  return users.filter((user) => user.id === userIdToFilterBy);
};
```

重命名符号功能是进行代码重构的强大工具，它在多个文件中也适用。

## 自动导入

大型的 JavaScript 应用程序可以由许多模块组成。手动从其他文件导入可能很繁琐。幸运的是，TypeScript 支持自动导入。

当你开始输入想要导入的变量名时，TypeScript 会在你使用 `Ctrl + Space` 虚拟键时显示一个建议列表。从列表中选择一个变量，TypeScript 将自动在文件顶部添加一个导入语句。

在名称中间使用自动补全时，需要小心，因为这一行的其余部分可能会被无意间修改。为了避免这种情况，确保光标位于名称末尾后再按 `Ctrl + Space`。

## 快速修复

VS Code 也提供一个“快速修复”功能，可以用于运行快速重构脚本。现在，我们使用它来同时导入多个缺失的导入。

要打开快速建议菜单，按 `Command + .`。如果在引用尚未导入的值的代码行上按下此键，将出现一个弹出窗口。

```ts twoslash
// @errors: 2552
const triangle = new Triangle();
```

Quick Fix 菜单中的一项选项是 '添加所有缺失的导入'。选择该选项将把所有缺失的导入添加到文件的顶部。

```typescript
import { Triangle } from "./shapes";

const triangle = new Triangle();
```

我们将再次查看快速修复菜单，该菜单提供了大量重构代码的选项，是学习 TypeScript 功能的绝佳方式。

## 重启 VS Code 的语言服务

我们已经查看了 TypeScript 在VS Code中为开发者带来的几个有趣的功能。然而，运行语言服务器并不是一件简单的事情。TypeScript 服务器有时可能会进入不良状态并停止正常工作。这可能发生在配置文件被修改或者在处理一个特别大的代码库时。

如果你遇到奇怪的行为，重启 TypeScript 服务器是个好主意。要这么做，打开 VS Code 的命令面板（`Shift + Command + P`），然后搜索“Restart TS Server”。

经过几秒钟的时间，服务器应该重新启动并确保错误信息被正确报告。

## 编写 JavaScript

如果是一位 JavaScript 开发者，你或许已经注意到，这些特性在不使用 TypeScript 的情况下已经可用。自动补全、组织导入、自动导入和悬停功能在 JavaScript 中都能正常工作。为什么呢？

这是因为 TypeScript。TypeScript 的IDE服务器不仅运行在 TypeScript 文件上，也运行在 JavaScript 文件上。这意味着 TypeScript 所拥有的令人惊叹的IDE体验也适用于 JavaScript。

一些功能在 JavaScript 中默认不可用。最突出的之一是IDE内错误提示。没有类型标注，TypeScript 对代码结构不够确定，无法提供准确的警告。

> TIP: 使用 JSDoc 注释在 `.js` 文件中添加类型，TypeScript 支持，但默认未启用。我们稍后将学习如何配置它。

TypeScript 这么做的原因，首先是为了为VS Code的 JavaScript 开发者提供更好的体验。TypeScript 的一部分功能比完全没用要好。

但最终结果是，转向 TypeScript 对于 JavaScript 开发者来说将感觉极其熟悉。它拥有相同的IDE体验，只是更棒。

## 练习

### 练习 1 · 通过快速修复重构

让我们重新回顾我们之前查看过的 VS Code 的快速修复菜单。

在这一示例中，我们有一个包含 `randomPercentage` 变量的函数，该变量通过调用 `Math.random()` 并将结果转换为固定数值创建。

```typescript
const func = () => {
  // Refactor this to be its own function
  const randomPercentage = `${(Math.random() * 100).toFixed(2)}%`;

  console.log(randomPercentage);
};
```

> 代码注释译文　重构这是它自己的函数

这里的目标是将生成随机百分比的逻辑独立成一个单独的函数。

突出一个变量、一行代码或整个代码块，然后按 `Command + .` 打开 Quick Fix 菜单。在打开菜单时，会根据光标的位置提供多个修改代码的选项。

尝试不同的选项，观察它们如何影响示例函数。

<Exercise title="练习 1: 快速修复重构" filePath="/src/016.5-ide-superpowers/050-refactor.problem.ts"></Exercise>

### 解答 1 · 通过快速修复重构

快速修复菜单会根据您在打开该菜单时光标的位置显示不同的重构选项。

#### 内联变量

如果目标 `randomPercentage`，可以选择“内联变量”选项。

这将删除变量并将它的值内联到 `console.log` 中：

```typescript
const func = () => {
  console.log(`${(Math.random() * 100).toFixed(2)}%`);
};
```

#### 提取常量

当选择像 `Math.random() * 100` 这样的较小代码块时，"提取常量于包含作用域"的选项将出现。

选择此选项会创建一个你被提示命名的新本地变量，并将其赋值给该变量。在保存并运行代码格式化工具后，一切都会被优雅地清理。

```typescript
const func = () => {
  const randomTimes100 = Math.random() * 100;

  const randomPercentage = `${randomTimes100.toFixed(2)}%`;

  console.log(randomPercentage);
};
```

同样，"在模块作用域中提取为常量"选项将创建一个新的常量在模块作用域中：

```typescript
const randomTimes100 = Math.random() * 100;

const func = () => {
  const randomPercentage = `${randomTimes100.toFixed(2)}%`;

  console.log(randomPercentage);
};
```

#### 内联与提取函数

选择整个随机百分比逻辑，使其它提取选项成为可能。

“在模块作用域中提取为函数”选项将类似常量选项的行为，但创建一个函数：

```typescript
const func = () => {
  const randomPercentage = getRandomPercentage();

  console.log(randomPercentage);
};

function getRandomPercentage() {
  return `${(Math.random() * 100).toFixed(2)}%`;
}
```

这些只是快速修复菜单中提供的某些选项。你可以通过它们实现很多东西，我们只是刚刚开始。继续探索和实验，发现它们的全部潜力！
