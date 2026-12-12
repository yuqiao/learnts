# 类型声明

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/type-declarations.md) · [译文目录](../README.md)

在整个你读到的章节中，我们一直在展示基本的 TypeScript 概念，使用所有 JavaScript 运行时中存在的内置函数。然而，今天几乎所有的 JavaScript 都包含许多完成共同任务的库。拥有类型的应用程序部分，你的代码将大大改善你的 TypeScript 体验。这些类型是从哪里来的？

## 类型声明长什么样？

假设你写一些代码像这样：

```ts twoslash
// @errors: 2339
const k = Math.max(5, 6);
const j = Math.mix(7, 8);
```

TypeScript 怎么知道 `max` 存在，但并不 `mix`，尽管 `Math` 的实现不是你代码的一部分？

答案是，有 _delation 文件_描述这些内置对象。  声明文件提供了一个方法，可以将一些类型或值的存在声明为_declare_，而实际上并没有为这些值提供执行。

## `.d.ts` 文件

TypeScript 主要有两种文件。  `.ts` 文件是包含类型和可执行代码的_执行_文件。  这些是产生 `.js` 输出的文件，并且是你通常会写代码的地方。

`.d.ts` 文件是包含 _只包含_类型信息的文件_声明。 这些文件不产生 `.js` 输出;它们只用于类型检查。  我们以后会更多地学习如何写出自己的声明文件。

## 内置类型定义

TypeScript 包括 JavaScript 运行时所有可使用的标准内置 APIs 的声明文件。这包括类似 `string` 或 `function` 等内置类型的方法和属性，如 `Math` 和 `Object` 等顶级名称，以及它们相关的类型。默认情况下，TypeScript 还包括类型，用于浏览器内部运行时可用的事物，如 `window` 和 `document`;这些被统称为 DOM APIs。

TypeScript 用图案 `lib.[something].d.ts` 命名了这些声明文件。  如果你浏览到一个带有这个名字的文件，你可以知道，你正在处理一些内置的平台部分，而不是用户代码。

### `target` 设置

你可用的方法，属性，和函数实际根据 JavaScript 代码的 _version_ 运行而变化。例如，字符串的 `startsWith` 方法只从 JavaScript 的版本开始，称为_ECMAScript 6_。

了解什么版本的 JavaScript  你的代码最终运行很重要，因为你不想使用 APIs 是从一个更新的版本比你部署的平台。这是 [`target`](https://www.typescriptlang.org/tsconfig#target) 编译器设置中的一款函数。

TypeScript 帮助解决了这个问题，因为它根据你的 [`target`](https://www.typescriptlang.org/tsconfig#target) 设置默认包含哪些 `lib` 文件。例如，如果 [`target`](https://www.typescriptlang.org/tsconfig#target) 是 `ES5`，如果尝试使用 `startsWith` 方法，你会看到一个错误，因为方法只在 `ES6` 或以后使用。

### `lib` 设置

[`lib`](https://www.typescriptlang.org/tsconfig#lib) 设置允许对其中的内置声明文件进行更精细的控制，在你的程序中可以使用。 更多信息请参看 [`lib`](https://www.typescriptlang.org/tsconfig#lib) 上的文档页。

## 外部定义

对于非建置的 APIs，有多种方法可以获取声明文件。 如何做到这一点取决于你得到类型的确切库。

### 随包提供的类型

如果你使用的库作为 npm 软件包发布，它可能包括类型声明文件，作为它已经发行的一部分。  你可以读取工程的文档以查找，或者只是尝试导入软件包，看看 TypeScript 是否能够自动为你解析类型。

如果你是软件包作者，考虑用软件包捆绑类型定义，你可以在 [捆绑类型定义](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html#including-declarations-in-your-npm-package) 上读取我们的指南。

### DefinitelyTyped 与 `@types`

[绝对 Typed 仓库](https://github.com/DefinitelyTyped/DefinitelyTyped/) 是集权的 Repo 存储声明文件，用于数千个库。 绝大多数常用库都有声明文件，可使用 Overtiped。

在绝对 Typed 上的定义也自动在 `@types` 作用域下发布到 npm 上。  类型包的名称总是与基础包本身的名称相同。  例如，如果安装了 `react` npm 软件包，可以通过运行安装相应的类型软件包

```sh
npm install --save-dev @types/react
```

TypeScript 在 `node_modules/@types` 下自动找到类型定义，因此不需要其他步骤来获取这些类型在你的程序中可用。

### 自己编写定义

在库没有捆绑自己的类型，也没有绝对 Typed 上的定义的不寻常的事件中，你可以自己写声明文件。 指南见附录 [写入声明文件](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html)。

如果你想要不写声明文件来默哀对某个模块的警告，也可以在你的工程中将一个空声明放入 `.d.ts` 文件中，从而快速声明模块的类型 `any`。例如，如果想要使用一个名为 `some-untyped-module` 的模块而无需定义，则会写：

```ts twoslash
declare module "some-untyped-module";
```
