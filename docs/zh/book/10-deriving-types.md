# 第 10 章　推导类型

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](09-typescript-only-features.md) · [下一章](11-annotations-and-assertions.md) · [英文原文](../../original/book/10-deriving-types.md) · [译文目录](../README.md)

关于如何让代码容易维护，你很可能听过 DRY 原则。它是 Don’t Repeat Yourself 的缩写，意思是避免重复。

JavaScript 中的一种方法是，将重复的代码捕获到函数或变量中。这些变量和函数可以被复用、组合和组合，以创建新的功能。

在 TypeScript 中，我们可以将这一原则应用于类型。

在这一部分，我们将从其他类型推导出类型。这让我们能够在代码中减少重复，并创建一个统一的类型源。

这使得我们可以在一个类型上做出更改，而这些更改会自动传播到整个应用程序，无需手动更新每一个实例。

我们甚至会看看如何从值中推导类型，使得我们的类型始终代表应用程序的运行时行为。

## 推导类型

衍生类型是一种依赖或继承于其他类型结构的类型。我们可以使用我们之前使用的一些工具来创建衍生类型。

我们可以使用 `interface extends` 来让一个接口继承另一个接口：

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}

interface AlbumDetails extends Album {
  genre: string;
}
```

`AlbumDetails` 继承了 `Album` 所有属性。这意味着任何对 `Album` 的修改都会 trickle down 到 `AlbumDetails`。`AlbumDetails` 是从 `Album` 派生出来的。

另一个例子是联合类型。

```typescript
type Triangle = {
  type: "triangle";
  sideLength: number;
};

type Rectangle = {
  type: "rectangle";
  width: number;
  height: number;
};

type Shape = Triangle | Rectangle;
```

一个派生类型表示一种关系。这种关系是单向的。`Shape` 不能回溯并修改 `Triangle` 或 `Rectangle`。但 `Triangle` 和 `Rectangle` 的任何更改都会影响到 `Shape`。

当设计得当时，派生类型可以带来巨大的生产力提升。我们在一处做出更改，这些更改可以传播到整个应用程序。这是一种保持代码 DRY 并充分利用 TypeScript 类型系统的重要方式。

这存在权衡。我们可以将推导看作是一种耦合。如果改变其他类型依赖的类型，我们需要意识到这种改变的影响。我们将在本章结束时更详细地讨论推导与解耦。

但目前，让我们来看看 TypeScript 提供的一些用于推导类型的工具。

## keyof 运算符

`keyof` 操作符允许你从一个对象类型中提取键到联合类型。

从我们的熟悉 `Album` 类型开始：

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}
```

我们可以使用 `keyof Album`，最终得到 `"title"`、`"artist"` 和 `"releaseYear"` 这些键的联合类型。

```typescript
type AlbumKeys = keyof Album; // "title" | "artist" | "releaseYear"
```

由于 `keyof` 跟踪的是来源中的键，任何对类型所做的更改都会自动反映在 `AlbumKeys` 类型中。

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
  genre: string; // added 'genre'
}

type AlbumKeys = keyof Album; // "title" | "artist" | "releaseYear" | "genre"
```

> 代码注释译文　添加“ 流派 ”

`AlbumKeys` 类型就可以帮助确保在 `Album` 中访问值时使用的键是有效的，如在以下函数中所见：

```typescript
function getAlbumDetails(album: Album, key: AlbumKeys) {
  return album[key];
}
```

如果传递给 `getAlbumDetails` 的键不是 `Album` 的有效键，TypeScript 会显示一个错误：

```ts twoslash
// @errors: 2345
function getAlbumDetails(album: Album, key: AlbumKeys) {
  return album[key];
}

interface Album {
  title: string;
  artist: string;
  releaseYear: number;
  genre: string; // added 'genre'
}

type AlbumKeys = keyof Album; // "title" | "artist" | "releaseYear" | "genre"

const album: Album = {
  title: "Kind of Blue",
  artist: "Miles Davis",
  releaseYear: 1959,
  genre: "Jazz",
};

// ---cut---
getAlbumDetails(album, "producer");
```

> 代码注释译文　添加“ 流派 ”

`keyof` 是创建新类型时的重要构建块。我们稍后会看到如何使用 `as const` 与之结合，以构建类型安全的枚举类型。

## typeof 运算符

`typeof` 操作符允许你从值中提取类型。

假设我们有一个 `albumSales` 对象，包含几个专辑标题键和一些销售统计数据：

```typescript
const albumSales = {
  "Kind of Blue": 5000000,
  "A Love Supreme": 1000000,
  "Mingus Ah Um": 3000000,
};
```

我们可以使用 `typeof` 来提取 `albumSales` 的类型，这将它转换为具有原始键作为字符串，其推断类型作为值的类型：

```ts twoslash
const albumSales = {
  "Kind of Blue": 5000000,
  "A Love Supreme": 1000000,
  "Mingus Ah Um": 3000000,
};

// ---cut---
type AlbumSalesType = typeof albumSales;
//   ^?
```

现在，我们有了 `AlbumSalesType` 类型，就可以从它创建另一个派生类型。例如，我们可以使用 `keyof` 来提取 `albumSales` 对象的键：

```typescript
type AlbumTitles = keyof AlbumSalesType; // "Kind of Blue" | "A Love Supreme" | "Mingus Ah Um"
```

一种常见的模式是将 `keyof` 和 `typeof` 结合，从现有对象类型的关键字和值中创建新的类型：

```typescript
type AlbumTitles = keyof typeof albumSales;
```

我们可以用这个在函数中，确保 `title` 参数是一个有效的 `albumSales` 键，或许用来查找特定专辑的销售数据：

```typescript
function getSales(title: AlbumTitles) {
  return albumSales[title];
}
```

值得注意的是，`typeof` 不同于运行时使用的 `typeof` 操作符。TypeScript 根据其是否用于类型上下文还是值上下文来区分：

```ts twoslash
const albumSales = {
  "Kind of Blue": 5000000,
  "A Love Supreme": 1000000,
  "Mingus Ah Um": 3000000,
};

// ---cut---
// Runtime typeof
const albumSalesType = typeof albumSales; // "object"

// Type typeof
type AlbumSalesType = typeof albumSales;
//   ^?
```

> 代码注释译文　运行时 typeof ｜ 类型 typeof

使用 `typeof` 关键字 whenever you need to extract types based on runtime values, including objects, functions, classes, and more. It's a powerful tool for deriving types from values, and it's a key building block for other patterns that we'll explore later.

### 从值推导的类型在运行时会怎样

我们已经看到，`typeof` 可以从运行时值创建类型，但需要注意的是，无法从类型创建值。

换句话说，没有 `valueof` 操作符：

```ts
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};

const album = valueof Album; // Does not work!
```

> 代码注释译文　没用的！

TypeScript 的类型在运行时消失，因此没有内置的方法可以将类型转换为值。换句话说，你可以从“值的世界”移动到“类型的世界”，但反过来则不行。

## 索引访问类型

TypeScript 中的索引访问类型允许你访问另一个类型的一个属性。这类似于在运行时访问对象属性的值，但是在类型级别上进行的。

例如，我们可以通过索引访问类型从 `AlbumDetails` 中提取 `title` 属性的类型：

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}
```

如果尝试使用点符号来访问 `Album` 类型的 `title` 属性，TypeScript 会抛出错误：

```ts twoslash
// @errors: 2713
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}

// ---cut---
type AlbumTitle = Album.title;
```

在这种情况下，错误消息有一个有益的建议：使用 `Album["title"]` 访问 `Album` 类型中的 `title` 属性的类型：

```ts twoslash
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}

// ---cut---
type AlbumTitle = Album["title"];
//   ^?
```

使用这个索引访问语法，`AlbumTitle` 类型相当于 `string`，因为 `Album` 接口中的 `title` 属性的类型就是这个。

这同一方法也可用于从元组中提取类型，其中索引用于访问元组中特定元素的类型：

```typescript
type AlbumTuple = [string, string, number];
type AlbumTitle = AlbumTuple[0];
```

再一次，`AlbumTitle` 将是一个 `string` 类型，因为那是 `AlbumTuple` 中第一个元素的类型。

### 串联多个索引访问类型

索引访问类型可以连接起来以访问嵌套属性。这在处理具有嵌套结构的复杂类型时很有用。

例如，我们可以通过索引访问类型从 `Album` 类型的 `artist` 属性中提取 `name` 属性的类型：

```typescript
interface Album {
  title: string;
  artist: {
    name: string;
  };
}

type ArtistName = Album["artist"]["name"];
```

在这种情况下，`ArtistName` 类型将相当于 `string`，因为 `artist` 对象中 `name` 属性的类型就是这个。

### 给索引访问类型传递联合类型

如果你想从一个类型中访问多个属性，你可能会被引诱创建一个包含多个索引访问的联合类型：

```typescript
type Album = {
  title: string;
  isSingle: boolean;
  releaseYear: number;
};

type AlbumPropertyTypes =
  | Album["title"]
  | Album["isSingle"]
  | Album["releaseYear"];
```

这将起作用，但你还可以做得更好——你可以直接将联合类型传递给索引访问类型：

```ts twoslash
type Album = {
  title: string;
  isSingle: boolean;
  releaseYear: number;
};
// ---cut---
type AlbumPropertyTypes = Album["title" | "isSingle" | "releaseYear"];
//   ^?
```

这是实现相同结果的更简洁方式。

#### 用 `keyof` 获取对象的值类型

实际上，你可能已经注意到我们在这里还有一个机会来减少重复。我们可以使用 `keyof` 来提取 `Album` 类型的键，并将其用作联合类型：

```ts twoslash
type Album = {
  title: string;
  isSingle: boolean;
  releaseYear: number;
};
// ---cut---
type AlbumPropertyTypes = Album[keyof Album];
//   ^?
```

如果要从对象类型中提取所有值，则使用这个模式非常大。`keyof Obj` 会给你 `Obj` 中所有_keys_的联合类型，`Obj[keyof Obj]` 会给你 `Obj` 中所有_values_的联合类型。

## 使用 as const 定义 JavaScript 风格的枚举

在本章关于仅使用 TypeScript 的特性时，我们探讨了 `enum` 关键字。我们看到 `enum` 是一种强大的方式来创建一组命名常量，但同时也有一些缺点。

我们现在拥有了所有必要的工具，来看到 TypeScript 中创建类似枚举结构的另一种方法。

首先，让我们使用我们在可变性章节看到的 `as const` 断言。这迫使一个对象被当作只读的，且其属性推断为字面量类型：

```typescript
const albumTypes = {
  CD: "cd",
  VINYL: "vinyl",
  DIGITAL: "digital",
} as const;
```

我们可以通过 `keyof` 和 `typeof` 从 `albumTypes` 推导出我们需要的类型。例如，我们可以使用 `keyof` 来获取键。

```typescript
type UppercaseAlbumType = keyof typeof albumTypes; // "CD" | "VINYL" | "DIGITAL"
```

我们还可以使用 `Obj[keyof Obj]` 来抓取值：

```typescript
type AlbumType = (typeof albumTypes)[keyof typeof albumTypes]; // "cd" | "vinyl" | "digital"
```

我们现在可以使用我们的 `AlbumType` 类型，确保一个函数只接受 `albumTypes` 中的一个值：

```typescript
function getAlbumType(type: AlbumType) {
  // ...
}
```

这种做法有时被称为“POJO”，或“Plain Old JavaScript Object”。虽然需要一些 TypeScript 的技巧来设置类型，但结果却很简单明了，易于理解和使用。

现在，我们比较一下这个与 `enum` 方法的区别。

### 枚举要求传入枚举值

我们的 `getAlbumType` 函数的表现不同于它接受 `enum` 时的表现。  因为 `AlbumType` 只是字符串的联合类型，我们可以通过生字符串到 `getAlbumType`.  但如果我们通过错误的字符串，TypeScript 会显示一个错误：

```ts twoslash
// @errors: 2345
function getAlbumType(type: AlbumType) {
  // ...
}

const albumTypes = {
  CD: "cd",
  VINYL: "vinyl",
  DIGITAL: "digital",
} as const;

type AlbumType = (typeof albumTypes)[keyof typeof albumTypes]; // "cd" | "vinyl" | "digital"

// ---cut---
getAlbumType(albumTypes.CD); // no error
getAlbumType("vinyl"); // no error
getAlbumType("cassette");
```

> 代码注释译文　无错误

这是个权衡。使用 `enum` 时，必须传递枚举值，更加明确。而我们采用的 `as const` 方法，可以传递原始字符串。这可能会让重构变得稍微困难一些。

### 枚举需要导入

`enum` 的另一个缺点是，它们必须被导入到你所在的模块中才能使用：

```typescript
import { AlbumType } from "./enums";

getAlbumType(AlbumType.CD);
```

用我们的 `as const` 方法，我们不需要导入任何内容。我们可以传递原始字符串：

```typescript
getAlbumType("cd");
```

枚举类型爱好者会认为导入枚举是一个好事情，因为它明确了枚举的来源，使重构更加容易。

### 枚举的名义类型特性

`enum` 与我们采用的 `as const` 方法之间最大的区别在于，`enum` 是**名义型**（nominal），而我们的 `as const` 方法是**结构型**（structural）。

这表示，使用 `enum` 时，类型是基于枚举名称确定的。这意味着来自不同枚举的具有相同值的枚举类型不是兼容的：

```ts twoslash
// @errors: 2345
function getAlbumType(type: AlbumType) {
  // ...
}

// ---cut---
enum AlbumType {
  CD = "cd",
  VINYL = "vinyl",
  DIGITAL = "digital",
}

enum MediaType {
  CD = "cd",
  VINYL = "vinyl",
  DIGITAL = "digital",
}

getAlbumType(AlbumType.CD);
getAlbumType(MediaType.CD);
```

如果你习惯于其他语言中的枚举类型，这可能是你所期望的。但对于习惯于 JavaScript 的开发者来说，这可能会令人惊讶。

具有POJO的类型，其中值的来源无关紧要。如果两个POJO具有相同的值，它们是兼容的：

```typescript
const albumTypes = {
  CD: "cd",
  VINYL: "vinyl",
  DIGITAL: "digital",
} as const;

const mediaTypes = {
  CD: "cd",
  VINYL: "vinyl",
  DIGITAL: "digital",
} as const;

getAlbumType(albumTypes.CD); // no error
getAlbumType(mediaTypes.CD); // no error
```

> 代码注释译文　无错误

这是个权衡。名义类型可以更明确，有助于发现错误，但也会更加严格，使用起来也更困难。

### 如何选择？

使用 `enum` 的方法更为明确，有助于你重构代码。它也更熟悉来自其他语言的开发者。

使用 `as const` 的方法更加灵活，更容易使用。它也更熟悉 JavaScript 开发者。

一般来说，如果你在团队中使用 `enum`，你应该使用 `enum`。但如果我今天开始一个项目，我会使用 `as const` 而不是枚举。

## 练习

### 练习 1 · 减少键名重复

这里有一个名为 `FormValues` 的界面：

```typescript
interface FormValues {
  name: string;
  email: string;
  password: string;
}
```

这个 `inputs` 变量被指定为一个记录类型，该记录指定的键是 `name`、`email` 或 `password`，而对应的值是一个包含 `initialValue` 和 `label` 两个字符串属性的对象：

```typescript
const inputs: Record<
  "name" | "email" | "password", // change me!
  {
    initialValue: string;
    label: string;
  }
> = {
  name: {
    initialValue: "",
    label: "Name",
  },
  email: {
    initialValue: "",
    label: "Email",
  },
  password: {
    initialValue: "",
    label: "Password",
  },
};
```

> 代码注释译文　换我！

请注意这里有很多重复。`FormValues` 接口和 `inputs` Record 都包含 `name`、`email` 和 `password`。

你的任务是修改 `inputs` 对象，使其键来自 `FormValues` 接口。

<Exercise title="练习 1: 减少键的重复" filePath="/src/040-deriving-types-from-values/125-keyof.problem.ts" resourceId="YgFRxBViy44CfW0H6uOLyz"></Exercise>

### 练习 2 · 从值推导类型

这里有一个名为 `configurations` 的对象，它包含 `development`、`production` 和 `staging` 三个部署环境的集合。

每个环境都有自己的 URL 和超时设置：

```typescript
const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
};
```

一个 `Environment` 类型已经如下声明：

```typescript
type Environment = "development" | "production" | "staging";
```

我们希望在整个应用中使用 `Environment` 类型。然而，`configurations` 对象应作为源真值。

你的任务是更新 `Environment` 类型，使其从 `configurations` 对象派生。

<Exercise title="练习 2: 从值推导类型" filePath="/src/040-deriving-types-from-values/126-typeof-keyword.problem.ts" resourceId="YgFRxBViy44CfW0H6uOMPr"></Exercise>

### 练习 3 · 访问特定的值

这里有一个 `programModeEnumMap` 对象，用于保持不同分组的一致性。还有一个 `ProgramModeMap` 类型，使用 `typeof` 来表示整个枚举映射：

```typescript
export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;
```

目标是让 `Group` 类型始终与 `ProgramModeEnumMap` 的 `group` 值保持同步。目前它被类型为 `unknown`：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
type Group = unknown;

type test = Expect<Equal<Group, "group">>;
```

你的任务是找到正确的方式类型 `Group`，使得测试通过预期的结果。

<练习题 标题="Exercise 3: 访问特定值" 文件路径="/src/040-deriving-types-from-values/135-indexed-access-types.problem.ts" 资源ID="5EnWog8KD1gKEzaFObJmOY"></练习题>

### 练习 4 · 联合类型与索引访问类型

这道练习题从与上一题相同的 `programModeEnumMap` 和 `ProgramModeMap` 开始：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;

type PlannedPrograms = unknown;

type test = Expect<
  Equal<PlannedPrograms, "planned1on1" | "plannedSelfDirected">
>;
```

这次，你的任务是将 `PlannedPrograms` 类型更新为使用索引访问类型，以提取包含 "`planned`" 的 `ProgramModeMap` 值的联合类型。

<Exercise title="练习 4: 使用索引访问类型进行联合类型" filePath="/src/040-deriving-types-from-values/136-pass-unions-to-indexed-access-types.problem.ts" resourceId="5EnWog8KD1gKEzaFObJmhp"></Exercise>

### 练习 5 · 提取所有值的联合类型

我们又带来了 `programModeEnumMap` 和 `ProgramModeMap` 类型：

```typescript
export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;
```

这次我们感兴趣的是从 `programModeEnumMap` 对象中提取所有值：

```typescript
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
type AllPrograms = unknown;

type test = Expect<
  Equal<
    AllPrograms,
    | "group"
    | "announcement"
    | "1on1"
    | "selfDirected"
    | "planned1on1"
    | "plannedSelfDirected"
  >
>;
```

使用你所学到的知识，你的任务是将 `AllPrograms` 类型更新为使用索引访问类型，以创建 `programModeEnumMap` 对象中所有值的联合类型。

<Exercise title="练习 5: 提取所有值的联合类型" filePath="/src/040-deriving-types-from-values/137-pass-keyof-into-an-indexed-access-type.problem.ts" resourceId="VtQChjOYAJCkX9MVx78MCb"></Exercise>

### 练习 6 · 从 `as const` 数组创建联合类型

这里是一个 `programModes` 的数组，用 `as const` 联合类型包裹。

```typescript
export const programModes = [
  "group",
  "announcement",
  "1on1",
  "selfDirected",
  "planned1on1",
  "plannedSelfDirected",
] as const;
```

一个测试已经编写，用来检查 `AllPrograms` 类型是否为 `programModes` 数组中所有值的联合类型：

```typescript
import { Equal, Expect } from "@total-typescript/helpers";
type AllPrograms = unknown;
// ---cut---

type test = Expect<
  Equal<
    AllPrograms,
    | "group"
    | "announcement"
    | "1on1"
    | "selfDirected"
    | "planned1on1"
    | "plannedSelfDirected"
  >
>;
```

你的任务是确定如何创建 `AllPrograms` 类型，以便测试通过预期结果。

注意，仅仅使用 `keyof` 和 `typeof` 在类似上一题解法的方案中并不能完全解决问题！这需要一些技巧，但作为一个提示：你可以将基本类型传递给索引访问类型。

<Exercise title="练习 6: 从 `as const` 数组创建联合类型" filePath="/src/040-deriving-types-from-values/138-create-a-union-from-an-as-const-array.problem.ts" resourceId="AhnoaCs5v1qlRT7GjJoi5Y"></Exercise>

### 解答 1 · 减少键名重复

解决方案是使用 `keyof` 从 `FormValues` 接口提取键，并将这些键用作 `inputs` 的记录：

```typescript
const inputs: Record<
  keyof FormValues, // "name" | "email" | "password"
  {
    initialValue: string;
    label: string;
  } = {
    // object as before
  };
```

> 代码注释译文　对象如前

现在，如果 `FormValues` 接口发生变化，`inputs` 的 Record 会自动更新以反映这些变化。`inputs` 是从 `FormValues` 推导而来。

### 解答 2 · 从值推导类型

解决方案是使用 `typeof` 关键字与 `keyof` 联合使用，以创建 `Environment` 类型。

你可以将它们一起在一行中使用：

```typescript
type Environment = keyof typeof configurations;
```

或者你也可以先从 `configurations` 对象创建一个类型，然后将 `Environment` 更新为使用 `keyof` 来提取键名：

```ts twoslash
const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
};
// ---cut---
type Configurations = typeof configurations;
//   ^?

type Environment = keyof Configurations;
//   ^?
```

### 解答 3 · 访问特定的值

使用索引访问类型，我们可以从 `ProgramModeMap` 类型的 `GROUP` 属性进行访问：

```ts twoslash
export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;

// ---cut---
type Group = ProgramModeMap["GROUP"];
//   ^?
```

通过这一更改，`Group`类型将与`ProgramModeEnumMap`的`group`值保持一致。这意味着我们的测试将按预期通过。

### 解答 4 · 联合类型与索引访问类型

为了创建 `PlannedPrograms` 类型，我们可以使用索引访问类型来提取包含 "`planned`" 的 `ProgramModeMap` 值的联合类型。

```typescript
type Key = "PLANNED_ONE_ON_ONE" | "PLANNED_SELF_DIRECTED";
type PlannedPrograms = ProgramModeMap[Key];
```

通过这一更改，`PlannedPrograms` 类型将变为 `planned1on1` 和 `plannedSelfDirected` 的联合类型，这意味着我们的测试将按预期通过。

### 解答 5 · 提取所有值的联合类型

使用 `keyof` 和 `typeof` 一起是解决这个问题的正确方法。

这种最简化的解决方案如下：

```typescript
type AllPrograms = (typeof programModeEnumMap)[keyof typeof programModeEnumMap];
```

使用一个中间类型，你可以首先使用 `typeof programModeEnumMap` 来创建 `programModeEnumMap` 对象的类型，然后使用 `keyof` 来提取键：

```ts twoslash
export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

// ---cut---
type ProgramModeMap = typeof programModeEnumMap;
type AllPrograms = ProgramModeMap[keyof ProgramModeMap];
//   ^?
```

要么解决方案导致 `programModeEnumMap` 对象中所有值的联合类型，这意味着我们的测试将按预期通过。

### 解答 6 · 从 `as const` 数组创建联合类型

当使用 `typeof` 和 `keyof` 与索引访问类型结合时，我们可以提取所有值，但也会得到一些意外的值，例如 `6` 和 `IterableIterator` 函数：

```ts twoslash
export const programModes = [
  "group",
  "announcement",
  "1on1",
  "selfDirected",
  "planned1on1",
  "plannedSelfDirected",
] as const;

// ---cut---
type AllPrograms = (typeof programModes)[keyof typeof programModes];
//   ^?
```

提取的额外内容导致测试失败，因为它只期望原始值而不是数字和函数。

回忆，我们可以使用 `programModes[0]` 访问第一个元素，使用 `programModes[1]` 访问第二个元素，等等。  这意味着我们可以使用所有可能的索引值中的联合类型来提取 `programModes` 数组中的值：

```typescript
type AllPrograms = (typeof programModes)[0 | 1 | 2 | 3 | 4 | 5];
```

这个解决方案使测试通过，但不具良好的扩展性。如果 `programModes` 数组发生变化，我们需要手动更新 `AllPrograms` 类型。

相反，我们可以将 `number` 类型作为索引访问类型参数，以表示所有可能的索引值：

```typescript
type AllPrograms = (typeof programModes)[number];
```

现在可以新增到 `programModes` 数组中，无需手动更新 `AllPrograms` 类型。此方法使测试通过，是一个很好的应用模式，适用于你自己的项目。

## 从函数推导类型

到目前为止，我们只关注了从对象和数组中推导类型。但从函数中推导类型可以帮助解决 TypeScript 中的一些常见问题。

### `Parameters`

`Parameters` 联合类型从给定的函数类型中提取参数，并返回它们作为元组。

例如，这个 `sellAlbum` 函数接受一个 `Album`，一个 `price`，和一个 `quantity`，然后返回一个表示总价格的数字：

```typescript
function sellAlbum(album: Album, price: number, quantity: number) {
  return price * quantity;
}
```

使用 `Parameters` 工具类型，我们可以从 `sellAlbum` 函数中提取参数，并将其赋值给一个新的类型：

```ts twoslash
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};

function sellAlbum(album: Album, price: number, quantity: number) {
  return price * quantity;
}
// ---cut---
type SellAlbumParams = Parameters<typeof sellAlbum>;
//   ^?
```

注意，我们需要使用 `typeof` 来从 `sellAlbum` 函数创建类型。直接将 `sellAlbum` 传递给 `Parameters` 是无效的，因为 `sellAlbum` 是一个值而不是类型：

```ts twoslash
// @errors: 2749
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};
function sellAlbum(album: Album, price: number, quantity: number) {
  return price * quantity;
}
// ---cut---
type SellAlbumParams = Parameters<sellAlbum>;
```

这个 `SellAlbumParams` 类型是一个元组类型，包含来自 `sellAlbum` 函数的 `Album`、`price` 和 `quantity` 参数。

如果需要访问 `SellAlbumParams` 类型中的特定参数，可以使用索引访问类型：

```typescript
type Price = SellAlbumParams[1]; // number
```

### `ReturnType`

`ReturnType` 工具类型从给定的函数中提取返回类型：

```ts twoslash
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};
function sellAlbum(album: Album, price: number, quantity: number) {
  return price * quantity;
}
// ---cut---
type SellAlbumReturn = ReturnType<typeof sellAlbum>;
//   ^?
```

在这种情况下，`SellAlbumReturn` 类型是一个数字，它来源于 `sellAlbum` 函数。

### `Awaited`

书中 earlier 部分，我们使用 `Promise` 类型来处理异步代码。

`Awaited` 工具类型用于取消 `Promise` 类型，并提供解析值的类型。可将其看作类似于使用 `await` 或 `.then()` 方法的快捷方式。

这在推导 `async` 函数的返回类型时尤其有用。

要使用它，你就会把一个 `Promise` 类型传给 `Awaited`，它会返回解析后的值的类型：

```typescript
type AlbumPromise = Promise<Album>;

type AlbumResolved = Awaited<AlbumPromise>;
```

### 为什么从函数推导类型？

能够从函数中推导类型，一开始看起来似乎没什么用处。毕竟，如果我们控制了函数，就可以自己写出类型，然后根据需要重复使用：

```typescript
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};

const sellAlbum = (album: Album, price: number, quantity: number) => {
  return price * quantity;
};
```

没有理由在 `sellAlbum` 上使用 `Parameters` 或 `ReturnType`，因为我们已经定义了 `Album` 类型和返回类型自己。

但你控制不了的函数又该怎样处理呢？

一个常见的例子是第三方库。一个库可能会导出你可使用的函数，但可能没有导出配套的类型。我最近遇到的一个例子是来自库 `@monaco-editor/react` 的类型。

```tsx
import { Editor } from "@monaco-editor/react";

// This is JSX component, for our purposes equivalent to...
<Editor
  onMount={(editor) => {
    // ...
  }}
/>;

// ...calling the function directly with an object
Editor({
  onMount: (editor) => {
    // ...
  },
});
```

> 代码注释译文　这是 JSX 组件，为了我们的目的相当于..。

在这种情况下，我想要知道 `editor` 的类型，以便在其他地方复用它。但 `@monaco-editor/react` 库没有导出它的类型。

首先，我提取了组件预期的对象类型：

```typescript
type EditorProps = Parameters<typeof Editor>[0];
```

然后，我使用了一个索引访问类型来提取 `onMount` 属性的类型：

```typescript
type OnMount = EditorProps["onMount"];
```

最后，我从 `OnMount` 类型中提取第一个参数，以获得 `editor` 的类型：

```typescript
type Editor = Parameters<OnMount>[0];
```

这让我能够在代码的其他地方复用 `Editor` 类型。

通过将索引访问类型与 TypeScript 的实用类型结合，您可以克服第三方库的局限性，并确保您的类型与您使用的函数保持同步。

## 练习

### 练习 7 · 让定义只有一个来源

这里有一个名为 `makeQuery` 的函数，它接受两个参数：一个 `url` 和一个可选的 `opts` 对象。

```typescript
const makeQuery = (
  url: string,
  opts?: {
    method?: string;
    headers?: {
      [key: string]: string;
    };
    body?: string;
  },
) => {};
```

我们想将这些参数指定为一个名为 `MakeQueryParameters` 的元组，其中元组的第一个元素是字符串，第二个元素是可选的 `opts` 对象。

手动指定 `MakeQueryParameters` 会看起来像这样：

```typescript
type MakeQueryParameters = [
  string,
  {
    method?: string;
    headers?: {
      [key: string]: string;
    };
    body?: string;
  }?,
];
```

此外，上述方法还有一个问题，就是现在有两个来源的真相：一个是 `MakeQueryParameters` 类型，另一个是在 `makeQuery` 函数中。

你的任务是使用一个实用类型来解决这个问题。

<Exercise title="练习 7: 一个来源的真相" filePath="/src/040-deriving-types-from-values/132-parameters-type-helper.problem.ts" resourceId="YgFRxBViy44CfW0H6uOO1f"></Exercise>

### 练习 8 · 根据返回值定义类型

我们正在使用一个来自第三方库的 `createUser` 函数：

```typescript
const createUser = (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};
```

为本练习的目的，假设我们不知道该函数的实现。

目标是创建一个 `User` 类型，该类型代表 `createUser` 函数的返回类型。已编写测试来检查 `User` 类型是否匹配：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
type User = unknown;

type test = Expect<
  Equal<
    User,
    {
      id: string;
      name: string;
      email: string;
    }
  >
>;
```

你的任务是更新 `User` 类型，使测试通过预期的结果。

<Exercise title="练习 8: 基于返回值的类型推导" filePath="/src/040-deriving-types-from-values/133-return-type.problem.ts" resourceId="YgFRxBViy44CfW0H6uOPRx"></Exercise>

### 练习 9 · 解包 Promise

这次从第三方库中来的 `createUser` 函数是异步的：

```ts twoslash
// @errors: 2344 2304
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
const fetchUser = async (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};

type test = Expect<
  Equal<
    User,
    {
      id: string;
      name: string;
      email: string;
    }
  >
>;
```

如之前一样，假设你没有访问 `fetchUser` 函数的实现。

你的任务是更新 `User` 类型，使测试通过预期的结果。

<Exercise title="练习 9: 解析一个Promise" filePath="/src/040-deriving-types-from-values/134-awaited-type-helper.problem.ts" resourceId="AhnoaCs5v1qlRT7GjJofuY"></Exercise>

### 解答 7 · 让定义只有一个来源

`Parameters` 联合类型是本解决方案的关键，但还需要额外的一步。

直接将 `makeQuery` 赋值给 `Parameters` 无法生效，因为 `makeQuery` 是一个值而不是类型：

```ts twoslash
// @errors: 2749
const makeQuery = (
  url: string,
  opts?: {
    method?: string;
    headers?: {
      [key: string]: string;
    };
    body?: string;
  },
) => {};
// ---cut---
type MakeQueryParameters = Parameters<makeQuery>;
```

如错误信息所提示的，我们需要使用 `typeof` 来从 `makeQuery` 函数创建类型，然后将该类型传递给 `Parameters`：

```ts twoslash
const makeQuery = (
  url: string,
  opts?: {
    method?: string;
    headers?: {
      [key: string]: string;
    };
    body?: string;
  },
) => {};
// ---cut---
type MakeQueryParameters = Parameters<typeof makeQuery>;
//   ^?
```

我们现在有 `MakeQueryParameters` 表示一个元组，其中第一个成员是 `url` 字符串，第二个是可选的 `opts` 对象。

索引类型允许我们创建一个 `Opts` 类型，该类型代表 `opts` 对象：

```typescript
type Opts = MakeQueryParameters[1];
```

### 解答 8 · 根据返回值定义类型

使用 `ReturnType` 工具类型，我们可以从 `createUser` 函数中提取返回类型，并将其赋值给一个新的类型。请注意，由于 `createUser` 是一个值，我们需要使用 `typeof` 来从它创建类型。

```ts twoslash
const createUser = (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};

// ---cut---
type User = ReturnType<typeof createUser>;
//   ^?
```

这个 `User` 类型与预期类型匹配，意味着我们的测试将按预期通过。

### 解答 9 · 解包 Promise

当使用 `ReturnType` 工具类型与异步函数一起使用时，得到的类型将被包裹在 `Promise` 中：

```ts twoslash
const fetchUser = async (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};

// ---cut---
type User = ReturnType<typeof fetchUser>;
//   ^?
```

为了展开 `Promise` 类型并提供已解析值的类型，我们可以使用 `Awaited` 工具类型：

```typescript
type User = Awaited<ReturnType<typeof fetchUser>>;
```

像之前一样，`User` 类型现在匹配预期类型，这意味着我们的测试将按预期通过。

也可以创建中间类型，但结合操作符和类型推导能提供更简洁的解决方案。

## 转换推导出的类型

在上一节中，我们探讨了如何从你不控制的函数中推导类型。有时，你也需要同样地处理你不控制的_类型_。

### `Exclude`

`Exclude` 联合类型用于去除联合类型中的类型。让我们想象一下，我们有一个专辑可以处于的不同状态的联合类型：

```typescript
type AlbumState =
  | {
      type: "released";
      releaseDate: string;
    }
  | {
      type: "recording";
      studio: string;
    }
  | {
      type: "mixing";
      engineer: string;
    };
```

我们想创建一个表示“已发布”以外状态的类型。我们可以使用 `Exclude` 工具类型来实现这一点：

```ts twoslash
type AlbumState =
  | {
      type: "released";
      releaseDate: string;
    }
  | {
      type: "recording";
      studio: string;
    }
  | {
      type: "mixing";
      engineer: string;
    };

// ---cut---
type UnreleasedState = Exclude<AlbumState, { type: "released" }>;
//   ^?
```

在这种情况下，`UnreleasedState` 类型是 `recording` 和 `mixing` 状态的联合类型，这些状态不是“released”。`Exclude` 过滤掉联合类型中 `type` 为 `released` 的成员。

我们也可以通过检查 `releaseDate` 属性来实现：

```typescript
type UnreleasedState = Exclude<AlbumState, { releaseDate: string }>;
```

这是因为 `Exclude` 通过模式匹配工作。它会移除与你提供的模式匹配的任何类型。

这意味着我们可以用它来去除一个联合类型中的所有字符串：

```ts twoslash
type Example = "a" | "b" | 1 | 2;

type Numbers = Exclude<Example, string>;
//   ^?
```

### `NonNullable`

`NonNullable` 用于从类型中移除 `null` 和 `undefined`。这在从部分对象中提取类型时很有用。

```ts twoslash
type Album = {
  artist?: {
    name: string;
  };
};

type Artist = NonNullable<Album["artist"]>;
//   ^?
```

这与 `Exclude` 的操作方式类似：

```typescript
type Artist = Exclude<Album["artist"], null | undefined>;
```

但 `NonNullable` 更明确，更容易阅读。

### `Extract`

`Extract` 与 `Exclude` 相反。 用于从联合类型中提取类型。  例如，我们可以使用 `Extract` 从 `AlbumState` 类型中提取 `recording` 状态：

```ts twoslash
type AlbumState =
  | {
      type: "released";
      releaseDate: string;
    }
  | {
      type: "recording";
      studio: string;
    }
  | {
      type: "mixing";
      engineer: string;
    };

// ---cut---
type RecordingState = Extract<AlbumState, { type: "recording" }>;
//   ^?
```

当您想从您无法控制的联合类型中提取特定类型时，这很有用。

类似 `Exclude`，`Extract` 也通过模式匹配来工作。它会从联合类型中提取与您提供的模式匹配的任何类型。

这意味着，为了反向我们的`Extract`例子，我们可以使用它来提取所有字符串：

```ts twoslash
type Example = "a" | "b" | 1 | 2 | true | false;

type Strings = Extract<Example, string>;
//   ^?
```

值得注意的是，`Exclude`/`Extract` 和 `Omit/Pick` 之间存在相似之处。常见的错误是认为可以从联合类型中进行 `Pick` 操作，或者在对象上使用 `Exclude`。这里有一个表格来帮助你记忆：

 | 名称 | 已打开 | 行动 | 示例 | 
| --------- | ------- | ------------------- | --------------------------- |
 | `Exclude` | 联合类型 | 不包括成员 | `Exclude<'a' \| 1, string>` | 
 | `Extract` | 联合类型 | 成员摘录 | `Extract<'a' \| 1, string>` | 
 | `Omit` | 对象 | 不包括属性数据 | `Omit<UserObj, 'id'>` | 
 | `Pick` | 对象 | 摘录属性 | `Pick<UserObj, 'id'>` | 

## 推导与解耦

得益于这些章节中的工具，我们现在知道了如何从各种来源推导类型：函数、对象和类型。但推导类型时要考虑一个权衡：耦合。

当你从一个来源类型推导出类型时，你就将这个衍生类型与该来源绑定。如果你从另一个衍生类型推导出类型，这可能会在你的应用中创建长长的耦合链，这可能很难管理。

### 何时适合解耦

让我们想象我们在一个 `db.ts` 文件中有一个 `User` 类型：

```typescript
export type User = {
  id: string;
  name: string;
  imageUrl: string;
  email: string;
};
```

我们将在此示例中说，我们使用类似 React、Vue 或 Svelte 的组件化框架。我们有一个 `AvatarImage` 组件，用于渲染用户的图片。我们直接传递 `User` 类型：

```tsx
import { User } from "./db";

export const AvatarImage = (props: { user: User }) => {
  return <img src={props.user.imageUrl} alt={props.user.name} />;
};
```

但事实上，我们只使用了 `imageUrl` 和 `name` 属性从 `User` 类型中。为使函数和组件只依赖它们运行所需的数据，这有助于防止不必要的数据传递。

让我们尝试推导。我们将创建一个名为 `AvatarImageProps` 的新类型，只包括我们需要的属性：

```tsx
import { User } from "./db";

type AvatarImageProps = Pick<User, "imageUrl" | "name">;
```

但想一想，我说得没错已经把 `AvatarImageProps` 类型和 `User` 类型组合在一起了  `AvatarImageProps` 现在不仅取决于 `User` 的形状，而且它存在的_在 `db.ts` 文件中。  这意味着如果我们移动 `User` 类型的位置，或者把它分成单独的接口，我们需要思考 `AvatarImageProps`。

让我们反过来操作。而不是从 `User` 推导出 `AvatarImageProps`，我们将会解耦它们。我们将创建一个新的类型，只包含我们所需要的所有属性：

```tsx
type AvatarImageProps = {
  imageUrl: string;
  name: string;
};
```

现在，`AvatarImageProps` 与 `User` 解耦。我们可以将 `User` 移动、拆分为多个接口，甚至删除它，`AvatarImageProps` 将不会受到影响。

在这一特定情况下，解耦感觉是正确的选择。这是因为 `User` 和 `AvatarImage` 是不同的关注点。`User` 是一个数据类型，而 `AvatarImage` 是一个 UI 组件。它们有不同的职责，也有不同的原因需要进行更改。通过解耦，`AvatarImage` 变得更加可移植，也更容易维护。

什么能让解耦成为困难的决定，是推导时会让你感觉“聪明”。`Pick` 诱惑我们，因为它使用了 TypeScript 更高级的功能，让我们感觉应用了所学的知识。但很多时候，做简单的选择，保持类型解耦，会更明智。

### 何时适合推导

推导在代码共享一个共同关注点时最为合理。本章中的示例正是这一情况的很好说明。例如我们的 `as const` 对象：

```typescript
const albumTypes = {
  CD: "cd",
  VINYL: "vinyl",
  DIGITAL: "digital",
} as const;

type AlbumType = (typeof albumTypes)[keyof typeof albumTypes];
```

这里，`AlbumType` 是从 `albumTypes` 推导来的。如果要解耦，我们必须维护两个密切相关的真实数据源：

```typescript
type AlbumType = "cd" | "vinyl" | "digital";
```

因为 `AlbumType` 和 `albumTypes` 都密切相关，从 `albumTypes` 推导出 `AlbumType` 是合理的。

另一个例子是当一个类型直接与另一个类型相关。例如，我们的 `User` 类型可能有一个从它衍生出来的 `UserWithoutId` 类型：

```typescript
type User = {
  id: string;
  name: string;
  imageUrl: string;
  email: string;
};

type UserWithoutId = Omit<User, "id">;

const updateUser = (id: string, user: UserWithoutId) => {
  // ...
};
```

再次，这些担忧密切相关。将它们解耦会使我们的代码更难维护，增加代码库中的额外工作量。

决定是衍生还是解耦，关键在于减少未来的开发工作量。

这两种类型是否如此相关，以至于对其中一种的更新需要传递到另一方？推导。

他们如此无关紧要，以至于将它们耦合可能会带来后续更多的工作吗？解耦。
