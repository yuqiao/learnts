# 第 13 章　模块、脚本与声明文件

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](12-the-weird-parts.md) · [下一章](14-configuring-typescript.md) · [英文原文](../../original/book/13-modules-scripts-declaration-files.md) · [译文目录](../README.md)

在本章中，我们将潜入模块的深度。  首先，我们将通过研究"模块"和"标本"的区别来研究 TypeScript 如何理解全球作用域。  二，我们看看声明文件 - `.d.ts files` - 介绍 `declare` 关键词。

## 理解模块和脚本

TypeScript 有两种方式来理解 `.ts` 文件。它可以被当作一个模块，包含导入和导出，或者被当作一个脚本，执行于全局作用域。

### 模块的局部作用域

模块是一个可以被其他模块导入的孤立的代码片段。模块有自己的作用域，这意味着模块内部定义的变量、函数和类型，除非被显式导出，否则其他文件无法访问。

考虑这个定义了 `DEFAULT_VOLUME` 常量的 `constants.ts` 模块：

```typescript
const DEFAULT_VOLUME = 90;
```

未被导入的情况下，`DEFAULT_VOLUME` 常量在其他文件中不可访问：

```ts twoslash
// @errors: 2304
// inside of index.ts
console.log(DEFAULT_VOLUME);
```

> 代码注释译文　指数 t 内

为了在 `index.ts` 文件中使用 `DEFAULT_VOLUME` 常量，必须从 `constants.ts` 模块中导入它：

```typescript
// inside of index.ts
import { DEFAULT_VOLUME } from "./constants";

console.log(DEFAULT_VOLUME); // 90
```

> 代码注释译文　指数 t 内

TypeScript 内置了对模块的理解，默认情况下，任何包含 `import` 或 `export` 语句的文件都被视为模块。

### 脚本的全局作用域

另一方面，脚本在全局作用域中执行。脚本文件中定义的任何变量、函数或类型，都可以在项目中的任何地方访问，无需显式导入。这种行为与传统的 JavaScript 类似，其中脚本包含在HTML文件中并执行在全局作用域中。

如果一个文件中没有包含任何 `import` 或 `export` 语句，TypeScript 会将其视为脚本。如果我们在 `constants.ts` 文件中的 `DEFAULT_VOLUME` 常量中删除 `export` 关键字，它将被视为脚本：

```typescript
// inside of constants.ts
const DEFAULT_VOLUME = 90;
```

> 代码注释译文　常数内

现在，我们不再需要在 `index.ts` 文件中导入 `DEFAULT_VOLUME` 常量：

```ts twoslash
declare const DEFAULT_VOLUME: 90;
// ---cut---
// inside of index.ts

console.log(DEFAULT_VOLUME);
//          ^?
```

> 代码注释译文　指数 t 内

这种行为可能会让你感到惊讶，让我们来看看 TypeScript 是为什么这么做。

### TypeScript 的判定方式

TypeScript 目前已经比较老了。实际上，它比 JavaScript 中 `import` 和 `export` 语句出现还要早。当 TypeScript 创始的时候，它主要是用来创建 _scripts_，而不是模块。

TypeScript 的默认行为是_猜测_你的文件是否应该被当作模块或脚本处理。如我们所见，它通过查找 `import` 和 `export` 语句来完成这一操作。

但你的代码是被当作模块还是脚本处理，实际上并不由 TypeScript 决定——是由它运行的环境决定的。

甚至在浏览器中，你也可以通过给脚本标签添加 `type="module"` 的属性来启用模块。

```html
<script type="module" src="index.js"></script>
```

这意味着你的 JavaScript 文件将被当作模块处理。但请移除 `type="module"` 属性，你的 JavaScript 文件将被当作脚本处理。

所以，TypeScript 的默认设置相对合理，因为它无法知道你的代码将如何执行。

但是现在，99%的代码你会写在模块。所以这种自动检测会导致令人沮丧的情况：

### 无法重复声明块级作用域变量

让我们想象你创建一个新类型的 TypeScript 文件 `utils.ts`，并添加一个 `name` 常量：

```ts twoslash
// @errors: 2451
// @moduleDetection: auto
const name = "Alice";
```

你将被 greeted 一个令人惊讶的错误。这个错误是在告诉你，你不能声明 `name`，因为它已经被声明过了。

一种有趣的方式来解决这个问题是在文件末尾添加一个空的导出语句：

```typescript
const name = "Alice";

export {};
```

错误消失了。为什么？

让我们用我们已经学到的知识来解决这个问题。`utils.ts` 中没有 `import` 或 `export` 语句，所以 TypeScript 它视为脚本文件。这意味着 `name` 变量在全局作用域中声明。

原来在 DOM 中，已经有一个叫做 [`name`](https://developer.mozilla.org/en-US/docs/Web/API/Window/name) 的全球变量。  这样你就可以设定超链接和窗体的目标。所以当 TypeScript 看到一个脚本中的 `name` 时，它会给你一个错误，因为它认为你试图重新宣告全球 `name` 变量。

通过添加 `export {}` 语句，你告诉 TypeScript `utils.ts` 是一个模块，`name` 现在被限定在该模块，而不是全局作用域。

这次意外的碰撞是一个很好的例子，说明为什么我们应该将所有的文件都当作模块来处理。幸运的是，TypeScript 提供了这样的方法。

### 用 `moduleDetection` 强制采用模块模式

`moduleDetection` 设置决定了你项目中函数和变量是如何作用域的。有三种不同的选项：`auto`、`force` 和 `legacy`。

默认情况下，它设置为 `auto`，对应我们上面看到的行为。`force` 设置会将所有文件都视为模块，不管是否存在 `import` 或 `export` 语句。`legacy` 可以安全地忽略，因为它仅用于与旧版本 TypeScript 兼容性。

将 `tsconfig.json` 更新为指定 `moduleDetection` 为 `force` 是非常简单的：

```json
// tsconfig.json
{
  "compilerOptions": {
    // ...other options...
    "moduleDetection": "force"
  }
}
```

经过此更改，项目中的所有文件都将被当作模块处理，你需要使用 `import` 和 `export` 语句来在文件之间访问函数和变量。这有助于使你的开发环境更贴近真实场景，同时减少意外错误。

## 声明文件

声明文件是 TypeScript 中具有特殊扩展名的文件：`.d.ts`。这些文件用于 TypeScript 的两个主要目的：描述 JavaScript 代码，以及向全局作用域添加类型。下面我们将分别探讨这两个方面。

### 声明文件描述 JavaScript

让我们说，我们的代码部分是用 JavaScript 写的，我们希望保持这一点。我们有一个 `musicPlayer.js` 文件，它导出了一个 `playTrack` 函数：

```javascript
// musicPlayer.js

export const playTrack = (track) => {
  // Complicated logic to play the track...
  console.log(`Playing: ${track.title}`);
};
```

> 代码注释译文　播放音轨的复杂逻辑..。

如果我们尝试将这个文件导入到一个 TypeScript 文件中，将出现错误：

```ts twoslash
// @errors: 2307
// inside of app.ts

import { playTrack } from "./musicPlayer";
```

> 代码注释译文　应用程序内

这段错误发生是因为 TypeScript 对于`musicPlayer.js`文件没有类型信息。为了解决这个问题，我们可以创建一个与 JavaScript 文件同名但扩展为`.d.ts`的声明文件。

```typescript
// musicPlayer.d.ts
export function playTrack(track: {
  title: string;
  artist: string;
  duration: number;
}): void;
```

需要注意的是，这个文件中没有任何实现代码，只描述了 JavaScript 文件中函数和变量的类型。

现在，当我们导入 `musicPlayer.js` 文件到一个 TypeScript 文件中时，错误将被解决，我们可以如预期般使用 `playTrack` 函数。

```typescript
// inside of app.ts

import { playTrack } from "./musicPlayer";

const track = {
  title: "Otha Fish",
  artist: "The Pharcyde",
  duration: 322,
};

playTrack(track);
```

> 代码注释译文　应用程序内

类型和接口也可以在声明文件中声明和导出：

```tsx
// inside of musicPlayer.d.ts
export interface Track {
  title: string;
  artist: string;
  duration: number;
}

export function playTrack(track: Track): void;
```

> 代码注释译文　musicPlayer 内侧的..。 d. ts

就像在 `.ts` 文件中一样，这些也可以导入并用于其他 TypeScript 文件：

```tsx
// inside of app.ts

import { Track, playTrack } from "./musicPlayer";
```

> 代码注释译文　应用程序内

需要注意的是，声明文件不会被检查与它们描述的 JavaScript 文件。我们很容易在声明文件中犯错，例如将`playTrack`改为`playTRACK`，TypeScript 不会发出警告。

所以，手动描述 JavaScript 文件可能容易出错 - 并不 usually 推荐。

### 用声明文件扩展全局作用域

就像普通的 TypeScript 文件一样，声明文件可以根据是否使用 `export` 关键字被当作模块或脚本处理。在上面的例子中，`musicPlayer.d.ts` 被当作模块处理，因为它包含了 `export` 关键字。

这表示，没有 `export` 时，声明文件可以用于向全局作用域添加类型。即使将 `moduleDetection` 设置为 `force`，这一行为也不会改变——`moduleDetection` 一直被设置为 `auto`，对于 `.d.ts` 文件而言。

例如，我们could创建一个用于整个项目都使用的`Album`类型：

```tsx
// inside of global.d.ts

type Album = {
  title: string;
  artist: string;
  releaseDate: string;
};
```

> 代码注释译文　位于全球范围内

现在，`Album` 类型是全局可用的，可以在任何 TypeScript 文件中使用，而无需导入它。我们将在本章后续讨论这一做法是否合适。

### 声明文件不能包含实现

如果我们尝试在我们的 `.d.ts` 文件中编写正常的 TypeScript 代码会发生什么？

```ts
export function playTrack(track: {
  title: string;
  artist: string;
  duration: number;
}) {
  // red squiggly line under {
  console.log(`Playing: ${track.title}`);
}

// Hovering over the error shows:
// An implementation cannot be declared in ambient contexts.
```

> 代码注释译文　{ 下红色的斜线 ｜ 悬停显示错误： ｜ 无法在环境范围内声明一项执行。

我们得到一个错误！TypeScript 不允许我们在声明文件中包含任何实现代码。声明文件在运行时完全消失，因此不能包含会执行的代码。

#### 什么是环境上下文？

这个词"环境"可能让人困惑。 TypeScript  用它来表示 [`不执行'](https://github.com/Microsoft/TypeScript-Handbook/issues/180#issuecomment-195446760)。  由于声明文件不能包含执行，所以里面的一切都被认为是"环境"。 下一节我们再深入调查

## declare 关键字

类型声明关键字 `declare` 允许你在 TypeScript 中定义环境值。它可以用于声明变量、通过 `declare global` 定义全局作用域或通过 `declare module` 对模块类型进行扩展。

### `declare const/var/let/function`

`declare` 可以用来定义没有实现的值。这在多种情况下都有用处。让我们看看它如何帮助类型检查。

#### 为全局变量标注类型

让我们假设有全局变量 `MUSIC_API`。这个变量在我们的代码中没有定义，但在环境中通过一个脚本标签可用：

```html
<script src="/music-api.js"></script>
```

该变量在我们的整个代码库中都是可用的。因此，让我们将其放在一个声明文件中。

我们可以创建一个 `musicApi.d.ts` 文件，并声明 `MUSIC_API` 变量：

```typescript
// inside musicApi.d.ts

type Album = {
  title: string;
  artist: string;
  releaseDate: string;
};

declare const ALBUM_API: {
  getAlbumInfo(upc: string): Promise<Album>;
  searchAlbums(query: string): Promise<Album[]>;
};
```

> 代码注释译文　musicApi 内。 d.ts

因为没有包含任何导入或导出，这个文件被当作脚本处理。这意味着 `ALBUM_API` 变量现在在我们的项目中是全局可用的。

#### 将全局变量的作用范围限制到单个文件

如果我们想限制 `MUSIC_API` 的作用域仅限于一个文件 `musicUtils.ts`，我们可以将 `declare const` 语句移到该文件中：

```typescript
// inside musicUtils.ts

type Album = {
  title: string;
  artist: string;
  releaseDate: string;
};

declare const ALBUM_API: {
  getAlbumInfo(upc: string): Promise<Album>;
  searchAlbums(query: string): Promise<Album[]>;
};

export function getAlbumTitle(upc: string) {
  return ALBUM_API.getAlbumInfo(upc).then((album) => album.title);
}
```

> 代码注释译文　musicUtils 内

现在，`ALBUM_API` 只能在 `musicUtils.ts` 文件中使用。`declare` 用于在它当前的作用域中定义值。因此，由于我们现在在模块中（由于 `export` 语句），`ALBUM_API` 会作用于该模块。

#### `declare const`、`declare var`、`declare let`、`declare function`

你可能会注意到我们在上面的例子中使用了 `declare const`。但你也可以使用 `declare var`、`declare let` 和 `declare function`。它们都起到相同的作用——声明一个没有实现的值。

这里有一些语法示例：

```typescript
declare const MY_CONSTANT: number;
declare var MY_VARIABLE: string;
declare let MY_LET: boolean;
declare function myFunction(): void;
```

### `declare global`

`declare global` 允许你在模块中添加全局作用域的内容。这在想要将全局类型与使用它们的代码进行同域 colocate 时很有用。

为了实现这一点，我们可以将我们的 `declare const` 语句包裹在 `declare global` 块中：

```ts twoslash
// @errors: 1038
type Album = {
  title: string;
  artist: string;
  releaseDate: string;
};

// ---cut---
// inside musicUtils.ts
declare global {
  declare const ALBUM_API: {
    getAlbumInfo(upc: string): Promise<Album>;
    searchAlbums(query: string): Promise<Album[]>;
  };
}
```

> 代码注释译文　musicUtils 内

这几乎可行，只是在错误上存在。我们不能在全局上下文中使用 `declare`：`declare global` 块本身已经是全局的。因此，可以删除 `declare` 关键字。

```typescript
// inside musicUtils.ts

declare global {
  const ALBUM_API: {
    getAlbumInfo(upc: string): Promise<Album>;
    searchAlbums(query: string): Promise<Album[]>;
  };
}
```

> 代码注释译文　musicUtils 内

现在 `ALBUM_API` 变量已经被放入全局作用域。

### `declare module`

有一些情况需要为一个模块声明类型，该模块要么没有类型定义，要么没有直接包含在项目中。

在这些情况下，你可以使用 `declare module` 语法来定义模块的类型。

例如，我们正在使用一个名为 `duration-utils` 的模块，该模块没有类型定义。

第一步是创建一个名为 `duration-utils.d.ts` 的新文件。然后在该文件的顶部，使用 `declare module` 语法来定义模块的类型。

```typescript
declare module "duration-utils" {
  export function formatDuration(seconds: number): string;
}
```

我们使用 `export` 来定义从模块中导出的内容。

像之前一样，我们并没有在 `.d.ts` 文件中包含任何实现代码——只是声明了相关的类型。

一旦创建了 `duration-utils.d.ts` 文件，该模块就可以像平常一样导入和使用：

```typescript
import { formatDuration, parseTrackData } from "duration-utils";

const formattedTime = formatDuration(309);
```

就像普通的声明文件一样，你添加的类型不会被检查 against 实际的模块，因此要保持它们的更新。

### 模块扩展与模块覆盖

当使用 `declare module` 时，你可以要么扩展一个现有的模块，要么完全覆盖它。扩展模块意味着向现有模块添加新的类型。覆盖模块意味着用新的类型替换现有的类型。

选择你进行的步骤，取决于你是否在模块内或脚本中。

#### 模块内部的 `declare module` 用于扩展

如果在模块内部，`declare module` 会扩展目标模块。例如，你可以为 `express` 模块添加一个新的类型：

```typescript
// inside express.d.ts
declare module "express" {
  export interface MyType {
    hello: string;
  }
}

export {}; // Adding an export turns this .d.ts file into a module
```

> 代码注释译文　内快报。 d. ts ｜ 添加导出将此。 d.ts 文件转换为模块

现在，我们在项目中可以从 `express` 模块导入 `MyType`：

```typescript
// anywhere.ts
import { MyType } from "express";
```

我们不需要将此放在声明文件中。我们可以通过将 `express.d.ts` 改为 `express.ts` 来获得相同的行为。

这个例子有点无聊 - 没有实际的使用场景是需要向模块添加自己的类型。但后来我们会看到，对模块类型进行扩展可以是非常有用的。

#### 脚本内部的 `declare module` 用于覆盖

让我们回到我们的 `express.d.ts` 文件。如果删除了 `export {}` 语句，它将被当作一个脚本处理。

```typescript
// inside express.d.ts

declare module "express" {
  export interface MyType {
    hello: string;
  }
}
```

> 代码注释译文　内快报。 d. ts

现在，我们已经完全覆盖了 `express` 模块。这意味着 `express` 模块现在只保留 `MyType` 的导出。

```ts
// anywhere.ts
import { Express } from "express"; // red squiggly line under "Express"
```

> 代码注释译文　红色的条条条条，在“ Express” 下

就像模块扩展一样，我们可以通过将 `express.d.ts` 改为 `express.ts`（如果 `moduleDetection` 设置为 `auto`）来获得相同的行为。

所以，`export` 语句的存在或缺失，可以极大地改变 `declare module` 的行为。

覆盖有时在你想要完全替换一个模块的类型时很有用，例如当第三方库的类型有误时。

## 外部声明文件

你可能会认为声明文件是 TypeScript 相对而言较为次要的功能。但事实上，在你创建的每一个项目中，都可能使用了成百上千个声明文件。它们要么随库一起发行，要么由 TypeScript 本身打包提供。

### TypeScript 提供的类型

每当您使用 TypeScript 时，您也使用 JavaScript。JavaScript 拥有诸多内置常量、函数和对象，TypeScript 需要知道这些内容。一个经典的例子是数组方法。

```ts
const numbers = [1, 2, 3];

numbers.map((n) => n * 2);
```

让我们回过头来看看。TypeScript 是如何知道数组上有 `.map` 方法的？它知道 `.map` 存在，但不知道 `.transform` 存在？这个定义在哪儿？

如所周知，TypeScript 内置了许多描述 JavaScript 环境的声明文件。我们可以进行“定位定义”操作在 `.map` 上，以查看其位置：

```ts
// inside lib.es5.d.ts

interface Array<T> {
  // ... other methods ...
  map<U>(
    callbackfn: (value: T, index: number, array: T[]) => U,
    thisArg?: any,
  ): U[];
}
```

> 代码注释译文　内置的 lib.es5.d.ts

我们最终被一个名为 `lib.es5.d.ts` 的文件。此文件是 TypeScript 的一部分，并描述了 JavaScript 在 ES5 中的样子，这个版本是 2009 年的 JavaScript.  这是 `.map` 被引入 JavaScript 的时候。

另一个例子是字符串上的 `.replaceAll`：

```ts
const str = "hello world";

str.replaceAll("hello", "goodbye");
```

执行对 `.replaceAll` 的“跳转定义”操作将带你至名为 `lib.es2021.string.d.ts` 的文件。该文件描述了引入于 ES2021 的字符串方法。

查看 `node_modules/typescript/lib` 中的大量声明文件，这些文件描述了 JavaScript 的运行环境。

理解如何导航这些声明文件对于修复类型错误非常有用。花点时间探索一下 `lib.es5.d.ts` 中的内容，使用 'go to definition' 来导航。

#### 用 `lib` 选择 JavaScript 版本

`tsconfig.json` 中的 `lib` 设置让你可以选择哪些 `.d.ts` 文件包含在你的项目中。选择 `es2022` 会给你所有到 ES2022 的 JavaScript 特性。选择 `es5` 会给你所有到 ES5 的特性。

```json
{
  "compilerOptions": {
    "lib": ["es2022"]
  }
}
```

默认情况下，这会继承自 `target` 设置，我们将在配置 TypeScript 的章节中详细讨论。

#### DOM 类型

另一组随 TypeScript 一同提供的声明文件是 DOM 类型。这些类型描述了浏览器环境，包括对 `document`、`window` 和其他所有浏览器全局变量的类型描述。

```ts
document.querySelector("h1");
```

如果在 `document` 上进行“跳转到定义”操作，会进入名为 `lib.dom.d.ts` 的文件。

```ts
declare var document: Document;
```

本文件将 `document` 变量声明为类型 `Document`，使用我们之前看到的 `declare` 关键字。

要将这些包含在项目中，你可以指定在 `lib` 设置中，同时加上 JavaScript 的版本：

```json
{
  "compilerOptions": {
    "lib": ["es2022", "dom", "dom.iterable"]
  }
}
```

`dom.iterable` 包括用于迭代 DOM 集合类型的类型，如 `NodeList`。

如果未指定 `lib`，TypeScript 将默认包括 `dom` 和所选 `target` 的 JavaScript 版本。

```json
{
  "compilerOptions": {
    "target": "es2022"
    // "lib": ["es2022", "dom", "dom.iterable"] is implied
  }
}
```

就像 JavaScript 版本一样，你可以使用“跳转到定义”来探索DOM类型，查看可用的内容。在撰写本文时，它已经超过了28,000行——但随着时间的推移，理解其中的内容会非常有用。

#### 包含哪些 DOM 类型？

不同的浏览器支持不同的特性。  [caniuse.com (英语)。](https://caniuse.com/) 的快速浏览会显示补丁浏览器支持对某些特性的可谓。

但 TypeScript 只提供一个 DOM 类型集合。那么它如何知道该包括哪些呢？

TypeScript 的政策是，如果一个特性在两个主要浏览器中都得到了支持，它就会被包含在 DOM 类型中。这在包括 everything 和包括 nothing 之间取得了一个良好的平衡。

### 随库发布的类型

当你通过 npm 安装一个库时，你是在你的文件系统中下载 JavaScript 代码。为了让这段 JavaScript 在 TypeScript 中正常工作，作者通常会将声明文件一同下载。

例如，我们来看一个流行的库 Zod，它允许在运行时对数据进行验证。

运行安装命令 `pnpm i zod` 之后，`node_modules` 目录下将创建一个 `zod` 子目录。其中将找到一个 `package.json` 文件，该文件包含一个 `types` 键，指向该库的类型定义。

```tsx
// inside node_modules/zod/package.json
{
  "types": "index.d.ts",
  // other keys...
}
```

> 代码注释译文　节点/分区/包装内。 json ｜ 其他密钥..。

在 `index.d.ts` 中包含 `zod` 库的类型定义：

```tsx
// inside node_modules/zod/index.d.ts
import * as z from "./external";
export * from "./external";
export { z };
export default z;
```

> 代码注释译文　节点/分区/index.d.ts 内

此外，`lib`文件夹中的每个`.js`文件都有对应的`.d.ts`文件，该文件包含 JavaScript 代码的类型定义。

就像DOM类型一样，你可以使用“跳转到定义”来探索附带的库类型。理解这些类型有助于你更有效地使用库。

### DefinitelyTyped

并非每个库都随下载的 JavaScript 一并提供 `.d.ts` 文件。这在 TypeScript 早期发展过程中是一个大问题，当时大多数开源包都不是用 TypeScript 编写的。

[`DefinitelyTyped` GitHub 仓库](https://github.com/DefinitelyTyped/DefinitelyTyped) 的建造是为了容纳众多没有自行运送定义的流行 JavaScript 库的高质量类型定义。  它现在是 GitHub 上最大的开源寄存器之一。

通过将带有 `@types/*` 的包和你的库作为开发依赖，你可以添加 TypeScript 可立即使用的类型定义。

例如，说你是在使用 `diff` 库来检查两个字符串之间的差异：

```tsx
import Diff from "diff"; // red squiggly line under "diff"

const message1 = "Now playing: 'Run Run Run'";
const message2 = "Now playing: 'Bye Bye Bye'";

const differences = Diff.diffChars(message1, message2);
```

> 代码注释译文　红色的条纹，在“diff”下

TypeScript 在 `import` 语句下方报告了一个错误，尽管该库在每周超过40百万次的NPM安装中已经安装过了：

```txt
hovering over "diff" shows:
Could not find a declaration file for module 'diff'. Try `npm install --save-dev @types/diff` if it exists or add a new declaration (.d.ts) file containing `declare module 'diff';`
```

由于我们使用 `pnpm` 而不是 `npm`，我们的安装命令看起来像这样：

```bash
pnpm i -D @types/diff
```

一旦从 DefinitelyTyped 安装了类型定义，TypeScript 将识别 `diff` 库，并为它提供类型检查和自动完成：

```tsx
// hovering over differences shows:
const differences: Diff.Change[];
```

> 代码注释译文　悬停显示差异：

这为那些很久没有更新的库，或者更常使用的库（如React）提供了很好的解决方案，这些库没有包含类型定义。

### `skipLibCheck`

如我们所见，你的项目可以包含数百个声明文件。默认情况下，TypeScript 将这些文件视为项目的一部分。因此，每次检查时都会对其执行类型错误检测。

这可能导致在第三方库中出现类型错误，从而阻止项目编译。

为避免这种情况，TypeScript 提供了一个 `skipLibCheck` 设置。当设置为 `true` 时，TypeScript 将跳过声明文件中的类型错误检查。

```json
{
  "compilerOptions": {
    "skipLibCheck": true
  }
}
```

这是任何 TypeScript 项目都必须具备的，因为包含的声明文件数量非常多。添加这一设置可以加快编译速度，并防止不必要的错误。

#### `skipLibCheck` 的代价

`skipLibCheck` 虽然有巨大的缺点，但它不仅仅跳过 `node_modules` 中的声明文件，还跳过所有声明文件。

这意味着，如果你在声明文件中犯了错误，TypeScript 就不会察觉到，这可能导致难以追踪的bug。

这是我对 TypeScript 的主要不满之一 - `skipLibCheck`是必须的，因为存在错误的第三方声明文件的危险。但这也使得编写自己的声明文件变得更加困难。

## 编写声明文件

现在我们知道如何使用声明文件，以及它们的缺点（感谢 `skipLibCheck`），让我们来看它们的使用场景。

### 扩展全局类型

声明文件最常见的用途是描述项目全局作用域。我们已经看到如何在脚本文件中使用 `declare const` 来添加全局变量。

你也可以使用声明合并这一特性，也就是我们之前看到过的，将现有的接口和命名空间附加到其中。

作为提醒，声明合并是指当你定义一个与现有类型或接口相同名称的类型或接口时，TypeScript 会将这两个合并在一起。

这意味着在声明文件中声明的任何接口都可以被扩展。例如，`lib.dom.d.ts` 包含一个 `Document` 接口。让我们想象我们想为其添加一个 `foo` 属性。

我们可以创建一个 `global.d.ts` 文件，并声明一个新的 `Document` 接口：

```tsx
// inside global.d.ts

interface Document {
  foo: string;
}
```

> 代码注释译文　全球范围内的

这段声明文件被当作脚本处理，所以 `Document` 接口与现有的一个合并。

现在，我们的项目中，`Document` 接口将有一个 `foo` 属性：

```tsx
// inside app.ts

document.foo = "hello"; // No error!
```

> 代码注释译文　内应用 ｜ 没有错误！

这在描述 TypeScript 不知道的 JavaScript 全局变量时非常有用。

我们将在这章的练习部分看到更多的这些例子。

### 给其他格式的文件声明类型

在一些如 Webpack 的环境中，可以导入像图片这样的文件，这些文件最终会以字符串标识符被整合到打包文件中。

考虑这个例子，多个 `.png` 图像被导入。TypeScript 通常不会将 PNG 文件识别为模块，因此在每个导入语句下都会报告错误。

```ts twoslash
// @errors: 2307
import pngUrl1 from "./example1.png";
import pngUrl2 from "./example2.png";
```

使用 `declare module` 语法可以有所帮助。我们可以用它来声明非 JavaScript 文件的类型。

为了支持 `.png` 的导入，创建一个新的文件 `png.d.ts`。在该文件中，我们将从 `declare module` 开始，但由于我们不能使用相对模块名称，我们将使用一个通配符 `*` 来匹配任何 `*.png` 文件。在声明中，我们将说 `png` 是一个字符串，并将其作为默认导出：

```tsx
// inside png.d.ts
declare module "*.png" {
  const png: string;

  export default png;
}
```

> 代码注释译文　内 png.d.ts 中

随着 `png.d.ts` 文件的到位，TypeScript 将识别导入的 `.png` 文件为字符串，而不报告任何错误。

### 类型是否应放在声明文件里？

TypeScript 开发者常常存在一个常见的误解，认为声明文件（declaration files）就是存储类型的地方。你应当创建一个 `types.d.ts` 文件：

```tsx
// types.d.ts
export type Example = string;
```

然后你就在你的 TypeScript 文件中导入这个文件：

```tsx
// index.ts
import { Example } from "./types";

const myFunction = (example: Example) => {
  console.log(example);
};
```

这是一件相对自然会犯错的事情。一个“声明文件”？听起来像是你放类型声明的地方。

但这是一个糟糕的主意。`skipLibCheck` 会忽略这些文件，这意味着你不会在这些文件上进行类型检查。这意味你应该尽可能少地使用声明文件，以降低出错的风险。

相反，将你的类型放在普通的 TypeScript 文件中。

### 何时适合使用全局类型？

在你的项目中，你将会遇到几个常用的类型。例如，你可能会有一个用于许多不同文件的 `User` 类型。

一种方法是将这些内容放在全局作用域中，以避免在所有地方都导入它们。这可以通过使用一个 `.d.ts` 文件作为脚本，或者在 `.ts` 文件中使用 `declare global` 来实现。

然而，我不建议你这样做。在全局作用域中添加类型可能会使你的项目变得混乱，形成隐式的依赖关系。难以知道一个类型来自哪里，使得重构变得困难。

随着你的项目规模扩大，会出现类型命名冲突。系统中的两个不同部分可能定义了一个 `User` 类型，导致混淆。

相反，我建议你显式地导入类型。这使得类型来源一目了然，使你的系统更加可移植，并且使重构更加容易。

## 练习

### 练习 1 · 为 JavaScript 模块编写类型

考虑这个 `example.js` JavaScript 文件，它导出 `myFunc`：

```javascript
// example.js
export const myFunc = () => {
  return "Hello World!";
};
```

该 `myFunc` 函数随后被导入到一个 TypeScript 的 `index.ts` 文件中：

```tsx
// index.ts
import { myFunc } from "./example"; // red squiggly line under ./example

myFunc();
```

> 代码注释译文　红色的线在./例下

然而，导入语句中存在错误，因为 TypeScript 期望这是一个声明文件，对于这个 JavaScript 模块：

```tsx
// hovering over the error shows:
Could not find a declaration file for module './example'.
```

> 代码注释译文　悬停显示错误：

你的任务是为 `example.js` 文件创建一个声明文件。

<Exercise title="练习 1: 类型化 JavaScript 模块" filePath="/src/060-modules-scripts-and-declaration-files/164-declaration-files-can-be-used-to-type-js-files.problem"></Exercise>

### 练习 2 · 环境上下文

考虑一个名为 `state` 的变量，该变量来自全局的 `DEBUG.getState()` 函数：

```tsx
const state = DEBUG.getState(); // red squiggly line under DEBUG

type test = Expect<Equal<typeof state, { id: string }>>;
```

> 代码注释译文　DEBUG 下的红色斜线

这里，`DEBUG` 表现得像一个全局变量。在我们所设想的项目中，`DEBUG` 只在这一文件中被引用，由一个我们无法控制的外部脚本引入到全局作用域。

目前，`DEBUG` 以下出现一个错误，因为 TypeScript 无法解决 `state` 中类型被 `DEBUG.getState()` 返回。

正如试验中看到的，我们期望 `state` 成为类型 `string` 的 `id` 的对象，但 TypeScript 目前将其解释为 `any`：

```tsx
// hovering over state shows:
const state: any;
```

> 代码注释译文　悬停显示状态：

你的任务是指定在这一模块（且仅这一模块）中可用 `DEBUG`，无需提供其实现。这将帮助 TypeScript 理解 `state` 的类型，并提供预期的类型检查。

<Exercise title="练习 2: 周围上下文" filePath="/src/060-modules-scripts-and-declaration-files/166-ambient-context-and-declare-const.problem"></Exercise>

### 练习 3 · 修改 `window`

让我们想象现在，我们希望`DEBUG`对象只能通过`window`对象来访问：

```ts twoslash
// @errors: 2339
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
// inside index.ts

const state = window.DEBUG.getState(); // red squiggly line under DEBUG

type test = Expect<Equal<typeof state, { id: string }>>;
```

> 代码注释译文　指数值内 ｜ DEBUG 下的红色斜线

我们期望 `state` 是一个具有 `id` 字符串属性的对象，但目前它被类型为 `any`。

还有个 `DEBUG` 错误，说明 TypeScript 没有看到 `DEBUG` 类型。

你的任务是指定 `DEBUG` 在 `window` 对象上可用。这将帮助 TypeScript 理解 `state` 的类型，并提供预期的类型检查。

<Exercise title="练习 3: 修改 `window`" filePath="/src/065-types-you-dont-control/174.5-modifying-window.problem"></Exercise>

### 练习 4 · 修改 `process.env`

Node.js 引入一个全局实体 `process`，其中一些属性使用了 `@types/node` 类型。

`env` 属性是一个包含所有已被纳入当前运行过程的环境变量的对象。这在特征标志或在不同环境中定位不同 API 的时候很有用。

这里是一个使用 `envVariable` 的例子，以及一个测试，用来检查它是否是字符串：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

declare const process: {
  env: Record<string, string | undefined>;
};

// ---cut---
const envVariable = process.env.MY_ENV_VAR;

type test = Expect<Equal<typeof envVariable, string>>;
```

TypeScript 不知道 `MY_ENV_VAR` 环境变量，因此无法确定它一定是字符串。因此，`Equal` 测试失败，因为 `envVariable` 被类型为 `string | undefined` 而不是仅 `string`。

你的任务是确定如何在全局作用域中指定 `MY_ENV_VAR` 环境变量作为字符串。这将与第一项练习中修改 `window` 的解决方案略有不同。

这里有几个提示，帮助你解决问题：

在 DefinitelyTyped 的 `@types/node` 中，`ProcessEnv` 接口负责环境变量。它位于 `NodeJS` 命名空间内。你可能需要回顾之前的内容，以刷新对类型合并和命名空间的了解，以便解决本练习。

<Exercise title="练习 4: 修改 `process.env`" filePath="/src/065-types-you-dont-control/175.5-modifying-process-env.problem"></Exercise>

### 解答 1 · 为 JavaScript 模块编写类型

解决方案是创建一个与 JavaScript 文件具有相同名称的声明文件。在本例中，声明文件应命名为`example.d.ts`。在声明文件中，我们声明`myFunc`函数的类型签名：

```tsx
// example.d.ts
export function myFunc(): string;

export {};
```

在 `example.d.ts` 确定之后，`index.ts` 中的导入语句将不再显示错误。

### 解答 2 · 环境上下文

第一步是使用 `declare const` 来模拟模块局部作用域中的全局变量。我们先声明 `DEBUG` 为一个空对象：

```tsx
declare const DEBUG: {};
```

现在我们已将 `DEBUG` 类型定义，错误信息已移到 `getState()` 下：

```ts twoslash
// @errors: 2339
import { Equal, Expect } from "@total-typescript/helpers";
declare const DEBUG: {};
// ---cut---
const state = DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;
```

参考测试，我们可以看到 `DEBUG` 需要一个 `getState` 的属性，该属性返回一个包含 `id` 为 `string` 类型的对象。我们可以上面的 `DEBUG` 对象来反映这一点：

```tsx
declare const DEBUG: {
  getState: () => {
    id: string;
  };
};
```

通过这一更改，我们的错误已经解决了！

### 解答 3 · 修改 `window`

我们首先创建一个位于 `src` 目录下的新的 `window.d.ts` 声明文件。我们需要将这个文件当作脚本来处理，以便访问全局作用域，因此我们将不包含 `export` 关键字。

文件内，我们将创建一个名为 `Window` 的新 `interface`，它继承自 `lib.dom.d.ts` 中的内置 `Window` 接口。这将允许我们为 `Window` 接口添加新的属性。在此情况下，我们将 `DEBUG` 属性与 `getState` 方法一起添加。

```tsx
// window.d.ts
interface Window {
  DEBUG: {
    getState: () => {
      id: string;
    };
  };
}
```

经过此更改，错误已解决。

#### 另一种解法

一种替代方案是直接在 `index.ts` 文件中使用 `declare global` 与接口：

```tsx
// index.ts
const state = window.DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;

declare global {
  interface Window {
    DEBUG: {
      getState: () => {
        id: string;
      };
    };
  }
}
```

这两种方法都可以使用，但通常将全局类型放在一个单独的文件中，会使它们更容易查找。

### 解答 4 · 修改 `process.env`

有两种方式可以修改 TypeScript 的全局作用域：使用 `declare global` 或者创建一个 `.d.ts` 类型声明文件。

对于这个解决方案，我们将在 `src` 目录中创建一个 `process.d.ts` 文件。不重要我们叫它什么名字，但 `process.d.ts` 表示我们正在修改 `process` 对象。

由于我们知道 `ProcessEnv` 是在 `NodeJS` 命名空间中的，我们将会使用 `declare namespace` 来添加我们的属性到 `ProcessEnv` 接口中。

在这种情况下，我们将声明一个名为 `NodeJS` 的命名空间，其中包含一个接口 `ProcessEnv`。该接口中将包含一个属性 `MY_ENV_VAR`，其类型为 `string`。

```tsx
// src/process.d.ts

declare namespace NodeJS {
  interface ProcessEnv {
    MY_ENV_VAR: string;
  }
}
```

有了这个新的文件，我们可以看到 `MY_ENV_VAR` 现在在 `index.ts` 中被识别为字符串。错误已解决，变量具有自动完成支持。

记住，尽管错误已被解决，但`MY_ENV_VAR`在运行时并不一定实际是字符串。这一更新只是我们与 TypeScript 之间的一个契约。我们仍需确保这一契约在运行环境中得到尊重。
