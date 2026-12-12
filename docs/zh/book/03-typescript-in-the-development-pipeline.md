# 第 3 章　开发流程中的 TypeScript

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](02-ide-superpowers.md) · [下一章](04-essential-types-and-annotations.md) · [英文原文](../../original/book/03-typescript-in-the-development-pipeline.md) · [译文目录](../README.md)

我们已经了解了 JavaScript 和 TypeScript 的关系，也看过 TypeScript 怎样改善开发体验。现在来看看 TypeScript 在实际开发流程中的位置。

作为例子，我们将使用 TypeScript 构建一个 Web 应用程序。但 TypeScript 也可以在 JavaScript 能够使用的任何地方 - 如 Node、Electron、React Native 或其他任何应用程序 - 使用。

## 在浏览器中运行 TypeScript 的问题

考虑这个 TypeScript 文件 `example.ts`，其中包含一个 `run` 函数，该函数会将消息记录到控制台：

```ts twoslash
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

除了 `example.ts` 文件之外，我们还有一个基本的 `index.html` 文件，在脚本标签中引用 `example.ts` 文件。

```html
<!DOCTYPE html>

<html lang="en">
  <head>
    <meta charset="UTF-8" />

    <title>My App</title>
  </head>

  <body>
    <script src="example.ts"></script>
  </body>
</html>
```

然而，当我们尝试在浏览器中打开 `index.html` 文件时，会在控制台看到一个错误。

```
Unexpected token ':'
```

TypeScript 文件中没有红色线，为什么会出现这种情况？

### 运行环境对 TypeScript 的支持

问题在于，浏览器（以及像 Node.js 这样的其他运行时）无法理解 TypeScript 本身，它们只理解 JavaScript。

在 `run` 函数的情况下，函数声明中的 `: string` 后面的 `message` 不是有效的 JavaScript：

```ts twoslash
const run = (message: string) => {
  // `: string` is not valid JavaScript!

  console.log(message);
};
```

去掉 `: string` 使得看起来更像 JavaScript，但 TypeScript 在 `message` 下面显示了一个错误。

```ts twoslash
// @errors: 7006
const run = (message) => {};
```

在 VS Code 中 hovering over 红色的波浪线，我们可以看到 TypeScript 的错误信息指出 `message` 声明隐式地具有 `any` 类型。

我们之后会深入探讨这个特定错误的含义，但目前的要点是，我们的 `example.ts` 文件包含浏览器无法理解的语法，但当我们将其删除时，TypeScript CLI 不满意。

为此，我们需要将浏览器理解我们的 TypeScript 代码，将其转换为 JavaScript。

## 转译 TypeScript

将 TypeScript 转换为 JavaScript（称为“转编”）可以由 TypeScript 命令行工具 `tsc` 来处理，当您安装 TypeScript 时，`tsc` 会自动安装。但在此之前，我们需要设置我们的 TypeScript 项目。

打开终端，导航到 `example.ts` 和 `index.html` 的父目录。

要确认 TypeScript 是否已安装，请在终端运行 `tsc --version`。如果能看到版本号，就准备好了。否则，请用 pnpm 全局安装 TypeScript。

```bash
pnpm add -g typescript
```

随着我们的终端打开正确的目录并安装了 TypeScript，我们可以初始化我们的 TypeScript 项目。

### 初始化 TypeScript 项目

为了使 TypeScript 知道如何编译我们的代码，我们需要在项目根目录创建一个 `tsconfig.json` 文件。

运行以下命令将生成 `tsconfig.json` 文件：

```bash
tsc --init
```

在刚刚创建的 `tsconfig.json` 文件中，将找到一些有用的初始配置选项，以及许多其他被注释掉的选项。

现在，我们只使用默认值：

```json
// excerpt from tsconfig.json
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

> 代码注释译文　节选自 tsconfig.json。

With our `tsconfig.json` 文件 in place, we can begin transpilation.

### 运行 `tsc`

运行 `tsc` 命令在终端中，不带任何参数，将利用 `tsconfig.json` 中的默认设置，并将项目中的所有 TypeScript 文件编译为 JavaScript。

```bash
tsc
```

在這種情況下，這意味著我們的 `example.ts` 文件中的 TypeScript 代碼將被轉換為 `example.js` 文件中的 JavaScript 代碼。

在 `example.js` 中，我们可以看到 TypeScript 的语法已经被转译成 JavaScript：

```javascript
// Inside of the example.js file

"use strict";

const run = (message) => {
  console.log(message);
};

run("Hello!");
```

> 代码注释译文　实例.js 文件的内部

现在我们有了 JavaScript 文件，就可以更新 `index.html` 文件，将其引用 `example.js` 而不是 `example.ts`：

```html
// inside of index.html

<script src="example.js"></script>
```

> 代码注释译文　内置索引.html

打开浏览器中的 `index.html` 文件现在会显示预期的 "Hello!" 输出在控制台中，不会有错误！

### TypeScript 会改变我的 JavaScript 吗？

看我们的 JavaScript 文件，我们可以看到从 TypeScript 代码中变化有多么小。

```javascript
"use strict";

const run = (message) => {
  console.log(message);
};

run("Hello!");
```

删除了 `run` 函数的 `: string`，并在文件顶部添加了 `"use strict";`。其他部分保持不变。

这是 TypeScript 的一项关键指导原则——它在 JavaScript 上提供了一层薄薄的语法层，但不会改变你的代码行为。它不会添加运行时验证，也不会试图优化代码的性能。

它只是添加类型（以提供更好的开发体验），然后在将代码转换为 JavaScript 时再移除这些类型。

> 有一些例外情况，例如枚举类型、命名空间和类参数属性 - 我们会 later 处理这些。

### 关于版本控制

我们成功地将我们的 TypeScript 代码移植为 JavaScript，但我们也添加了一个新的文件到项目中。在项目根目录添加一个 `.gitignore` 文件，并包括 `*.js`，可以防止 JavaScript 文件被纳入版本控制。

这很重要，因为它向其他使用该仓库的开发者表明，`*.ts` 文件是 JavaScript 的源文件。

## 在监听模式下运行 TypeScript

你可能会注意到一些事情。如果你对你的 TypeScript 文件进行了某些更改，你需要再次运行 `tsc` 才能在浏览器中看到更改。

这会很快变得老了。你可能会忘记它， wondering 为什么你的更改还没在浏览器中显示。幸运的是，TypeScript CLI 有一个 `--watch` 标志，会自动在保存时重新编译你的 TypeScript 文件：

```
tsc --watch
```

要看到它在实践中应用，打开 VS Code，将 `example.ts` 和 `example.js` 文件并排打开。

如果将 `example.ts` 中的 `message` 被传递到 `run` 函数中，则会自动看到 `example.js` 文件的更新。

## TypeScript CLI 报错

如果 `tsc` 遇到错误，它将在终端中显示错误信息，错误文件将在 VS Code 中用红色的波浪线标记。

例如，尝试在 `example.ts` 中的 `run` 函数里将 `message: string` 改为 `message: number`。

```ts twoslash
// @errors: 2345
const run = (message: number) => {
  console.log(message);
};

run("Hello world!");
```

终端中，`tsc`将显示一个错误消息：

```
// inside the terminal

Argument of type 'string' is not assignable to parameter of type 'number'.

run("Hello world!");

Found 1 error. Watching for file changes.

```

> 代码注释译文　终端内部

将更改反转回 `message: string` 将会消除错误，`example.js` 文件将再次自动更新。

运行 `tsc` 在监视模式下对自动编译 TypeScript 文件并捕捉你在编写代码时出现的错误极为有用。

它在大型项目中尤其有用，因为它可以检查整个项目。这与你当前打开的文件的 IDE 所显示的错误不同。

## 现代框架中的 TypeScript

我们目前的设置相当简单。一个 TypeScript 文件，一个 `tsc –watch` 命令，以及一个 JavaScript 文件。但为了构建一个前端应用，我们需要做很多事情。我们需要处理 CSS、压缩、打包，还有许多其他事情。TypeScript 无法帮助我们完成所有这些。

幸运的是，有许多前端框架可以帮助。

Vite 是一个前端工具包的示例，它不仅将 `.ts` 文件编译为 `.js` 文件，还提供了一个开发服务器和热模块替换（HMR）。在 HMR 设置下，您可以无需手动刷新页面，即可在浏览器中看到代码更改的反映。

但有一个缺点。虽然 Vite 和其他工具会将 TypeScript 转换为 JavaScript，但它们默认不提供类型检查。这意味着你可能会在代码中引入错误，而 Vite 会继续运行开发服务器而不通知你。它甚至可能允许这些错误进入生产环境，因为它们不知道什么是对的。

所以，我们仍需要 TypeScript 命令行工具来捕捉错误。但如果 Vite 负责编译我们的代码，我们就不需要 TypeScript 来做这件事了。

### 将 TypeScript 用作静态检查工具

幸运的是，我们可以配置 TypeScript 的CLI，使其在不干扰我们其他工具的情况下进行类型检查。

在 `tsconfig.json` 文件中，有一个名为 `noEmit` 的选项，用于告诉 `tsc` 是否生成 JavaScript 文件。

通过将 `noEmit` 设置为 `true`，在运行 `tsc` 时将不会生成 JavaScript 文件。这使得 TypeScript 更像一个 linters 而不是编译器。这使得 `tsc` 成为 CI/CD 系统中一个很好的补充，因为可以防止将包含 TypeScript 错误的拉取请求合并。

书中稍后我们将更深入地探讨应用开发中更高级的 TypeScript 配置。
