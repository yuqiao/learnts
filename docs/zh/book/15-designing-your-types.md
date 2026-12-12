# 第 15 章　设计类型

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](14-configuring-typescript.md) · [下一章](16-the-utils-folder.md) · [英文原文](../../original/book/15-designing-your-types.md) · [译文目录](../README.md)

开发 TypeScript 应用的过程中，你会发现，类型的设计方式会显著影响应用的可维护性。

你的类型不只是在编译时捕捉错误的手段。它们有助于反映和沟通它们所代表的业务逻辑。

我们见过类似 `interface extends` 的语法，以及如 `Pick` 和 `Omit` 这样的类型辅助。我们理解从其他类型推导类型的优势和权衡。在本章中，我们将更深入地探讨在 TypeScript 中设计类型。

我们将添加几种更多技巧来组合和转换类型。我们将与泛型类型工作，这些类型可以将你的类型转化为“类型函数”。我们还将引入模板字面量类型来定义和强制特定字符串格式，以及映射类型来推导另一个类型的形式。

## 泛型类型

通用类型让你可以把一个类型转换成一个“类型函数”，可以接收参数。我们之前看到过通用类型，比如 `Pick` 和 `Omit`。这些类型接受一个类型和一个键，然后根据那个键返回一个新的类型：

```tsx
type Example = Pick<{ a: string; b: number }, "a">;
```

现在，我们将创建自己的泛型类型。这些类型最有助于减少你代码中的重复。

考虑这些 `StreamingPlaylist` 和 `StreamingAlbum` 类型，它们共享类似的结构：

```tsx
type StreamingPlaylist =
  | {
      status: "available";
      content: {
        id: number;
        name: string;
        tracks: string[];
      };
    }
  | {
      status: "unavailable";
      reason: string;
    };

type StreamingAlbum =
  | {
      status: "available";
      content: {
        id: number;
        title: string;
        artist: string;
        tracks: string[];
      };
    }
  | {
      status: "unavailable";
      reason: string;
    };
```

这两种类型表示一个可选的流媒体资源，该资源要么具有特定内容，要么不可用的原因。

主要的不同之处在于 `content` 对象的结构：`StreamingPlaylist` 类型包含 `name` 属性，而 `StreamingAlbum` 类型包含 `title` 和 `artist` 属性。尽管如此，这两种类型的整体结构是相同的。

为了减少重复，我们可以创建一个泛型类型叫做 `ResourceStatus`，它能够表示 `StreamingPlaylist` 和 `StreamingAlbum`。

要创建一个泛型类型，我们使用一个_类型参数_，该参数声明类型必须接收什么类型的参数。

为了指定参数，我们使用熟悉的角括号语法，这在书中我们之前看到过各种类型助手：

```tsx
type ResourceStatus<TContent> = unknown;
```

我们的 `ResourceStatus` 类型将接受一个类型参数 `TContent`，该参数将代表每个资源特定的 `content` 对象的形状。目前，我们将解析类型设为 `unknown`。

经常用单字母的名称如 `T`、`K` 或 `V` 来表示类型参数，但你可以随意给它们命名。

现在我们已将 `ResourceStatus` 声明为泛型类型，我们可以传递一个 _类型参数_。

让我们创建一个 `Example` 类型，并将对象类型作为 `TContent` 的类型参数：

```tsx
type Example = ResourceStatus<{
  id: string;
  name: string;
  tracks: string[];
}>;
```

就像 `Pick` 和 `Omit` 一样，类型参数以参数的形式传递给泛型类型。

但 `Example` 将会是什么类型呢？

```tsx
// hovering over Example shows
type Example = unknown;
```

> 代码注释译文　悬停显示示例

我们设定 `ResourceStatus` 的结果为 `unknown`.  为什么这样？我们可以通过悬停获得 `ResourceStatus` 类型中 `TContent` 参数的线索：

```tsx
type ResourceStatus<TContent> = unknown;

// hovering over TContent shows:
// Type 'TContent' is declared but its value is never read.
```

> 代码注释译文　悬停显示 TContent 的显示： ｜ 类型“ TContent” 被声明，但其值从未被读取。

我们并没有使用 `TContent` 参数。我们只是返回 `unknown`，不管传入什么。因此，`Example` 类型也是 `unknown`。

所以，让我们使用它。让我们更新 `ResourceStatus` 类型，使其与 `StreamingPlaylist` 和 `StreamingAlbum` 类型的结构相符，将我们想要动态替换的部分用 `TContent` 类型参数代替：

```tsx
type ResourceStatus<TContent> =
  | {
      status: "available";
      content: TContent;
    }
  | {
      status: "unavailable";
      reason: string;
    };
```

我们现在可以重新定义 `StreamingPlaylist` 和 `StreamingAlbum` 使用它：

```tsx
type StreamingPlaylist = ResourceStatus<{
  id: number;
  name: string;
  tracks: string[];
}>;

type StreamingAlbum = ResourceStatus<{
  id: number;
  title: string;
  artist: string;
  tracks: string[];
}>;
```

现在，如果我们悬停在 `StreamingPlaylist` 上，会看到它和原来一样具有相同的结构，但现在已经用 `ResourceStatus` 类型来定义，而无需手动提供额外的属性：

```tsx
// hovering over StreamingPlaylist shows:

type StreamingPlaylist =
  | {
      status: "unavailable";
      reason: string;
    }
  | {
      status: "available";
      content: {
        id: number;
        name: string;
        tracks: string[];
      };
    };
```

> 代码注释译文　悬停超过流线播放列表显示：

`ResourceStatus` 现在是一个泛型类型。它是一种类型函数，这意味着它在运行时函数所用的所有方式都适用。我们可以使用泛型类型来捕捉我们类型中重复出现的模式，从而使我们的类型更加灵活和可复用。

### 多个类型参数

泛型类型可以接受多个类型参数，从而提供更多的灵活性。

我们可以通过扩展 `ResourceStatus` 类型，添加一个表示伴随资源的元数据的第二个类型参数来实现。

```tsx
type ResourceStatus<TContent, TMetadata> =
  | {
      status: "available";
      content: TContent;
      metadata: TMetadata;
    }
  | {
      status: "unavailable";
      reason: string;
    };
```

现在我们可以定义 `StreamingPlaylist` 和 `StreamingAlbum` 类型，我们可以包括每个资源特定的元数据：

```tsx
type StreamingPlaylist = ResourceStatus<
  {
    id: number;
    name: string;
    tracks: string[];
  },
  {
    creator: string;
    artwork: string;
    dateUpdated: Date;
  }
>;

type StreamingAlbum = ResourceStatus<
  {
    id: number;
    title: string;
    artist: string;
    tracks: string[];
  },
  {
    recordLabel: string;
    upc: string;
    yearOfRelease: number;
  }
>;
```

如之前所述，每个类型都保持 `ResourceStatus` 定义的结构，但包含自己的内容和元数据。

你可以使用任意多的类型参数来定义一个泛型类型。但就像函数一样，参数越多，类型就越复杂。

### 必须提供的类型实参

如果我们在泛型类型上不传递类型参数，会发生什么情况？让我们用 `ResourceStatus` 类型来尝试一下：

```ts twoslash
// @errors: 2314
type ResourceStatus<TContent, TMetadata> =
  | {
      status: "available";
      content: TContent;
      metadata: TMetadata;
    }
  | {
      status: "unavailable";
      reason: string;
    };
// ---cut---
type Example = ResourceStatus;
```

TypeScript 提示我们 `ResourceStatus` 需要两个类型参数。这是因为默认情况下，所有泛型类型都要求其类型参数必须传入，就像运行时函数一样。

### 默认类型参数

在某些情况下，你可能希望为泛型类型参数提供默认类型。如同函数一样，你可以使用 `=` 来赋值。

通过将 `TMetadata` 的默认值设置为一个空对象，我们可以 essentially 将 `TMetadata` 设为可选类型：

```tsx
type ResourceStatus<TContent, TMetadata = {}> =
  | {
      status: "available";
      content: TContent;
      metadata: TMetadata;
    }
  | {
      status: "unavailable";
      reason: string;
    };
```

现在，我们可以创建一个 `StreamingPlaylist` 类型，而无需提供 `TMetadata` 类型参数：

```tsx
type StreamingPlaylist = ResourceStatus<{
  id: number;
  name: string;
  tracks: string[];
}>;
```

如果在上面进行悬停，我们会看到它被正确地类型化，`metadata` 是一个空对象：

```tsx
type StreamingPlaylist =
  | {
      status: "unavailable";
      reason: string;
    }
  | {
      status: "available";
      content: {
        id: number;
        name: string;
        tracks: string[];
      };
      metadata: {};
    };
```

默认值可以有助于使你的泛型类型更加灵活和易于使用。

### 类型参数约束

为了对类型参数设置约束，我们可以使用 `extends` 关键字。

我们可以强制 `TMetadata` 类型参数为对象，同时默认使用空对象：

```tsx
type ResourceStatus<TContent, TMetadata extends object = {}> = // ...
```

还有机会为 `TContent` 类型参数提供一个约束。

两者 `StreamingPlaylist` 和 `StreamingAlbum` 类型的 `content` 对象都有 `id` 属性。这可以作为良好的约束条件。

我们可以创建一个 `HasId` 类型，强制要求存在一个 `id` 属性：

```tsx
type HasId = {
  id: number;
};

type ResourceStatus<TContent extends HasId, TMetadata extends object = {}> =
  | {
      status: "available";
      content: TContent;
      metadata: TMetadata;
    }
  | {
      status: "unavailable";
      reason: string;
    };
```

随着这些变化的出现，现在要求 `TContent` 类型参数必须包含一个 `id` 属性。  `TMetadata` 类型参数是可选的，但如果提供它，它必须是对象。

当我们尝试创建一个没有 `id` 属性的 `ResourceStatus` 类型时，TypeScript 会提示一个错误，告诉我们 exactly 什么问题：

```ts twoslash
// @errors: 2344
type HasId = {
  id: number;
};

type ResourceStatus<TContent extends HasId, TMetadata extends object = {}> =
  | {
      status: "available";
      content: TContent;
      metadata: TMetadata;
    }
  | {
      status: "unavailable";
      reason: string;
    };

// ---cut---
type StreamingPlaylist = ResourceStatus<
  {
    name: string;
    tracks: string[];
  },
  {
    creator: string;
    artwork: string;
    dateUpdated: Date;
  }
>;
```

一旦将 `id` 属性添加到 `TContent` 类型参数中，错误就会消失。

#### 用约束描述必需属性

注意，这些我们提供的约束只是对象必须包含的属性描述。只要对象包含 `id` 属性，我们就可以将 `name` 和 `tracks` 传递给 `TContent`。

换句话说，这些约束是_开放_的，而不是_封闭_的。这里不会产生多余的属性警告。你传入的任何多余属性都会被添加到类型中。

#### `extends` 的三种用途

到目前为止，我们已经看到`extends`在几个不同的上下文中被使用：

- 在泛型类型中，为类型参数设置约束
- 在类中，可以扩展另一个类
- 在接口中，为了扩展另一个接口

甚至还有另一种使用 `extends` 的情况 - 条件类型，我们将在本章 later 中详细探讨。

TypeScript 的一个令人烦恼的习惯是，它在不同上下文中重复使用相同的关键词。因此，理解 `extends` 在不同地方所代表的不同含义非常重要。

## TypeScript 中的模板字面量类型

类似 JavaScript 中的模板字面量，允许您将值插入字符串，TypeScript 中的模板字面量类型也可以用于将其他类型插入到字符串类型中。

例如，让我们创建一个名为 `PngFile` 的类型，该类型表示以 ".png" 结尾的字符串：

```tsx
type PngFile = `${string}.png`;
```

现在当我们给一个新的变量类型赋值为 `PngFile` 时，必须以 ".png" 结尾：

```tsx
let myImage: PngFile = "my-image.png"; // OK
```

当字符串不匹配 `PngFile` 类型中定义的模式时，TypeScript 会引发错误：

```ts twoslash
// @errors: 2322
type PngFile = `${string}.png`;

// ---cut---
let myImage: PngFile = "my-image.jpg";
```

强制使用特定字符串格式的模板字面量类型在您的应用程序中是很有用的。

### 组合模板字面量类型与联合类型

模板字面类型在与联合类型结合时变得更加强大。通过将联合类型传递给模板字面类型，你可以生成代表所有联合组合类型的类型。

例如，我们想象有一组颜色，每种颜色都有从 `100` 到 `900` 的可能色调：

```tsx
type ColorShade = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
type Color = "red" | "blue" | "green";
```

如果我们想要组合所有可能的颜色和色调，可以使用模板字面量类型生成一个新的类型：

```tsx
type ColorPalette = `${Color}-${ColorShade}`;
```

现在，`ColorPalette` 将表示所有可能的颜色和色调组合：

```tsx
let myColor: ColorPalette = "red-500"; // OK
let myColor2: ColorPalette = "blue-900"; // OK
```

这是27种可能的组合 - 三种颜色乘以九种色调。

如果你在应用中想要强制执行任何类型的字符串模式，例如路由、URI 或十六进制代码等，模板字面类型就能帮助。

### 转换字符串类型

TypeScript 还有多个内置的实用类型用于字符串类型的转换。例如，`Uppercase` 和 `Lowercase` 可以用来将字符串转换为大写或小写：

```ts twoslash
type UppercaseHello = Uppercase<"hello">;
//   ^?
type LowercaseHELLO = Lowercase<"HELLO">;
//   ^?
```

`Capitalize` 类型可以用于将字符串的第一个字母大写：

```ts twoslash
type CapitalizeMatt = Capitalize<"matt">;
//   ^?
```

`Uncapitalize` 类型可以用于将字符串的第一个字母转为小写：

```ts twoslash
type UncapitalizePHD = Uncapitalize<"PHD">;
//   ^?
```

这些实用类型在你的应用程序中偶尔用于转换字符串类型，展示了 TypeScript 类型系统有多么灵活。

## 条件类型

你可以使用 TypeScript 的条件类型来在类型中创建 if/else 的逻辑。这在库的设置中尤其有用，尤其是在处理复杂代码时，但我将展示一个简单的例子，以防你将来遇到这种情况。

让我们想象我们创建一个 `ToArray` 泛型类型，将类型转换为数组类型：

```tsx
type ToArray<T> = T[];
```

这没问题，除非我们传入的类型已经是数组。如果这样，就会得到一个数组的数组：

```ts twoslash
type ToArray<T> = T[];
// ---cut---
type Example = ToArray<string>;
//   ^?

type Example2 = ToArray<string[]>;
//   ^?
```

我们实际上希望 `Example2` 也以 `string[]` 的结局结束。  所以，我们需要检查 `T` 是否已经是数组，如果是，我们会返回 `T` 而不是 `T[]`。

我们可以使用条件类型来实现。这使用了三元运算符，类似于 JavaScript:

```tsx
type ToArray<T> = T extends any[] ? T : T[];
```

这在第一次看到时会看起来相当吓人，但让我们一步步来分解它。

```tsx
type ToArray<T> = T extends any[] ? T : T[];
//                ^^^^^^^^^^^^^^^   ^   ^^^
//                condition       true/false
```

> 代码注释译文　条件真伪

### 条件表达式

条件类型中的"条件"是 `?` 前面的部分。 如此则为 `T extends any[]`。

```tsx
type ToArray<T> = T extends any[] ? T : T[];
//                ^^^^^^^^^^^^^^^
//                   condition
```

此检查是否 `T`  可指定为 `any[]`。  为了理解这张支票，想象一下它就像一个函数：

```tsx
const toArray = (t: any[]) => {
  // implementation
};
```

这段函数能传递什么类型？只能是数组：

```ts twoslash
// @errors: 2345
const toArray = (t: any[]) => {
  // implementation
};

// ---cut---
toArray([1, 2, 3]); // OK
toArray("hello");
```

`T extends any[]` 检查，如果 `T` 可以传递给函数预期 `any[]`.  如果我们想检查 `T` 是否是字符串，我们就会使用 `T extends string`。

### 真分支与假分支

```tsx
type ToArray<T> = T extends any[] ? T : T[];
//                                  ^   ^^^
//                                 true/false
```

如果条件为真，就返回“true”部分，就像普通的三元运算一样。如果条件为假，就返回“false”部分。

在这种情况下，如果 `T` 是数组，则它解决为 `T`.  如果不是，它解决 `T[]`。

这说明我们上面的例子现在工作正常：

```ts twoslash
type ToArray<T> = T extends any[] ? T : T[];

// ---cut---
type Example = ToArray<string>;
//   ^?

type Example2 = ToArray<string[]>;
//   ^?
```

条件类型使 TypeScript 的类型系统成为一种完整的编程语言。它们极其强大，但也可能相当复杂。在应用程序代码中，你很少会需要它们，但在库代码中，它们可以发挥巨大的作用。

## 映射类型

映射类型在 TypeScript 中允许你根据现有类型创建一个新的对象类型，通过迭代其键和值。这在创建新的对象类型时可以非常表达式。

考虑这个 `Album` 接口：

```tsx
interface Album {
  name: string;
  artist: string;
  songs: string[];
}
```

想象我们想要创建一个新的类型，使得所有的属性都是可选的和可空的。如果只是可选的话，我们可以使用 `Partial`，但我们希望最终得到的类型看起来像这样：

```tsx
type AlbumWithNullable = {
  name?: string | null;
  artist?: string | null;
  songs?: string[] | null;
};
```

让我们，而不是重复属性，使用映射类型：

```tsx
type AlbumWithNullable = {
  [K in keyof Album]: K;
};
```

这看起来和索引签名类似，但是我们使用 `[k: string]` 而不是 `[K in keyof Album]`.  这将在 `Album` 中的每个密钥上进行斜拉，并在对象中用该密钥创建一个属性。`K` 是我们选择的名字：你可以选择任何你喜欢的名字。

在这种情况下，我们也是将 `K` 作为属性的值使用。这并不是我们最终想要的，但这是一个好的开始：

```tsx
// Hovering over AlbumWithNullable shows:
type AlbumWithNullable = {
  name: "name";
  artist: "artist";
  songs: "songs";
};
```

> 代码注释译文　悬停的专辑 WithNullable 显示：

我们可以看到，`K` 表示当前迭代的键。这意味着我们可以使用它来获取原始 `Album` 属性的类型，使用索引访问类型：

```tsx
type AlbumWithNullable = {
  [K in keyof Album]: Album[K];
};

// Hovering over AlbumWithNullable shows:
type AlbumWithNullable = {
  name: string;
  artist: string;
  songs: string[];
};
```

> 代码注释译文　悬停的专辑 WithNullable 显示：

美妙的 - 我们现在已经 recreated `Album` 对象类型了。现在我们可以将每个属性添加 `| null`：

```tsx
type AlbumWithNullable = {
  [K in keyof Album]: Album[K] | null;
};

// Hovering over AlbumWithNullable shows:
type AlbumWithNullable = {
  name: string | null;
  artist: string | null;
  songs: string[] | null;
};
```

> 代码注释译文　悬停的专辑 WithNullable 显示：

几乎到了，我们只需要让每个属性可以选择。  我们可以在键后添加一个 `?` 来完成此任务：

```tsx
type AlbumWithNullable = {
  [K in keyof Album]?: Album[K] | null;
};

// Hovering over AlbumWithNullable shows:
type AlbumWithNullable = {
  name?: string | null;
  artist?: string | null;
  songs?: string[] | null;
};
```

> 代码注释译文　悬停的专辑 WithNullable 显示：

现在，我们有一个新的类型，它是从 `Album` 类型衍生而来，但所有属性都是可选的和可空的。

在设计类型时，我们应通过将此行为封装在泛型类型 `Nullable<T>` 中来实现可复用性：

```tsx
type Nullable<T> = {
  [K in keyof T]?: T[K] | null;
};

type AlbumWithNullable = Nullable<Album>;
```

映射类型是一种非常有用的方法，用于转换对象类型，具有在应用程序代码中多种不同的用途。

### 用 `as` 重新映射键

在之前的例子中，我们不需要更改我们迭代的对象的键。但如果这样做呢？

让我们想一个新类型，这个新类型和 `Album` 有相同的属性，但键名都大写。我们或许可以尝试用 `Uppercase` 在 `keyof Album` 上：

```ts twoslash
// @errors: 2536
interface Album {
  name: string;
  artist: string;
  songs: string[];
}

// ---cut---
type AlbumWithUppercaseKeys = {
  [K in Uppercase<keyof Album>]: Album[K];
};
```

但这样不起作用。我们不能用 `K` 来索引 `Album`，因为 `K` 已经被转换为大写形式了。相反，我们需要找到一种方法，让 `K` 保持原来的形式，而使用 `K` 的大写形式作为键。

我们可以使用 `as` 关键字来重映射键：

```tsx
type AlbumWithUppercaseKeys = {
  [K in keyof Album as Uppercase<K>]: Album[K];
};

// Hovering over AlbumWithUppercaseKeys shows:
type AlbumWithUppercaseKeys = {
  NAME: string;
  ARTIST: string;
  SONGS: string[];
};
```

> 代码注释译文　专辑上的悬停 WithupcaseKeys 显示：

`as` 允许我们在循环中重新映射键，同时保留原始键。这与我们在类型断言中使用 `as` 不同，是一种完全不同的用法。

### 对联合类型使用映射类型

映射类型并不总是必须使用 `keyof` 来迭代一个对象。它们也可以对对象可能的属性键的联合类型进行映射。

例如，我们可以创建一个名为 `Example` 的类型，该类型是 'a'、'b' 和 'c' 的联合类型：

```tsx
type Example = "a" | "b" | "c";
```

然后，我们可以创建一个 `MappedExample` 类型，该类型对 `Example` 进行映射，返回相同的值：

```tsx
type MappedExample = {
  [E in Example]: E;
};

// hovering over MappedExample shows:
type MappedExample = {
  a: "a";
  b: "b";
  c: "c";
};
```

> 代码注释译文　悬停上映的 MappedExple 显示：

本章应能帮助你更好地理解如何在 TypeScript 中设计高级类型的技巧。通过使用泛型类型、模板字面类型、条件类型和映射类型，你可以创建出表达力强且可复用的类型，这些类型能够反映你应用程序的业务逻辑。

## 练习

### 练习 1 · 创建 `DataShape` 工具类型

考虑类型 `UserDataShape` 和 `PostDataShape`：

```tsx
type ErrorShape = {
  error: {
    message: string;
  };
};

type UserDataShape =
  | {
      data: {
        id: string;
        name: string;
        email: string;
      };
    }
  | ErrorShape;

type PostDataShape =
  | {
      data: {
        id: string;
        title: string;
        body: string;
      };
    }
  | ErrorShape;
```

看这些类型，它们都遵循一致的模式。`UserDataShape` 和 `PostDataShape` 都包含一个 `data` 对象和一个 `error` 形式，其中 `error` 形式在两者中是相同的。两者之间的唯一区别是 `data` 对象，它分别包含不同的属性。

你的任务是创建一个泛型 `DataShape` 类型，以减少 `UserDataShape` 和 `PostDataShape` 类型的重复。

<Exercise title="练习 1: 创建一个 `DataShape` 类型辅助类型" filePath="/src/083-designing-your-types/204-intro-to-generic-types.problem.ts"></Exercise>

### 练习 2 · 给 `PromiseFunc` 定义类型

这个 `PromiseFunc` 类型表示一个返回 Promise 的函数：

```tsx
type PromiseFunc = (input: any) => Promise<any>;
```

这里提供了两个使用 `PromiseFunc` 类型但输入不同而目前存在错误的示例测试：

```ts twoslash
// @errors: 2315
import { Equal, Expect } from "@total-typescript/helpers";
type PromiseFunc = (input: any) => Promise<any>;

// ---cut---
type Example1 = PromiseFunc<string, string>;

type test1 = Expect<Equal<Example1, (input: string) => Promise<string>>>;

type Example2 = PromiseFunc<boolean, number>;

type test2 = Expect<Equal<Example2, (input: boolean) => Promise<number>>>;
```

错误信息告诉我们 `PromiseFunc` 类型不是泛型。我们还期望 `PromiseFunc` 类型接受两个类型参数：输入类型和 Promise 的返回类型。

你的任务是更新 `PromiseFunc`，使两个测试都通过，且不出现错误。

<Exercise title="练习 2: 类型 `PromiseFunc`" filePath="/src/083-designing-your-types/205-multiple-type-parameters.problem.ts"></Exercise>

### 练习 3 · 使用 `Result` 类型

让我们假设有种 `Result` 类型，它可以是成功或失败的情况：

```tsx
type Result<TResult, TError> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };
```

我们还有 `createRandomNumber` 函数，它返回一个 `Result` 类型：

```ts twoslash
// @errors: 2314
type Result<TResult, TError> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };
// ---cut---
const createRandomNumber = (): Result<number> => {
  const num = Math.random();

  if (num > 0.5) {
    return {
      success: true,
      data: 123,
    };
  }

  return {
    success: false,
    error: new Error("Something went wrong"),
  };
};
```

因为只传了`number`作为类型参数，所以出现了错误消息。我们只指定这个数字，因为每当使用`Result`类型时，总是需要指定`success`和`error`的类型，这会有点麻烦。

如果我们将 `Error` 类型指定为 `Result` 的 `TError` 的默认类型，会更容易，因为大多数错误都会被这样类型标注。

你的任务是调整 `Result` 类型，使 `TError` 默认为类型 `Error`。

<Exercise title="练习 3: 处理 `Result` 类型" filePath="/src/083-designing-your-types/207-default-type-parameters.problem.ts"></Exercise>

### 练习 4 · 约束 `Result` 类型

更新 `Result` 类型以包含 `TError` 的默认类型后，添加对传入内容形状的约束会是一个好主意。

这里有一些使用 `Result` 类型的示例：

```ts twoslash
// @errors: 2578
type Result<TResult, TError = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };

// ---cut---
type BadExample = Result<
  { id: string },
  // @ts-expect-error Should be an object with a message property
  string
>;

type GoodExample = Result<{ id: string }, TypeError>;
type GoodExample2 = Result<{ id: string }, { message: string; code: number }>;
type GoodExample3 = Result<{ id: string }, { message: string }>;
type GoodExample4 = Result<{ id: string }>;
```

`GoodExample` 的应通过，但 `BadExample` 应该引发错误，因为 `TError` 类型不是具有 `message` 属性的对象。目前，这并不符合，因为 `@ts-expect-error` 直接下的错误。

你的任务是给 `Result` 类型添加一个约束，确保 `BadExample` 测试会引发错误，而 `GoodExample` 的测试则不引发错误。

<Exercise title="练习 4: 约束 `Result` 类型" filePath="/src/083-designing-your-types/208-type-parameter-constraints.problem.ts"></Exercise>

### 练习 5 · 更严格的 `Omit` 类型

书中 earlier 部分，我们使用了 `Omit` 类型辅助，该辅助允许你创建一个新类型，该类型省略了现有类型的特定属性。

有趣的是，`Omit` 帮助程序也让您尝试从类型中省略不存在的键。

在这一示例中，我们试图从仅包含属性 `a` 的类型中排除属性 `b`。

```tsx
type Example = Omit<{ a: string }, "b">;
```

由于 `b` 不是类型的一部分，你可能会预期 TypeScript 会显示一个错误，但并不会。

相反，我们希望实现一个 `StrictOmit` 类型，该类型仅接受存在于提供类型中的键，否则应显示错误信息。

这里的是 `StrictOmit`，目前在 `K` 下存在错误：

```ts twoslash
// @errors: 2344
type StrictOmit<T, K> = Omit<T, K>;
```

目前，`StrictOmit` 类型的行为与普通 `Omit` 类型相同，这一点由以下失败的 `@ts-expect-error` 直接证明：

```ts twoslash
// @errors: 2344 2578
type StrictOmit<T, K> = Omit<T, K>;
// ---cut---
type ShouldFail = StrictOmit<
  { a: string },
  // @ts-expect-error
  "b"
>;
```

你的任务是更新 `StrictOmit`，使其仅接受在提供类型 `T` 中存在的键。如果传入了无效的键 `K`，TypeScript 应该返回一个错误。

这里有一些测试，用来展示 `StrictOmit` 应该如何行为：

```tsx
type tests = [
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b">, { a: string }>>,
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b" | "a">, {}>>,
  Expect<
    Equal<StrictOmit<{ a: string; b: number }, never>, { a: string; b: number }>
  >,
];
```

你需要记住 `keyof`，并了解如何约束类型参数，以完成这项练习。

<Exercise title="练习 5: 更严格的 `Omit` 类型" filePath="/src/083-designing-your-types/209-tighter-version-of-omit.problem.ts"></Exercise>

### 练习 6 · 路由匹配

这里有一个名为 `route` 的 `AbsoluteRoute` 类型：

```tsx
type AbsoluteRoute = string;

const goToRoute = (route: AbsoluteRoute) => {
  // ...
};
```

我们预期 `AbsoluteRoute` 将表示以斜杠开头的任何字符串。例如，以下字符串将被视为有效的 `route`：

```tsx
goToRoute("/home");
goToRoute("/about");
goToRoute("/contact");
```

然而，如果尝试传递一个不以斜杠开头的字符串，目前并不会引发错误：

```ts twoslash
// @errors: 2578
type AbsoluteRoute = string;

const goToRoute = (route: AbsoluteRoute) => {
  // ...
};
// ---cut---
goToRoute(
  // @ts-expect-error
  "somewhere",
);
```

因为 `AbsoluteRoute` 当前被类型为 `string`，TypeScript 无法将其标记为错误。

你的任务是将 `AbsoluteRoute` 类型精炼，以准确地期望字符串以斜杠开头。

<Exercise title="练习 6: 路由匹配" filePath="/src/083-designing-your-types/210-template-literal-types.problem.ts"></Exercise>

### 练习 7 · 三明治组合

在本练习中，我们想构建一个 `Sandwich` 类型。

这 `Sandwich` 预期包含所有三种面包类型 (`"rye"`, `"brown"`, `"white"`) 和三种填充物 (`"cheese"`, `"ham"`, `"salami"`)) 的所有可能组合：

```tsx
type BreadType = "rye" | "brown" | "white";

type Filling = "cheese" | "ham" | "salami";

type Sandwich = unknown;
```

如测试所示，有几种面包和馅料的组合方式：

```tsx
type tests = [
  Expect<
    Equal<
      Sandwich,
      | "rye sandwich with cheese"
      | "rye sandwich with ham"
      | "rye sandwich with salami"
      | "brown sandwich with cheese"
      | "brown sandwich with ham"
      | "brown sandwich with salami"
      | "white sandwich with cheese"
      | "white sandwich with ham"
      | "white sandwich with salami"
    >
  >,
];
```

你的任务是使用模板字面量类型来定义 `Sandwich` 类型。这可以在一行代码中完成！

<Exercise title="练习 7: 软饼排列" filePath="/src/083-designing-your-types/211-passing-unions-to-template-literal-types.problem.ts"></Exercise>

### 练习 8 · 属性取值函数

这里有一个 `Attributes` 接口，包含 `firstName`、`lastName` 和 `age`：

```tsx
interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}
```

按照此，我们有 `AttributeGetters`，目前类型为 `unknown`：

```tsx
type AttributeGetters = unknown;
```

如测试所示，我们期望 `AttributeGetters` 是一个包含函数的对象。当被调用时，每个函数应返回与 `Attributes` 接口中键匹配的值。

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}

type AttributeGetters = unknown;
// ---cut---
type tests = [
  Expect<
    Equal<
      AttributeGetters,
      {
        firstName: () => string;
        lastName: () => string;
        age: () => number;
      }
    >
  >,
];
```

你的任务是定义 `AttributeGetters` 类型，使其匹配预期输出。为此，你需要遍历 `Attributes` 中的每个键，并生成一个函数作为该键的值，该函数返回该键对应的值。

<Exercise title="练习 8: 属性获取器" filePath="/src/083-designing-your-types/212-mapped-types.problem.ts"></Exercise>

### 练习 9 · 重命名映射类型中的键

创建了上一练习中的 `AttributeGetters` 类型后，将键重命名为更具描述性的名称会很 nice。

这里是一个用于 `AttributeGetters` 的测试用例，目前存在错误：

```tsx
type tests = [
  Expect<
    Equal<
      AttributeGetters,
      {
        getFirstName: () => string;
        getLastName: () => string;
        getAge: () => number;
      }
    >
  >,
];
```

你的任务是调整 `AttributeGetters` 类型，将指定的键进行映射。你需要使用 `as` 关键字、模板字符串，以及 TypeScript 内置的 `Capitalize<string>` 类型辅助。

<Exercise title="练习 9: 联合类型中的键重命名" filePath="/src/083-designing-your-types/213-as-in-mapped-types.problem.ts"></Exercise>

### 解答 1 · 创建 `DataShape` 工具类型

这里是如何实现一个泛型 `DataShape` 类型的示例：

```tsx
type DataShape<TData> =
  | {
      data: TData;
    }
  | ErrorShape;
```

有了这种类型定义，`UserDataShape` 和 `PostDataShape` 类型就可以更新为使用它：

```tsx
type UserDataShape = DataShape<{
  id: string;
  name: string;
  email: string;
}>;

type PostDataShape = DataShape<{
  id: string;
  title: string;
  body: string;
}>;
```

### 解答 2 · 给 `PromiseFunc` 定义类型

我们首先需要将 `PromiseFunc` 用泛型来实现，为其添加类型参数。

在这种情况下，因为我们想要它有两个参数，我们就叫它们 `TInput` 和 `TOutput`，并用逗号隔开：

```tsx
type PromiseFunc<TInput, TOutput> = (input: any) => Promise<any>;
```

接下来，我们需要将 `any` 类型替换为类型参数。

在这种情况下，`input` 将使用 `TInput` 类型，`Promise` 将使用 `TOutput` 类型：

```tsx
type PromiseFunc<TInput, TOutput> = (input: TInput) => Promise<TOutput>;
```

随着这些变化的出现，错误消失，测试通过，因为 `PromiseFunc` 现在是一个泛型类型。  类型通过的任何作为 `TInput` 通过，都将作为输入类型，任何类型通过作为 `TOutput` 通过，将充当 Promise 的输出类型。

### 解答 3 · 使用 `Result` 类型

类似其他情况下设置默认值，解决方法是使用等号。

在这种情况下，我们会在 `TError` 类型参数后添加 `=`，然后将 `Error` 作为默认类型指定：

```tsx
type Result<TResult, TError = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };
```

`Result` 类型是保证正确处理错误的绝佳方法。  例如，此处的 `result` 在访问 `data` 属性之前必须检查是否成功：

```tsx
const result = createRandomNumber();

if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error.message);
}
```

这种模式可以作为 JavaScript 中 `try...catch` 块的优秀替代方案。

### 解答 4 · 约束 `Result` 类型

我们想对 `TError` 设置一个约束，确保它是一个具有 `message` 字符串属性的对象，同时保留 `Error` 作为 `TError` 的默认类型。

为此，我们将使用 `extends` 关键字为 `TError` 并指定对象必须包含 `message` 属性作为约束：

```tsx
type Result<TResult, TError extends { message: string } = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };
```

现在如果从 `BadExample` 中删除 `@ts-expect-error` 直接指令，我们将得到一个在 `string` 下的错误。

```ts twoslash
// @errors: 2344
type Result<TResult, TError extends { message: string } = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };

// ---cut---
type BadExample = Result<{ id: string }, string>;
```

约束类型参数和添加默认值的行为与运行时参数类似。然而，与运行时参数不同，你可以添加额外的属性，仍然满足约束：

```tsx
type GoodExample2 = Result<{ id: string }, { message: string; code: number }>;
```

运行时参数约束仅包含一个 `message` 字符串属性，没有其他属性，因此上述情况不会以相同方式工作。

### 解答 5 · 更严格的 `Omit` 类型

这里就是 `StrictOmit` 类型和我们需要修复的 `ShouldFail` 示例的起始点：

```ts twoslash
// @errors: 2344 2578
type StrictOmit<T, K> = Omit<T, K>;

type ShouldFail = StrictOmit<
  { a: string },
  // @ts-expect-error
  "b"
>;
```

我们的目标是更新 `StrictOmit`，使其仅接受在提供类型 `T` 中存在的键。如果传递了一个无效的键 `K`，TypeScript 应该返回一个错误。

由于 `ShouldFail` 类型有键 `a`，我们先更新 `StrictOmit`'s `K` 以扩展 `a`：

```tsx
type StrictOmit<T, K extends "a"> = Omit<T, K>;
```

移除 `@ts-expect-error` 从 `ShouldFail` 将会在 `"b"` 下显示错误：

```ts twoslash
// @errors: 2344
type StrictOmit<T, K extends "a"> = Omit<T, K>;
// ---cut---
type ShouldFail = StrictOmit<{ a: string }, "b">;
```

这表明 `ShouldFail` 类型按预期失败。

然而，我们希望通过指定 `K` 将扩展传入的 `T` 中任何键，来使这一过程更加动态。

我们可以将约束从 `"a"` 改为 `keyof T`：

```tsx
type StrictOmit<T, K extends keyof T> = Omit<T, K>;
```

现在在 `StrictOmit` 类型中，`K` 被绑定于 `T` 的键。这给类型参数 `K` 带来了限制，即它必须属于 `T` 的键。

通过这一更改，所有测试都按预期通过，任何传入的键都行。

```tsx
type tests = [
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b">, { a: string }>>,
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b" | "a">, {}>>,
  Expect<
    Equal<StrictOmit<{ a: string; b: number }, never>, { a: string; b: number }>
  >,
];
```

### 解答 6 · 路由匹配

为了指定 `AbsoluteRoute` 是以斜杠开头的字符串，我们将使用模板字面量。

这里是如何创建一个表示以斜杠开头，接着是“home”、“about”或“contact”的字符串类型的类型：

```tsx
type AbsoluteRoute = `/${"home" | "about" | "contact"}`;
```

借助这种设置，我们的测试将通过，但我们将局限于这三条路由。

相反，我们希望允许任何以斜杠开头的字符串。

要实现这一点，我们可以在模板字面量中直接使用 `string` 类型：

```tsx
type AbsoluteRoute = `/${string}`;
```

通过这一更改，`somewhere` 字符串将引发错误，因为它不以斜杠开头：

```tsx
goToRoute(
  // @ts-expect-error
  "somewhere",
);
```

### 解答 7 · 三明治组合

按照测试用例的模式，我们可以看到，所需的结果被命名为：

```
bread "sandwich with" filling
```

这意味着我们应该将 `BreadType` 和 `Filling` 联合类型传递给 `Sandwich` 模板字面量，中间用字符串 `"sandwich with"`：

```tsx
type BreadType = "rye" | "brown" | "white";
type Filling = "cheese" | "ham" | "salami";
type Sandwich = `${BreadType} sandwich with ${Filling}`;
```

TypeScript 生成所有可能的组合，导致类型 `Sandwich` 成为：

```tsx
| "rye sandwich with cheese"
| "rye sandwich with ham"
| "rye sandwich with salami"
| "brown sandwich with cheese"
| "brown sandwich with ham"
| "brown sandwich with salami"
| "white sandwich with cheese"
| "white sandwich with ham"
| "white sandwich with salami"
```

### 解答 8 · 属性取值函数

我们的挑战是根据 `Attributes` 接口推导出 `AttributeGetters` 的形状：

```tsx
interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}
```

这样做，我们用映射类型我们先用 `[K in keyof Attributes]` 来推移 `Attributes` 中的每个键。  然后，我们将为每个键创建一个新的属性，它将是函数，返回 `Attributes` 中对应属性的类型：

```tsx
type AttributeGetters = {
  [K in keyof Attributes]: () => Attributes[K];
};
```

`Attributes[K]` 部分是解决这一挑战的关键。  它允许我们索引到 `Attributes` 对象，并返回每个键的实际值。

采用这种做法，我们得到了预期的输出，所有测试都通过了预期的结果：

```tsx
type tests = [
  Expect<
    Equal<
      AttributeGetters,
      {
        firstName: () => string;
        lastName: () => string;
        age: () => number;
      }
    >
  >,
];
```

### 解答 9 · 重命名映射类型中的键

我们的目标是创建一个新的映射类型 `AttributeGetters`，将 `Attributes` 中的每个键转换为以 "get" 开头并大写原键的新键。例如，`firstName` 将变为 `getFirstName`。

在讨论解决方案之前，让我们看看一个错误的做法。

#### 容易出错的做法

它可能会让人觉得在进入映射类型之前，就应该对 `keyof Attributes` 进行转换。

为此，我们创建一个 `NewAttributeKeys` 类型，并将其设置为一个模板字符串，其中包含 `keyof Attributes` 附加到 `get` 上。

```tsx
type NewAttributeKeys = `get${keyof Attributes}`;
```

然而，悬停在 `NewAttributeKeys` 上可以看出，它并不完全正确：

```tsx
// hovering over NewAttributeKeys shows:
type NewAttributeKeys = "getfirstName" | "getlastName" | "getage";
```

> 代码注释译文　悬停显示于 NewAttizeKeys 上：

添加全局的 `Capitalize` 辅助函数，使得键值被正确格式化：

```tsx
type NewAttributeKeys = `get${Capitalize<keyof Attributes>}`;
```

由于我们已经格式化了键，现在可以在映射类型中使用 `NewAttributeKeys`：

```ts twoslash
// @errors: 2536
interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}
type NewAttributeKeys = `get${Capitalize<keyof Attributes>}`;

// ---cut---
type AttributeGetters = {
  [K in NewAttributeKeys]: () => Attributes[K];
};
```

然而，我们有一个问题。我们不能用 `K` 来索引 `Attributes`，因为每个 `K` 都已经改变并不再存在于 `Attributes` 上。

我们需要在映射类型中保持原始键的访问。

#### 可行的写法

为了保持对原始键的访问，我们可以使用 `as` 关键字。

我们不用我们之前尝试过的 `NewAttributeKeys` 类型，而可以更新地图类型，使用 `keyof Attributes as`，然后进行我们想要的转换：

```tsx
type AttributeGetters = {
  [K in keyof Attributes as `get${Capitalize<K>}`]: () => Attributes[K];
};
```

我们现在在 `Attributes` 的每个键上排列 `K`，用在一个模板字面量类型中，它前缀"得到"并使用原始键。  然后，与每个新密钥对齐的值是返回 `Attributes` 中原密钥的类型的函数。

现在当我们悬停在 `AttributeGetters` 类型上时，我们看到它正确，测试用例都通过了：

```tsx
// hovering over AttributeGetters shows:
type AttributeGetters = {
  getFirstName: () => string;
  getLastName: () => string;
  getAge: () => number;
};
```

> 代码注释译文　悬停属性获取器显示：
