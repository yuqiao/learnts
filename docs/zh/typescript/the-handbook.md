# 手册导言

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/the-handbook.md) · [译文目录](../README.md)

## 关于本手册

JavaScript 在引入编程界 20 多年后，现在成为有史以来最广泛的跨平台语言之一。JavaScript 开始作为小脚本语言，用于在网页中添加细微的交互性，它已经发展成为每种大小的前端和后端应用的一种选择语言。虽然用 JavaScript 写的程序大小，作用域，复杂程度都呈指数增长，但 JavaScript 语言表达不同单位代码间关系的能力却没有。与 JavaScript 的相当特殊的运行时语义结合，语言与程序复杂性的这种不匹配使得 JavaScript 开发成为规模管理的一个困难任务。

程序员所写最常见的错误类型可以描述为类型错误：某一种值被使用，在期望有不同类型值的地方。这可能是由于简单的打字，无法理解库的 API 表面，对运行时行为的错误假设，或者其他错误。TypeScript 的目标是成为 JavaScript 程序的静态类型检查器——换句话说，是你代码运行前运行的工具(static)，并确保程序的类型正确(类型检查)。

如果你来到 TypeScript 时没有 JavaScript 背景，而打算 TypeScript 是你的第一语言，我们建议你首先阅读 [微软学习 JavaScript 教程](https://developer.microsoft.com/javascript/) 上的文档或读 [JavaScript 位于 Mozilla 网络文档](https://developer.mozilla.org/docs/Web/JavaScript/Guide)。如果你有其他语言的经验，你应该能够通过阅读手册，很快地取出 JavaScript 语法。

## 本手册结构

该手册分为两部分：

- ** 《手册》**

TypeScript 手册旨在成为一份向日常程序员解释 TypeScript 的全面文件。  你可以在左手导航中从上到下读取手册。

你应该期待每一章或每一页都为你提供对特定概念的强烈理解。  TypeScript 手册并非完整的语言规格，而是意在成为语言所有特征和行为的全面指南。

完成行走的读者应该能够：

- 读取和理解常用的 TypeScript 语法和模式
- 解释编译器重要选项的效果
- 正确预测类型系统行为在多数情况下

为了清楚和简明起见，《手册》的主要内容将不探讨所覆盖的每个边缘案例或细节。你可以在参考文章中找到关于特定概念的更多细节。

- ** 参考文件**

导航手册下面的参考部分是为了更深入地了解 TypeScript 的特定部分是如何工作的。你可以从上到下读，但每个部分都旨在更深入地解释一个单一的概念——意思是没有连续性的目的。

### 非目标

《手册》还打算成为一份简明的文件，几小时后就可以轻松阅读。某些话题不会被涵盖以保持事物的简短。

具体来说，手册并没有完全引入函数，类等核心 JavaScript 基础和关闭。 酌情包括背景读物的链接，你可以用来读取这些概念。

手册也不打算作为语言规格的替代。在某些情况下，边缘案件或行为的正式描述会被跳过，以有利于高层次，更容易理解的解释。相反，有单独的参考页，更精确和正式地描述 TypeScript 行为的许多方面。参考页面并非面向不熟悉 TypeScript 的读者，

最后，手册将不涵盖 TypeScript 与其他工具的相互作用，除非必要时。 如何配置 TypeScript 的网页包装、 卷起、 包裹、 反应、 babel、 关闭、 lerna、 急速、 bazel、 预告、 vue、 角、 svelte、 jquery、 纱条或 npm 等主题，都用完了作用域 —— 你可以在网络的其他地方找到这些资源。

## 开始学习

在开始使用 [基础知识](basics.md) 之前，我们建议阅读以下导言页中的一页。这些介绍旨在突出 TypeScript 与你偏爱的编程语言之间的关键相似性和差异，并澄清这些语言特有的常见误解。

- [TypeScript 用于新程序员](ts-for-the-new-programmer.md)
- [JavaScript 程序员的 TypeScript](ts-for-js-programmers.md)
- [TypeScript for Java/C# Programmers](java-csharp.md)
- [TypeScript 函数程序员](ts-for-functional-programmers.md)

否则，跳到 [基础知识](basics.md)。
