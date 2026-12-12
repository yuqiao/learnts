# 第 6 章　对象

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](05-unions-literals-and-narrowing.md) · [下一章](07-mutability.md) · [英文原文](../../original/book/06-objects.md) · [译文目录](../README.md)

到目前为止，我们接触的对象类型都以对象字面量的形式出现，用 `{}` 描述结构，再用类型别名命名。

但 TypeScript 提供了许多工具，让你能够以更表达的方式处理对象类型。你可以建模继承关系，从现有类型创建新类型，并使用动态键。

## 扩展对象类型

让我们从如何在 TypeScript 中从其他对象类型构建对象类型开始我们的调查。

### 交叉类型

类型交集让我们将多个对象类型组合成一个单一类型。它使用 `&` 运算符。你可以把它看作是 `|` 运算符的反向。而不是表示类型之间的“或”关系，`&` 运算符表示“且”关系。

使用交集操作符 `&` 将多个不同的类型组合成一个类型。

考虑这些类型对于 `Album` 和 `SalesData`：

```typescript
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};

type SalesData = {
  unitsSold: number;
  revenue: number;
};
```

在同一时间，每个类型都代表一组不同的属性。而单独的 `SalesData` 类型可以用来表示任何产品的销售数据，使用 `&` 运算符创建一个交集类型，可以将两个类型合并成一个类型，用来表示一张专辑的销售数据：

```typescript
type AlbumSales = Album & SalesData;
```

当前的 `AlbumSales` 类型现在要求对象必须包含来自 `AlbumDetails` 和 `SalesData` 的所有属性：

```typescript
const wishYouWereHereSales: AlbumSales = {
  title: "Wish You Were Here",
  artist: "Pink Floyd",
  releaseYear: 1975
  unitsSold: 13000000,
  revenue: 65000000,
};
```

如果在创建新对象时，`AlbumSales`类型的契约没有得到履行，TypeScript 将引发错误。

也有可能将多个类型进行交集：

```typescript
type AlbumSales = Album & SalesData & { genre: string };
```

这是从现有类型中创建新类型的有用方法。

#### 基本类型的交叉

值得注意的是，交集类型也可以与原生类型如 `string` 和 `number` 一起使用 - 虽然这通常会产生一些奇怪的结果。

例如，让我们尝试合并 `string` 和 `number`：

```typescript
type StringAndNumber = string & number;
```

你认为 `StringAndNumber` 是什么类型？实际上它是 `never`。这是因为 `string` 和 `number` 有内在的性质，无法被组合在一起。

这种情况也发生在你使用不兼容的属性进行两个对象类型相交的时候：

```ts twoslash
type User1 = {
  age: number;
};

type User2 = {
  age: string;
};

type User = User1 & User2;
//   ^?
```

在这种情况下，`age` 属性解析为 `never`，因为单个属性不可能同时是 `number` 和 `string`。

### 接口

到目前为止，我们只使用 `type` 关键字来定义对象类型。有经验的 TypeScript 开发者可能会感到沮丧，认为“我们为什么不谈论接口呢？”

接口是 TypeScript 最著名的功能之一。它们在 TypeScript 最初版本中就已推出，并被视为语言的核心部分。

接口允许你使用稍稍不同的语法对 `type` 进行声明对象类型。比较一下语法：

```typescript
type Album = {
  title: string;
  artist: string;
  releaseYear: number;
};

interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}
```

他们基本上相同，只是关键字和等号不同。但人们常常误认为它们可以互相替代。其实不然。

他们具有相当不同的能力，我们将在本节中进行探讨。

### `interface extends`

`interface` 的一个强大功能是能够扩展其他接口。这允许你创建新的接口，继承自现有接口的属性。

在这一示例中，我们有一个基础的 `Album` 接口，将被扩展为 `StudioAlbum` 和 `LiveAlbum` 接口，这些接口允许我们提供关于专辑的更具体细节。

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}

interface StudioAlbum extends Album {
  studio: string;
  producer: string;
}

interface LiveAlbum extends Album {
  concertVenue: string;
  concertDate: Date;
}
```

这种结构允许我们创建具有明确继承关系的更具体的专辑表示：

```typescript
const americanBeauty: StudioAlbum = {
  title: "American Beauty",
  artist: "Grateful Dead",
  releaseYear: 1970,
  studio: "Wally Heider Studios",
  producer: "Grateful Dead and Stephen Barncard",
};

const oneFromTheVault: LiveAlbum = {
  title: "One from the Vault",
  artist: "Grateful Dead",
  releaseYear: 1991,
  concertVenue: "Great American Music Hall",
  concertDate: new Date("1975-08-13"),
};
```

正如添加额外的 `&` 运算符会增加一个交集，接口也可以通过用逗号分隔的方式来扩展多个其他接口：

```typescript
interface BoxSet extends StudioAlbum, LiveAlbum {
  numberOfDiscs: number;
}
```

### 交叉类型与 `interface extends`

我们已经覆盖了两种不同的 TypeScript 语法，用于扩展对象类型：`&` 和 `interface extends`。所以，哪种更好呢？

你应该选择 `interface extends` 的两个原因。

#### 合并不兼容的类型时提供更明确的诊断

我们之前已经指出，当您使用不兼容的属性进行两个对象类型之间的交集时，TypeScript 会将该属性解析为 `never`：

```typescript
type User1 = {
  age: number;
};

type User2 = {
  age: string;
};

type User = User1 & User2;
```

当使用 `interface extends` 时，TypeScript 在尝试扩展一个不兼容的属性时会引发错误。

```ts twoslash
// @errors: 2430
interface User1 {
  age: number;
}

interface User extends User1 {
  age: string;
}
```

这非常不同，因为它实际上会引发一个错误。对于交集类型，TypeScript 只会在尝试访问 `age` 属性时才会引发错误，而不是在定义它时。

所以，`interface extends` 更适合在构建类型时捕获错误。

#### 改善 TypeScript 性能

当您在使用 TypeScript 时，类型性能应该始终在心中。在大型项目中，您定义类型的方式会对 IDE 的感觉速度以及 `tsc` 检查代码所需的时间产生显著影响。

`interface extends` 对 TypeScript 性能来说比交叉类型要好得多。 与交叉类型配合，每使用一次，交叉类型重制。 这可能很慢，特别是当你在工作复杂的类型。

接口更高效。TypeScript 可以根据接口的名称缓存计算结果类型的次数。因此，如果你使用 `interface extends`，TypeScript 只需计算类型一次，之后每次使用接口时都可以复用。

#### 结论

`interface extends` 更适合捕获错误，并且对 TypeScript 的性能更有利。这并不意味着你需要用 `interface` 来定义所有的对象类型——我们稍后会谈到这一点。但如果需要让一个对象类型继承另一个类型，最好在合适的地方使用 `interface extends`。

### 类型别名与接口

现在我们知道，`interface extends` 对于扩展对象类型是非常有用的，那么一个自然的问题就是：我们是否应该默认使用 `interface` 来定义所有的类型？

让我们看一下类型和接口之间的几个比较点。

#### 类型别名可以表示任意类型

类型别名比接口要灵活得多。`type` 可以表示任何类型——联合类型、对象类型、交集类型，以及更多。

```typescript
type Union = string | number;
```

当我们声明一个类型别名时，我们只是给一个已有的类型起个名字（或别名）。

另一方面，一个 `interface` 只能表示对象类型（以及我们稍后将要看到的函数类型）。

#### 声明合并

TypeScript 的接口具有一个奇怪的属性。在同一作用域中，具有相同名称的多个接口被创建时，TypeScript 会自动合并它们。这被称为声明合并。

这里是一个 `Album` 接口，包含 `title` 和 `artist` 的属性：

```typescript
interface Album {
  title: string;
  artist: string;
}
```

但让我们想象一下，在同一个文件中，你意外地声明了一个名为 `Album` 的接口，该接口包含 `releaseYear` 和 `genres` 的属性。

```typescript
interface Album {
  title: string;
  artist: string;
}

interface Album {
  releaseYear: number;
  genres: string[];
}
```

TypeScript 自动将这两个声明合并为一个接口，该接口包含两个声明的所有属性：

```typescript
// Under the hood:
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
  genres: string[];
}
```

> 代码注释译文　盖下：

这与 `type` 有很大不同，如果尝试两次声明相同的类型，则会给你一个错误：

```ts twoslash
// @errors: 2300
type Album = {
  title: string;
  artist: string;
};

type Album = {
  releaseYear: number;
  genres: string[];
};
```

从 JavaScript 的角度来看，这种接口的行为感觉有点奇怪。我在2000多行的文件中，因为两个相同名称的接口而浪费了数小时的时间。它有其道理——我们将在后续章节中探讨这一点——但它确实是个陷阱。

声明合并，及其略显意外的行为，让我对使用接口有些戒心。

#### 结论

所以，对于简单的对象类型，应该使用 `type` 还是 `interface`？

我倾向于使用 `type`，除非我需要使用 `interface extends`。这是因为 `type` 更加灵活，不会在声明合并时出现意外的情况。

但，这是一次很接近的决定。你不妨选择相反的方式。许多来自面向对象背景的人会更倾向于使用 `interface`，因为他们在其他语言中已经习惯了这种方式。

### 练习

#### 练习 1 · 创建交叉类型

这里我们有一个 `User` 类型和一个 `Product` 类型，两者都有一些共同的属性，如 `id` 和 `createdAt`。

```typescript
type User = {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
};

type Product = {
  id: string;
  createdAt: Date;
  name: string;
  price: number;
};
```

你的任务是创建一个新的 `BaseEntity` 类型，包括 `id` 和 `createdAt` 属性。然后，使用 `&` 运算符创建 `User` 和 `Product` 类型，这些类型与 `BaseEntity` 相交。

<Exercise title="练习 1: 创建一个交集类型" filePath="/src/020-objects/081-extend-object-using-intersections.problem.ts"></Exercise>

#### 练习 2 · 扩展接口

经过上一练习后，你将拥有一个 `BaseEntity` 类型，以及与之相交的 `User` 和 `Product` 类型。

这次，你的任务是将类型 refactor 成接口，并使用 `extends` 关键字来扩展 `BaseEntity` 类型。对于额外的奖励，尝试创建并扩展多个较小的接口。

<Exercise title="练习 2: 扩展接口" filePath="/src/020-objects/082-extend-object-using-interfaces.problem.ts"></Exercise>

#### 解答 1 · 创建交叉类型

为了解决这一挑战，我们将创建一个新的 `BaseEntity` 类型，包含共同属性：

```typescript
type BaseEntity = {
  id: string;
  createdAt: Date;
};
```

一旦创建了 `BaseEntity` 类型，我们可以将其与 `User` 和 `Product` 类型进行交集：

```typescript
type User = {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
} & BaseEntity;

type Product = {
  id: string;
  createdAt: Date;
  name: string;
  price: number;
} & BaseEntity;
```

然后，我们可以从 `User` 和 `Product` 中移除公共属性：

```typescript
type User = {
  name: string;
  email: string;
} & BaseEntity;

type Product = {
  name: string;
  price: number;
} & BaseEntity;
```

现在 `User` 和 `Product` 的行为与之前完全相同，但代码重复减少了。

#### 解答 2 · 扩展接口

而不是使用 `type` 关键字，`BaseEntity`、`User` 和 `Product` 可以声明为接口。请注意，接口不使用等号，如 `type` 所示。

```typescript
interface BaseEntity {
  id: string;
  createdAt: Date;
}

interface User {
  name: string;
  email: string;
}

interface Product {
  name: string;
  price: number;
}
```

一旦接口创建完成，我们可以使用 `extends` 关键字来扩展 `BaseEntity` 接口：

```typescript
interface User extends BaseEntity {
  name: string;
  email: string;
}

interface Product extends BaseEntity {
  name: string;
  price: number;
}
```

对于额外的挑战，我们可以进一步扩展，创建 `WithId` 和 `WithCreatedAt` 的接口，用来表示具有 `id` 和 `createdAt` 属性的对象。然后，`User` 和 `Product` 可以从这些接口继承，并添加逗号：

```typescript
interface WithId {
  id: string;
}

interface WithCreatedAt {
  createdAt: Date;
}

interface User extends WithId, WithCreatedAt {
  name: string;
  email: string;
}

interface Product extends WithId, WithCreatedAt {
  name: string;
  price: number;
}
```

我们现在已经将我们的交集改为使用 `interface extends`，我们的 TypeScript 编译器会感谢我们。

## 动态对象键

使用对象时，我们往往不知道将要使用的确切键。

在 JavaScript 中，我们可以从一个空对象开始，并动态地添加键和值：

```typescript
// JavaScript Example
const albumAwards = {};

albumAwards.Grammy = true;
albumAwards.MercuryPrize = false;
albumAwards.Billboard = true;
```

> 代码注释译文　JavaScript 示例

然而，当我们试图在 TypeScript 中动态地向对象添加键时，会遇到错误：

```ts twoslash
// @errors: 2339
// TypeScript Example
const albumAwards = {};

albumAwards.Grammy = true;
albumAwards.MercuryPrize = false;
albumAwards.Billboard = true;
```

> 代码注释译文　TypeScript 示例

这感觉很无益你可能认为 TypeScript，基于它缩小我们代码的能力，应该能够找出我们正在给一个对象添加密钥。

在这种情况之下，TypeScript 更倾向于保守。它不会让你给它不知道的键添加属性。这是因为 TypeScript 正在试图防止你犯错。

我们需要告诉 TypeScript 我们想被允许动态地添加键。让我们看看一些方法。

### 动态键的索引签名

让我们再来看一下上面的代码。

```ts twoslash
// @errors: 2339
const albumAwards = {};

albumAwards.Grammy = true;
```

我们所做的技术术语是“索引”。我们通过字符串键 `Grammy` 在 `albumAwards` 中进行索引，并赋值。

为支持这种行为，我们想告诉 TypeScript，每当尝试用字符串索引 `albumAwards` 时，我们期望得到一个布尔值。

要实现这一点，我们可以使用一个索引签名。

这里是如何为 `albumAwards` 对象指定索引签名的。

```typescript
const albumAwards: {
  [index: string]: boolean;
} = {};

albumAwards.Grammy = true;
albumAwards.MercuryPrize = false;
albumAwards.Billboard = true;
```

`[index: string]: boolean` 语法是索引签名。  它告诉 TypeScript，`albumAwards` 可以拥有任何字符串键，而值将永远是布尔值。

我们可以为 `index` 选择任何名称，它只是个描述。

```typescript
const albumAwards: {
  [iCanBeAnything: string]: boolean;
} = {};
```

同一语法也可以用于类型和接口：

```typescript
interface AlbumAwards {
  [index: string]: boolean;
}

const beyonceAwards: AlbumAwards = {
  Grammy: true,
  Billboard: true,
};
```

索引签名是处理动态键的一种方式。但有一些人认为，有一种实用类型甚至更好。

### 用 Record 表示动态键

`Record` 联合类型是另一种支持动态键的选项。

这里是如何用 `Record` 处理 `albumAwards` 对象，其中键是字符串，值是布尔值：

```typescript
const albumAwards: Record<string, boolean> = {};

albumAwards.Grammy = true;
```

第一个类型参数是键，第二个类型参数是值。这提供了一种更简洁的方式来实现类似索引签名的效果。

`Record` 也可以支持联合类型作为键，但索引签名不行：

```ts twoslash
// @errors: 1337
const albumAwards1: Record<"Grammy" | "MercuryPrize" | "Billboard", boolean> = {
  Grammy: true,
  MercuryPrize: false,
  Billboard: true,
};

const albumAwards2: {
  [index: "Grammy" | "MercuryPrize" | "Billboard"]: boolean;
} = {
  Grammy: true,
  MercuryPrize: false,
  Billboard: true,
};
```

索引签名不能使用字面量类型，但 `Record` 可以。我们将在后续章节中探讨为什么会出现这种情况。

`Record`类型辅助是一个容易阅读和理解的重复模式，比索引签名稍微灵活一些。这是我的首选方案，用于动态键。

### 组合已知键和动态键

在许多情况下，我们都知道想要包括哪些基础键，但我们同时也希望允许在动态情况下添加额外的键。

例如，我们正在处理一个已知为提名奖的原始奖项集，但不知道还有哪些其他奖项在起作用。我们可以使用 `Record` 类型来定义原始奖项集，然后使用交集来扩展它，以添加额外的索引签名：

```typescript
type BaseAwards = "Grammy" | "MercuryPrize" | "Billboard";

type ExtendedAlbumAwards = Record<BaseAwards, boolean> & {
  [award: string]: boolean;
};

const extendedNominations: ExtendedAlbumAwards = {
  Grammy: true,
  MercuryPrize: false,
  Billboard: true, // Additional awards can be dynamically added
  "American Music Awards": true,
};
```

> 代码注释译文　额外奖励可以动态添加

这种技术也适用于使用接口和 `extends` 关键字的情况：

```typescript
interface BaseAwards {
  Grammy: boolean;
  MercuryPrize: boolean;
  Billboard: boolean;
}

interface ExtendedAlbumAwards extends BaseAwards {
  [award: string]: boolean;
}
```

这种版本更优，因为一般来说，`interface extends` 比交集更优。

能够支持默认键和动态键在我们的数据结构中提供了很大的灵活性，以适应你应用程序中不断变化的要求。

### `PropertyKey`

在处理动态键时，了解有关`PropertyKey`类型的有用信息。

`PropertyKey` 类型是一个全局类型，表示对象上可以使用的所有可能的键，包括字符串、数字和符号。其类型定义位于 TypeScript 的 ES5 类型定义文件中。

```typescript
// inside lib.es5.d.ts
declare type PropertyKey = string | number | symbol;
```

> 代码注释译文　内置的 lib.es5.d.ts

因为 `PropertyKey` 可以处理所有可能的键，所以非常适合在动态键的情况下使用，尤其是在不确定键类型时。

例如，当使用索引签名时，可以将键类型设置为 `PropertyKey`，以便允许任何有效的键类型：

```typescript
type Album = {
  [key: PropertyKey]: string;
};
```

### `object`

与 `string`、`number` 和 `boolean` 相似，`object` 也是 TypeScript 中的一个全局类型。

它表示的类型比你预期的更多。而不是仅表示像 `{}` 或 `new Object()` 这样的对象，`object` 表示任何非基本类型。这包括数组、函数和对象。

所以，像这样的函数：

```typescript
function acceptAllNonPrimitives(obj: object) {}
```

可以接受任何非原始值：

```typescript
acceptAllNonPrimitives({});
acceptAllNonPrimitives([]);
acceptAllNonPrimitives(() => {});
```

但错误在基本类型上：

```ts twoslash
// @errors: 2345
function acceptAllNonPrimitives(obj: object) {}

// ---cut---
acceptAllNonPrimitives(1);
acceptAllNonPrimitives("hello");
acceptAllNonPrimitives(true);
```

这表示 `object` 类型本身很少用。通常使用 `Record` 更为合适。例如，如果你想接受任何对象类型，可以使用 `Record<string, unknown>`。

### 练习

#### 练习 1 · 用索引签名描述动态键

这里有一个名为 `scores` 的对象，我们正在尝试为它赋值几个不同的属性：

```ts twoslash
// @errors: 2339
const scores = {};

scores.math = 95;
scores.english = 90;
scores.science = 85;
```

你的任务是给 `scores` 添加类型标注，以支持动态的主键。有三种方式：内联索引签名、类型、接口，或 `Record`。

<Exercise title="练习 1: 使用索引签名处理动态键" filePath="/src/020-objects/084-index-signatures.problem.ts"></Exercise>

#### 练习 2 · 默认属性与动态键

这里，我们想在我们的分数对象上呈现一些必需的键 - `math`、`english` 和 `science`。

但我们还想添加动态属性。在这种情况下，`athletics`、`french`和`spanish`：

```ts twoslash
// @errors: 2578 2339
interface Scores {}

// @ts-expect-error science should be provided
const scores: Scores = {
  math: 95,
  english: 90,
};

scores.athletics = 100;
scores.french = 75;
scores.spanish = 70;
```

分数的定义应出错，因为`science`缺失 - 但并非如此，因为我们对`Scores`的定义目前是一个空对象。

你的任务就是更新 `Scores` 接口，指定 `math`，`english`，和 `science` 的默认密钥，同时允许添加其他主题。一旦你正确更新了类型，红色的条线下面 `@ts-expect-error` 就会离开，因为 `science` 需要但缺少。查看是否可以使用 `interface extends` 来达到这个目的。

<Exercise title="练习 2: 动态键的默认属性" filePath="/src/020-objects/085-index-signatures-with-defined-keys.problem.ts"></Exercise>

#### 练习 3 · 用 Record 限制对象键

这里有一个名为 `configurations` 的对象，其类型为 `Configurations`，目前尚不明确。

该对象包含 `development`、`production` 和 `staging` 三个键，每个键分别对应诸如 `apiBaseUrl` 和 `timeout` 等配置细节。

还有 `notAllowed` 的键，被一个 `@ts-expect-error` 的注释所装饰。但目前在 TypeScript 中，这个情况并没有按照预期出错。

```ts twoslash
// @errors: 2578
type Environment = "development" | "production" | "staging";

type Configurations = unknown;

const configurations: Configurations = {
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
  // @ts-expect-error
  notAllowed: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
};
```

更新 `Configurations` 类型，使其仅允许 `Environment` 对象中的键在 `configurations` 对象上。一旦类型更新正确，`@ts-expect-error` 下方的红色波浪线将消失，因为 `notAllowed` 将被正确禁止。

<Exercise title="练习 3: 用记录类型限制对象键" filePath="/src/020-objects/087-record-type-with-union-as-keys.problem.ts"></Exercise>

#### 练习 4 · 支持动态键

考虑这个 `hasKey` 函数，它接受一个对象和一个键，然后在该对象上调用 `object.hasOwnProperty`：

```typescript
const hasKey = (obj: object, key: string) => {
  return obj.hasOwnProperty(key);
};
```

有多个测试用例针对这个函数：

第一个测试用例检查它在字符串键上的工作情况，这没有问题。正如预期的，`hasKey(obj, "foo")`会返回true，`hasKey(obj, "bar")`会返回false：

```typescript
it("Should work on string keys", () => {
  const obj = {
    foo: "bar",
  };

  expect(hasKey(obj, "foo")).toBe(true);
  expect(hasKey(obj, "bar")).toBe(false);
});
```

一个检查数值键的测试用例存在 issues，因为该函数预期的是字符串键。

```ts twoslash
// @errors: 2345

const hasKey = (obj: object, key: string) => {
  return obj.hasOwnProperty(key);
};

// ---cut---
const obj = {
  1: "bar",
};
```

因为对象也可以使用符号作为键，因此也需要进行相应的测试。当前在调用 `hasKey` 时对 `fooSymbol` 和 `barSymbol` 产生了类型错误。

```ts twoslash
// @lib: dom,es2023,dom.iterable
// @errors: 2345
const hasKey = (obj: object, key: string) => {
  return obj.hasOwnProperty(key);
};

// ---cut---
const fooSymbol = Symbol("foo");
const barSymbol = Symbol("bar");

const obj = {
  [fooSymbol]: "bar",
};
```

你的任务是更新 `hasKey` 函数，使所有这些测试都通过。试着尽可能简洁！

<Exercise title="练习 4: 动态键支持" filePath="/src/020-objects/086-property-key-type.problem.ts"></Exercise>

#### 解答 1 · 用索引签名描述动态键

这里有三种解决方案：

你可以使用内联索引签名：

```typescript
const scores: {
  [key: string]: number;
} = {};
```

或接口：

```typescript
interface Scores {
  [key: string]: number;
}
```

或类型：

```typescript
type Scores = {
  [key: string]: number;
};
```

最后，一个记录：

```typescript
const scores: Record<string, number> = {};
```

#### 解答 2 · 默认属性与动态键

这里是如何在 `Scores` 接口中添加一个索引签名，以支持动态键，同时支持所需的键：

```typescript
interface Scores {
  [subject: string]: number;
  math: number;
  english: number;
  science: number;
}
```

创建一个 `RequiredScores` 接口并扩展它，如下所示：

```typescript
interface RequiredScores {
  math: number;
  english: number;
  science: number;
}

interface Scores extends RequiredScores {
  [key: string]: number;
}
```

这两者功能上是等价的，只是你如果需要的话，可以访问 `RequiredScores` 接口。

#### 解答 3 · 限制对象键

##### 第一次使用 Record 时遇到的问题

我们知道，`Configurations` 对象的值为 `apiBaseUrl`，这是一个字符串，和 `timeout`，这是一个数字。

它可能会让人觉得用一个对象来设置键为字符串，值为包含 `apiBaseUrl` 和 `timeout` 属性的对象。

```typescript
type Configurations = Record<
  string,
  {
    apiBaseUrl: string;
    timeout: number;
  }
>;
```

然而，拥有 `string` 作为键仍然允许将 `notAllowed` 键添加到对象中。我们需要让键依赖于 `Environment` 类型。

##### 可行的写法

相反，我们可以将 `key` 指定为 `Environment`，在 Record 中。

```typescript
type Configurations = Record<
  Environment,
  {
    apiBaseUrl: string;
    timeout: number;
  }
>;
```

现在 TypeScript 当对象包含不在 `Environment` 中的键，比如 `notAllowed` 时，会抛出错误。

#### 解答 4 · 支持动态键

显然的答案是将 `key` 的类型改为 `string | number | symbol`：

```typescript
const hasKey = (obj: object, key: string | number | symbol) => {
  return obj.hasOwnProperty(key);
};
```

然而，有一个更为简洁的解决方案。

悬停上 `hasOwnProperty` 向我们显示类型定义：

```typescript
(method) Object.hasOwnProperty(v: PropertyKey): boolean
```

回想一下，`PropertyKey` 类型表示每一个可能的键值。这意味着我们可以用它作为键参数的类型：

```typescript
const hasKey = (obj: object, key: PropertyKey) => {
  return obj.hasOwnProperty(key);
};
```

美丽

## 用工具类型减少重复

当在 TypeScript 中处理对象类型时，你经常会遇到需要共享常见属性的情况，这会导致大量的重复代码。

我们已经看到如何使用 `interface extends` 来建模继承关系，但 TypeScript 还提供了直接操作对象类型的工具。借助其内置的实用类型，我们可以去除属性，使它们可选，以及其他操作。

### `Partial`

Partial 工具类型允许你从现有类型创建一个新的类型，但所有属性都是可选的。

考虑一个包含专辑详细信息的 Album 接口：

```typescript
interface Album {
  id: number;
  title: string;
  artist: string;
  releaseYear: number;
  genre: string;
}
```

当我们想更新一张专辑的信息时，可能并不立即拥有所有信息。例如，在发布前，很难决定该为这张专辑分配什么类型。

使用 `Partial` 工具类型，并传入 `Album`，我们可以创建一个允许我们更新任何子集的专辑属性类型的类型。

```typescript
type PartialAlbum = Partial<Album>;
```

现在我们有一个 `PartialAlbum` 类型，其中 `id`、`title`、`artist`、`releaseYear` 和 `genre` 都是可选的。

这意味着我们可以创建一个只接收专辑属性子集的函数：

```typescript
const updateAlbum = (album: PartialAlbum) => {
  // ...
};

updateAlbum({ title: "Geogaddi", artist: "Boards of Canada" });
```

### `Required`

在 `Partial` 的相反面是 `Required` 类型，它确保给定对象类型的所有属性都是必需的。

这个 `Album` 接口有 `releaseYear` 和 `genre` 属性，标记为可选：

```typescript
interface Album {
  title: string;
  artist: string;
  releaseYear?: number;
  genre?: string;
}
```

我们可以使用 `Required` 工具类型来创建一个新的 `RequiredAlbum` 类型：

```typescript
type RequiredAlbum = Required<Album>;
```

使用 `RequiredAlbum` 时，所有原始的 `Album` 属性都变为必需的，如果遗漏了其中任何一项，就会产生错误：

```typescript
const doubleCup: RequiredAlbum = {
  title: "Double Cup",
  artist: "DJ Rashad",
  releaseYear: 2013,
  genre: "Juke",
};
```

#### Required 与嵌套属性

需要注意的是，`Required` 和 `Partial` 只能在单一层次上工作。例如，如果 `Album` 的 `genre` 包含嵌套的属性，`Required<Album>` 会忽略这些子属性：

```ts twoslash
type Album = {
  title: string;
  artist: string;
  releaseYear?: number;
  genre?: {
    parentGenre?: string;
    subGenre?: string;
  };
};

type RequiredAlbum = Required<Album>;
//   ^?
```

如果你发现自己处于需要一个深度必需类型的情况，可以参考Sindre Sorhus所开发的type-fest库。

### `Pick`

使用 Pick 联合类型可以创建一个由现有对象中选取某些属性组成的新的对象类型。

例如，我们想创建一个只包含 `title` 和 `artist` 属性的新的类型，从 `Album` 类型中：

```typescript
type AlbumData = Pick<Album, "title" | "artist">;
```

这导致 `AlbumData` 只包含 `title` 和 `artist` 属性。

这在你想要有一个依赖于另一个对象形状的单个对象时非常有用。我们将在探索类型从其他类型推导出的章节中进一步探讨这一点。

### `Omit`

Omit 帮助类型有点像 Pick 的相反。它让你能够从一个现有类型中排除一组属性，创建一个新的类型。

例如，我们可以通过使用 Omit 来创建与使用 Pick 相同的 `AlbumData` 类型，但这次排除了 `id`、`releaseYear` 和 `genre` 这些属性：

```typescript
type AlbumData = Omit<Album, "id" | "releaseYear" | "genre">;
```

一个常见的用例是创建一个没有 `id` 的类型，用于情况 where `id` 未 yet 被分配：

```typescript
type AlbumData = Omit<Album, "id">;
```

这意味着随着 `Album` 获得更多的属性，这些属性也会流到 `AlbumData` 上。

表面上，使用 Omit 很简单，但需要注意一个细微的差别。

#### Omit 的约束比 Pick 更宽松

使用 Omit 时，你可以排除一个对象类型上不存在的属性。

例如，使用我们的 `Album` 类型创建一个 `AlbumWithoutProducer` 类型，不会导致错误，尽管 `producer` 不在 `Album` 上。

```typescript
type Album = {
  id: string;
  title: string;
  artist: string;
  releaseYear: number;
  genre: string;
};

type AlbumWithoutProducer = Omit<Album, "producer">;
```

如果我们尝试用 Pick 创建一个 `AlbumWithOnlyProducer` 类型，就会出错，因为 `producer` 在 `Album` 上并不存在。

```ts twoslash
// @errors: 2344
type Album = {
  id: string;
  title: string;
  artist: string;
  releaseYear: number;
  genre: string;
};

type AlbumWithoutProducer = Omit<Album, "producer">;

// ---cut---
type AlbumWithOnlyProducer = Pick<Album, "producer">;
```

为什么这两种实用类型行为不同？

TypeScript 团队最初执行 Omit 时，他们面临制作严格或松散的 Omit 版本的决定。 严格版本只允许省略有效密钥(`id`，`title`，`artist`，`releaseYear`，`genre`)，而松散版本则不会有这种约束。

当时，社区更倾向于实现一个较宽松的版本，因此他们选择了这个版本。由于 TypeScript 的全局类型是全局可用的，且不需要导入语句，因此较宽松的版本被视为更安全的选择，因为它更兼容，且更少可能引发意外错误。

虽然可以创建一个严格的 Omit 版本，但松散版本在大多数情况下就足够了。请留意，它可能在你意想不到的方式上出错。

我们将 later 在这本书中实现一个严格的 Omit。

欲了解奥米背后的决定，请参见 TypeScript 团队最初的 [讨论情况](https://github.com/microsoft/TypeScript/issues/30455) 和 [拉动请求](https://github.com/microsoft/TypeScript/pull/30552) 加 `Omit`，以及他们关于这个话题的 [最后说明](https://github.com/microsoft/TypeScript/issues/30825#issuecomment-523668235)。

### Omit 和 Pick 处理联合类型时的局限

使用联合类型时，`Omit` 和 `Pick` 有一些奇怪的行为。让我们通过例子来看看这意味着什么。

考虑一个场景，我们有三个 `Album`、`CollectorEdition` 和 `DigitalRelease` 的接口类型：

```typescript
type Album = {
  id: string;
  title: string;
  genre: string;
};

type CollectorEdition = {
  id: string;
  title: string;
  limitedEditionFeatures: string[];
};

type DigitalRelease = {
  id: string;
  title: string;
  digitalFormat: string;
};
```

这些类型共享两个共同的属性——`id`和`title`——但每个也都有独特的属性。`Album`类型包括`genre`，`CollectorEdition`包括`limitedEditionFeatures`，`DigitalRelease`有`digitalFormat`：

创建一个名为 `MusicProduct` 的类型，该类型是这三个类型之间的联合类型，现在我们想创建一个名为 `MusicProductWithoutId` 的类型，该类型镜像 `MusicProduct` 的结构，但排除 `id` 字段：

```typescript
type MusicProduct = Album | CollectorEdition | DigitalRelease;

type MusicProductWithoutId = Omit<MusicProduct, "id">;
```

你可能会假设 `MusicProductWithoutId` 是三种类型联合起来，去掉 `id` 字段。然而，我们得到的却是包含仅 `title` 的简化对象类型——其他在所有类型中都存在的属性都去掉了 `id`。

```typescript
// Expected:
type MusicProductWithoutId =
  | Omit<Album, "id">
  | Omit<CollectorEdition, "id">
  | Omit<DigitalRelease, "id">;

// Actual:
type MusicProductWithoutId = {
  title: string;
};
```

这尤其令人烦恼，因为 `Partial` 和 `Required` 与联合类型正常工作：

```typescript
type PartialMusicProduct = Partial<MusicProduct>;

// Hovering over PartialMusicProduct shows:
type PartialMusicProduct =
  | Partial<Album>
  | Partial<CollectorEdition>
  | Partial<DigitalRelease>;
```

> 代码注释译文　悬停超过 Perparticulation Production 显示：

这源于 `Omit` 如何处理联合类型。而不是逐个遍历每个联合成员，它将它们合并成一个它能理解的单个结构。

这种技术上的原因在于 `Omit` 和 `Pick` 并不是可赋值的。这意味着当你用它们与联合类型结合时，它们不会分别作用于每个联合成员。

#### `DistributiveOmit` 与 `DistributivePick` 类型

为了解决这个问题，我们可以创建 `DistributiveOmit` 类型。  它的定义与 Omit 相似，但针对每个联合类型成员单独操作。 注意类型定义中包含 `PropertyKey`，以允许任何有效的密钥类型：

```typescript
type DistributiveOmit<T, K extends PropertyKey> = T extends any
  ? Omit<T, K>
  : never;
```

当我们对我们的 `MusicProduct` 类型应用 `DistributiveOmit` 时，我们得到了预期的结果：`Album`、`CollectorEdition` 和 `DigitalRelease` 的联合类型，其中 `id` 字段被省略：

```typescript
type MusicProductWithoutId = DistributiveOmit<MusicProduct, "id">;

// Hovering over MusicProductWithoutId shows:
type MusicProductWithoutId =
  | Omit<Album, "id">
  | Omit<CollectorEdition, "id">
  | Omit<DigitalRelease, "id">;
```

> 代码注释译文　悬停翻转 MusicProduct WithoutId 显示：

结构上，这与以下相同：

```typescript
type MusicProductWithoutId =
  | {
      title: string;
      genre: string;
    }
  | {
      title: string;
      limitedEditionFeatures: string[];
    }
  | {
      title: string;
      digitalFormat: string;
    };
```

在需要使用 Omit 与联合类型时，使用分发版本会得到更可预测的结果。

为完整性，`DistributivePick` 类型可以这样定义：

```typescript
type DistributivePick<T, K extends PropertyKey> = T extends any
  ? Pick<T, K>
  : never;
```

### 练习

#### 练习 1 · 要求对象具有特定属性

在本练习中，我们有一个 `fetchUser` 函数，它使用 `fetch` 来访问名为 `APIUser` 的端点，并返回一个 `Promise<User>`：

```ts twoslash
// @errors: 2344
import { Expect, Equal } from "@total-typescript/helpers";

// ---cut---
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const fetchUser = async (): Promise<User> => {
  const response = await fetch("/api/user");
  const user = await response.json();
  return user;
};

const example = async () => {
  const user = await fetchUser();

  type test = Expect<Equal<typeof user, { name: string; email: string }>>;
};
```

由于我们处在异步函数中，我们想要使用一个 `Promise`，但这个 `User` 类型存在一个问题。

在调用 `fetchUser` 的 `example` 函数中，我们只期望接收 `name` 和 `email` 字段。这些字段只是 `User` 接口中的一部分。

你的任务是更新类型，使得 `fetchUser` 只返回 `name` 和 `email` 字段。

你可以使用我们所看到的辅助类型来完成这一点，但为了额外的练习，尝试仅使用接口。

<Exercise title="练习1：期望特定属性" filePath="/src/020-objects/089-pick-type-helper.problem.ts"></Exercise>

#### 练习 2 · 更新产品

这里有一个名为 `updateProduct` 的函数，它接受两个参数：一个 `id`，以及从 `Product` 类型中导出的 `productInfo` 对象，排除了 `id` 字段。

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const updateProduct = (id: number, productInfo: Product) => {
  // Do something with the productInfo
};
```

> 代码注释译文　做一些与 productInfo 有关的事情

这里的关键是，在产品更新时，我们可能不想同时修改所有属性。因此，并不是所有的属性都需要传入函数中。

这意味着我们有几种不同的测试场景。例如，仅更新名称、仅更新价格，或仅更新描述。也测试了更新名称和价格，或名称和描述的组合。

```ts twoslash
// @errors: 2345
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const updateProduct = (id: number, productInfo: Product) => {
  // Do something with the productInfo
};

// ---cut---
updateProduct(1, {
  name: "Book",
});

updateProduct(1, {
  price: 12.99,
});
```

> 代码注释译文　做一些与 productInfo 有关的事情

你的挑战就是修改 `productInfo` 参数以反映这些要求。  `id` 应该仍然缺席 `productInfo`，但我们也希望 `productInfo` 中所有其他的属性都是可选的。

<Exercise title="练习 2: 更新产品" filePath="/src/020-objects/091-omit-type-helper.problem.ts"></Exercise>

#### 解答 1 · 要求对象具有特定属性

这里有多种方法可以解决这个问题。这里是一些例子：

##### 使用 Pick

使用 Pick 工具类型，我们可以创建一个只包含 `User` 接口中的 `name` 和 `email` 属性的新类型：

```typescript
type PickedUser = Pick<User, "name" | "email">;
```

然后 `fetchUser` 函数可以更新以返回 `PickedUser` 的 `Promise`：

```typescript
const fetchUser = async (): Promise<PickedUser> => {
  ...
```

##### 使用 Omit

Omit 工具类型也可以用来创建一个排除 `id` 和 `role` 属性的 `User` 接口的新类型：

```typescript
type OmittedUser = Omit<User, "id" | "role">;
```

然后，`fetchUser` 函数可以更新为返回 `OmittedUser` 的 `Promise`：

```typescript
const fetchUser = async (): Promise<OmittedUser> => {
  ...
```

##### 扩展接口

我们可以在 `NameAndEmail` 接口中包含 `name` 和 `email` 属性，同时更新 `User` 接口，将其改为扩展这些属性：

```typescript
interface NameAndEmail {
  name: string;
  email: string;
}

interface User extends NameAndEmail {
  id: string;
  role: string;
}
```

然后，`fetchUser` 函数可以返回一个 `Promise` of `NameAndEmail`：

```typescript
const fetchUser = async (): Promise<NameAndEmail> => {
  // ...
};
```

`Omit` 表示对象随着源对象一起增长。`Pick` 和 `interface extends` 表示对象保持原大小。因此，根据需求，可以选择最佳方案。

#### 解答 2 · 更新产品

使用 `Omit` 和 `Partial` 的_combination_，将使我们能够创建类型，将 `id` 字段从 `Product` 中排除，并使其他属性全部可选。

在这种情况下，将 `Omit<Product, "id">` 包在 `Partial` 中将删除 `id`，同时使所有其余属性变为可选的：

```typescript
const updateProduct = (
  id: number,
  productInfo: Partial<Omit<Product, "id">>,
) => {
  // Do something with the productInfo
};
```

> 代码注释译文　做一些与 productInfo 有关的事情
