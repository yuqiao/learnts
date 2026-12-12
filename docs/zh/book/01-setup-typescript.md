# 第 1 章　搭建 TypeScript 环境

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [下一章](02-ide-superpowers.md) · [英文原文](../../original/book/01-setup-typescript.md) · [译文目录](../README.md)

在深入学习 TypeScript 之前，先花点时间了解它的基础——JavaScript。

JavaScript 让网页有了交互能力。现代网站多少都会用到它。网站越复杂，对应的 JavaScript 代码通常也越复杂。

JavaScript 诞生之初，设计者并没有把构建复杂系统作为目标。

如果你在 2000 年代开发过 JavaScript 应用，大概还记得当时写代码有多费劲。IDE（集成开发环境）缺少自动补全、行内报错等基本功能。调用函数时，你很难知道自己有没有把正确的实参传给正确的函数。后来用户对网络体验的要求越来越高，JavaScript 开发也随之变得棘手。

重构代码时尤其如此。假如你改了一个函数签名，就得在整个代码库中逐一找到并更新它的调用位置。这可能要花上几个小时。即使如此，部署到生产环境前，你也很难保证每一处都改对了。

## TypeScript 的起源

随着这些局限越来越明显，开发者开始寻找更好的 JavaScript 开发方式。

2010 年前后，微软注意到，内部不少团队正在使用一个叫 Script#（ScriptSharp）的社区项目来开发 JavaScript 应用。开发者可以用 C# 写代码，再把它转换成 JavaScript。C# 提供了许多适合构建大型应用的功能，改善了这些团队的开发体验。许多团队甚至发现，只有这样才能让大型团队一起开发复杂的应用。

微软让 C# 的设计者 Anders Hejlsberg 调查这一现象。调查的结果让他惊讶。为了用上自己习惯的那些强大的 IDE 功能，开发者居然愿意换一种完全不同的语言来写代码。

于是他想到，能否设计一种更接近 JavaScript 的语言，同时补齐 JavaScript 缺少的那些 IDE 功能？

TypeScript 就这样诞生了。没错，C# 和 TypeScript 的设计者是同一个人。挺厉害吧。

问世十多年后，TypeScript 已经成为现代开发的常用语言。按许多指标衡量，它的受欢迎程度甚至超过了 JavaScript。

读完这本书，你会了解它为何如此流行，也会学到如何用它更轻松地开发更好的应用。

## TypeScript 的工作原理

在纯 JavaScript 项目里，代码通常写在扩展名为 `.js` 的文件中。浏览器或 Node.js 等运行环境可以直接执行这些文件。Node.js 可以在服务器或你的笔记本电脑上运行 JavaScript。你写下的 JavaScript 就是实际执行的代码。

![原课程合图，上半部分为纯 JavaScript 项目，下半部分为 TypeScript 项目](../../original/book/images/workflow.png)

要检查代码能否按预期工作，你得在浏览器或 Node.js 中实际运行它。

在 TypeScript 项目中，代码主要写在 `.ts` 文件中。

在 IDE 里，TypeScript 的语言服务器会监视这些文件。当你输入代码时，它会持续分析代码，为编辑器提供自动补全、错误检查等功能。

按照本书所述的开发流程，浏览器或运行环境通常不能直接执行 `.ts` 文件，需要先构建。

这就是 TypeScript 命令行工具 `tsc` 的用武之地。它把 `.ts` 文件转换成 `.js` 文件。你在编写代码时可以利用 TypeScript 提供的功能，最终输出的仍然是普通 JavaScript。

> 上图下半部分展示了这一步转换。

这种方式的优势在于，写下代码后，IDE 里的语言服务器马上反馈，你可以据此调整代码。所有这些都发生在浏览器加载代码之前。比起每次都运行 JavaScript 来验证结果，这样更快，也有助于你尽早提升代码质量。

> 自动化测试也能提供高质量的反馈。虽然本书不会展开讨论测试，但要写出高质量的代码，自动化测试是 TypeScript 的好搭档。

尽管 TypeScript 的构建过程更复杂，这些收益仍值得投入。

## TypeScript 有哪些不同

用一个词概括 TypeScript 与 JavaScript 的区别，那就是「类型」。

这里有个常见的误解。人们以为 TypeScript 的首要任务是让 JavaScript 变成 C# 或 Rust 那样的强类型语言。这个理解还不够准确。

TypeScript 的设计初衷是让开发工具更好地支持 JavaScript。

假设你正在开发 IDE，想在用户拼错函数名或对象属性名时发出提示。如果不知道代码中变量、参数和对象的结构，你就只能靠猜。

一旦掌握了应用中各种值的类型，你就能实现自动补全、行内报错和自动重构等强大的 IDE 功能。

因此，TypeScript 希望提供恰到好处的类型约束，让 JavaScript 开发更顺手、更高效。

## TypeScript 开发工具

下面逐一看看需要哪些工具。

- **IDE**。编写代码需要编辑器或集成开发环境。你可以自由选择。本书以微软的 Visual Studio Code 为例，你很快会看到它对 TypeScript 的良好支持。可以从 [VS Code 官网](https://code.visualstudio.com) 安装。
- **执行环境**。需要一个地方运行生成的 JavaScript，例如 Node.js 或 Chrome 浏览器。
- **TypeScript CLI**。这个命令行工具需要 Node.js。它把 TypeScript 转换成 JavaScript，也会报告项目中的问题。

### 安装 Node.js

可以从 [Node.js 官网](https://nodejs.org/) 下载安装程序。

访问网站时，你会看到 LTS 和 Current 两种选择。

LTS 是 Long Term Support（长期支持）的缩写。它是推荐在生产环境中使用的稳定版本，本书也采用这个版本。

Current 含有最新功能，通常不建议用于生产环境。

点击 LTS 下载，按照安装程序的指示操作。

安装完成后，打开终端，运行以下命令验证安装结果。

```
node -v
```

如果安装成功，你会看到版本号。如果看到类似 “node command not found” 的报错，说明安装没有成功，需要重试。

### 使用 pnpm 管理依赖

Node.js 默认附带 `npm` 包管理器。

如果你接触过 JavaScript 仓库，可能已经熟悉 `npm` 和 `package.json`。项目会用 `package.json` 列出运行代码需要安装的包。

例如，本书的配套仓库有专门运行练习的 CLI、辅助工具，以及 `cross-fetch`、`nodemon` 等依赖。

```json
// package.json

{
  "devDependencies": {
    "@total-typescript/exercise-cli": "0.4.0",
    "@total-typescript/helpers": "~0.0.1",
    "cross-fetch": "~3.1.5",
    "nodemon": "~3.0.1",
    "npm-run-all": "~4.1.5",
    "prettier": "~2.8.7",
    "typescript": "~5.2.2",
    "vite-tsconfig-paths": "~4.0.7",
    "vitest": "0.34.4"
  }
}
```

通常可以用 `npm install` 从 npm 注册表下载这些包，安装到 `node_modules` 文件夹。练习位于 `src` 目录，运行时会用到这些包中的 JavaScript 文件。

本书的配套仓库采用 pnpm 管理依赖。

`pnpm` 的用法和 `npm` 相似，存储效率更高。它把依赖集中存放在计算机上的同一个位置，再通过硬链接供不同项目使用。这样既能加快安装，也能节省磁盘空间。我自己的所有项目都用 pnpm。

安装 pnpm 请参考[官方文档](https://pnpm.io/installation)。

## 安装 TypeScript

TypeScript 及其依赖都包含在名为 typescript 的包中。

可以选择 pnpm 或 npm 全局安装。

```
pnpm add -g typescript
```

或者

```
npm install –-global typescript
```

> 译注　上方原稿中第一个横线是排版用的长横线。复制命令到终端时应写成 `npm install --global typescript`。

项目通常也会在 `package.json` 中声明 TypeScript 依赖，以保证开发者使用相同版本。就本书的示例而言，全局安装已经够用了。
