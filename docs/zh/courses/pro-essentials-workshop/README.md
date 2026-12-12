# Pro Essentials · pro-essentials-workshop

Matt Pocock · [课程原包](../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../original/README.md) · [英文原文](../../../original/courses/pro-essentials-workshop/README.md) · [译文目录](../../README.md)

<a href="https://totaltypescript.com/"> <img src="../../../original/courses/pro-essentials-workshop/images/pro-essentials-github-cover_gw2bah.png" alt="Total TypeScript by Matt Pocock" /> </a>

## 快速开始

### 安装 pnpm

本课程体量较大，因此使用 `pnpm` 管理依赖。它和 `npm` 的用法相近，存储依赖时占用的磁盘空间更小。

[全局安装 `pnpm`](https://pnpm.io/installation)。

### 安装依赖

```sh
# Installs all dependencies
pnpm install

# Asks you which exercise you'd like to run, and runs it
pnpm run exercise
```

## 课程练习方法

课程按练习划分。每道练习都有题目文件 `*.problem` 和解答文件 `*.solution`。

按下列步骤开始一道练习。

1. 运行 `pnpm exercise`
2. 选择要运行的题目。

本课程鼓励主动探索。视频中我会先讲清题目，接下来请你自己尝试解决。可以从这三步入手。

1. 查阅 [TypeScript 官方文档](https://www.typescriptlang.org/docs/handbook/intro.html)。
1. 找到与问题有关的内容。
1. 动手试一试，验证它能否解决问题。

测试通过就表明你满足了测试中的要求。

完成练习或遇到困难时，可以继续播放视频，查看 `*.solution`。比较一下我们的解法各有什么优缺点。

## 致谢

欢迎在 [Twitter](https://twitter.com/mattpocockuk) 上向 Matt 致谢，或加入他的 [Discord](https://discord.gg/8S5ujhfTB3)。也可以了解他的 [Total TypeScript 课程](https://totaltypescript.com)。

## 命令参考

### `pnpm run exercise`

别名：`pnpm run e`

打开交互菜单，选择要运行的练习。
