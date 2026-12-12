# 第 14 章　配置 TypeScript

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](13-modules-scripts-declaration-files.md) · [下一章](15-designing-your-types.md) · [英文原文](../../original/book/14-configuring-typescript.md) · [译文目录](../README.md)

我们在这本书中几次涉及了 TypeScript 的 `tsconfig.json` 配置文件。让我们深入探讨一下。我们不会覆盖 `tsconfig.json` 中的每一个选项——许多是旧的，很少使用——但我们将会覆盖最重要的那些。

## 推荐配置

要开始，这里是一个推荐的 `tsconfig.json` 配置文件，其中包含适用于大多数你构建的应用程序的适当选项：

```json
{
  "compilerOptions": {
    /* Base Options: */
    "skipLibCheck": true,
    "target": "es2022",
    "esModuleInterop": true,
    "allowJs": true,
    "resolveJsonModule": true,
    "moduleDetection": "force",
    "isolatedModules": true,
    "strict": true,
    "noUncheckedIndexedAccess": true
}
```

这里每个设置的作用是什么：

- `skipLibCheck`: 跳过声明文件的类型检查，从而加快编译速度。我们之前已经覆盖了这一点。
- `target`：指定编译后的 JavaScript 代码所使用的ECMAScript目标版本。使用`es2022`可访问一些相对较新的 JavaScript 特性 - 但到你读这本书的时候，你可能想目标更新的版本。
- `esModuleInterop`: 启用 CommonJS 和 ES 模块之间的更好兼容性。
- `allowJs`：允许将 JavaScript 文件导入到 TypeScript 项目中。
- `resolveJsonModule`: 允许在您的 TypeScript 项目中导入JSON文件。
- `moduleDetection`：`force` 选项告诉 TypeScript 将所有 `.ts` 文件视为模块而非脚本。我们之前已经覆盖了这一点。
- `isolatedModules`: 确保每个文件可以独立编译，而不依赖其他文件的信息。
- `strict`：启用一组严格的类型检查选项，能捕捉更多错误，并且 generally 促进更好的代码质量。
- `noUncheckedIndexedAccess`: 对索引访问操作进行更严格的类型检查，捕获可能的运行时错误。

一旦这些基础选项设置完毕，根据你所工作的项目类型，还需要添加几个额外的选项。

### 其他配置选项

在设置基础的 `tsconfig.json` 配置后，需要考虑一些问题，以确定需要包含哪些额外的选项。

你正在使用 TypeScript 进行转编译吗？如果是，将`module`设置为`NodeNext`。

你是在为库构建吗？如果是，将 `declaration` 设置为 `true`。如果你是在一个单体仓库中为库构建，将 `composite` 设置为 `true` 且 `declarationMap` 设置为 `true`。

你是否在使用 TypeScript 进行转编译？如果使用的是其他工具，如 ESbuild 或 Babel，应将 `module` 设置为 `Preserve`，并将 `noEmit` 设置为 `true`。

** 你的代码在 DOM 中运行吗？** 如果是，请设置 `lib` 到 `["dom", "dom.iterable", "es2022"]`。如果不是，请设置为 `["es2022"]`。

### 完整的基础配置

根据你对上述问题的回答，以下是完整的 `tsconfig.json` 文件：

```json
{
  "compilerOptions": {
    /* Base Options: */
    "skipLibCheck": true,
    "target": "es2022",
    "esModuleInterop": true,
    "allowJs": true,
    "resolveJsonModule": true,
    "moduleDetection": "force",
    "isolatedModules": true,

    /* Strictness */
    "strict": true,
    "noUncheckedIndexedAccess": true,

    /* If transpiling with tsc: */
    "module": "NodeNext",
    "outDir": "dist",
    "sourceMap": true,
    "verbatimModuleSyntax": true,

    /* AND if you're building for a library: */
    "declaration": true,

    /* AND if you're building for a library in a monorepo: */
    "composite": true,
    "declarationMap": true,

    /* If NOT transpiling with tsc: */
    "module": "Preserve",
    "noEmit": true,

    /* If your code runs in the DOM: */
    "lib": ["es2022", "dom", "dom.iterable"],

    /* If your code doesn't run in the DOM: */
    "lib": ["es2022"]
  }
}
```

现在，我们理解了当前的情况，让我们更详细地看一下这些选项。

## 基础选项

### `target`

`target` 选项指定 TypeScript 在生成 JavaScript 代码时应使用的 ECMAScript 版本。

例如，将 `target` 设置为 `ES5` 将尝试使你的代码兼容 ECMAScript 5。

语言特性如可选链和空值合并，这些在ES5之后引入，仍可用：

```tsx
// Optional chaining
const search = input?.search;

// Nullish coalescing
const defaultedSearch = search ?? "Hello";
```

> 代码注释译文　可选链条 ｜ 零星结缔

但当它们被转换为 JavaScript 时，将变成在 ES5 环境中运行的代码：

```javascript
// Optional chaining
var search = input === null || input === void 0 ? void 0 : input.search;
// Nullish coalescing
var defaultedSearch = search !== null && search !== void 0 ? search : "Hello";
```

> 代码注释译文　可选链条 ｜ 零星结缔

#### `target` 不会补齐运行时 API

而 `target` 可以将新语法转换为旧环境，但不会将不存在于目标环境中的 API 转换。

例如，如果针对一个不支持 `.replaceAll` 的字符串上的 JavaScript 版本，TypeScript 不会为你多填：

```tsx
const str = "Hello, world!";

str.replaceAll("Hello,", "Goodbye, cruel");
```

这段代码在你的目标环境中会出错，因为 `target` 会对你进行转换。如果你需要支持旧版本的环境，你需要找到自己的 polyfills。你通过 `lib` 来配置你的环境，如我们在上一章所见。

如果对 `target` 不确定要指定什么，保持与 `lib` 中指定的版本一致。

### `esModuleInterop`

`esModuleInterop` 是一个旧的标志，于2018年发布。它有助于CommonJS和ES模块之间的互操作性。在那之前，TypeScript 在处理通配符导入和默认导出等常见工具时略有偏离。`esModuleInterop` 使 TypeScript 与这些工具保持一致。

你可以读取 [发布注释](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-7.html#support-for-import-d-from-cjs-from-commonjs-modules-with---esmoduleinterop) 的更多细节。只需说，在构建应用程序时，`esModuleInterop` 总是应该打开。  甚至有人提议将其设定为 TypeScript 6.0 中的默认。

### `isolatedModules`

`isolatedModules` 阻止了一些 TypeScript 语言特性，这些特性单文件转译器无法处理。

有时你还会使用其他工具，如 `tsc` 之外的工具，将 TypeScript 转换为 JavaScript。这些工具，如 `esbuild`、`babel` 或 `swc`，无法处理所有 TypeScript 的特性。`isolatedModules` 会禁用这些特性，使你更容易使用这些工具。

考虑这个使用 `declare const` 创建的 `AlbumFormat` 枚举示例：

```ts twoslash
// @errors: 2748
// @isolatedModules: true
declare const enum AlbumFormat {
  CD,
  Vinyl,
  Digital,
}

const largestPhysicalSize = AlbumFormat.Vinyl;
```

请记住，`declare` 关键字会将 `const enum` 放在一个宿主上下文中，这意味着它在运行时会被擦除。

当 `isolatedModules` 被禁用时，这段代码将编译无任何错误。

然而，当 `isolatedModules` 启用时，`AlbumFormat` 枚举类型不会被擦除，TypeScript 会报错。

这因为只有 `tsc` 拥有足够的上下文来理解 `AlbumFormat.Vinyl` 应该是什么值。TypeScript 全局检查你的整个项目，并将 `AlbumFormat` 的值存储在内存中。

当使用像 `esbuild` 这样的单文件编译器时，没有这种上下文，因此不知道 `AlbumFormat.Vinyl` 应该是什么。所以，`isolatedModules` 是一种方法，确保你不是在使用难以转译的 TypeScript 特性。

`isolatedModules` 是一个合理的默认值，因为它可以使你的代码在需要切换到不同转编译器时更加可移植。它禁用的模式很少，因此总是开启也是值得的。

## 严格程度

### `strict`

`tsconfig.json` 中的 `strict` 选项作为简写，用于一次性启用多个不同的类型检查选项，包括捕获潜在的 `null` 或 `undefined` 问题，以及对函数参数的更强检查，以及其他方面。

将 `strict` 设置为 `false` 会让 TypeScript 表现得更加不安全。没有 `strict` 时，TypeScript 允许将 `null` 赋值给应该为字符串的变量：

```tsx
let name: string = null; // no error
```

> 代码注释译文　无错误

启用 `strict` 时，TypeScript 将当然地捕捉这个错误。

事实上，我是在假设你的代码库已经启用了 `strict` 模式，才写完了整本教材。这是所有现代 TypeScript 应用程序的基准。

#### 应该从 `strict: false` 开始吗？

一种经常被听到的理由是，关闭 `strict` 可以让新手更快上手。在没有需要担心所有严格规则的情况下，项目可以更快地运行起来。

然而，我认为这并不是一个好的想法。很多知名的 TypeScript 库，如`zod`、`trpc`、`@redux/toolkit`和`xstate`在`strict`关闭的情况下行为不符合你的预期。大多数社区资源，如StackOverflow和React TypeScript 速查指南，都假设你已经启用了`strict`。

不仅如此，以 `strict: false` 开始的项目很可能一直保持这个设置。在成熟代码库中，将 `strict` 开启并修复所有错误可能非常耗时。

所以，我将 `strict: false` 视为 TypeScript 的一个分支。这意味着你无法使用许多库，寻求帮助会更困难，并且会导致更多的运行时错误。

### `noUncheckedIndexedAccess`

一个未包含在 `strict` 中的严格规则是 `noUncheckedIndexedAccess`。当启用时，它有助于通过检测访问数组或对象索引可能返回 `undefined` 的情况来发现潜在的运行时错误。

考虑这个关于 `VinylSingle` 接口的示例，其中包含一个 `tracks` 数组：

```typescript
interface VinylSingle {
  title: string;
  artist: string;
  tracks: string[];
}

const egoMirror: VinylSingle = {
  title: "Ego / Mirror",
  artist: "Burial / Four Tet / Thom Yorke",
  tracks: ["Ego", "Mirror"],
};
```

要访问 `egoMirror` 的 `tracks`，我们像这样进行索引：

```typescript
const bSide = egoMirror.tracks[1];
console.log(bSide.toUpperCase()); // 'MIRROR'
```

不启用 `tsconfig.json` 中的 `noUncheckedIndexedAccess` 选项，TypeScript 会假设索引总是返回有效的值，即使索引超出范围。

尝试访问不存在的第四首轨道在 VS Code 中不会引发错误，但会导致运行时错误：

```typescript
const nonExistentTrack = egoMirror.tracks[3];
console.log(nonExistentTrack.toUpperCase()); // no error in VS Code

// However, running the code results in a runtime error:
// TypeError: Cannot read property 'toUpperCase' of undefined
```

> 代码注释译文　VS Code 中无错误 ｜ 然而，运行代码导致运行时错误： ｜ 类型错误：无法读取未定义的属性 ' toUpperCase '。

通过将 `noUncheckedIndexedAccess` 设置为 `true`，TypeScript 会将每个索引访问的类型推断为 `T | undefined` 而不是仅 `T`。在这种情况下，`egoMirror.tracks` 中的每一个条目都会是类型 `string | undefined`：

```ts twoslash
// @noUncheckedIndexedAccess: true
interface VinylSingle {
  title: string;
  artist: string;
  tracks: string[];
}

const egoMirror: VinylSingle = {
  title: "Ego / Mirror",
  artist: "Burial / Four Tet / Thom Yorke",
  tracks: ["Ego", "Mirror"],
};

// ---cut---
const ego = egoMirror.tracks[0];
//    ^?
const mirror = egoMirror.tracks[1];
const nonExistentTrack = egoMirror.tracks[3];
```

然而，由于每条轨道的类型现在都是 `string | undefined`，在尝试调用 `toUpperCase` 时，即使对于有效的轨道也会出现错误。

```ts twoslash
// @errors: 18048
// @noUncheckedIndexedAccess: true
interface VinylSingle {
  title: string;
  artist: string;
  tracks: string[];
}

const egoMirror: VinylSingle = {
  title: "Ego / Mirror",
  artist: "Burial / Four Tet / Thom Yorke",
  tracks: ["Ego", "Mirror"],
};

const ego = egoMirror.tracks[0];
// ---cut---
console.log(ego.toUpperCase());
```

这表示在访问数组或对象的索引时，我们必须考虑到`undefined`值的可能性。

所以 `noUncheckedIndexedAccess` 使 TypeScript 更加严格，但需要更仔细地处理 `undefined` 值。

通常，这是一项良好的权衡，因为它有助于在开发过程中尽早发现潜在的运行时错误。但如果你在某些情况下觉得没有必要，也可以将其关闭。

### 其他严格检查选项

我倾向于在 `tsconfig.json` 中配置得不那么严格，只启用 `strict` 和 `noUncheckedIndexedAccess`。如果你想要进一步的严格性，可以启用其他一些严格的选项。

- `allowUnreachableCode`：检测到无法到达的代码时出错，比如 `return` 语句后的代码。
- `exactOptionalPropertyTypes`: 要求可选属性必须严格等于其声明的类型，而不是允许为 `undefined`。
- `noFallthroughCasesInSwitch`: 确保任何非空的 `case` 块在 `switch` 语句中结束于 `break`、`return` 或 `throw` 语句。
- `noImplicitOverride`: 要求在重写基类中的方法时使用 `override` 关键字。
- `noImplicitReturns`：确保函数中的每一个代码路径都返回一个值。
- `noPropertyAccessFromIndexSignature`：在用索引签名访问对象上的属性时强迫你使用 `example['access']`。
- `noUnusedLocals`: 当局部变量被声明但从未使用时发出错误。
- `noUnusedParameters`: 当函数参数被声明但从未使用时发出错误。

## module 的两种选择

`tsconfig.json` 文件中的 `module` 设置指定 TypeScript 应该如何处理你的导入和导出。主要有两种主要选择：`NodeNext` 和 `Preserve`。

- 当你想要将你的 TypeScript 代码与 TypeScript 编译器转换时，请选择 `NodeNext`。
- 当你使用外部打包器如 Webpack 或 Parcel 时，选择 `Preserve`。

### `NodeNext`

如果使用 TypeScript 编译器对您的 TypeScript 代码进行转编译，您应在 `tsconfig.json` 文件中选择 `module: "NodeNext"`：

```json
{
  "compilerOptions": {
    "module": "NodeNext"
  }
}
```

`module: "NodeNext"` 也意味着 `moduleResolution: "NodeNext"`，因此我将一起讨论它们的行为。

在使用 `NodeNext` 时，TypeScript 会模仿节点的模块分辨率行为，这包括支持像 `package.json` 的 `"exports"` 字段这样的特性。 使用 `module: NodeNext` 发射的代码可以在 Node.js 环境中运行，无需任何额外的处理。

使用 `module: NodeNext` 时，你将注意到需要在导入 TypeScript 文件时使用 `.js` 扩展名。

```typescript
// Importing from album.ts
import { Album } from "./album.js";
```

> 代码注释译文　从专辑。 ts 导入

这一开始听起来会觉得奇怪，但这是必要的，因为 TypeScript 不会对你导入的代码进行转换。这正是当它被转译为 JavaScript 时的样子——TypeScript 更希望你写的代码与你将要运行的代码一致。

#### `Node16`

`NodeNext` 是“最新版 Node.js 模块行为”的简写。如果你希望将 TypeScript 保持在特定的 Node 版本上，可以使用 `Node16`：

```json
{
  "compilerOptions": {
    "module": "Node16"
  }
}
```

在撰写本文时，Node.js 16 已进入生命周期结束，但每个后续的 Node 版本都复制了其模块解析行为。这可能会在未来发生变化，因此建议查阅 TypeScript 的官方文档以获取最新信息 - 或者继续使用 `NodeNext`。

### `Preserve`

如果你在使用 Webpack、Rollup 或 Parcel 等打包工具来转译你的 TypeScript 代码，你应该在 `tsconfig.json` 文件中选择 `module: "Preserve"`。

```json
{
  "compilerOptions": {
    "module": "Preserve"
  }
}
```

这表明 `moduleResolution: "Bundler"`, 我将一起讨论。

当使用 `Preserve` 时，TypeScript 会假设打包器将处理模块解析。这意味着在导入 TypeScript 文件时，不需要包含 `.js` 扩展名。

```typescript
// Importing from album.ts
import { Album } from "./album";
```

> 代码注释译文　从专辑。 ts 导入

这是因为打包器会为你处理文件路径和扩展名。

这表示，如果你在使用外部打包器或转译器，你应该在 `tsconfig.json` 文件中设置 `module: "Preserve"`. 这也是在使用如 Next.js、Remix、Vite 或 SvelteKit 等前端框架时的情况，它们会为你处理打包工作。

## 用 import type 导入类型

当从其他文件导入类型时，TypeScript 有一些选择。假设你从 `album.ts` 文件中导入 `Album` 类型：

```typescript
// index.ts

import { Album } from "./album";
```

应该生成的 JavaScript 是什么样子的？我们只是导入了一个类型，这个类型在运行时会消失。如果这个导入仍然存在，但类型被移除了呢？

```javascript
// index.js

import {} from "./album";
```

应该完全移除这个导入吗？

这些决定很重要，因为模块可以包含在首次导入时运行的效果。例如，`album.ts` 可能会调用一个 `console.log` 语句：

```typescript
// album.ts

export interface Album {
  title: string;
  artist: string;
  year: number;
}

console.log("Imported album.ts");
```

现在，如果 TypeScript 移除（或按照 TypeScript 文档中所说的“省略”）导入，`console.log`语句就不会运行。这可能会令人惊讶，如果你没有预期到这一点。

TypeScript 解决这个问题的方式是使用 `import type` 语法。如果你在导入一个类型，但不想让这个导入在 JavaScript 中被发行，你可以使用 `import type`：

```typescript
// index.ts

import type { Album } from "./album";
```

现在，只有类型信息被导入，导入语句从生成的 JavaScript 中被移除：

```javascript
// index.js

// No import statement
```

> 代码注释译文　无导入语句

### 比较 `import type { X }` 与 `import { type X }`

你可以将 `import` 和 `type` 联合使用两种方式。你可以将整个行标记为类型导入：

```typescript
import type { Album } from "./album";
```

或者，如果你想将运行时导入与类型导入结合起来，可以将类型本身标记为类型导入：

```typescript
import { type Album, createAlbum } from "./album";
```

在这种情况下，`createAlbum` 将被作为运行时导入，`Album` 将被作为类型导入。

在两种情况下，清楚地知道将从生成的 JavaScript 中删除什么。第一行将删除整个导入，第二行将仅删除类型导入。

### 用 `verbatimModuleSyntax` 强制使用 `import type`

TypeScript 已经经历了多个配置选项的迭代，以支持这种行为。`importsNotUsedAsValues` 和 `preserveValueImports` 都尝试解决这个问题。但从 TypeScript 5.0 起，`verbatimModuleSyntax` 是实现 `import type` 的推荐方式。

上述描述的行为，当 `verbatimModuleSyntax` 设置为 `true` 时发生，即导入语句如果仅用于类型，会被省略。

## ESM 和 CommonJS

TypeScript 中有两种方式来模块化你的代码：ECMAScript 模块（ESM）和 CommonJS（CJS）。这两种模块系统运作方式略有不同，有时也不够顺畅地配合使用。

ES 模块使用 `import` 和 `export` 语句：

```typescript
import { createAlbum } from "./album";

export { createAlbum };
```

CommonJS 使用 `require` 和 `module.exports`：

```typescript
const { createAlbum } = require("./album");

module.exports = { createAlbum };
```

理解ESM与CJS之间的互操作性问题，超出了本书的范围。相反，我们将探讨如何设置 TypeScript，使在两种模块系统中工作变得尽可能容易。

### TypeScript 如何决定输出哪种模块格式？

想象我们有一个名为 `album.ts` 的文件，该文件导出一个 `createAlbum` 函数：

```typescript
// album.ts

export function createAlbum(
  title: string,
  artist: string,
  year: number,
): Album {
  return { title, artist, year };
}
```

当此文件转为 JavaScript 时，应输出 `CJS` 或 `ESM` 格式？

```javascript
// ESM

export function createAlbum(title, artist, year) {
  return { title, artist, year };
}
```

```javascript
// CJS

function createAlbum(title, artist, year) {
  return { title, artist, year };
}

module.exports = {
  createAlbum,
};
```

这种决定方式是通过 `module` 来决定的。你可以通过选择一些较老的选项来硬编码这一点。`module: CommonJS` 会始终输出 CommonJS 格式，`module: ESNext` 会始终输出 ESM 格式。

但如果你使用 TypeScript 来编译你的代码，我建议你使用 `module: NodeNext`。这个选项内置了若干复杂规则，用于判断是否输出 CJS 或 ESM：

使用 `.cts` 和 `.mts` 扩展名，我们可以影响 TypeScript 如何发行你的模块，通过 `module: NodeNext` 这个方式。

如果我们将 `album.ts` 改为 `album.cts`，TypeScript 将会输出 CommonJS 格式，生成的文件扩展名将为 `.cjs`。

如果我们将 `album.ts` 改为 `album.mts`，TypeScript 将会输出 ESM 格式，生成的文件扩展名将为 `.mjs`。

如果我们将 `album.ts` 保持不变，TypeScript 将会查找最近的 `package.json` 文件夹。如果 `type` 字段设置为 `module`，TypeScript 将会生成 ESM 格式。如果设置为 `commonjs`（或未设置，与 Node 的行为一致），TypeScript 将会生成 CJS 格式。

 | 文件扩展名 | 发送文件扩展名 | 输出模块系统 | 
| -------------- | ---------------------- | ----------------------------------- |
 | `album.mts` | `album.mjs` | ESM | 
 | `album.cts` | `album.cjs` | CJS | 
 | `album.ts` | `album.js` | 取决于 `package.json` 中的 `type` | 

### 在 ESM 和 CommonJS 中使用 `verbatimModuleSyntax`

`verbatimModuleSyntax` 可以帮助你更明确地说明你正在使用哪个模块系统。如果将 `verbatimModuleSyntax` 设置为 `true`，TypeScript 将会在你尝试在 ESM 文件中使用 `require` 或在 CJS 文件中使用 `import` 时报错。

例如，考虑这个使用 `export default` 语法的文件 `hello.cts`：

```ts twoslash
// @errors: 1286
// @verbatimModuleSyntax: true
// @module: NodeNext
// @moduleResolution: NodeNext
// @filename hello.cts

// hello.cts
const hello = () => {
  console.log("Hello!");
};

export { hello };
```

当 `verbatimModuleSyntax` 被启用时，TypeScript 在 `export default` 行会显示一个错误，告诉我们我们混合了不同的语法。

为了修复这个问题，我们需要使用 `export =` 的语法：

```tsx
// hello.cts

const hello = () => {
  console.log("Hello!");
};
export = { hello };
```

这将编译成发行版的 JavaScript 中的 `module.exports = { hello }`。

尝试使用ESM导入时，将显示警告。

```ts twoslash
// @errors: 1286
// @verbatimModuleSyntax: true
// @module: NodeNext
// @moduleResolution: NodeNext
// @filename hello.cts

import { z } from "zod";
```

这里的问题是使用 `require` 而不是 `import`：

```tsx
import zod = require("zod");

const z = zod.z;
```

注意，这种语法以一种奇特的方式结合了 `import` 和 `require`，这是一种专为 TypeScript 设计的语法，提供了对 CommonJS 模块的自动完成功能。

`verbatimModuleSyntax` 是一种很好的方式，可以早期发现这些问题，并确保你在正确的文件中使用了正确的模块系统。它与 `module: NodeNext` 配对非常良好。

## noEmit

`tsconfig.json` 中的 `noEmit` 选项告诉 TypeScript 不要将你的 TypeScript 代码编译成任何 JavaScript 文件。

```json
{
  "compilerOptions": {
    "noEmit": true
  }
}
```

这与 `module: "Preserve"` 配合起来效果很好 - 在这两种情况下，你是在告诉 TypeScript 一个外部工具将处理你的转译。

TypeScript 的默认值为 `false` - 所以如果你发现运行 `tsc` 时生成了 JavaScript 文件，而你不想这样，将 `noEmit` 设置为 `true`。

## 源码映射

TypeScript 可以生成源映射，将你的编译后的 JavaScript 代码回退到你的原始 TypeScript 代码。你可以通过在 `tsconfig.json` 文件中设置 `sourceMap` 为 `true` 来启用它们。

```json
{
  "compilerOptions": {
    "sourceMap": true
  }
}
```

当你用 Node 运行你的代码时，可以添加标志 `--enable-source-maps`：

```bash
node --enable-source-maps dist/index.js
```

现在，当你的编译后的 JavaScript 代码中出现错误时，堆栈跟踪会指向原始的 TypeScript 文件。

## 为库发布转译代码

一种非常常见的使用 TypeScript 的方式是构建供他人在项目中使用的库。在构建库时，你应在 `tsconfig.json` 文件中考虑几个额外的设置。

### `outDir`

`tsconfig.json` 中的 `outDir` 选项指定 TypeScript 应该输出编译后的 JavaScript 文件的目录。

当构建一个库时，常见做法是在项目根目录设置 `outDir` 到 `dist` 目录：

```json
{
  "compilerOptions": {
    "outDir": "dist"
  }
}
```

这可以与 `rootDir` 结合，以指定你的 TypeScript 文件的根目录：

```json
{
  "compilerOptions": {
    "outDir": "dist",
    "rootDir": "src"
  }
}
```

现在，`src/index.ts` 文件将被转译为 `dist/index.js`。

### 创建声明文件

我们已经讨论了如何使用 `.d.ts` 声明文件来为 JavaScript 代码提供类型信息，但到目前为止，我们只是手动创建了它们。

通过在 `tsconfig.json` 文件中设置 `"declaration": true`，TypeScript 将自动生成 `.d.ts` 文件，并将其保存在编译后的 JavaScript 文件旁边。

```json
{
  "compilerOptions": {
    "declaration": true
  }
}
```

例如，考虑这个 `album.ts` 文件：

```typescript
// inside album.ts

export interface Album {
  title: string;
  artist: string;
  year: number;
}

export function createAlbum(
  title: string,
  artist: string,
  year: number,
): Album {
  return { title, artist, year };
}
```

> 代码注释译文　内专辑。 ts

运行带有 `declaration` 选项的 TypeScript 编译器后，将生成项目 `dist` 目录下的 `album.js` 和 `album.d.ts` 文件。

这里是一份声明文件代码，包含类型信息：

```typescript
// album.d.ts

export interface Album {
  title: string;
  artist: string;
  year: number;
}

export declare function createAlbum(
  title: string,
  artist: string,
  year: number,
): Album;
```

和来自 TypeScript 的`album.js`文件编译结果：

```javascript
// album.js
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAlbum = void 0;
function createAlbum(title, artist, year) {
  return { title, artist, year };
}
exports.createAlbum = createAlbum;
```

现在，任何使用你库的人都能访问`.d.ts`文件中的类型信息。

### 声明映射

一个常见的库使用场景是在单体仓库中。单体仓库是一个包含多个库的集合，每个库都有自己的 `package.json`，可以被不同应用程序共享。这意味着你经常在同一时间开发库和使用它的应用程序。

例如，一个单体仓库可能看起来像这样：

```
monorepo
  ├── apps
  │   └── my-app
  │       └── package.json
  └── packages
      └── my-library
          └── package.json
```

然而，如果你在 `my-library` 的导入的 `my-app` 内部工作代码，你将会使用编译的 JavaScript 代码，而不是 TypeScript 源代码。  这意味着当 `CMD + click` 在导入上时，你将被带往 `.d.ts` 文件，而不是原来的 TypeScript 来源。

这是声明映射发挥作用的地方。它们提供从生成的 `.d.ts` 文件到原始 `.ts` 源文件之间的映射。

为了创建它们，应将 `declarationMap` 设置添加到你的 `tsconfig.json` 文件中，同时设置 `sourceMap` 设置：

```json
{
  "compilerOptions": {
    "declarationMap": true,
    "sourceMap": true
  }
}
```

随着这个选项的到位，TypeScript 编译器将同时生成 `.d.ts` 文件的 `.d.ts.map` 文件。  现在，当你在 `my-app` 的导入上 `CMD + click` 时，你将被带往 `my-library` 的 TypeScript 原始源文件。

当你的库在 `npm` 上时，这可能不太实用，除非你也打包源文件——但这超出了本书的范围。在单个仓库中，声明映射是一项巨大的提高效率的改进。

## jsx

TypeScript 内置支持将 JSX 格式语法进行转译，这是一种用于 JavaScript 的语法扩展，允许你在 JavaScript 文件中编写类似 HTML 的代码。在 TypeScript 中，这些需要写在扩展名为 `.tsx` 的文件中。

```tsx
// Component.tsx
const Component = () => {
  return <div />;
};
```

`jsx` 选项告诉 TypeScript 如何处理 JSX 标签，并有五个可能的值。最常见的有 `preserve`、`react` 和 `react-jsx`。这里解释每个的用途：

- `preserve`：保留 JSX 语法不变。
- `react`: 将 JSX 转换为 `React.createElement` 调用。适用于 React 16 以及更早的版本。
- `react-jsx`: 将 JSX 转换为 `_jsx` 调用，并自动导入 `react/jsx-runtime`。适用于 React 17 及 later。

## 管理多份 TypeScript 配置

随着项目规模和复杂度的增加，同一个项目中常常会存在不同的环境或目标。

例如，你的单个仓库可能包括一个客户端应用和一个服务器端 API，它们有不同的要求和配置。

这意味着你可能需要为项目不同部分分别设置不同的 `tsconfig.json` 配置。在这一部分，我们将查看如何将多个 `tsconfig.json` 文件组合在一起。

### 如何找到 `tsconfig.json`

在多个 `tsconfig.json` 文件的工程中，你的 IDE 需要知道每个文件要使用哪个文件。  它通过寻找当前相关 `.ts` 文件的最接近的 `tsconfig.json` 来确定要使用哪一个。

例如，给定这个文件结构：

```
project
  ├── client
  │   └── tsconfig.json
  ├── server
  │   └── tsconfig.json
  └── tsconfig.json
```

`client` 目录内的文件将使用 `client/tsconfig.json` 文件，而 `server` 目录内的文件将使用 `server/tsconfig.json` 文件。  `project` 目录内任何不在 `client` 或 `server` 中的东西，都会在项目根部使用 `tsconfig.json` 文件。

这表示 `client/tsconfig.json` 可以包含针对客户端应用的特定设置，例如添加 `dom` 类型：

```json
{
  "compilerOptions": {
    // ...other options
    "lib": ["es2022", "dom", "dom.iterable"]
  }
}
```

但 `server/tsconfig.json` 可以包含针对服务器端应用的特定设置，例如删除 `dom` 类型：

```json
{
  "compilerOptions": {
    // ...other options
    "lib": ["es2022"]
  }
}
```

#### 多份 `tsconfig.json` 与全局声明

具有多个 `tsconfig.json` 文件的有用特性是，全局变量绑定到单一配置文件。

例如，说 `server` 目录中的声明文件 `server.d.ts` 有一个 `ONLY_ON_SERVER` 变量的全局声明。  此变量将仅在 `server` 配置中的一部分文件中可用：

```tsx
// inside server/server.d.ts
declare const ONLY_ON_SERVER: string;
```

> 代码注释译文　服务器/服务器内

尝试在 `client` 配置的一部分中使用 `ONLY_ON_SERVER` 将导致错误：

```ts twoslash
// @errors: 2304
// inside client/index.ts
console.log(ONLY_ON_SERVER);
```

> 代码注释译文　客户端/索引.ts 内部

这一特性在处理来自 Jest 或 Cypress 等测试工具的环境特定变量或全局变量时非常有用，可以避免污染全局作用域。

### 继承配置

当你有多个 `tsconfig.json` 文件时，常见的情况是它们之间有共享的设置：

```tsx
// client/tsconfig.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "Preserve",
    "esModuleInterop": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "lib": [
      "es2022",
      "dom",
      "dom.iterable"
    ],
    "jsx": "react-jsx",
  }
}

// server/tsconfig.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "Preserve",
    "esModuleInterop": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "lib": [
      "es2022"
    ]
  },
}
```

而不是在 `client/tsconfig.json` 和 `server/tsconfig.json` 中重复相同的设置，我们可以创建一个新的 `tsconfig.base.json` 文件，它可以从其他文件中扩展。

常见的设置可以移到 `tsconfig.base.json` 中：

```tsx
// tsconfig.base.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "Preserve",
    "esModuleInterop": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true
  }
}
```

然后，`client/tsconfig.json` 会扩展基础配置，通过 `extends` 选项指向 `tsconfig.base.json` 文件：

```tsx
// client/tsconfig.json
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "lib": [
      "es2022",
      "dom",
      "dom.Iterable"
    ],
    "jsx": "react-jsx"
  }
}
```

The `server/tsconfig.json` 会做到同样的事情：

```tsx
// server/tsconfig.json
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "lib": [
      "es2022"
    ]
  }
}
```

这种做法在单体项目中尤为有用，其中多个不同的 `tsconfig.json` 文件可能需要引用同一个基础配置。

任何对基础配置的更改都会被 `client` 和 `server` 配置自动继承。然而，需要注意的是，使用 `extends` 只会复制基础配置中的 `compilerOptions`，不会复制其他设置如 `include` 或 `exclude`（这些用于指定要包含或排除的文件）。

```json
{
  "compilerOptions": {}, // Will be inherited by 'extends'
  "include": [], // Will NOT be inherited by 'extends'
  "exclude": [] // Will NOT be inherited by 'extends'
}
```

> 代码注释译文　将由“ extends” 继承 ｜ NOT 会被“ extends” 继承

### `--project`

现在我们有一组组织良好的 `tsconfig.json` 文件，这些文件共享一些共同的设置。在 IDE 中，这个设置工作正常，IDE 根据文件的位置自动检测使用哪个 `tsconfig.json` 文件。

但如果我们想运行一个检查整个项目的所有命令呢？

为此，我们需要使用 `tsc` 命令，并通过 `--project` 标志指向每个 `tsconfig.json` 文件。

```bash
tsc --project ./client/tsconfig.json
tsc --project ./server/tsconfig.json
```

这在少量配置情况下可以工作良好，但随着配置数量的迅速增长，它会变得非常复杂。

### 项目引用

为简化这一过程，TypeScript 提供了一个称为项目参考的特性。该特性允许你指定一组相互依赖的项目，并且 TypeScript 会按正确顺序构建它们。

你可以配置项目根目录下的一个 `tsconfig.json` 文件，该文件引用 `client` 和 `server` 的配置：

```tsx
// tsconfig.json
{
  "references": [
    {
      "path": "./client/tsconfig.json"
    },
    {
      "path": "./server/tsconfig.json"
    }
  ],
  "files": []
}
```

注意，上面还有一个空的 `files` 数组。这用来防止根 `tsconfig.json` 自己检查任何文件——它只是引用其他配置文件。

接下来，我们需要将 `composite` 选项添加到 `tsconfig.base.json` 文件中。这个选项告诉 TypeScript，`client` 和 `server` 是需要通过项目参考来运行的子项目配置。

```tsx
// tsconfig.base.json
{
  "compilerOptions": {
    // ...other options
    "composite": true
  },
}
```

现在，从根目录，我们可以使用 `tsc` 命令，并带 `-b` 参数来运行每个项目：

```bash
tsc -b
```

减号 `-b` 标志告诉 TypeScript 运行项目参考。这将按正确顺序类型检查并构建 `client` 和 `server` 配置。

当第一次运行时，`client` 和 `server` 目录中将创建一些 `.tsbuildinfo` 文件。这些文件用于 TypeScript 缓存项目信息，从而加快后续的构建过程。

所以，总结一下：

- 项目参考允许你使用单个 `tsc` 命令运行多个 `tsconfig.json` 文件。
- 每个子配置文件中都应包含 `composite: true` 的 `tsconfig.json` 文件。
- root `tsconfig.json` 文件应该有一个 `references` 数组，指向每个子配置，`files: []` 防止它自己检查任何文件。
- 运行 `tsc -b` 从根目录构建所有配置。
- 每个 `tsconfig.json` 都有自己的全局作用域，全局变量不会在配置之间共享。
- `.tsbuildinfo` 文件将被创建在每个子配置中，以加快后续构建的速度。

项目参考可以用于管理各种类型的 TypeScript 项目。它们尤其在你只想让某些全局变量影响项目中的特定部分时很有用，例如 `dom` 或测试框架中添加到全局作用域的类型。
