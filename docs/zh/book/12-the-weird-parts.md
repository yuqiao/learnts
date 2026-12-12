# 第 12 章　容易误判的行为

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](11-annotations-and-assertions.md) · [下一章](13-modules-scripts-declaration-files.md) · [英文原文](../../original/book/12-the-weird-parts.md) · [译文目录](../README.md)

前面已经介绍了 TypeScript 的大部分常用特性。本章将进一步探讨一些容易让人意外的行为，借此深入理解类型系统。

## 逐渐演化的 any 类型

虽然我们大多数时间想要我们的类型保持静止，但有可能创建变量，可以像 JavaScript 那样动态改变他们的类型。 可以通过一种称为"进化 `any`"的技术来完成这项工作，这种技术利用了变量在未指定类型时如何被宣告和推断。

首先，使用 `let` 声明变量而不指定类型，TypeScript 将其推断为 `any`：

```ts twoslash
let myVar;
//  ^?
```

现在，`myVar` 变量将获得赋值后推断出的类型。

例如，我们可以给它赋一个数字，然后调用如 `toExponential()` 的方法。之后，我们可能将其改为字符串，并将其转换为全大写：

```tsx
myVar = 659457206512;

console.log(myVar.toExponential()); // logs "6.59457206512e+11"

myVar = "mf doom";

console.log(myVar.toUpperCase()); // logs "MF DOOM"
```

> 代码注释译文　日志“ 6.59457206512e+11” ｜ 日志 " MF DOOM "

这类似于一种高级的类型收窄，其中变量的类型根据赋值的值而进行收窄。

### 逐步演化的 `any` 数组

这种使用进化的 `any` 的技术也与数组配合。  当声明一个没有特定的类型的数组时，可以将各种元素的类型推向它：

```ts twoslash
const evolvingArray = [];

evolvingArray.push("abc");

const elem = evolvingArray[0];
//    ^?

evolvingArray.push(123);

const elem2 = evolvingArray[1];
//    ^?
```

即使没有指定类型，TypeScript 也极其聪明地察觉到你的操作以及你所推动的行为，从而对 `any` 类型进行收窄。

## 多余属性检查

TypeScript 中一个令人困惑的地方是如何处理对象中的剩余属性。在许多情况下，TypeScript 不会显示你可能期望在处理对象时出现的错误。

让我们创建一个包含 `title` 和 `releaseYear` 属性的 `Album` 接口：

```tsx
interface Album {
  title: string;
  releaseYear: number;
}
```

这里我们创建一个无类型的 `rubberSoul` 对象，包含一个多余的 `label` 属性：

```tsx
const rubberSoul = {
  title: "Rubber Soul",
  releaseYear: 1965,
  label: "Parlophone",
};
```

现在，如果我们创建一个名为 `processAlbum` 的函数，接受一个 `Album` 类型的参数并进行日志记录，我们就可以顺利地传递 `rubberSoul` 对象：

```tsx
const processAlbum = (album: Album) => console.log(album);

processAlbum(rubberSoul); // No error!
```

> 代码注释译文　没有错误！

这似乎很奇怪！我们期望 TypeScript 对于多余的 `label` 属性会报错，但并没有。

更奇怪的是，当我们在代码中直接传递对象时，会得到一个错误：

```ts twoslash
// @errors: 2353
type Album = {
  title: string;
  releaseYear: number;
};
const processAlbum = (album: Album) => console.log(album);

// ---cut---
processAlbum({
  title: "Rubber Soul",
  releaseYear: 1965,
  label: "Parlophone",
});
```

为什么行为不同？

### 变量与多余属性检查

在第一个例子中，我们将专辑赋值给一个变量，然后将该变量传递给我们的函数。在这种情况下，TypeScript 不会检查多余的属性。

原因在于，我们可能在其他需要多余属性的地方使用该变量。TypeScript 不想妨碍这一点。

但当我们内联这个对象时，TypeScript 知道我们不会在其他地方使用它，所以会检查多余的属性。

这会让你认为 TypeScript 关注于多余的属性 - 但其实并不如此。它只在某些情况下才会检查它们。

这种行为在你误拼可选参数的名称时会令人沮丧。例如，你误将 `timeout` 拼成 `timeOut`：

```typescript
const myFetch = (options: { url: string; timeout?: number }) => {
  // Implementation
};

const options = {
  url: "/",
  timeOut: 1000,
};

myFetch(options); // No error!
```

> 代码注释译文　没有错误！

在这种情况下，TypeScript 不会显示错误，你也不会得到你期望的运行时行为。唯一的方式来溯源错误就是为 `options` 对象提供一个类型标注。

```ts twoslash
// @errors: 2561
const options: { timeout?: number } = {
  timeOut: 1000,
};
```

现在，我们比较一个内联对象与一个类型，TypeScript 将会检查是否有多余属性。

### 比较函数时的多余属性检查

另一种情况是，当比较函数时，TypeScript 也不会检查多余的属性。

让我们想象我们有一个名为 `remapAlbums` 的函数，它本身接受一个函数：

```tsx
const remapAlbums = (albums: Album[], remap: (album: Album) => Album) => {
  return albums.map(remap);
};
```

这个函数接受一个 `Album` 数组以及一个用于重映射每个 `Album` 的函数。这可以用来改变数组中每个 `Album` 的属性。

我们可以这样调用，以将每张专辑的 `releaseYear` 增加一年：

```tsx
const newAlbums = remapAlbums(albums, (album) => ({
  ...album,
  releaseYear: album.releaseYear + 1,
}));
```

但事实上，我们可以在函数返回类型中传递额外的属性，而 TypeScript 也不会发出警告：

```tsx
const newAlbums = remapAlbums(albums, (album) => ({
  ...album,
  releaseYear: album.releaseYear + 1,
  strangeProperty: "This is strange",
}));
```

现在，我们的 `newAlbums` 数组将每个 `Album` 对象上有一个超额的 `strangeProperty` 属性，TypeScript 甚至不知道。 其认为函数的返回类型是 `Album[]`，但实际上却是 `(Album & { strangeProperty: string })[]`。

我们这样就能得到这个“工作”方式，就是给我们的内联函数添加一个返回类型标注：

```ts twoslash
// @errors: 2353
type Album = {
  title: string;
  releaseYear: number;
};

const remapAlbums = (albums: Album[], remap: (album: Album) => Album) => {
  return albums.map(remap);
};

const albums: Album[] = [
  { title: "Rubber Soul", releaseYear: 1965 },
  { title: "Revolver", releaseYear: 1966 },
  { title: "Sgt. Pepper's Lonely Hearts Club Band", releaseYear: 1967 },
];

// ---cut---
const newAlbums = remapAlbums(
  albums,
  (album): Album => ({
    ...album,
    releaseYear: album.releaseYear + 1,
    strangeProperty: "This is strange",
  }),
);
```

这将导致 TypeScript 对于多余的 `strangeProperty` 属性显示错误。

这之所以有效，是因为在这种情况下，我们直接将返回的内联对象与类型进行比较。在这种情况下，TypeScript 会检查是否有多余的属性。

没有返回类型标注，TypeScript 就会比较两个函数，它并不介意一个函数返回太多属性。

### 开放对象类型与封闭对象类型

TypeScript 默认将所有对象视为_开放_的。在任何时候，都可能在对象上存在其他属性。

其他语言，如 Flow，默认将对象视为_封闭_的。Flow 是 Meta 公司内部的类型系统，默认要求对象为精确（其术语为 'closed'）。

```js
function method(obj: { foo: string }) {
  /* ... */
}

method({ foo: "test", bar: 42 }); // Error!
```

你可以用 `...` 语法在 Flow 中选择性地打开（或不精确）的对象：

```js
function method(obj: { foo: string, ... }) {
  /* ... */
}

method({ foo: "test", bar: 42 }); // No more error!
```

> 代码注释译文　别再犯错误了！

但 Flow 建议默认使用闭包对象。他们认为，尤其是在使用展开运算符时，最好采取谨慎的态度。

### TypeScript 为什么将对象视为开放的？

开放对象更紧密地反映了 JavaScript 实际的工作方式。任何用于 JavaScript 的类型系统——这是一个非常动态的语言——都必须相对谨慎地考虑它“安全”程度。

所以，TypeScript 将对象默认视为开放类型的决定，反映了它试图类型化的语言特性。这也更贴近其他语言中对象的行为方式。

问题在于，多余的属性警告常常让你认为 TypeScript 使用的是封闭对象。

但其实，多余的属性警告更像是一个礼貌。它只在对象无法 elsewhere 修改的时候使用。

## 对象键的宽松类型

TypeScript 具有开放对象类型的一个后果是，遍历对象的键可能会令人沮丧。

在 JavaScript 中，使用 `Object.keys` 与一个对象一起调用，将返回一个字符串数组，表示该对象的键。

```ts twoslash
const yetiSeason = {
  title: "Yeti Season",
  artist: "El Michels Affair",
  releaseYear: 2021,
};

const keys = Object.keys(yetiSeason);
//    ^?
```

理论上，你可以使用这些键来访问对象的值：

```ts twoslash
// @errors: 7053
const yetiSeason = {
  title: "Yeti Season",
  artist: "El Michels Affair",
  releaseYear: 2021,
};

const keys = Object.keys(yetiSeason);
// ---cut---
keys.forEach((key) => {
  console.log(yetiSeason[key]); // Red squiggly line under key
});
```

> 代码注释译文　键下红色的斜线

但我们在使用时遇到了错误。TypeScript 指出我们不能用 `string` 来访问 `yetiSeason` 的属性。

只有在 `key` 被类型为 `'title' | 'artist' | 'releaseYear'` 时，这种情况才能成立。换句话说，它就是 `keyof typeof yetiSeason`。但实际情况是，它被类型为 `string`。

原因又回到 `Object.keys` —— 它返回 `string[]`，而不是 `(keyof typeof obj)[]`。

```ts twoslash
// @errors: 2304
const keys = Object.keys(yetiSeason);
//     ^?
```

顺便说一句，`for ... in` 循环中也会出现同样的行为：

```ts twoslash
// @errors: 7053
const yetiSeason = {
  title: "Yeti Season",
  artist: "El Michels Affair",
  releaseYear: 2021,
};

const keys = Object.keys(yetiSeason);

// ---cut---
for (const key in yetiSeason) {
  console.log(yetiSeason[key]);
}
```

这是 TypeScript 开放对象类型的一个后果。TypeScript 无法在编译时知道一个对象的确切键，因此它必须假设每个对象都有未指定的键。为了确保安全，当你枚举一个对象的键时，应该将它们都视为`string`类型。

我们将来看一下下面练习中如何处理这个问题。

## 空对象类型

另一种开放对象类型的后果是，空对象类型 `{}` 不像你可能预期的那样行为。

为了设下舞台，让我们重新回顾类型可赋值图表：

![类型可赋值关系图](../../original/book/images/150-empty-object-type.solution.1_htrfmv.png)

图表顶部是`unknown`类型，可以接受所有其他类型。图表底部是`never`类型，其他类型无法被赋值，但`never`类型本身可以被赋值给任何其他类型。

在 `never` 和 `unknown` 之间是一个类型宇宙。空对象类型 `{}` 在这个宇宙中拥有独特的位置。而不是代表一个空对象，它实际上代表的是“不是 `null` 或 `undefined` 的任何类型”。

这表示它可以接受多种其他类型：字符串、数字、布尔值、函数、符号，以及包含属性的对象。

以下所有赋值方式都是有效的：

```typescript
const coverArtist: {} = "Guy-Manuel De Homem-Christo";
const upcCode: {} = 724384260910;

const submit = (homework: {}) => console.log(homework);
submit("Oh Yeah");
```

然而，尝试使用 `null` 或 `undefined` 调用 `submit` 会引发 TypeScript 错误：

```ts twoslash
// @errors: 2345
const submit = (homework: {}) => console.log(homework);
// ---cut---
submit(null);
```

这可能会让人感觉有点奇怪。但当你记住 TypeScript 的对象是 _开放_ 的时候，就会明白其中的道理。想象我们的成功函数实际上传了一个包含 `message` 的对象。TypeScript 如果我们传递了额外的属性，它也会感到满意。

```tsx
const success = (response: { message: string }) =>
  console.log(response.message);

const messageWithExtra = { message: "Success!", extra: "This is extra" };

success(messageWithExtra); // No Error!
```

> 代码注释译文　没有错误！

一个空对象实际上是“最开放”的对象。在 JavaScript 中，字符串、数字、布尔值都可以视为对象。它们都具有属性和方法。因此，TypeScript 很高兴地将它们赋值给一个空对象类型。

JavaScript 中只有 `null` 和 `undefined` 没有属性。尝试在这些值上访问属性将导致运行时错误。因此，它们不被视为 TypeScript 中的对象。

当你考虑到这一点时，空对象类型 `{}` 是一个相当优雅的解决方案，用于表示不是 `null` 或 `undefined` 的任何事物。

## 类型空间和值空间

对于大部分情况，TypeScript 可以分为两个语法区域：类型世界和值世界。这两个世界可以并存于同一行代码中：

```tsx
const myNumber: number = 42;
//    ^^^^^^^^  ^^^^^^   ^^
//    value     type     value
```

> 代码注释译文　值类型值

这可能会让人感到困惑，尤其是因为 TypeScript 在两个世界中都倾向于重复使用相同的关键词：

```tsx
if (typeof key === "string" && (key as keyof typeof obj)) {
  //^^^^^^^^^^^^^^^^^^^^^^          ^^^^^^^^^^^^^^^^^^^
  //value                           type
}
```

但 TypeScript 对这一边界处理非常严格。例如，你不能在值世界中使用类型：

```ts twoslash
// @errors: 2693
const processAlbum = (album: Album) => console.log(album);
// ---cut---
type Album = {
  title: string;
  artist: string;
};

processAlbum(Album);
```

如你所见，`Album` 并不存在于值世界中，因此当我们在使用它作为一种类型时，TypeScript 会显示错误。

另一个常见的例子是尝试直接将一个值传递给类型：

```ts twoslash
// @errors: 2749
const processAlbum = (album: Album) => console.log(album);

// ---cut---
type Album = ReturnType<processAlbum>;
```

在这种情况下，TypeScript 建议使用 `typeof processAlbum` 而不是 `processAlbum` 来修复错误。

这些边界非常明确，除了在某些情况下外。一些实体可以同时存在于类型世界和值世界。

### 类

考虑这个使用构造函数声明属性的 `Song` 类：

```tsx
class Song {
  title: string;
  artist: string;

  constructor(title: string, artist: string) {
    this.title = title;
    this.artist = artist;
  }
}
```

我们可以将 `Song` 类作为类型，例如用于函数参数的类型：

```tsx
const playSong = (song: Song) =>
  console.log(`Playing ${song.title} by ${song.artist}`);
```

这种类型指的是`Song`类的一个实例，而不是这个类本身：

```ts twoslash
// @errors: 2345
class Song {
  title: string;
  artist: string;

  constructor(title: string, artist: string) {
    this.title = title;
    this.artist = artist;
  }
}

const playSong = (song: Song) =>
  console.log(`Playing ${song.title} by ${song.artist}`);

// ---cut---
const song1 = new Song("Song 1", "Artist 1");

playSong(song1);

playSong(Song);
```

在这种情况，当我们尝试将 `Song` 类本身传递给 `playSong` 函数时，TypeScript 会报错。这是因为 `Song` 是一个类，而不是该类的实例。

所以，类存在于类型世界和值世界中，当用作类型时，代表一个类的实例。

### 枚举

枚举类型也可以在不同世界之间进行联合。

考虑这个 `AlbumStatus` 枚举，以及一个确定是否可用折扣的函数：

```tsx
enum AlbumStatus {
  NewRelease = 0,
  OnSale = 1,
  StaffPick = 2,
  Clearance = 3,
}

function logAlbumStatus(status: AlbumStatus) {
  if (status === AlbumStatus.NewRelease) {
    console.log("No discount available.");
  } else {
    console.log("Discounted price available.");
  }
}
```

你可以用 `typeof AlbumStatus` 来引用枚举类型本身的整个结构：

```typescript
function logAlbumStatus(status: typeof AlbumStatus) {
  // ...implementation
}
```

但然后你需要传入一个匹配枚举的结构到函数中：

```typescript
logAlbumStatus({
  NewRelease: 0,
  OnSale: 1,
  StaffPick: 2,
  Clearance: 3,
});
```

当用作类型时，枚举类型指的是枚举成员，而不是整个枚举本身。

### `this` 关键字

该 `this` 关键字也可以在类型和值的世界之间进行交叉。

为了说明，我们将使用这个 `Song` 类，其实现与我们之前看到的略有不同：

```typescript
class Song {
  playCount: number;

  constructor(title: string) {
    this.playCount = 0;
  }

  play(): this {
    this.playCount += 1;
    return this;
  }
}
```

在`play`方法内部，`this.playCount`使用`this`作为值来访问`this.playCount`属性，但也作为类型，来类型方法返回值。

当 `play` 方法返回 `this` 时，在类型世界中意味着该方法返回当前类的实例。

这表示我们可以创建一个新的 `Song` 实例，并且链多个对 `play` 方法的调用：

```tsx
const earworm = new Song("Mambo No. 5", "Lou Bega").play().play().play();
```

`this` 是 `this` 和 `typeof this` 是同一种事物的罕见案例。  我们可以用 `typeof this` 来取代 `this` 返回类型，代码仍然会同样工作：

```typescript
class Song {
  // ...implementation

  play(): typeof this {
    this.playCount += 1;
    return this;
  }
}
```

两者都指向当前实例的类。

### 给类型和值取相同的名字

最后，可以将类型和值命名为相同的名字。这在你想将类型用作值或值用作类型时很有用。

考虑这个被创建为常量的 `Track` 对象，注意大写的 "T"：

```tsx
export const Track = {
  play: (title: string) => {
    console.log(`Playing: ${title}`);
  },
  pause: () => {
    console.log("Song paused");
  },
  stop: () => {
    console.log("Song stopped");
  },
};
```

接下来，我们创建一个名为 `Track` 的类型，它与 `Track` 常量一致：

```tsx
export type Track = typeof Track;
```

我们现在有两个实体被导出，名称相同：一个是一个值，另一个是一个类型。这使得 `Track` 能够在以后使用时充当两者。

假装我们处于不同的文件，我们可以导入 `Track`，并在只播放 "Mambo No. 5" 的函数中使用它：

```tsx
import { Track } from "./other-file";

const mamboNumberFivePlayer = (track: Track) => {
  track.play("Mambo No. 5");
};

mamboNumberFivePlayer(Track);
```

这里，我们将 `Track` 作为 `track` 参数的类型，也作为 `mamboNumberFivePlayer` 函数的值。

在`Track`上悬停，我们看到它既是类型，也是值：

```tsx
// hovering over { Track } shows:

(alias) type Track = {
  play: (title: string) => void;
  pause: () => void;
  stop: () => void;
}

(alias) const Track = {
  play: (title: string) => void;
  pause: () => void;
  stop: () => void;
}
```

> 代码注释译文　悬停超过 { track } 显示：

如我们所见，TypeScript 将 `Track` 适配为类型和值。这意味着它在两者中都可用。

一个简单的例子就是断言 `Track as Track`：

```tsx
console.log(Track as Track);
//          ^^^^^    ^^^^^
//          value    type
```

> 代码注释译文　值类型

TypeScript 可以无缝切换两者，这在你想重复使用类型作为值，或值作为类型时非常有用。

这款双用途的功能非常有用，尤其是在你有类似类型需要在代码中其他地方重复使用的时候。

## 函数中的 this

我们已经看到在类中使用 `this` 来引用当前类的实例。但 `this` 也可以在函数和对象中使用。

### `function` 中的 `this`

这里有一个表示专辑的对象，包括一个用 `function` 关键字写的 `sellAlbum` 函数：

```tsx
const solidAir = {
  title: "Solid Air",
  artist: "John Martyn",
  sales: 40000,
  price: 12.99,
  sellAlbum: function () {
    this.sales++;
    console.log(`${this.title} has sold ${this.sales} copies.`);
  },
};
```

注意，在`sellAlbum`函数内部，`this`用于访问`album`对象的`sales`和`title`属性。

当我们调用 `sellAlbum` 函数时，它将递增 `sales` 属性并记录预期的消息：

```tsx
album.sellAlbum(); // logs "Solid Air has sold 40001 copies."
```

> 代码注释译文　木头"索利德航空已经售出 40001 份"。

这之所以有效，是因为在使用 `function` 关键字声明函数时，`this` 会始终指向该函数所属的对象。即使函数的实现写在对象之外，当函数被调用时，`this` 仍会指向该对象。

```tsx
function sellAlbum() {
  this.sales++;
  console.log(`${this.title} has sold ${this.sales} copies.`);
}

const album = {
  title: "Solid Air",
  artist: "John Martyn",
  sales: 40000,
  price: 12.99,
  sellAlbum,
};
```

`sellAlbum` 函数的作品虽然有，但目前 `this.title` 和 `this.sales` 属性的键盘是作为任意的。  因此我们需要找到一些方法到类型 `this` 在我们的函数：

幸运的是，我们可以将 `this` 作为参数在函数签名中进行类型化：

```tsx
function sellAlbum(this: { title: string; sales: number }) {
  this.sales++;
  console.log(`${this.title} has sold ${this.sales} copies.`);
}
```

注意、`this` 不需要在调用函数时传递，它只是指代函数所属的对象。

现在，我们可以将 `sellAlbum` 函数传入 `album` 对象：

```tsx
const album = {
  sellAlbum,
};
```

类型检查在这里工作得有点奇怪——它不是立即检查 `this`，而是当函数被调用时才检查。

```ts twoslash
// @errors: 2684
function sellAlbum(this: { title: string; sales: number }) {
  this.sales++;
  console.log(`${this.title} has sold ${this.sales} copies.`);
}

const album = {
  sellAlbum,
};

// ---cut---
album.sellAlbum();
```

我们可以通过给 `album` 对象添加 `title` 和 `sales` 属性来解决这个问题：

```tsx
const album = {
  title: "Solid Air",
  sales: 40000,
  sellAlbum,
};
```

现在当我们调用 `sellAlbum` 函数时，TypeScript 将知道 `this` 指向一个具有 `title` 属性为 `string` 和 `sales` 属性为 `number` 的对象。

### 箭头函数

箭头函数， unlike， `function` 关键字函数，不能被注释为 `this` 参数：

```ts twoslash
// @errors: 2730
const sellAlbum = (this: { title: string; sales: number }) => {
  // implementation
};
```

这是因为箭头函数无法从调用时的上下文继承 `this`，而是从它们被定义时的上下文继承 `this`。这意味着它们在类中定义时才能访问 `this`。

## 函数类型的可赋值性

让我们深入探讨 TypeScript 中函数是如何比较的。

### 函数参数比较

当检查一个函数是否可赋值给另一个函数时，并不一定要实现所有函数参数。这可能会让人感到有点惊讶。

想象我们正在构建一个 `handlePlayer` 函数。这个函数监听着一个音乐播放器，并在某些事件发生时调用一个用户自定义的回调。它应该能够接受一个具有单个参数 `filename` 的回调。

```typescript
handlePlayer((filename: string) => console.log(`Playing ${filename}`));
```

它还应处理一个带有 `filename` 和 `volume` 的回调。

```tsx
handlePlayer((filename: string, volume: number) =>
  console.log(`Playing ${filename} at volume ${volume}`),
);
```

最后，它应该能处理一个带有 `filename`、`volume` 和 `bassBoost` 的回调。

```tsx
handlePlayer((filename: string, volume: number, bassBoost: boolean) => {
  console.log(`Playing ${filename} at volume ${volume} with bass boost on!`);
});
```

这可能会让人觉得将 `CallbackType` 定义为三个不同函数类型的联合类型。

```tsx
type CallbackType =
  | ((filename: string) => void)
  | ((filename: string, volume: number) => void)
  | ((filename: string, volume: number, bassBoost: boolean) => void);

const handlePlayer = (callback: CallbackType) => {
  // implementation
};
```

然而，当调用 `handlePlayer` 时，同时传入单参数和双参数的回调函数，将导致隐式的 `any` 错误。

```ts twoslash
// @errors: 7006
type CallbackType =
  | ((filename: string) => void)
  | ((filename: string, volume: number) => void)
  | ((filename: string, volume: number, bassBoost: boolean) => void);

const handlePlayer = (callback: CallbackType) => {
  // implementation
};
// ---cut---
handlePlayer((filename) => console.log(`Playing ${filename}`));

handlePlayer((filename, volume) =>
  console.log(`Playing ${filename} at volume ${volume}`),
);

handlePlayer((filename, volume, bassBoost) => {
  console.log(`Playing ${filename} at volume ${volume} with bass boost on!`);
}); // no errors
```

> 代码注释译文　无错误

这组函数的联合显然不起作用。有更简单的解决办法。

你实际上可以删除联合类型中的前两个成员，只保留包含所有三个参数的成员：

```tsx
type CallbackType = (
  filename: string,
  volume: number,
  bassBoost: boolean,
) => void;
```

一旦做出这个更改，其他两个回调版本的隐式 `any` 错误将消失。

```typescript
handlePlayer((filename) => console.log(`Playing ${filename}`)); // No error

handlePlayer((filename, volume) =>
  console.log(`Playing ${filename} at volume ${volume}`),
); // No error
```

> 代码注释译文　无错误

这一开始听起来有点奇怪——这些函数肯定不够完整吧？

让我们分解一下。`handlePlayer` 接受的回调函数将传入三个参数。如果回调只接受一个或两个参数，这也没关系！不会因为回调忽略参数而引发运行时错误。

如果回调接受的参数比实际传入的多，TypeScript 会显示一个错误：

```ts twoslash
// @errors: 2345 7006
type CallbackType = (
  filename: string,
  volume: number,
  bassBoost: boolean,
) => void;

const handlePlayer = (callback: CallbackType) => {
  // implementation
};

// ---cut---
handlePlayer((filename, volume, bassBoost, extra) => {
  console.log(`Playing ${filename} at volume ${volume} with bass boost on!`);
});
```

由于 `extra` 永远不会被传递到回调中，TypeScript 显示了一个错误。

但再次说明，实现比预期更少的参数也是可以接受的。下面我们可以通过对数组调用 `map` 方法来进一步说明这一概念。

```tsx
["macarena.mp3", "scatman.wma", "cotton-eye-joe.ogg"].map((file) =>
  file.toUpperCase(),
);
```

`.map` 总是被调用三个参数：当前元素、索引和完整的数组。但我们并不一定要使用所有参数。在这个情况下，我们只关心 `file` 参数。

所以，只要一个函数可以接收一定数量的参数，并不意味着在实现时就必须使用所有的参数。

### 函数联合类型

当创建函数的联合类型时，TypeScript 将会做一些可能令人意外的事情。它会创建参数的交集。

考虑这个 `formatterFunctions` 对象：

```tsx
const formatterFunctions = {
  title: (album: { title: string }) => `Title: ${album.title}`,
  artist: (album: { artist: string }) => `Artist: ${album.artist}`,
  releaseYear: (album: { releaseYear: number }) =>
    `Release Year: ${album.releaseYear}`,
};
```

每个 `formatterFunctions` 对象中的函数都接受一个具有特定属性的 `album` 对象，并返回一个字符串。

现在，让我们创建一个名为 `getAlbumInfo` 的函数，该函数接受一个 `album` 对象和一个 `key`，用于调用 `formatterFunctions` 对象中相应的函数：

```tsx
const getAlbumInfo = (album: any, key: keyof typeof formatterFunctions) => {
  const functionToCall = formatterFunctions[key];

  return functionToCall(album);
};
```

我们暂时将 `album` 注释为 `any`，但让我们花点时间想想，它应该用什么注释呢？

我们可以通过悬停在 `functionToCall` 上来获取线索：

```tsx
// hovering over functionToCall shows:
const functionToCall:
  | ((album: { title: string }) => string)
  | ((album: { artist: string }) => string)
  | ((album: { releaseYear: number }) => string);
```

> 代码注释译文　悬停显示于 functionToCall：

`functionToCall` 被推断为 `formatterFunctions` 对象中三个不同函数的联合类型。

显然，这意味着我们应该用`album`对象的三种不同类型进行联合类型，对吗？

```ts twoslash
// @errors: 2345
const formatterFunctions = {
  title: (album: { title: string }) => `Title: ${album.title}`,
  artist: (album: { artist: string }) => `Artist: ${album.artist}`,
  releaseYear: (album: { releaseYear: number }) =>
    `Release Year: ${album.releaseYear}`,
};
// ---cut---
const getAlbumInfo = (
  album: { title: string } | { artist: string } | { releaseYear: number },
  key: keyof typeof formatterFunctions,
) => {
  const functionToCall = formatterFunctions[key];

  return functionToCall(album);
};
```

我们可以从错误中看出我们哪里出错了。原本需要被调用的是`album`对象的三种不同类型的联合类型，但实际上`functionToCall`需要被调用的是它们的交集类型。

这很有道理。为了满足每一个功能，我们需要提供一个具有这三个属性的对象：`title`、`artist`和`releaseYear`。如果缺少其中一个属性，就无法满足其中一个功能。

所以，我们可以提供一个对三个不同类型的 `album` 对象的联合类型：

```tsx
const getAlbumInfo = (
  album: { title: string } & { artist: string } & { releaseYear: number },
  key: keyof typeof formatterFunctions,
) => {
  const functionToCall = formatterFunctions[key];

  return functionToCall(album);
};
```

这本身可以简化为一个单个对象类型：

```tsx
const getAlbumInfo = (
  album: { title: string; artist: string; releaseYear: number },
  key: keyof typeof formatterFunctions,
) => {
  const functionToCall = formatterFunctions[key];

  return functionToCall(album);
};
```

现在，当我们调用 `getAlbumInfo` 时，TypeScript 将知道 `album` 是一个具有 `title`、`artist` 和 `releaseYear` 属性的对象。

```tsx
const formatted = getAlbumInfo(
  {
    title: "Solid Air",
    artist: "John Martyn",
    releaseYear: 1973,
  },
  "title",
);
```

这种情况下比较容易解决，因为每个参数彼此兼容。但当处理不兼容的参数时，情况会变得复杂一些。我们将在练习中进一步探讨这一点。

## 练习

### 练习 1 · 接受除 `null` 和 `undefined` 之外的任意值

这里有一个名为 `acceptAnythingExceptNullOrUndefined` 的函数，尚未进行类型标注。

```ts twoslash
// @errors: 7006
const acceptAnythingExceptNullOrUndefined = (input) => {};
```

这个函数可以接受各种输入：字符串、数字、布尔表达式、符号、对象、数组、函数、正则表达式以及 `Error` 类的实例：

```typescript
acceptAnythingExceptNullOrUndefined("hello");
acceptAnythingExceptNullOrUndefined(42);
acceptAnythingExceptNullOrUndefined(true);
acceptAnythingExceptNullOrUndefined(Symbol("foo"));
acceptAnythingExceptNullOrUndefined({});
acceptAnythingExceptNullOrUndefined([]);
acceptAnythingExceptNullOrUndefined(() => {});
acceptAnythingExceptNullOrUndefined(/foo/);
acceptAnythingExceptNullOrUndefined(new Error("foo"));
```

这些输入都不应抛出错误。

然而，函数名所暗示的，如果向该函数传递 `null` 或 `undefined`，我们希望它抛出一个错误。

```ts twoslash
// @errors: 2578
const acceptAnythingExceptNullOrUndefined = (input: any) => {};
// ---cut---
acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error
  null,
);
acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error
  undefined,
);
```

你的任务是为 `acceptAnythingExceptNullOrUndefined` 函数添加一个类型标注，以便它能够接受任何值，但排除 `null` 或 `undefined`。

<Exercise title="Exercise 1: Accept Anything Except `null` and `undefined`" filePath="/src/050-the-weird-parts/150-empty-object-type.problem.ts" resourceId="NMpTvrI4rUCyVa4GW2ViSR"> </Exercise>

### 练习 2 · 检查对象中的多余属性

在本练习中，我们处理一个 `options` 对象以及 `FetchOptions` 接口，该接口指定 `url`、`method`、`headers` 和 `body` 等属性。

```ts twoslash
// @errors: 2578
interface FetchOptions {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}

const options = {
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  // @ts-expect-error
  search: new URLSearchParams({
    limit: "10",
  }),
};
```

注意，`options` 对象包含了一个未在 `FetchOptions` 接口中指定的属性 `search`，以及一个当前无法工作的 `@ts-expect-error` 注释。

还有一种名为 `myFetch` 的函数，它接受一个 `FetchOptions` 类型的对象作为参数，当用 `options` 对象调用时不会产生任何错误。

```typescript
const myFetch = async (options: FetchOptions) => {};

myFetch(options);
```

你的任务是确定为什么 `@ts-expect-error` 指令不起作用，并重新结构代码使其起作用。尝试多种方法来解决问题！

<练习题 title="练习题 2: 检测对象中的多余属性" filePath="/src/050-the-weird-parts/152-excess-properties-warnings.problem.ts" resourceId="PUZfccUL9g0ocvr45qbRoQ"></练习题>

### 练习 3 · 检查函数中的多余属性

这里又是一个练习，TypeScript 不会像我们预期的那样触发访问属性的警告。

这里有一个 `User` 接口，包含 `id` 和 `name` 属性，以及一个包含两个用户对象的 `users` 数组，分别是 "Waqas" 和 "Zain"。

```typescript
interface User {
  id: number;
  name: string;
}

const users = [
  {
    name: "Waqas",
  },
  {
    name: "Zain",
  },
];
```

一个 `usersWithIds` 变量被定义为 `User` 类型的数组。使用 `map()` 函数将用户展开为一个新的对象，其中包含 `id` 和 `age` 为 30：

```ts twoslash
// @errors: 2578
interface User {
  id: number;
  name: string;
}

const users = [
  {
    name: "Waqas",
  },
  {
    name: "Zain",
  },
];

// ---cut---
const usersWithIds: User[] = users.map((user, index) => ({
  ...user,
  id: index,
  // @ts-expect-error
  age: 30,
}));
```

尽管 TypeScript 不期望 `User` 上有 `age`，但运行时该对象确实包含 `age` 属性。

你的任务是确定为什么 TypeScript 在此情况下没有引发错误，并找到两种不同的解决方案，使在意外添加了不相关的属性时，都能正确地引发错误。

<Exercise title="练习 3: 检测函数中的多余属性" filePath="/src/050-the-weird-parts/153-excess-properties-warnings-in-functions.problem.ts" resourceId="PUZfccUL9g0ocvr45qbS8Y"></Exercise>

### 练习 4 · 遍历对象

考虑一个接口 `User`，包含属性 `id` 和 `name`，以及一个 `printUser` 函数，该函数接受一个 `User` 作为参数：

```typescript
interface User {
  id: number;
  name: string;
}

function printUser(user: User) {}
```

在测试设置中，我们希望调用 `printUser` 函数，传入 `id` 为 `1` 和 `name` 为 "Waqas"。预期的是 `console.log` 的 spy 首先被调用以 `1`，然后以 "Waqas"：

```typescript
it("Should log all the keys of the user", () => {
  const consoleSpy = vitest.spyOn(console, "log");

  printUser({
    id: 1,
    name: "Waqas",
  });

  expect(consoleSpy).toHaveBeenCalledWith(1);
  expect(consoleSpy).toHaveBeenCalledWith("Waqas");
});
```

你的任务是实现 `printUser` 函数，使得测试用例能够顺利通过。

显然，你可以在 `printUser` 函数中手动记录对象的属性，但在这里的目标是遍历对象的每一个属性。

尝试用 `for` 循环解决这一练习，用 `Object.keys().forEach()` 为另一个解决方案。对于额外的奖励，尝试将函数参数类型拓宽为 `User` 的超类型，作为第三个解决方案。

记住，`Object.keys()` 总是返回一个字符串数组。

<练习题 标题="Exercise 4: 遍历对象" 文件路径="/src/050-the-weird-parts/154.6-iterating-over-objects.problem.ts" 资源ID="PUZfccUL9g0ocvr45qbSW2"></练习题>

### 练习 5 · 比较函数参数

这里有一个 `listenToEvent` 函数，它接受一个可以处理不同参数数量的回调函数。目前 `CallbackType` 被设置为 `unknown`：

```typescript
type Event = "click" | "hover" | "scroll";

type CallbackType = unknown;

const listenToEvent = (callback: CallbackType) => {};
```

例如，我们可能想调用 `listenToEvent` 并传递一个不接受参数的函数：在这种情况下，我们无需担心参数问题。

```typescript
listenToEvent(() => {});
```

或者，我们也可以传递一个期望单个参数的函数，`event`：

```ts twoslash
// @errors: 7006 2344
import { Equal, Expect } from "@total-typescript/helpers";

type Event = "click" | "hover" | "scroll";

type CallbackType = unknown;

const listenToEvent = (callback: CallbackType) => {};

// ---cut---
listenToEvent((event) => {
  type tests = [Expect<Equal<typeof event, Event>>];
});
```

提升复杂度，我们可以说是一个 `event`、`x` 和 `y` 的联合类型：

```ts twoslash
// @errors: 7006 2344
import { Equal, Expect } from "@total-typescript/helpers";

type Event = "click" | "hover" | "scroll";

type CallbackType = unknown;

const listenToEvent = (callback: CallbackType) => {};

// ---cut---
listenToEvent((event, x, y) => {
  type tests = [
    Expect<Equal<typeof event, Event>>,
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
  ];
});
```

最后，该函数可以接受参数 `event`、`x`、`y` 和 `screenID`：

```ts twoslash
// @errors: 7006 2344
import { Equal, Expect } from "@total-typescript/helpers";

type Event = "click" | "hover" | "scroll";

type CallbackType = unknown;

const listenToEvent = (callback: CallbackType) => {};

// ---cut---
listenToEvent((event, x, y, screenId) => {
  type tests = [
    Expect<Equal<typeof event, Event>>,
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
    Expect<Equal<typeof screenId, number>>,
  ];
});
```

在几乎每种情况下，TypeScript 都在给我们错误。

你的任务是更新 `CallbackType`，以确保它可以处理这些所有情况。

<Exercise title="练习 5: 函数参数比较" filePath="/src/050-the-weird-parts/155-function-parameter-comparisons.problem.ts" resourceId="jUJqrXCHRph0Z4Fs6VxI9r"></Exercise>

### 练习 6 · 使用对象参数的函数联合类型

我们正在处理两个函数：`logId` 和 `logName`。`logId` 函数将对象中的 `id` 值打印到控制台，而 `logName` 函数则将 `name` 值打印到控制台。

这些函数被分组到一个名为 `loggers` 的数组中：

```typescript
const logId = (obj: { id: string }) => {
  console.log(obj.id);
};

const logName = (obj: { name: string }) => {
  console.log(obj.name);
};

const loggers = [logId, logName];
```

在 `logAll` 函数内部，一个未类型化的对象作为参数传递。然后，将 `loggers` 数组中的每个日志函数都调用这个对象：

```ts twoslash
// @errors: 7006
const logId = (obj: { id: string }) => {
  console.log(obj.id);
};

const logName = (obj: { name: string }) => {
  console.log(obj.name);
};

const loggers = [logId, logName];

// ---cut---
const logAll = (obj) => {
  loggers.forEach((func) => func(obj));
};
```

你的任务是确定 `logAll` 函数中 `obj` 参数的类型。请仔细查看各个日志函数的类型签名，以理解该对象应具备的类型。

<Exercise title="练习 6: 包含对象参数的函数联合类型" filePath="/src/050-the-weird-parts/156-unions-of-functions-with-object-params.problem.ts" resourceId="NMpTvrI4rUCyVa4GW2ViZX"></Exercise>

### 练习 7 · 参数不兼容的函数联合类型

我们正在处理一个名为 `objOfFunctions` 的对象，该对象通过 `string`、`number` 或 `boolean` 的键来键入不同的函数。每个键对应一个处理该类型输入的函数：

```typescript
const objOfFunctions = {
  string: (input: string) => input.toUpperCase(),
  number: (input: number) => input.toFixed(2),
  boolean: (input: boolean) => (input ? "true" : "false"),
};
```

`format` 函数接受一个输入，可以是 `string`，`number`，也可以是 `boolean`.  从这个输入中，它通过普通的 `typeof` 运算符提取类型，但它向 `string`，`number`，或 `boolean` 表示运算符。

这里的样子是这样：

```ts twoslash
// @errors: 2345
const objOfFunctions = {
  string: (input: string) => input.toUpperCase(),
  number: (input: number) => input.toFixed(2),
  boolean: (input: boolean) => (input ? "true" : "false"),
};

// ---cut---
const format = (input: string | number | boolean) => {
  // 'typeof' isn't smart enough to know that
  // it can only be 'string', 'number', or 'boolean',
  // so we need to use 'as'
  const inputType = typeof input as "string" | "number" | "boolean";
  const formatter = objOfFunctions[inputType];

  return formatter(input);
};
```

> 代码注释译文　它只能是“ 字符串”、“数字”或“ 布尔值”， ｜ 所以我们需要用"as"

从 `objOfFunctions` 提取的 `formatter` 被认为是函数的联合类型。这发生在它可能是接受 `string`、`number` 或 `boolean` 的任意一个函数。

```tsx
// hovering over formatter shows:
const formatter:
  | ((input: string) => string)
  | ((input: number) => string)
  | ((input: boolean) => "true" | "false");
```

> 代码注释译文　悬停显示过的内容：

目前在`format`函数的返回语句中存在`input`的错误。你的挑战是，在类型级别上解决这个错误，尽管代码在运行时是正确的。尝试使用一个断言来解决这个问题，另一个使用类型守卫。

一个有用的提示 - `any` 不可赋值给 `never`。

<Exercise title="练习 7: 具有不兼容参数的函数联合" filePath="/src/050-the-weird-parts/157-unions-of-functions.problem.ts" resourceId="Mcr8ILwjCSlKdfKEBg8upM"></Exercise>

### 解答 1 · 接受除 `null` 和 `undefined` 之外的任意值

解决方案是为 `input` 参数添加一个空对象的类型标注：

```typescript
const acceptAnythingExceptNullOrUndefined = (input: {}) => {};
```

由于 `input` 参数被声明为一个空对象，因此可以接受任何值，除了 `null` 或 `undefined`。

### 解答 2 · 检查对象中的多余属性

我们没有在练习的起始点看到错误，因为 TypeScript 的对象是开放的，而不是封闭的。`options` 对象包含了 `FetchOptions` 接口所必需的所有属性，所以 TypeScript 将其视为可赋值给 `FetchOptions`，并且不关心额外属性的添加。

让我们来看几种使多余属性错误生效的方式：

#### 方法 1 · 添加类型标注

给 `options` 对象添加类型标注将导致对多余属性的错误。

```typescript
const options: FetchOptions = {
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  // @ts-expect-error
  search: new URLSearchParams({
    limit: "10",
  }),
};
```

这会触发多余的属性错误，因为 TypeScript 直接将对象字面量与类型进行比较。

#### 方法 2 · 使用 `satisfies` 关键字

另一种触发额外属性检查的方式是在变量声明的末尾添加 `satisfies` 关键字：

```tsx
const options = {
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  // @ts-expect-error
  search: new URLSearchParams({
    limit: "10",
  }),
} satisfies FetchOptions;
```

这适用于同样的原因。

#### 方法 3 · 内联变量

最后，TypeScript 还会在将变量内联到函数调用时检查多余的属性：

```typescript
const myFetch = async (options: FetchOptions) => {};

myFetch({
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  // @ts-expect-error
  search: new URLSearchParams({
    limit: "10",
  }),
});
```

在这种情况下，TypeScript 将提供一个错误，因为它知道 `search` 不是 `FetchOptions` 接口的一部分。

开放对象在最初看起来没什么用处，但实际上它们比看上去更加有用。如果在每次调用时都进行多余的属性检查，像Flow那样，可能会带来不便，因为你需要在传递给fetch之前手动移除`search`。

### 解答 3 · 检查函数中的多余属性

有两种解决方案，我们来看这两种方案。

#### 方法 1 · 为映射函数添加返回类型

解决这个问题的第一种方法是给映射函数添加类型标注。

在这种情况下，映射函数将接受一个 `user`，它是一个包含 `name` 字符串的对象，以及一个 `index`，它将是一个数字。

然后，我们指定返回类型必须返回一个 `User` 对象。

```tsx
const usersWithIds: User[] = users.map(
  (user, index): User => ({
    ...user,
    id: index,
    // @ts-expect-error
    age: 30,
  }),
);
```

有了这个设置，`age` 上就会出现错误，因为它不是 `User` 类型的一部分。

#### 方法 2 · 使用 `satisfies`

对于这个解决方案，我们将使用 `satisfies` 关键字确保来自映射函数的对象满足 `User` 类型：

```tsx
const usersWithIds: User[] = users.map(
  (user, index) =>
    ({
      ...user,
      id: index,
      // @ts-expect-error
      age: 30,
    } satisfies User),
);
```

TypeScript 的剩余属性检查有时会导致意外的行为，尤其是在处理函数返回值时。为避免这个问题，总是为可能包含剩余属性的变量声明类型，或者在函数中指示预期的返回类型。

### 解答 4 · 遍历对象

让我们来看 `printUser` 函数的两种循环实现方式。

#### 方法 1 · 使用 `Object.keys().forEach()`

第一种方法是使用 `Object.keys().forEach()` 来迭代对象的键。在 `forEach` 回调函数中，我们将通过 `key` 变量来访问键对应的值。

```ts twoslash
// @errors: 7053
type User = {
  id: number;
  name: string;
};
// ---cut---
function printUser(user: User) {
  Object.keys(user).forEach((key) => {
    console.log(user[key]);
  });
}
```

这个变化将使测试用例通过，但 TypeScript 在 `user[key]` 上提升了一个类型错误。

问题是 `User` 接口没有索引签名。  为了绕过类型错误而不修改 `User` 接口，我们可以使用 `key` 上的类型断言告诉 TypeScript 它是类型 `keyof User`：

```tsx
console.log(user[key as keyof User]);
```

`keyof User` 将是 `id` 或 `name` 等属性名称的联合类型。通过使用 `as`，我们告诉 TypeScript `key` 是一个更精确的字符串。

通过这一更改，错误消失了 - 但我们的代码稍微不那么安全。如果我们的对象包含意外的键，可能会出现一些奇怪的行为。

#### 方法 2 · 使用 `for` 循环

使用 `for` 循环的方案与 `Object.keys().forEach()` 的方案类似。我们可以使用 `for` 循环，并传入一个对象而不是 `user`：

```tsx
function printUser(user: User) {
  for (const key in user) {
    console.log(user[key as keyof typeof user]);
  }
}
```

像之前一样，我们需要使用 `keyof typeof`，因为 TypeScript 对多余属性的检查方式有所不同。

#### 方法 3 · 拓宽类型

另一种方法是在 `printUser` 函数内部扩大类型。在此情况下，我们将指定传入的 `user` 是一个具有 `string` 键和 `unknown` 值的 `Record`。

在这种情况下，传入的对象并不需要是 `user`，因为我们只是对它接收到的每一个键进行映射：

```tsx
function printUser(obj: Record<string, unknown>) {
  Object.keys(obj).forEach((key) => {
    console.log(obj[key]);
  });
}
```

这在运行时和类型检查级别上都有效，且无错误。

#### 方法 4 · `Object.values`

另一种遍历对象的方式是使用 `Object.values`：

```tsx
function printUser(user: User) {
  Object.values(user).forEach(console.log);
}
```

这种做法避免了整个键的问题，因为 `Object.values` 会返回对象的值的数组。当这个选项可用时，这是一种很好的方式来避免需要处理类型较宽松的键的问题。

当处理对象键迭代时，主要有两种主要选择：你可以通过 `as keyof typeof` 使键访问稍显不安全，或者你可以使被索引的类型更宽松。这两种方法都有效，所以取决于你使用场景的需要，选择最适合的一种。

### 解答 5 · 比较函数参数

解决方案是将 `CallbackType` 定义为一个函数，该函数指定每个可能的参数：

```tsx
type CallbackType = (
  event: Event,
  x: number,
  y: number,
  screenId: number,
) => void;
```

请记住，当实现一个函数时，并不需要关注所有传入的参数。然而，它不能使用在定义中并不存在的参数。

通过分别给每个可能的参数输入 `CallbackType`，测试用例将无论传入多少参数都能通过。

### 解答 6 · 使用对象参数的函数联合类型

在`loggers.forEach()`上悬停，我们可以看到`func`是一个两种不同类型函数的联合类型：

```ts
const logAll = (obj) => {
  loggers.forEach((func) => func(obj));
};

// Hovering over forEach shows:

(parameter) func: ((obj: {
  id: string;
}) => void) | ((obj: {
  name: string;
}) => void)
```

> 代码注释译文　悬停显示于 forEach：

一个函数接受一个 `id` 字符串，另一个函数接受一个 `name` 字符串。

这使得合理，因为我们调用数组时，不知道到底要得到哪一个。

我们可以用对象的交集类型来处理 `id` 和 `name`：

```tsx
const logAll = (obj: { id: string } & { name: string }) => {
  loggers.forEach((func) => func(obj));
};
```

或者，我们也可以直接传一个具有 `id` 和 `name` 两个字符串属性的普通对象。如我们所见，拥有额外属性不会引发运行时问题，TypeScript 也不会对此进行抱怨。

```tsx
const logAll = (obj: { id: string; name: string }) => {
  loggers.forEach((func) => func(obj));
};
```

在两种情况下，结果都是`func`成为一个包含所有可能传入它的事物的函数：

```tsx
// hovering over func shows:
(parameter) func: (obj: {
    id: string;
} & {
    name: string;
}) => void
```

> 代码注释译文　悬停显示 func 时：

这种行为是合理的，当处理具有多种要求的函数时，这种模式很有用。

### 解答 7 · 参数不兼容的函数联合类型

悬停在 `formatter` 函数上显示它的 `input` 被打成 `never`，因为它是兼容类型的联合类型：

```tsx
// hovering over formatter shows:
const formatter: (input: never) => string;
```

> 代码注释译文　悬停显示过的内容：

为了修复类型层面的问题，我们可以使用 `as never` 施加来告诉 TypeScript `input` 是类型 `never`：

```tsx
// inside the format function
return formatter(input as never);
```

> 代码注释译文　格式函数内

这有点不安全，但我们从运行时行为知道 `input` 一定是一个 `string`、`number` 或 `boolean`。

有趣的是，`as any` 这里不起作用，因为 `any` 不能赋值给 `never`：

```ts twoslash
// @errors: 2345
const objOfFunctions = {
  string: (input: string) => input.toUpperCase(),
  number: (input: number) => input.toFixed(2),
  boolean: (input: boolean) => (input ? "true" : "false"),
};

// ---cut---
const format = (input: string | number | boolean) => {
  const inputType = typeof input as "string" | "number" | "boolean";
  const formatter = objOfFunctions[inputType];

  return formatter(input as any);
};
```

另一种解决方法是，在调用 `formatter` 之前，先收窄 `input` 的类型。

```tsx
const format = (input: string | number | boolean) => {
  if (typeof input === "string") {
    return objOfFunctions.string(input);
  } else if (typeof input === "number") {
    return objOfFunctions.number(input);
  } else {
    return objOfFunctions.boolean(input);
  }
};
```

这个解决方案更加冗长，不会像 `as never` 那样编译得那么顺畅，但会按预期修复错误。
