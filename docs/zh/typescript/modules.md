# 模块

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/modules.md) · [译文目录](../README.md)

JavaScript 有着处理模块化代码的不同方法的悠久历史。  自 2012 年起，TypeScript 就对很多这些格式实施支持，但随着时间的推移，社区和 JavaScript 规格已经聚合到一种名为 ES 模块(或 ES6 模块)的格式上。  你可能知道这是 `import`/`export` 语法。

ES 模块于 2015 年被添加到 JavaScript 光谱中，到 2020 年，在大多数网页浏览器和 JavaScript 运行时中都得到了广泛支持。

手册的重点将涵盖 ES 模块及其流行的预判 CommonJS `module.exports =` 语法，可以在 [模块](https://www.typescriptlang.org/docs/handbook/modules.html) 下的参考章节中找到其他模块模式的信息。

## JavaScript 模块的定义方式

TypeScript 中，和 ECMAScript 中一样，任何包含顶级 `import` 或 `export` 的文件都被认为是一个模块。

反之，一个没有任何顶级导入或导出声明的文件，则被视为一个脚本，其内容可在全局作用域中获取(因此也可以到模块)。

模块在自己的作用域范围内执行，而不是在全球作用域范围内执行。这意味着在模块中声明的变量，函数，类等在模块之外是看不见的，除非它们使用导出形式之一明确出口。反之，要消耗从不同的模块出口的变量，函数，类，接口等，必须使用导入形式之一进口。

## 非模块文件

在开始前，重要的是要理解 TypeScript 认为模块是什么。  JavaScript 规格声明，任何没有 `import` 声明，`export`，或顶级 `await` 的 JavaScript 文件，都应被视为脚本，而不是模块。

在一个脚本文件变量和类型被声明为共享的全球作用域中，并且假设你会使用 [`outFile`](https://www.typescriptlang.org/tsconfig#outFile) 编译器选项将多个输入文件合并到一个输出文件，或者使用你 HTML 中的多个 `<script>` 标记来加载这些文件(按正确的顺序！)。

如果你的文件目前没有 `import` s 或 `export` s，但你想要被当作模块处理，请添加此行：

```ts twoslash
export {};
```

将更改文件为模块输出无任何文件。这个语法不管你的模块目标如何都有效。

## TypeScript 中的模块

<blockquote class='bg-reading'>
<p> 附加读数：<br /> <a href='https://exploringjs.com/impatient-js/ch_modules.html#overview-syntax-of-ecmascript-modules'> 病人 JS(摩度) </a> <br/> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules'> MDN：JavaScript 模块 </a> <br/>
   </p>
</blockquote>

在 TypeScript 中写入基于模块的代码时，有三个主要问题需要考虑：

- **语法**：我想用什么语法来进行导入和导出的东西？
- ** 模块分辨率**：模块名称(或路径)与磁盘上的文件之间有什么关系？
- ** 模块输出目标**：我所排放的 JavaScript 模块是什么样子？

### ES 模块语法

文件可以通过 `export default` 声明主导出：

```ts twoslash
// @filename: hello.ts
export default function helloWorld() {
  console.log("Hello, world!");
}
```

然后通过下列方式导入：

```ts twoslash
// @filename: hello.ts
export default function helloWorld() {
  console.log("Hello, world!");
}
// @filename: index.ts
// ---cut---
import helloWorld from "./hello.js";
helloWorld();
```

除了默认的导出之外，还可以通过 `export` 省略 `default`，使变量和函数的导出以上：

```ts twoslash
// @filename: maths.ts
export var pi = 3.14;
export let squareTwo = 1.41;
export const phi = 1.61;

export class RandomNumberGenerator {}

export function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}
```

这些可以通过 `import` 语法在另一个文件中使用：

```ts twoslash
// @filename: maths.ts
export var pi = 3.14;
export let squareTwo = 1.41;
export const phi = 1.61;
export class RandomNumberGenerator {}
export function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}
// @filename: app.ts
// ---cut---
import { pi, phi, absolute } from "./maths.js";

console.log(pi);
const absPhi = absolute(phi);
//    ^?
```

### 更多的导入语法

导入可以使用类似 `import {old as new}` 的格式重新命名：

```ts twoslash
// @filename: maths.ts
export var pi = 3.14;
// @filename: app.ts
// ---cut---
import { pi as π } from "./maths.js";

console.log(π);
//          ^?
```

可将上述语法混合并匹配为单 `import`：

```ts twoslash
// @filename: maths.ts
export const pi = 3.14;
export default class RandomNumberGenerator {}

// @filename: app.ts
import RandomNumberGenerator, { pi as π } from "./maths.js";

RandomNumberGenerator;
// ^?

console.log(π);
//          ^?
```

你可以将所有导出的对象都使用 `* as name` 将其放入一个命名空间：

```ts twoslash
// @filename: maths.ts
export var pi = 3.14;
export let squareTwo = 1.41;
export const phi = 1.61;

export function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}
// ---cut---
// @filename: app.ts
import * as math from "./maths.js";

console.log(math.pi);
const positivePhi = math.absolute(math.phi);
//    ^?
```

你可以通过 `import "./file"` 导入一个文件，并且 _ not_ 将任何变量包含到你的当前模块中：

```ts twoslash
// @filename: maths.ts
export var pi = 3.14;
// ---cut---
// @filename: app.ts
import "./maths.js";

console.log("3.14");
```

在这种情况下，`import` 号什么也没有做。  然而，`maths.ts` 中的所有代码都得到了评价，这可能会引发影响其他对象的副作用。

#### TypeScript 特定的 ES 模块语法

类型可以使用与 JavaScript 值相同的语法进行导出和导入：

```ts twoslash
// @filename: animal.ts
export type Cat = { breed: string; yearOfBirth: number };

export interface Dog {
  breeds: string[];
  yearOfBirth: number;
}

// @filename: app.ts
import { Cat, Dog } from "./animal.js";
type Animals = Cat | Dog;
```

TypeScript 扩展了 `import` 语法，有两个概念用于声明一个类型的导入：。

##### `import type`

是一个导入语句，它可以 _ 只 _ 导入类型：

```ts twoslash
// @filename: animal.ts
export type Cat = { breed: string; yearOfBirth: number };
export type Dog = { breeds: string[]; yearOfBirth: number };
export const createCatName = () => "fluffy";

// @filename: valid.ts
import type { Cat, Dog } from "./animal.js";
export type Animals = Cat | Dog;

// @filename: app.ts
// @errors: 1361
import type { createCatName } from "./animal.js";
const name = createCatName();
```

##### 内联 `type` 导入

TypeScript 4.5 还可将个别进口品的前缀改为：`type` 以表示输入的参考物属于以下类型：

```ts twoslash
// @filename: animal.ts
export type Cat = { breed: string; yearOfBirth: number };
export type Dog = { breeds: string[]; yearOfBirth: number };
export const createCatName = () => "fluffy";
// ---cut---
// @filename: app.ts
import { createCatName, type Cat, type Dog } from "./animal.js";

export type Animals = Cat | Dog;
const name = createCatName();
```

两者加在一起，可以让一个非 TypeScript 转盘，如巴贝尔，swc 或 esbuild 知道什么是导入可以安全移除的。

#### 具有 CommonJS 行为的 ES 模块语法

TypeScript 有 ES 模块语法，它与 CommonJS 和 AMD `require` 相关。使用 ES 模块的导入大多是 _ 对于这些环境来说，_ 与 `require` 相同，但是这个语法保证了你 TypeScript 文件与 CommonJS 输出的 1 到 1 匹配：

```ts twoslash
/// <reference types="node" />
// @module: commonjs
// ---cut---
import fs = require("fs");
const code = fs.readFileSync("hello.ts", "utf8");
```

你可以在 [模块参考页](https://www.typescriptlang.org/docs/handbook/modules.html#export--and-import--require) 中更多地了解这个语法。

## CommonJS 语法

CommonJS 是 npm 上大多数模块的交付格式。  即使你正在使用上面的 ES 模块语法进行写法，简略地理解 CommonJS 语法如何工作，也会帮助你更容易调试。

### 导出

标识符通过将 `exports` 属性设置在名为 `module` 的全局上来导出。

```ts twoslash
/// <reference types="node" />
// ---cut---
function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}

module.exports = {
  pi: 3.14,
  squareTwo: 1.41,
  phi: 1.61,
  absolute,
};
```

然后这些文件可以通过 `require` 语句导入：

```ts twoslash
// @module: commonjs
// @filename: maths.ts
/// <reference types="node" />
function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}

module.exports = {
  pi: 3.14,
  squareTwo: 1.41,
  phi: 1.61,
  absolute,
};
// @filename: index.ts
// ---cut---
const maths = require("./maths");
maths.pi;
//    ^?
```

或者可以使用 JavaScript 中的解构特性简化一个位：

```ts twoslash
// @module: commonjs
// @filename: maths.ts
/// <reference types="node" />
function absolute(num: number) {
  if (num < 0) return num * -1;
  return num;
}

module.exports = {
  pi: 3.14,
  squareTwo: 1.41,
  phi: 1.61,
  absolute,
};
// @filename: index.ts
// ---cut---
const { squareTwo } = require("./maths");
squareTwo;
// ^?
```

### CommonJS 和 ES 模块的互操作性

CommonJS 和 ES 模块的特征存在关于默认导入和模块命名空间对象导入的区别的错配。  TypeScript 有一个编译器旗，以减少两组不同的制约与 [`esModuleInterop`](https://www.typescriptlang.org/tsconfig#esModuleInterop) 的摩擦。

## TypeScript 的模块解析选项

模块分辨率是从 `import` 或 `require` 语句中取出字符串的过程，并确定字符串指的是什么文件。

TypeScript 包含两个分辨率策略：经典和节点。 经典，编译器选项 [`module`](https://www.typescriptlang.org/tsconfig#module) 不是 `commonjs` 时的默认值，包含在后向兼容性上。 节点策略复制 Node.js 在 CommonJS 模式下的工作方式，并附加 `.ts` 和 `.d.ts` 的检查。

有许多 TSConfig 旗影响 TypeScript 内部的模块策略：[`moduleResolution`](https://www.typescriptlang.org/tsconfig#moduleResolution)，[`baseUrl`](https://www.typescriptlang.org/tsconfig#baseUrl)，[`paths`](https://www.typescriptlang.org/tsconfig#paths)，[`rootDirs`](https://www.typescriptlang.org/tsconfig#rootDirs)。

欲了解这些战略如何运作的全部细节，请查看 [模块决议](https://www.typescriptlang.org/docs/handbook/modules/reference.html#the-moduleresolution-compiler-option) 参考页。

## TypeScript 的模块输出选项

有两个选项影响释放的 JavaScript 输出：

- [`target`](https://www.typescriptlang.org/tsconfig#target)，它决定哪些 JS 特性被降级(转换为在旧的 JavaScript 运行时运行)，哪些特性被保留完好
- [`module`](https://www.typescriptlang.org/tsconfig#module) 用于确定模块相互间互动的代码

你使用的 [`target`](https://www.typescriptlang.org/tsconfig#target) 是由 JavaScript 运行时中可用的特性决定的，你期望运行 TypeScript 代码。这可能是：你支持的最古老的网页浏览器，你期望运行的 Node.js 的最低版本，或者来自你运行时的独特限制——比如 Electron。

模块之间的所有通信都通过模块加载器发生，编译器选项 [`module`](https://www.typescriptlang.org/tsconfig#module) 决定使用哪个。  运行时的模块装载器负责在模块执行前查找并执行其所有依赖性。

例如，这里是一个使用 ES 模块语法的 TypeScript 文件，显示 [`module`](https://www.typescriptlang.org/tsconfig#module) 的几个不同的选项：

```ts twoslash
// @filename: constants.ts
export const valueOfPi = 3.142;
// @filename: index.ts
// ---cut---
import { valueOfPi } from "./constants.js";

export const twoPi = valueOfPi * 2;
```

### `ES2020`

```ts twoslash
// @showEmit
// @module: es2020
// @noErrors
import { valueOfPi } from "./constants.js";

export const twoPi = valueOfPi * 2;
```

### `CommonJS`

```ts twoslash
// @showEmit
// @module: commonjs
// @noErrors
import { valueOfPi } from "./constants.js";

export const twoPi = valueOfPi * 2;
```

### `UMD`

```ts twoslash
// @showEmit
// @module: umd
// @noErrors
import { valueOfPi } from "./constants.js";

export const twoPi = valueOfPi * 2;
```

> 注意 ES2020 与原 `index.ts` 实际上相同。

你可以看到所有可用的选项，以及它们释放的 JavaScript 代码在 [`module` 的参考文献](https://www.typescriptlang.org/tsconfig#module) 中的样子。

## TypeScript 命名空间

TypeScript 有自己的模块格式，称为 `namespaces`，它之前就已经达到了 ES 模块标准。这种语法有许多有用的功能来创建复杂的定义文件，仍然可以看到主动使用 [绝对为 Tyed](https://github.com/DefinitelyTyped/DefinitelyTyped)。命名空间中的大多数特性虽然没有贬值，但都存在于 ES 模块中，我们建议你们用这个来配合 JavaScript 的方向。你可以在 [命名空间参考页](https://www.typescriptlang.org/docs/handbook/namespaces.html) 中更多地了解命名空间。
