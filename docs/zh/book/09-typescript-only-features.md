# 第 9 章　TypeScript 专有语法

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](08-classes.md) · [下一章](10-deriving-types.md) · [英文原文](../../original/book/09-typescript-only-features.md) · [译文目录](../README.md)

看到这里，你可能觉得 TypeScript 就是“带类型的 JavaScript”。JavaScript 负责运行时行为，TypeScript 用类型来描述它。

但 TypeScript 实际上拥有几个在 JavaScript 中并不存在的运行时特性。这些特性被编译成 JavaScript，但并不属于 JavaScript 语言本身。

在本章，我们将探讨这些仅限于 TypeScript 的几个特性，包括参数属性、枚举和命名空间。过程中，我们将讨论其优点和权衡，以及在什么情况下可能更倾向于使用 JavaScript。

## 构造函数的参数属性

One TypeScript 特性在 JavaScript 中并不存在，即类参数属性。这些允许你从构造参数中直接声明和初始化类成员。

考虑这个 `Rating` 类：

```typescript
class Rating {
  constructor(public value: number, private max: number) {}
}
```

那构造函数中在`value`参数前加上`public`，在`max`参数前加上`private`。在 JavaScript 中，这会编译成将参数赋值给类中属性的代码：

```typescript
class Rating {
  constructor(value, max) {
    this.value = value;
    this.max = max;
  }
}
```

相比手动处理赋值，这种方式能节省大量代码，使类定义更加简洁。

但与其他 TypeScript 特性不同，输出的 JavaScript 并不是 TypeScript 代码的直接表示。这可能会让不熟悉该特性的你难以理解正在发生什么。

## 枚举

你可以使用 `enum` 关键字来定义一组命名常量。这些可以作为类型或值使用。

枚举类型在 TypeScript 最初版本中被添加，但尚未在 JavaScript 中添加。这意味着这是一个 TypeScript 专属的运行时特性。而且，正如我们将看到的，它会有一些奇特的行为。

枚举类型在处理有限且不会改变的相关值时，是一个很好的用例。

### 数字枚举

数值枚举组一起一组相关的成员，并自动分配从0开始的数值。例如，考虑这个 `AlbumStatus` 枚举：

```typescript
enum AlbumStatus {
  NewRelease,
  OnSale,
  StaffPick,
}
```

在这种情况下，`AlbumStatus.NewRelease` 会是 0，`AlbumStatus.OnSale` 会是 1，以此类推。

要使用 `AlbumStatus` 作为类型，我们可以使用其名称：

```typescript
function logStatus(genre: AlbumStatus) {
  console.log(genre); // 0
}
```

现在，`logStatus` 只能接收来自 `AlbumStatus` 枚举对象的值。

```typescript
logStatus(AlbumStatus.NewRelease);
```

#### 显式赋值的数字枚举

你也可以为枚举类型中的每个成员分配特定的值。例如，如果你想将 `NewRelease` 分配为 1，`OnSale` 分配为 2，`StaffPick` 分配为 3，你可以这样做：

```typescript
enum AlbumStatus {
  NewRelease = 1,
  OnSale = 2,
  StaffPick = 3,
}
```

现在，`AlbumStatus.NewRelease` 会是 1，`AlbumStatus.OnSale` 会是 2，以此类推。

#### 自动递增的数字枚举

如果你选择只给 enum 指定 _some_ 数字值，TypeScript 将自动从最后一个指定值中加增其余值。例如，如果你只给 `NewRelease` 分配一个值，`OnSale` 和 `StaffPick` 将分别是 2 和 3。

```typescript
enum AlbumStatus {
  NewRelease = 1,
  OnSale,
  StaffPick,
}
```

### 字符串枚举

字符串枚举允许你将字符串值赋给枚举的每个成员。例如：

```typescript
enum AlbumStatus {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}
```

同一的 `logStatus` 函数现在会记录字符串值而不是数字。

```typescript
function logStatus(genre: AlbumStatus) {
  console.log(genre); // "NEW_RELEASE"
}

logStatus(AlbumStatus.NewRelease);
```

### 枚举的特殊行为

JavaScript 没有等同于 `enum` 关键字的语法。因此，TypeScript 需要自行制定枚举类型的工作规则。这意味着它们有一些略显奇怪的行为。

#### 数字枚举的转译结果

枚举类型在转换为 JavaScript 代码时，感觉略微有些意外。

例如，枚举类型 `AlbumStatus`：

```typescript
enum AlbumStatus {
  NewRelease,
  OnSale,
  StaffPick,
}
```

会转译为以下 JavaScript:

```javascript
var AlbumStatus;
(function (AlbumStatus) {
  AlbumStatus[(AlbumStatus["NewRelease"] = 0)] = "NewRelease";
  AlbumStatus[(AlbumStatus["OnSale"] = 1)] = "OnSale";
  AlbumStatus[(AlbumStatus["StaffPick"] = 2)] = "StaffPick";
})(AlbumStatus || (AlbumStatus = {}));
```

这相当晦涩的 JavaScript 代码完成了一件事情：它在一个操作中创建一个对象，每个枚举值对应一个属性，同时也创建了值到键的逆向映射。

结果将类似以下：

```javascript
var AlbumStatus = {
  0: "NewRelease",
  1: "OnSale",
  2: "StaffPick",
  NewRelease: 0,
  OnSale: 1,
  StaffPick: 2,
};
```

这逆向映射意味着在枚举中可以找到更多的键，因此在枚举上执行 `Object.keys` 操作会返回所有的键和对应的值。

```typescript
console.log(Object.keys(AlbumStatus)); // ["0", "1", "2", "NewRelease", "OnSale", "StaffPick"]
```

这可能会成为一个陷阱，如果你没预料到它。

#### 字符串枚举的转译结果

字符串枚举不像数字枚举那样具有相同的行为。当您指定字符串值时，编译后的 JavaScript 会更加简单：

```typescript
enum AlbumStatus {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}
```

```javascript
var AlbumStatus;
(function (AlbumStatus) {
  AlbumStatus["NewRelease"] = "NEW_RELEASE";
  AlbumStatus["OnSale"] = "ON_SALE";
  AlbumStatus["StaffPick"] = "STAFF_PICK";
})(AlbumStatus || (AlbumStatus = {}));
```

现在没有反向映射，对象只包含枚举值。对`Object.keys`的调用只会返回键，如你所期望的。

```typescript
console.log(Object.keys(AlbumStatus)); // ["NewRelease", "OnSale", "StaffPick"]
```

这种数值枚举和字符串枚举之间的差异感觉有些不一致，可能会引起混淆。

#### 数字枚举与联合类型的相似之处

枚举类型的一个奇特特性是，当作为类型使用时，字符串枚举和数字枚举行为不同。

让我们重新定义我们的 `logStatus` 函数，使用数值枚举：

```typescript
enum AlbumStatus {
  NewRelease = 0,
  OnSale = 1,
  StaffPick = 2,
}

function logStatus(genre: AlbumStatus) {
  console.log(genre);
}
```

现在，我们可以用枚举的成员来调用 `logStatus`：

```typescript
logStatus(AlbumStatus.NewRelease);
```

但我们也可以用普通的数字来调用：

```typescript
logStatus(0);
```

如果传入的不是一个枚举类型的成员，TypeScript 会报错：

```ts twoslash
// @errors: 2345
enum AlbumStatus {
  NewRelease = 0,
  OnSale = 1,
  StaffPick = 2,
}

function logStatus(genre: AlbumStatus) {
  console.log(genre);
}

// ---cut---
logStatus(3);
```

这与字符串枚举不同，字符串枚举仅允许使用枚举成员作为类型：

```ts twoslash
// @errors: 2345
enum AlbumStatus {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}

function logStatus(genre: AlbumStatus) {
  console.log(genre);
}

logStatus(AlbumStatus.NewRelease);
logStatus("NEW_RELEASE");
```

字符串枚举的行为方式感觉更自然——这与C#和Java中枚举的行为方式类似。

但它们与数值枚举不一致可能会引起混淆。

事实上，字符串枚举在 TypeScript 中是独特的，因为它们被**名义上**比较。TypeScript 中所有其他类型都是**结构上**比较的，也就是说，如果两个类型结构相同，则认为它们相同。但字符串枚举是根据其名称进行**名义上**比较的。

这表示，如果两个字符串枚举具有相同的成员，但名称不同，则视为不同的类型：

```ts twoslash
// @errors: 2345
enum AlbumStatus {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}
function logStatus(genre: AlbumStatus) {
  console.log(genre);
}

// ---cut---
enum AlbumStatus2 {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}

logStatus(AlbumStatus2.NewRelease);
```

对于习惯结构类型的人来说，这可能会让人感到有些意外。但对于其他语言中使用枚举的开发者来说，字符串枚举会感觉最为自然。

#### `const` 枚举

一个 `const` 枚举是类似其他枚举声明的，但首先使用 `const` 关键字：

```typescript
const enum AlbumStatus {
  NewRelease = "NEW_RELEASE",
  OnSale = "ON_SALE",
  StaffPick = "STAFF_PICK",
}
```

你可以使用 `const` 枚举来声明数值型或字符串型枚举 - 它们的行为与普通枚举相同。

主要的不同之处是，在 TypeScript 编译为 JavaScript 时，`const` 枚举会消失。编译后的 JavaScript 不会创建包含枚举值的对象，而是直接使用枚举值。

例如，如果一个数组被创建来访问枚举的值，编译后的 JavaScript 将会得到这些值：

```typescript
let albumStatuses = [
  AlbumStatus.NewRelease,
  AlbumStatus.OnSale,
  AlbumStatus.StaffPick,
];

// the above transpiles to:
let albumStatuses = ["NEW_RELEASE", "ON_SALE", "STAFF_PICK"];
```

> 代码注释译文　以上转录为：

`const` 枚举有一些限制，尤其是在在声明文件中声明时。TypeScript 团队实际上建议在你的库代码中避免使用 `const` 枚举，因为它们对于库的使用者来说可能行为不可预测。

### 何时使用枚举？

枚举类型是一个有用的特性，但它们有一些使它们在使用上变得困难的 quirks。

有一些替代枚举类型的选项，你或许想考虑，例如普通的联合类型。但我的首选替代使用了我们尚未覆盖的某些语法。

我们将在这章 10 节中讨论是否应该在 `as const` 中使用枚举。

## 命名空间

命名空间是 TypeScript 早期的一个特性，旨在解决当时 JavaScript 中缺乏模块系统的大问题。它们在ES6模块标准化之前就被引入，是 TypeScript 尝试组织代码的一种方式。

命名空间让您能够指定闭包，其中可以导出函数和类型。这允许您使用不会与其他全局声明中的名称冲突的名称。

考虑一个场景，我们正在构建一个用于管理音乐收藏的 TypeScript 应用程序。可能有函数来添加专辑、计算销售和生成报告。使用命名空间，我们可以将这些函数逻辑地分组：

```typescript
namespace RecordStoreUtils {
  export namespace Album {
    export interface Album {
      title: string;
      artist: string;
      year: number;
    }
  }

  export function addAlbum(title: string, artist: string, year: number) {
    // Implementation to add an album to the collection
  }

  export namespace Sales {
    export function recordSale(
      albumTitle: string,
      quantity: number,
      price: number,
    ) {
      // Implementation to record an album sale
    }

    export function calculateTotalSales(albumTitle: string): number {
      // Implementation to calculate total sales for an album
      return 0; // Placeholder return
    }
  }
}
```

> 代码注释译文　执行到收藏中添加专辑 ｜ 记录专辑销售的实现 ｜ 计算专辑销售总额的执行 ｜ 占位符返回( E)

在这一示例中，`AlbumCollection` 是主要的命名空间，`Sales` 作为其中的嵌套命名空间。这种结构有助于按功能组织代码，使人们清楚地知道每个函数对应应用的哪一部分。

`AlbumCollection` 内部的内容可以作为值或类型使用：

```typescript
const odelay: AlbumCollection.Album.Album = {
  title: "Odelay!",
  artist: "Beck",
  year: 1996,
};

AlbumCollection.Sales.recordSale("Odelay!", 1, 10.99);
```

### 命名空间的编译方式

命名空间编译成相对简单的 JavaScript。例如，一个更简单的 `RecordStoreUtils` 命名空间...

```typescript
namespace RecordStoreUtils {
  export function addAlbum(title: string, artist: string, year: number) {
    // Implementation to add an album to the collection
  }
}
```

> 代码注释译文　执行到收藏中添加专辑

...将会被转译为以下 JavaScript:

```javascript
var RecordStoreUtils;
(function (RecordStoreUtils) {
  function addAlbum(title, artist, year) {
    // Implementation to add an album to the collection
  }
  RecordStoreUtils.addAlbum = addAlbum;
})(RecordStoreUtils || (RecordStoreUtils = {}));
```

> 代码注释译文　执行到收藏中添加专辑

类似枚举，这段代码创建了一个对象，其中包含命名空间内每个函数和类型对应的属性。这意味着该命名空间可以被访问为一个对象，其属性可以被访问为方法或属性。

### 合并命名空间

就像接口一样，命名空间也可以通过声明合并进行合并。这允许你将两个或多个分开的声明合并为一个定义。

这里有两个 `RecordStoreUtils` 的声明——一个包含 `Album` 命名空间，另一个包含 `Sales` 命名空间：

```typescript
namespace RecordStoreUtils {
  export namespace Album {
    export interface Album {
      title: string;
      artist: string;
      year: number;
    }
  }
}

namespace RecordStoreUtils {
  export namespace Sales {
    export function recordSale(
      albumTitle: string,
      quantity: number,
      price: number,
    ) {
      // Implementation to record an album sale
    }

    export function calculateTotalSales(albumTitle: string): number {
      // Implementation to calculate total sales for an album
      return 0; // Placeholder return
    }
  }
}
```

> 代码注释译文　记录专辑销售的实现 ｜ 计算专辑销售总额的执行 ｜ 占位符返回( E)

因为命名空间支持声明合并，所以这两个声明自动合并为一个 `RecordStoreUtils` 命名空间。`Album` 和 `Sales` 命名空间仍可如以前一样访问。

```typescript
const loaded: RecordStoreUtils.Album.Album = {
  title: "Loaded",
  artist: "The Velvet Underground",
  year: 1970,
};

RecordStoreUtils.Sales.calculateTotalSales("Loaded");
```

#### 合并命名空间内的接口

它也有可能在命名空间内的接口进行合并。如果我们有两个不同的 `RecordStoreUtils`，每个都有自己的 `Album` 接口，TypeScript 会自动将它们合并为一个包含所有属性的 `Album` 接口。

```typescript
namespace RecordStoreUtils {
  export interface Album {
    title: string;
    artist: string;
    year: number;
  }
}

namespace RecordStoreUtils {
  export interface Album {
    genre: string[];
    recordLabel: string;
  }
}

const madvillainy: RecordStoreUtils.Album = {
  title: "Madvillainy",
  artist: "Madvillain",
  year: 2004,
  genre: ["Hip Hop", "Experimental"],
  recordLabel: "Stones Throw",
};
```

这段信息在以后当我们查看命名空间的关键使用场景时将变得非常重要：全局作用域的类型。

### 何时使用命名空间？

想象一下，ES 模块，带有 `import` 和 `export`，从未存在过。在这个世界里，你声明的所有内容都位于全局作用域。你必须小心命名事物，并且要找到一种方式来组织你的代码。

这是 TypeScript 被创造出来的世界。那时，像 CommonJS (`require`) 和 ES 模块 (`import`, `export`) 的模块系统还不是很流行。因此，命名空间是避免命名冲突和组织代码的重要方式。

但现在ES模块得到广泛支持，你应该使用它们而不是命名空间。命名空间在现代 TypeScript 代码中 relevance 很低，仅在我们关于全局作用域章节中会有一些例外情况。

## 何时选用 ES 或 TS 语法

在本章，我们探讨了几个仅限于 TypeScript 的特性。这些特性有两个共同点。首先，它们在 JavaScript 中并不存在。其次，它们是_旧的_。

2010年，当 TypeScript 正在构建时，JavaScript 被看作需要修复的问题语言。在这一时期，添加了枚举、命名空间和类参数属性，当时认为 JavaScript 的新增功能是好事。

但现在，JavaScript 自己处于一个更加健康的状态。负责决定 JavaScript 哪些特性会被添加到语言中的 TC39 委员会，现在更加积极高效。每年都在新增特性，语言在快速演进。

TypeScript 团队自己现在看到自己的角色非常不同。他们不再向 TypeScript 添加新功能，而是尽可能贴近 JavaScript。TypeScript 的程序经理 Daniel Rosenwasser 是 TC39 委员会的共同主席。

今天，TypeScript 可以看作是“JavaScript 与类型”的结合。

鉴于这种态度，我们清楚地知道应该如何对待这些仅支持 TypeScript 的特性：它们是过去时代的遗留物。如果今天 Enums、命名空间和类参数属性被提出，它们也不会被考虑。

但问题依然存在：是否应该使用它们？TypeScript 将很可能永远支持这些特性。这样做会破坏太多现有代码。因此，它们是安全的，可以继续使用。

但我喜欢按照我使用的语言的精神来编写代码。用“带类型的 JavaScript”有助于清楚地体现 TypeScript 与 JavaScript 之间的关系。

然而，这属于我个人的偏好。如果你在使用这些特性的一大型代码库中工作，就不值得去移除它们。做出决定并保持一致是关键。
