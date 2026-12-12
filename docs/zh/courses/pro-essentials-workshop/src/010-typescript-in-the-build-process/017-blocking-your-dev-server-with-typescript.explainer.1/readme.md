# Pro Essentials · 017-blocking-your-dev-server-with-typescript.explainer.1

Matt Pocock · [课程原包](../../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../../original/README.md) · [英文原文](../../../../../../original/courses/pro-essentials-workshop/src/010-typescript-in-the-build-process/017-blocking-your-dev-server-with-typescript.explainer.1/readme.md) · [译文目录](../../../../../README.md)

# 以 TypeScript 屏蔽你的 Dev 服务器

## 学习目标

- 了解如何在你的 dev 服务器中看到 TypeScript 错误
- 做出结论，看这是否是一个好主意
- 了解如何使用 `vite-plugin-checker`
- 了解如何使用 `npm-run-all`

## 题目

你会注意到，如果你在代码中发生 TypeScript 错误，dev 服务器仍然运行。

这是因为 dev 服务器_ doesn't_运行你代码上的 TypeScript 命令行 `tsc`。它只是运行 dev 服务器。
