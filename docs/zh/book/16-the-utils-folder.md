# 第 16 章　工具函数

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](15-designing-your-types.md) · [英文原文](../../original/book/16-the-utils-folder.md) · [译文目录](../README.md)

人们常把使用 TypeScript 时遇到的复杂度分成两个层次。

在这一端，你有库的开发。在这里，你能够利用 TypeScript 中许多晦涩而强大的特性。你需要条件类型、映射类型、泛型等，以创建一个灵活的库，适用于多种场景。

在另一端，你有应用开发。这里，你主要关心确保你的代码是类型安全的。你希望你的类型反映应用中发生的事情。任何复杂的类型都放在你使用的库中。你将会需要了解 TypeScript，但你并不需要使用它的高级功能。

这是 TypeScript 社区大部分使用的经验法则，"对于应用程序代码来说太复杂了"，"你只需要在库里使用它"。  但有三级经常被忽略：`/utils` 文件夹。

如果你的应用足够大，你就会开始捕捉一些常见的模式，这些模式被封装在一组可复用的函数中。这些函数，比如 `groupBy`、`debounce` 和 `retry`，可能在大型应用中被使用数百次。它们就像是你应用中的小型库。

理解如何构建这些类型的函数，可以节省你们团队很多时间。捕捉常见的模式，使代码更容易维护和更快地构建。

在本章我们将介绍如何构建这些函数。我们将从通用函数开始，然后转向类型谓词、断言函数以及函数重载。

## 泛型函数

我们已经看到，在 TypeScript 中，函数不仅可以接收值作为参数，还可以接收类型。在这里，我们向 `new Set()` 传递了一个值和一个类型：

```typescript
const set = new Set<number>([1, 2, 3]);
//                 ^^^^^^^^ ^^^^^^^^^
//                 type     value
```

> 代码注释译文　类型值( X)

我们在这个尖括号中传递类型，而在括号中传递值。这是因为 `new Set()` 是一个泛型函数。一个不能接收类型的函数就是普通的函数，比如 `JSON.parse`：

```ts twoslash
// @errors: 2558
const obj = JSON.parse<{ hello: string }>('{"hello": "world"}');
```

这里，TypeScript 告诉我们 `JSON.parse` 不接受类型参数，因为它是非泛型的。

### 函数怎样成为泛型函数？

一个函数是泛型如果它声明了一个类型参数。这里是一个使用类型参数 `T` 的泛型函数：

```typescript
function identity<T>(arg: T): T {
  //                 ^^^ Type parameter
  return arg;
}
```

我们可以使用函数关键字，或者使用箭头函数语法：

```typescript
const identity = <T>(arg: T): T => arg;
```

我们甚至可以将一个泛型函数声明为类型：

```typescript
type Identity = <T>(arg: T) => T;

const identity: Identity = (arg) => arg;
```

现在，我们可以将一个类型参数传递给 `identity`：

```typescript
identity<number>(42);
```

#### 泛型函数的类型别名与泛型类型

它非常重要不要将泛型类型的语法与泛型函数类型别名的语法混淆。它们在表面上看起来非常相似。这里的关键区别在于：

```typescript
// Type alias for a generic function
type Identity = <T>(arg: T) => T;
//              ^^^
//              Type parameter belongs to the function

// Generic type
type Identity<T> = (arg: T) => T;
//           ^^^
//           Type parameter belongs to the type
```

> 代码注释译文　类型别名用于泛型函数 ｜ 类型参数属于函数 ｜ Generic 类型 ｜ 类型参数属于类型

这都与类型参数的位置有关。如果它附着在类型名上，那就是一个泛型类型。如果它附着在函数的括号上，那就是一个泛型函数的类型别名。

### 省略类型实参会怎样？

当我们查看泛型类型时，我们发现 TypeScript _requires_ 你必须在使用泛型类型时传递所有类型参数：

```ts twoslash
// @errors: 2314
type StringArray = Array<string>;

type AnyArray = Array;
```

这并不适用于泛型函数。如果你不向泛型函数传递类型参数，TypeScript 就不会发出警告：

```typescript
function identity<T>(arg: T): T {
  return arg;
}

const result = identity(42); // No error!
```

> 代码注释译文　没有错误！

为什么呢？这是因为泛型函数的特性使它们成为我最喜欢的 TypeScript 工具。如果你不传递类型参数，TypeScript 将尝试从函数的运行时参数中进行_推断_。

我们的 `identity` 函数只是将一个参数传回。我们在运行时参数中引用了类型参数：`arg: T`。这意味着，如果我们不提供类型参数，`T` 将会从 `arg` 的类型中推断出来。

所以，`result` 将被类型为 `42`：

```ts twoslash
function identity<T>(arg: T): T {
  return arg;
}
// ---cut---
const result = identity(42);
//    ^?
```

这表示每次调用该函数时，都可能返回不同的类型：

```ts twoslash
function identity<T>(arg: T): T {
  return arg;
}
// ---cut---
const result1 = identity("hello");
//    ^?

const result2 = identity({ hello: "world" });
//    ^?

const result3 = identity([1, 2, 3]);
//    ^?
```

这种能力意味着你的函数可以理解它们在处理什么类型，从而相应地调整其建议和错误。这是 TypeScript 最强大且灵活的功能。

### 指定的类型优先于推断结果

让我们回到指定类型参数而不是推断它们。如果你传递的类型参数与运行时参数冲突会发生什么？

让我们用我们的 `identity` 函数来试一下：

```ts twoslash
// @errors: 2345
function identity<T>(arg: T): T {
  return arg;
}
// ---cut---
const result = identity<string>(42);
```

这里，TypeScript 告诉我们`42`不是`string`。这是因为我们明确告诉 TypeScript`T`应该是一个`string`，这与运行时的参数冲突。

传递类型参数是 TypeScript override inference的指令。如果传递一个类型参数，TypeScript 会将其作为事实来源。如果未传递，TypeScript 会使用运行时参数的类型作为事实来源。

### 泛型一词的具体含义

A quick note on terminology here. TypeScript 的 'generics' 有被认为是难以理解的。我认为，这其中大部分困难是基于人们如何使用“generic”这个词。

很多人认为“generic”是 TypeScript 中的一个部分，他们把它看作是一个名词。如果你问某人“在这段代码中哪里是‘generic’？”：

```typescript
const identity = <T>(arg: T) => arg;
```

他们可能会指出 `<T>`。其他人可能描述这段代码为“将一个‘泛型’传递给 `Set`”。

```typescript
const set = new Set<number>([1, 2, 3]);
```

这种术语表达得很混乱。我更喜欢将它们分成不同的术语：

- 类型参数：`identity<T>`中的`<T>`。
- 类型参数：`Set<number>` 中传递的 `number`。
- 泛型类/函数/类型：一个声明类型参数的类、函数或类型。

当你把泛型分解成这些术语时，就更容易理解了。

### 泛型函数解决什么问题

让我们把我们所学到的东西应用到实践中。

考虑这个名为 `getFirstElement` 的函数，它接受一个数组并返回第一个元素：

```typescript
const getFirstElement = (arr: any[]) => {
  return arr[0];
};
```

此函数是危险的。因为它接收一个 `any` 类型的数组，这意味着从 `getFirstElement` 得到的值也是 `any` 类型：

```ts twoslash
const getFirstElement = (arr: any[]) => {
  return arr[0];
};

// ---cut---
const first = getFirstElement([1, 2, 3]);
//    ^?
```

如我们所见，`any` 可能会给你的代码带来混乱。任何使用此函数的人都会不知不觉地放弃 TypeScript 的类型安全。那么，我们该如何解决这个问题？

我们需要让 TypeScript 理解我们传递的数组的类型，并据此确定返回值的类型。我们需要让`getFirstElement`泛型化：

为此，我们将在函数的参数列表前添加一个类型参数 `TMember`，然后使用 `TMember[]` 作为类型的数组：

```typescript
const getFirstElement = <TMember>(arr: TMember[]) => {
  return arr[0];
};
```

就像泛型函数一样，通常会用 `T` 来前缀类型参数，以区分于普通的类型。

现在当我们调用 `getFirstElement` 时，TypeScript 会根据我们传入的参数推断出 `` 的类型：

```ts twoslash
const getFirstElement = <TMember>(arr: TMember[]) => {
  return arr[0];
};
// ---cut---
const firstNumber = getFirstElement([1, 2, 3]);
//    ^?
const firstString = getFirstElement(["a", "b", "c"]);
//    ^?
```

现在，`getFirstElement` 已经类型安全了。我们传入的数组类型与我们获取回来的类型一致。

### 调试泛型函数推断出的类型

当你在使用通用函数时，很难知道 TypeScript 是如何推断类型的。然而，通过一个精心放置的悬停，你可以找到答案。

当我们调用 `getFirstElement` 函数时，可以悬停在函数名上查看 TypeScript 的推断结果：

```ts twoslash
const getFirstElement = <TMember>(arr: TMember[]) => {
  return arr[0];
};
// ---cut---
const first = getFirstElement([1, 2, 3]);
//            ^?
```

我们可以看到，在尖括号内，TypeScript 已经推断出 `TMember` 是 `number`，因为我们在数组中传入了数字。

这在你需要调试具有多个类型参数的复杂函数时很有用。我常常在同一个文件中创建临时函数调用，以查看 TypeScript 推断出的内容。

### 类型参数默认值

就像通用类型一样，你可以在通用函数中为类型参数设置默认值。这在函数的运行时参数是可选的情况下很有用。

```typescript
const createSet = <T = string>(arr?: T[]) => {
  return new Set(arr);
};
```

这里我们将 `T` 的默认类型设为 `string`。这意味着，如果我们在调用时不传入类型参数，TypeScript 将会假设 `T` 是 `string`：

```ts twoslash
const createSet = <T = string>(arr?: T[]) => {
  return new Set(arr);
};
// ---cut---
const defaultSet = createSet();
//    ^?
```

默认值不会对 `T` 的类型施加约束，这意味着我们仍可以传递任何类型的值：

```ts twoslash
const createSet = <T = string>(arr?: T[]) => {
  return new Set(arr);
};
// ---cut---
const numberSet = createSet<number>([1, 2, 3]);
//    ^?
```

如果未指定默认值，且 TypeScript 无法从运行时参数推断类型，将默认为 `unknown`：

```ts twoslash
const createSet = <T>(arr?: T[]) => {
  return new Set(arr);
};

const unknownSet = createSet();
//    ^?
```

这里我们已移除了 `T` 的默认类型，TypeScript 现在默认为 `unknown`。

### 约束类型参数

你也可以在泛型函数的类型参数中添加约束。这在确保类型具有某些属性时很有用。

让我们想象一个名为 `removeId` 的函数，它接受一个对象，并移除其 `id` 属性：

```ts twoslash
// @errors: 2339
const removeId = <TObj>(obj: TObj) => {
  const { id, ...rest } = obj;
  return rest;
};
```

我们的 `TObj` 类型参数，当没有约束时，被视为 `unknown`。这意味着 TypeScript 不知道 `id` 是否存在于 `obj` 上。

为了解决这个问题，我们可以为 `TObj` 添加一个约束，确保它具有 `id` 属性：

```typescript
const removeId = <TObj extends { id: unknown }>(obj: TObj) => {
  const { id, ...rest } = obj;
  return rest;
};
```

现在，当我们使用 `removeId` 时，如果没传入一个具有 `id` 属性的对象，TypeScript 会报错：

```ts twoslash
// @errors: 2353
const removeId = <TObj extends { id: unknown }>(obj: TObj) => {
  const { id, ...rest } = obj;
  return rest;
};
// ---cut---
const result = removeId({ name: "Alice" });
```

但如果我们传递一个包含 `id` 属性的对象，TypeScript 将知道 `id` 已被移除：

```ts twoslash
const removeId = <TObj extends { id: unknown }>(obj: TObj) => {
  const { id, ...rest } = obj;
  return rest;
};
// ---cut---
const result = removeId({ id: 1, name: "Alice" });
//    ^?
```

注意，TypeScript 在这里有多么巧妙。尽管我们没有为 `removeId` 指定返回类型，TypeScript 依然推断出 `result` 是输入对象的所有属性，除了 `id`。

## 类型谓词

我们从第 5 章开始被介绍到类型谓词，当我们看到类型收窄时。它们被用来捕捉可重复使用的逻辑，缩小变量的类型。

例如，我们想确保一个变量是`Album`类型后再尝试访问它的属性或传递给需要`Album`类型的函数。

我们可以编写一个名为 `isAlbum` 的函数，该函数接受输入，并检查所有必需的属性。

```typescript
function isAlbum(input: unknown) {
  return (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input
  );
}
```

如果在 `isAlbum` 上悬停，可以看到一个相当丑陋的类型签名：

```typescript
// hovering over isAlbum shows:
function isAlbum(
  input: unknown,
): input is object &
  Record<"id", unknown> &
  Record<"title", unknown> &
  Record<"artist", unknown> &
  Record<"year", unknown>;
```

> 代码注释译文　悬停显示于 isAlbum：

这在技术上是正确的：一个`object`和若干`Record`之间的大交集。但并不很有帮助。

当我们尝试使用 `isAlbum` 来收窄一个值的类型时，TypeScript 无法正确推断它：

```ts twoslash
// @errors: 18046
function isAlbum(input: unknown) {
  return (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input
  );
}

// ---cut---
const run = (maybeAlbum: unknown) => {
  if (isAlbum(maybeAlbum)) {
    maybeAlbum.name.toUpperCase();
  }
};
```

为了解决这个问题，我们需要在 `isAlbum` 中添加更多的检查，以确保我们检查了所有属性的类型。

```typescript
function isAlbum(input: unknown) {
  return (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input &&
    typeof input.id === "number" &&
    typeof input.title === "string" &&
    typeof input.artist === "string" &&
    typeof input.year === "number"
  );
}
```

但此时会发生令人沮丧的事情 - TypeScript _停止_ 推理函数的返回值。我们可以通过悬停在 `isAlbum` 上来查看这一点。

```typescript
// hovering over isAlbum shows:
function isAlbum(input: unknown): boolean;
```

> 代码注释译文　悬停显示于 isAlbum：

这是因为 TypeScript 的类型断言推断有局限性——它只能处理一定复杂度的类型。

不仅如此，而且我们的代码现在..。 极其..。 防御性我们正在检查每个属性中是否存在_和_类型。 有很多锅炉板，可能没有必要事实上，这样的代码也许应该封装在像 [佐德佐德佐德佐德](https://zod.dev/) 这样的库中。

### 编写自己的类型谓词

为了解决这个问题，我们可以手动为我们的 `isAlbum` 函数添加一个类型谓词：

```typescript
function isAlbum(input: unknown): input is Album {
  return (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input
  );
}
```

这段注释告诉 TypeScript，当 `isAlbum` 返回 `true` 时，值的类型已经被收窄为 `Album`。

现在，当我们使用 `isAlbum` 时，TypeScript 将正确地进行推断：

```typescript
const run = (maybeAlbum: unknown) => {
  if (isAlbum(maybeAlbum)) {
    maybeAlbum.name.toUpperCase(); // No error!
  }
};
```

> 代码注释译文　没有错误！

这可以确保从复杂类型守卫中获得相同的类型行为。

### 类型谓词的安全性问题

构建自己的类型谓词可能会带来一定的风险。TypeScript 不会跟踪类型谓词的运行时行为是否与类型谓词的类型签名匹配。

```typescript
function isNumber(input: unknown): input is number {
  return typeof input === "string";
}
```

在这种情况下，TypeScript _认为_ `isNumber` 检查的是某个东西是否是数字。但实际上，它检查的是某个东西是否是字符串！没有保证函数的运行时行为与类型签名相符。

这是在处理类型断言时常见的一个误区——要注意它们与 `as` 和 `!` 类似的不安全之处。

## 断言函数

断言函数看起来类似于类型谓词，但使用方式稍有不同。它们不像类型谓词那样返回布尔值来表明一个值是否为特定类型，而是如果值不符合预期类型，就抛出错误。

这里是如何将 `isAlbum` 类型谓词 转换为 `assertIsItem` 施加函数的方法：

```typescript
function assertIsAlbum(input: unknown): asserts input is Album {
  if (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input
  ) {
    throw new Error("Not an Album!");
  }
}
```

`assertIsAlbum` 函数接受一个 `input` 为 `unknown` 类型的参数，并使用 `asserts input is Album` 的语法来断言它是一个 `Album`。

这表示收窄更为激进。而不是在 `if` 语句内进行检查，函数调用本身就足以断言 `input` 是 `Album`。

```ts twoslash
type Album = {
  id: number;
  title: string;
  artist: string;
  year: number;
};

function assertIsAlbum(input: unknown): asserts input is Album {
  if (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "title" in input &&
    "artist" in input &&
    "year" in input
  ) {
    throw new Error("Not an Album!");
  }
}
// ---cut---
function getAlbumTitle(item: unknown) {
  console.log(item);
  //          ^?

  assertIsAlbum(item);

  console.log(item.title);
  //          ^?
}
```

断言函数在确保某个值为特定类型后再进行进一步操作时非常有用。

### 断言函数也可能与事实不符

就像类型谓词一样，断言函数也可能被误用。如果断言函数不能准确反映被检查的类型，可能会导致运行时错误。

例如，如果 `assertIsAlbum` 函数没有检查一个 `Album` 所需的所有属性，可能会导致意外的行为：

```typescript
function assertIsAlbum(input: unknown): asserts input is Album {
  if (typeof input === "object") {
    throw new Error("Not an Album!");
  }
}

let item = null;

assertIsAlbum(item);

item.title;
// ^?
```

在这种情况下，`assertIsAlbum` 函数并不检查 `Album` 所需的属性，它只是检查 `typeof input` 是否为 `"object"`。这意味着我们留下了被 `null` 撞击的可能。JavaScript 中著名的怪异之处是 `typeof null === 'object'`，当尝试访问 `title` 属性时，会引发运行时错误。

## 函数重载

函数重载提供了一种方式，用于为同一个函数实现定义多个函数签名。换句话说，你可以定义不同的调用方式，每种方式都有自己的参数集合和返回类型。这是一种有趣的技术，可以创建一个灵活的API，同时保持类型安全。

为了演示函数重载的工作原理，我们将创建一个名为 `searchMusic` 的函数，该函数根据提供的参数以不同的方式执行搜索。

### 定义重载

要定义函数重载，需要多次写出相同的函数定义，但参数和返回类型不同。每个定义称为重载签名，用分号分隔。每次还需要使用`function`关键字。

对于 `searchMusic` 的示例，我们希望允许用户通过提供艺术家、类型和年份来进行搜索。但出于遗留原因，他们需要能够以单个对象或作为多个参数传递。

这里是如何定义这些函数重载签名的方法。第一个签名接受三个不同的参数，而第二个签名接受一个包含以下属性的单个对象：

```ts twoslash
// @errors: 2391
function searchMusic(artist: string, genre: string, year: number): void;
function searchMusic(criteria: {
  artist: string;
  genre: string;
  year: number;
}): void;
```

但我们遇到了一个错误。我们已经声明了这个函数应该怎样被声明，但还没有提供实现方式。

### 实现签名

实现签名是包含函数实际逻辑的函数声明。它位于重载签名之下，并且必须与所有定义的重载兼容。

在这种情况下，执行签名将包含一个称为 `queryOrCriteria` 的参数，既可以是 `string`，也可以是带有指定的属性的对象。  在函数内部，我们将检查 `queryOrCriteria` 的类型，并根据提供的实参来进行适当的搜索逻辑：

```typescript
function searchMusic(artist: string, genre: string, year: number): void;
function searchMusic(criteria: {
  artist: string;
  genre: string;
  year: number;
}): void;
function searchMusic(
  artistOrCriteria: string | { artist: string; genre: string; year: number },
  genre?: string,
  year?: number,
): void {
  if (typeof artistOrCriteria === "string") {
    // Search with separate arguments
    search(artistOrCriteria, genre, year);
  } else {
    // Search with object
    search(
      artistOrCriteria.artist,
      artistOrCriteria.genre,
      artistOrCriteria.year,
    );
  }
}
```

> 代码注释译文　以单独的实参搜索 ｜ 随对象搜索

现在我们可以用过载定义的不同参数调用 `searchMusic` 函数：

```typescript
searchMusic("King Gizzard and the Lizard Wizard", "Psychedelic Rock", 2021);
searchMusic({
  artist: "Tame Impala",
  genre: "Psychedelic Rock",
  year: 2015,
});
```

然而，TypeScript 如果尝试传递与定义的过载参数不匹配的参数，会发出警告。

```ts twoslash
// @errors: 2575
function searchMusic(artist: string, genre: string, year: number): void;
function searchMusic(criteria: {
  artist: string;
  genre: string;
  year: number;
}): void;
function searchMusic(
  artistOrCriteria: string | { artist: string; genre: string; year: number },
  genre?: string,
  year?: number,
): void {}
// ---cut---
searchMusic(
  {
    artist: "Tame Impala",
    genre: "Psychedelic Rock",
    year: 2015,
  },
  "Psychedelic Rock",
);
```

这错误显示我们试图用两个参数调用 `searchMusic`，但过载只期望一个或三个参数。

### 函数重载与联合类型

函数重载在你有多个不同参数集的调用签名时非常有用。在上面的例子中，我们可以调用该函数一个参数，或者三个参数。

当你有相同数量的参数但类型不同，应使用联合类型而不是函数重载。例如，如果你想允许用户通过艺术家名称或条件对象进行搜索，你可以使用联合类型：

```typescript
function searchMusic(
  query: string | { artist: string; genre: string; year: number },
): void {
  if (typeof query === "string") {
    // Search by artist
    searchByArtist(query);
  } else {
    // Search by all
    search(query.artist, query.genre, query.year);
  }
}
```

> 代码注释译文　艺术家的搜索 ｜ 所有人搜索

这比定义两个过载函数和一个实现要少得多行代码。

## 练习

### 练习 1 · 把函数改成泛型函数

这里有一个名为 `createStringMap` 的函数。该函数的目的在于生成一个键为字符串、值为传入参数类型的一系列 `Map`。

```typescript
const createStringMap = () => {
  return new Map();
};
```

目前，我们得到一个 `Map<any, any>`。然而，目标是使这个函数泛型化，以便我们可以传入类型参数来定义 `Map` 中值的类型。

例如，如果我们将 `number` 作为类型参数传递，函数应返回一个值为 `number` 类型的 `Map`：

```ts twoslash
// @errors: 2558 2578
const createStringMap = () => {
  return new Map();
};
// ---cut---
const numberMap = createStringMap<number>();

numberMap.set("foo", 123);
```

同样地，如果传入一个对象类型，函数应返回一个值为该类型类型的 `Map`：

```ts twoslash
// @errors: 2558 2578
const createStringMap = () => {
  return new Map();
};
// ---cut---
const objMap = createStringMap<{ a: number }>();

objMap.set("foo", { a: 123 });

objMap.set(
  "bar",
  // @ts-expect-error
  { b: 123 },
);
```

该函数在没有提供类型时也应默认为 `unknown`：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
const createStringMap = () => {
  return new Map();
};
// ---cut---
const unknownMap = createStringMap();

type test = Expect<Equal<typeof unknownMap, Map<string, unknown>>>;
```

你的任务是将 `createStringMap` 转换为一个泛型函数，能够接受一个类型参数来描述 Map 的值。确保其在提供的测试用例中正常工作。

<Exercise title="练习 1: 创建一个泛型函数" filePath="/src/085-the-utils-folder/215-generic-functions-without-inference.problem.ts"></Exercise>

### 练习 2 · 默认类型实参

在练习1中，将`createStringMap`函数改为泛型后，调用它而不指定类型参数，默认值会被视为`unknown`。

```typescript
const stringMap = createStringMap();

// hovering over stringMap shows:
const stringMap: Map<string, unknown>;
```

> 代码注释译文　悬停显示于 stringMap：

你的目标是为 `createStringMap` 函数添加一个默认的类型参数，如果未提供类型参数，则默认使用 `string`。请注意，你仍然可以在此函数调用时提供类型参数来覆盖默认类型。

<Exercise title="练习 2: 默认类型参数" filePath="/src/085-the-utils-folder/216-type-parameter-defaults-in-generic-functions.problem.ts"></Exercise>

### 练习 3 · 泛型函数的类型推断

考虑这个 `uniqueArray` 函数：

```typescript
const uniqueArray = (arr: any[]) => {
  return Array.from(new Set(arr));
};
```

该函数接受一个数组作为参数，然后将其转换为一个`Set`，然后将其作为新的数组返回。这是在你希望数组内有唯一值时的常见模式。

虽然这个函数在运行时有效运行，但它缺乏类型安全。  它把任何数组通过变成 `any[]`。

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";
const uniqueArray = (arr: any[]) => {
  return Array.from(new Set(arr));
};
// ---cut---
it("returns an array of unique values", () => {
  const result = uniqueArray([1, 1, 2, 3, 4, 4, 5]);

  type test = Expect<Equal<typeof result, number[]>>;

  expect(result).toEqual([1, 2, 3, 4, 5]);
});

it("should work on strings", () => {
  const result = uniqueArray(["a", "b", "b", "c", "c", "c"]);

  type test = Expect<Equal<typeof result, string[]>>;

  expect(result).toEqual(["a", "b", "c"]);
});
```

你的任务是通过使 `uniqueArray` 函数泛型化来提升其类型安全性。

注意，在测试中，我们并不显式地提供类型参数调用函数。TypeScript 应该能够从参数推断出类型。

调整函数并插入必要的类型标注，以确保在两次测试中 `result` 类型分别被推断为 `number[]` 和 `string[]`。

<Exercise title="练习 3: 泛型函数的类型推断" filePath="/src/085-the-utils-folder/217-generic-functions-with-inference.problem.ts"></Exercise>

### 练习 4 · 类型参数约束

考虑这个函数 `addCodeToError`，它接受一个类型参数 `TError`，并返回一个具有 `code` 属性的对象：

```ts twoslash
// @errors: 2339
const UNKNOWN_CODE = 8000;

const addCodeToError = <TError>(error: TError) => {
  return {
    ...error,
    code: error.code ?? UNKNOWN_CODE,
  };
};
```

如果进入的错误不包含 `code` 属性，函数将分配一个默认的 `UNKNOWN_CODE`。目前在 `code` 属性下有错误。

目前，`TError` 没有约束，可以是任何类型。这导致了我们的测试出现错误：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";

const UNKNOWN_CODE = 8000;

const addCodeToError = <TError>(error: TError) => {
  return {
    ...error,
    code: (error as any).code ?? UNKNOWN_CODE,
  };
};
// ---cut---
it("Should accept a standard error", () => {
  const errorWithCode = addCodeToError(new Error("Oh dear!"));

  type test1 = Expect<Equal<typeof errorWithCode, Error & { code: number }>>;

  console.log(errorWithCode.message);

  type test2 = Expect<Equal<typeof errorWithCode.message, string>>;
});

it("Should accept a custom error", () => {
  const customErrorWithCode = addCodeToError({
    message: "Oh no!",
    code: 123,
    filepath: "/",
  });

  type test3 = Expect<
    Equal<
      typeof customErrorWithCode,
      {
        message: string;
        code: number;
        filepath: string;
      } & {
        code: number;
      }
    >
  >;

  type test4 = Expect<Equal<typeof customErrorWithCode.message, string>>;
});
```

你的任务是更新 `addCodeToError` 类型签名，以强制执行所需约束，使得 `TError` 必须具有 `message` 属性，可选地具有 `code` 属性。

<Exercise title="练习 4: 联合类型" filePath="/src/085-the-utils-folder/216-type-parameter-defaults-in-generic-functions.problem.ts"></Exercise>

### 练习 5 · 组合泛型类型和泛型函数

这里我们有 `safeFunction`，它接受一个类型为 `PromiseFunc` 的函数 `func`，该函数返回自身的一个函数。然而，如果 `func` 遇到错误，它会被捕获并返回：

```typescript
type PromiseFunc = () => Promise<any>;

const safeFunction = (func: PromiseFunc) => async () => {
  try {
    const result = await func();
    return result;
  } catch (e) {
    if (e instanceof Error) {
      return e;
    }
    throw e;
  }
};
```

总之，从 `safeFunction` 返回的应该要么是 `func` 返回的值，要么是一个 `Error`。

然而，当前的类型定义存在一些问题。

当前的 `PromiseFunc` 类型被设置为始终返回 `Promise<any>`。这意味着由 `safeFunction` 返回的函数应该返回 `func` 的结果，或者一个 `Error`，但目前它只是返回了 `Promise<any>`。

有若干测试因这些原因而失败：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";

type PromiseFunc = () => Promise<any>;

const safeFunction = (func: PromiseFunc) => async () => {
  try {
    const result = await func();
    return result;
  } catch (e) {
    if (e instanceof Error) {
      return e;
    }
    throw e;
  }
};

// ---cut---
it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong");
    }
    return 123;
  });

  type test1 = Expect<Equal<typeof func, () => Promise<Error | number>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, Error | number>>;
});

it("should return the result if the function succeeds", async () => {
  const func = safeFunction(() => {
    return Promise.resolve(`Hello!`);
  });

  type test1 = Expect<Equal<typeof func, () => Promise<string | Error>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, string | Error>>;

  expect(result).toEqual("Hello!");
});
```

你的任务是将 `safeFunction` 更新为具有泛型类型参数的函数，并将 `PromiseFunc` 修改为不返回 `Promise<any>`。这将要求你结合泛型类型和函数，以确保测试通过。

<Exercise title="练习 5: 结合泛型类型和函数" filePath="/src/085-the-utils-folder/219-combining-generic-types-with-generic-functions.problem.ts"></Exercise>

### 练习 6 · 泛型函数的多个类型实参

在第5题中，将`safeFunction`泛型化后，已允许传递参数：

```typescript
const safeFunction =
  <TResult>(func: PromiseFunc<TResult>) =>
  async (...args: any[]) => {
    //   ^^^^^^^^^^^^^^ Now can receive args!
    try {
      const result = await func(...args);
      return result;
    } catch (e) {
      if (e instanceof Error) {
        return e;
      }
      throw e;
    }
  };
```

现在，`safeFunction` 接收的函数可以接收参数，因此我们返回的函数也应该包含这些参数，并且你需要在其中传递这些参数。

然而，如测试所示，这并不起作用：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";

type PromiseFunc<T> = (...args: any[]) => Promise<T>;

const safeFunction =
  <TResult>(func: PromiseFunc<TResult>) =>
  async (...args: any[]) => {
    //   ^^^^^^^^^^^^^^ Now can receive args!
    try {
      const result = await func(...args);
      return result;
    } catch (e) {
      if (e instanceof Error) {
        return e;
      }
      throw e;
    }
  };
// ---cut---
it("should return the result if the function succeeds", async () => {
  const func = safeFunction((name: string) => {
    return Promise.resolve(`hello ${name}`);
  });

  type test1 = Expect<
    Equal<typeof func, (name: string) => Promise<Error | string>>
  >;
});
```

例如，在上述测试中，`name` 并没有被推断为返回 `safeFunction` 函数的参数。相反，它实际上是在说我们可以传入任意多的参数到该函数，这并不正确。

```typescript
// hovering over func shows:
const func: (...args: any[]) => Promise<string | Error>;
```

> 代码注释译文　悬停显示 func 时：

你的任务是将 `PromiseFunc` 和 `safeFunction` 添加第二个类型参数，以准确推断参数类型。

如测试所示，有些情况不需要参数，有些情况需要一个参数：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";

type PromiseFunc<T> = (...args: any[]) => Promise<T>;

const safeFunction =
  <TResult>(func: PromiseFunc<TResult>) =>
  async (...args: any[]) => {
    try {
      const result = await func(...args);
      return result;
    } catch (e) {
      if (e instanceof Error) {
        return e;
      }
      throw e;
    }
  };
// ---cut---
it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong");
    }
    return 123;
  });

  type test1 = Expect<Equal<typeof func, () => Promise<Error | number>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, Error | number>>;
});

it("should return the result if the function succeeds", async () => {
  const func = safeFunction((name: string) => {
    return Promise.resolve(`hello ${name}`);
  });

  type test1 = Expect<
    Equal<typeof func, (name: string) => Promise<Error | string>>
  >;

  const result = await func("world");

  type test2 = Expect<Equal<typeof result, string | Error>>;

  expect(result).toEqual("hello world");
});
```

更新函数和泛型类型的类型，使这些测试成功通过。

<Exercise title="练习 6: 通用函数中的多个类型参数" filePath="/src/085-the-utils-folder/220-multiple-type-arguments-in-generic-functions.problem.ts"></Exercise>

### 练习 8 · 断言函数

这道练习从一个名为 `User` 的接口开始，该接口包含 `id` 和 `name` 两个属性。接着我们有一个名为 `AdminUser` 的接口，它继承自 `User`，继承所有属性，并添加了一个 `roles` 字符串数组属性：

```typescript
interface User {
  id: string;
  name: string;
}

interface AdminUser extends User {
  roles: string[];
}
```

函数 `assertIsAdminUser` 会接受一个 `User` 或 `AdminUser` 对象作为参数。如果参数中没有 `roles` 属性，该函数会抛出错误：

```typescript
function assertIsAdminUser(user: User | AdminUser) {
  if (!("roles" in user)) {
    throw new Error("User is not an admin");
  }
}
```

这个函数的目的在于验证我们是否能够访问`AdminUser`特定的属性，例如`roles`。

在 `handleRequest` 函数中，我们调用 `assertIsAdminUser`，并期望 `user` 的类型被收窄为 `AdminUser`。

但如本测试用例所示，它并未按预期工作：

```ts twoslash
// @errors: 2344 2339
import { Equal, Expect } from "@total-typescript/helpers";

interface User {
  id: string;
  name: string;
}

interface AdminUser extends User {
  roles: string[];
}

function assertIsAdminUser(user: User | AdminUser) {
  if (!("roles" in user)) {
    throw new Error("User is not an admin");
  }
}

// ---cut---
const handleRequest = (user: User | AdminUser) => {
  type test1 = Expect<Equal<typeof user, User | AdminUser>>;

  assertIsAdminUser(user);

  type test2 = Expect<Equal<typeof user, AdminUser>>;

  user.roles;
};
```

类型 `user` 在调用 `assertIsAdminUser` 之前是 `User | AdminUser`，但在函数调用之后并没有被收窄为仅 `AdminUser`。这意味着我们无法访问 `roles` 属性。

你的任务是用正确的类型断言更新 `assertIsAdminUser` 函数，使得函数调用后 `user` 被识别为 `AdminUser`。

<Exercise title="练习 8: 断言函数" filePath="/src/085-the-utils-folder/222-assertion-functions.problem.ts"></Exercise>

### 解答 1 · 把函数改成泛型函数

我们将首先通过添加类型参数 `T` 来使这个函数成为泛型。

```typescript
const createStringMap = <T>() => {
  return new Map();
};
```

通过这一更改，我们的 `createStringMap` 函数现在可以处理类型参数 `T`。

错误已经从 `numberMap` 变量中消失，但函数仍然返回 `Map<any, any>`:

```typescript
const numberMap = createStringMap<number>();

// hovering over createStringMap shows:
const createStringMap: <number>() => Map<any, any>;
```

> 代码注释译文　悬停显示于 createStringMap：

我们需要指定地图条目的类型。

由于我们知道键总是字符串，因此我们将 `Map` 的第一个类型参数设为 `string`。对于值，我们将使用我们的类型参数 `T`：

```typescript
const createStringMap = <T>() => {
  return new Map<string, T>();
};
```

现在函数可以正确地类型化映射的值。

如果未传递类型参数，函数将默认使用 `unknown`：

```typescript
const objMap = createStringMap();

// hovering over objMap shows:
const objMap: Map<string, unknown>;
```

> 代码注释译文　悬停显示于 objMap：

通过这些步骤，我们成功地将 `createStringMap` 转换为一个泛型函数，该函数可以接收类型参数。

### 解答 2 · 默认类型实参

泛型函数设置默认类型的语法与泛型类型相同：

```typescript
const createStringMap = <T = string>() => {
  return new Map<string, T>();
};
```

通过使用 `T = string` 的语法，我们告诉函数如果未提供类型参数，应默认使用 `string`。

现在当我们调用 `createStringMap()` 而没有指定类型参数时，会得到一个 `Map`，其中键和值都是 `string`。

```typescript
const stringMap = createStringMap();

// hovering over stringMap shows:
const stringMap: Map<string, string>;
```

> 代码注释译文　悬停显示于 stringMap：

如果尝试将一个数字赋给一个期望字符串类型的变量，TypeScript 会给我们一个错误。

```ts twoslash
// @errors: 2345
const createStringMap = <T = string>() => {
  return new Map<string, T>();
};

const stringMap = createStringMap();

// ---cut---
stringMap.set("bar", 123);
```

然而，我们仍可以通过在调用函数时提供类型参数来覆盖默认类型：

```typescript
const numberMap = createStringMap<number>();
numberMap.set("foo", 123);
```

在上述代码中，`numberMap` 将产生一个 `Map`，其中包含 `string` 密钥和 `number` 值，而 TypeScript 如果尝试指定一个非数字值，则会给出一个错误：

```typescript
numberMap.set(
  "bar",
  // @ts-expect-error
  true,
);
```

### 解答 3 · 泛型函数的类型推断

第一步是将 `uniqueArray` 添加一个类型参数。这使 `uniqueArray` 成为一个泛型函数，可以接收类型参数：

```typescript
const uniqueArray = <T>(arr: any[]) => {
  return Array.from(new Set(arr));
};
```

现在当我们悬停在对 `uniqueArray` 的调用上时，可以看到它推断出的类型是 `unknown`。

```ts twoslash
const uniqueArray = <T>(arr: any[]) => {
  return Array.from(new Set(arr));
};

// ---cut---
const result = uniqueArray([1, 1, 2, 3, 4, 4, 5]);
//             ^?
```

这是因为还没有传入任何类型参数。如果没有任何类型参数且没有默认值，它将默认为 unknown。

我们希望类型参数被推断为一个数字，因为我们知道我们得到的是一个数字数组。

因此，我们将做的是增加一个 `T[]` 的返回类型，到函数：

```typescript
const uniqueArray = <T>(arr: any[]): T[] => {
  return Array.from(new Set(arr));
};
```

现在 `uniqueArray` 的结果被推断为一个 `unknown` 类型的数组：

```ts twoslash
const uniqueArray = <T>(arr: any[]): T[] => {
  return Array.from(new Set(arr));
};

// ---cut---
const result = uniqueArray([1, 1, 2, 3, 4, 4, 5]);
//    ^?
```

再次，这是因为还没有传递任何类型参数。如果没有任何类型参数且没有默认值，它将默认为 unknown。

如果我们在调用中添加一个 `<number>` 类型的参数，`result` 将会被推断为一个数字数组：

```ts twoslash
const uniqueArray = <T>(arr: any[]): T[] => {
  return Array.from(new Set(arr));
};
// ---cut---
const result = uniqueArray<number>([1, 1, 2, 3, 4, 4, 5]);
//       ^?
```

然而，此时我们所经过的东西和我们所得到的东西之间并没有关系。  在调用中加入一个类型实参返回该类型的数组，但函数本身中的 `arr` 参数仍然被打成 `any[]`。

我们所需要做的就是告诉 TypeScript `arr` 参数的类型和传入的类型是相同的。

为此，我们将用 `arr: T[]` 替换 `arr: any[]`：

```typescript
const uniqueArray = <T>(arr: T[]): T[] => {
  ...
```

函数的返回类型是一个包含 `T` 的数组，其中 `T` 表示传入函数的数组中元素的类型。

因此，TypeScript 可以推断返回类型为 `number[]`，用于输入数组数字，或者 `string[]` 为输入字符串的数组，即使没有明确的返回类型标注。 我们看到，测试成功通过：

```typescript
// number test
const result = uniqueArray([1, 1, 2, 3, 4, 4, 5]);

type test = Expect<Equal<typeof result, number[]>>;

// string test
const result = uniqueArray(["a", "b", "b", "c", "c", "c"]);

type test = Expect<Equal<typeof result, string[]>>;
```

> 代码注释译文　数字测试 ｜ 字符串测试

如果明确地传递一个类型参数，TypeScript 将会使用它。如果不需要，TypeScript 将尝试从运行时的参数进行推断。

### 解答 4 · 类型参数约束

添加约束的语法与我们之前看到的泛型类型语法相同。

我们需要使用 `extends` 关键字来添加对泛型类型参数 `TError` 的约束。传入的对象必须具有 `message` 属性，其类型为 `string`，并且可以可选地具有 `code` 属性，其类型为 `number`：

```typescript
const UNKNOWN_CODE = 8000;

const addCodeToError = <TError extends { message: string; code?: number }>(
  error: TError,
) => {
  return {
    ...error,
    code: error.code ?? UNKNOWN_CODE,
  };
};
```

这一更改确保了 `addCodeToError` 必须被调用时传入一个包含 `message` 字符串属性的对象。TypeScript 同时知道 `code` 可以是数字或 `undefined`。如果 `code` 缺失，将默认使用 `UNKNOWN_CODE`。

这些约束使得我们的测试通过，包括在传递额外的 `filepath` 属性时的情况。这是因为泛型中使用 `extends` 并不会限制你只能传递约束中定义的属性。

### 解答 5 · 组合泛型类型和泛型函数

这里是我们的 `safeFunction` 的起始点：

```typescript
type PromiseFunc = () => Promise<any>;

const safeFunction = (func: PromiseFunc) => async () => {
  try {
    const result = await func();
    return result;
  } catch (e) {
    if (e instanceof Error) {
      return e;
    }
    throw e;
  }
};
```

我们首先将 `PromiseFunc` 类型更新为泛型类型。我们将类型参数命名为 `TResult`，以表示Promise返回的值的类型，并将其作为函数返回类型的表示。

```typescript
type PromiseFunc<TResult> = () => Promise<TResult>;
```

加上这个更新，我们现在需要更新 `safeFunction` 中的 `PromiseFunc`，以包括类型实参：

```typescript
const safeFunction =
  <TResult>(func: PromiseFunc<TResult>) =>
  async () => {
    try {
      const result = await func();
      return result;
    } catch (e) {
      if (e instanceof Error) {
        return e;
      }
      throw e;
    }
  };
```

这些更改实施后，当我们在第一个测试中的 `safeFunction` 调用上悬停时，可以看见类型参数被推断为 `number`，如预期的：

```typescript
it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong");
    }
    return 123;
  });
  ...

// hovering over safeFunction shows:
const safeFunction: <number>(func: PromiseFunc<number>) => Promise<() => Promise<number | Error>>
```

> 代码注释译文　悬停显示于 safeFunction：

其他测试也通过了。

不管我们传入什么值到 `safeFunction`，都会被推断为 `PromiseFunc` 的类型参数。这是因为类型参数是在泛型函数内部被推断的。

这种泛型函数和泛型类型的结合，可以使你的泛型函数更容易阅读。

### 解答 6 · 泛型函数的多个类型实参

这里是如何`PromiseFunc`目前定义的：

```typescript
type PromiseFunc<TResult> = (...args: any[]) => Promise<TResult>;
```

首先要做的是确定传入的参数类型。目前这些参数被设置为一个值，但需要根据传入的函数类型不同而不同。

而不是 `args` 是类型 `any[]`，我们想要扩散到所有 `args`，并捕捉整个数组。

这样做，我们将更新类型成为 `TArgs`.  `args` 需要数组，所以我们说 `TArgs extends any[]` 注意这并不意味着 `TArgs` 会被打成 `any`，而是会接受任何类型的数组：

```typescript
type PromiseFunc<TArgs extends any[], TResult> = (
  ...args: TArgs
) => Promise<TResult>;
```

你可能用 `unknown[]` 尝试过这个，但 `any[]` 是这个情景中唯一可行的。

现在我们需要更新 `safeFunction`，使其具有与 `PromiseFunc` 相同的参数。为此，我们将 `TArgs` 添加到其类型参数中。

注意，我们还需要将 `async` 函数的参数更新为类型 `TArgs`：

```typescript
const safeFunction =
  <TArgs extends any[], TResult>(func: PromiseFunc<TArgs, TResult>) =>
  async (...args: TArgs) => {
    try {
      const result = await func(...args);
      return result;
    } catch (e) {
      ...
```

这一更改是为了确保 `safeFunction` 返回的函数具有与原始函数相同的类型参数。

这些更改后，所有测试都按预期通过。

### 解答 8 · 断言函数

解决方案是在 `assertIsAdminUser` 函数的返回类型上添加一个类型标注。

如果这是类型谓词，我们就会说 `user is AdminUser`：

```ts twoslash
// @errors: 2355
type User = {
  id: string;
  name: string;
};
type AdminUser = {
  id: string;
  name: string;
  roles: string[];
};

// ---cut---
function assertIsAdminUser(user: User): user is AdminUser {
  if (!("roles" in user)) {
    throw new Error("User is not an admin");
  }
}
```

然而，这导致了错误。这是因为 `assertIsAdminUser` 返回了 `void`，而类型谓词需要你返回一个布尔值。

相反，我们需要在返回类型中添加 `asserts` 关键字：

```typescript
function assertIsAdminUser(user: User | AdminUser): asserts user is AdminUser {
  if (!("roles" in user)) {
    throw new Error("User is not an admin");
  }
}
```

通过添加 `asserts` 关键字，我们仅仅因为调用了 `assertIsAdminUser`，就可以断言该用户是 `AdminUser`。我们不需要将其放在 `if` 语句或其他地方。

在`asserts`更改后，`user`类型在`assertIsAdminUser`调用之后被收窄为`AdminUser`，测试顺利通过：

```typescript
const handleRequest = (user: User | AdminUser) => {
  type test1 = Expect<Equal<typeof user, User | AdminUser>>;

  assertIsAdminUser(user);

  type test2 = Expect<Equal<typeof user, AdminUser>>;

  user.roles;
};

// hovering over roles shows:
user: AdminUser;
```

> 代码注释译文　悬停重播角色显示：
