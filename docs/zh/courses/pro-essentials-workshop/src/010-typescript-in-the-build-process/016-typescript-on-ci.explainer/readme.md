# Pro Essentials · 016-typescript-on-ci.explainer

Matt Pocock · [课程原包](../../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../../original/README.md) · [英文原文](../../../../../../original/courses/pro-essentials-workshop/src/010-typescript-in-the-build-process/016-typescript-on-ci.explainer/readme.md) · [译文目录](../../../../../README.md)

# TypeScript 在 CI 上显示

## 学习目标

- 学习如何运行 TypeScript 上 CI

## 解释器

你可以使用 CI 上的 TypeScript 来检查你的代码是类型安全的。这是在虫虫到达生产前捕捉它们的一种好方法。

这意味着，尽管你没有使用 TypeScript 来释放 JavaScript，但还是得到了巨大的价值。

我写了一个 GitHub 动作工作流程，可以运行在 CI 上。 查看 `.github/workflows/ci.yml` 中的每个评论，看看情况如何。

这可以运行在每一个 Promise 上，以确保我们的代码是类型安全的。
