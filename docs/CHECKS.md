# 下载与翻译核对记录

[资料首页](README.md) · [英文原件与版本](original/README.md) · [中文目录](zh/README.md)

2026-12-12 核对。以下 153 份英文文档均有本地中文稿。这个数统计文档配对，不能据此判断每一句翻译准确。书稿和参考资料使用本机机器翻译，部分段落和术语经过校订，尚未逐句人工审校。

## 逐项清单

| 来源 | 英文与中文配对数 | 核对范围 |
| --- | ---: | --- |
| [Total TypeScript Essentials](zh/README.md#total-typescript-essentials) | 16 | 公开仓库的 16 章书稿。作者标记为编写中，可能与出版版及当前网页不同。 |
| [课程配套资料](zh/README.md#练习) | 65 | 4 个仓库中除上述章节和许可外的 64 个 Markdown 文件，以及出版社第 4 章样章的 43 页文字。 |
| [TypeScript](zh/README.md#typescript) | 25 | Handbook v2、4 篇入门文档、3 个 TSConfig 选项。 |
| [MDN](zh/README.md#mdn-javascript) | 40 | JavaScript Guide、5 篇语法与运算符参考、结构化克隆算法。 |
| [Node.js 24.x](zh/README.md#nodejs) | 6 | TypeScript、Test Runner、File System、Readline、Process，以及 Globals 中的 structuredClone 条目。 |
| [JSON Lines](zh/README.md#json-lines) | 1 | 格式说明与文件约定。 |

同一份书稿说明在两个位置出现，只计一次。另收录的 37 份 MDN 简中页面、16 份 TypeScript 社区文档、项目导读、选译和练习索引不重复计数。社区译本有自己的版本和更新节奏。核对英文快照时优先使用标为「中文译稿」的链接。

## 练习仓库

| 公开快照 | 归档内普通文件 | 练习条目 |
| --- | ---: | ---: |
| [书稿配套](zh/courses/total-typescript-book/index.md) | 925 | 176 |
| [Pro Essentials](zh/courses/pro-essentials-workshop/index.md) | 807 | 151 |
| [Beginner’s TypeScript](zh/courses/beginners-typescript-tutorial/index.md) | 59 | 18 |
| [Solving TypeScript Errors](zh/courses/error-messages-tutorial/index.md) | 59 | 10 |
| 合计 | 1,850 | 355 |

以各仓库 `src/` 下的 `.problem` 文件或目录为单位，多文件题合并为一条，同一练习在不同课程中保留各自的题号。原包保留源码、测试和仓库内提供的解答。中文目录列出题名、起始代码和配套文字，源码中的 API、英文注释和编译器消息保留原样。

## 验证与复查

从项目根目录运行 `python3 docs/verify.py`。脚本使用 Python 3 和 `markdown-it-py`，无需联网。若原件有计划地更新，应先核实新版本，再同步更新清单和预期计数。

- [SHA-256 清单](original/SHA256SUMS)记录 183 个本地原始文件，便于检测丢失或改动。归档中的教学 Markdown 与提取出的英文文件逐字节核对。
- 各中文稿与英文文件按顺序比较 3,425 个围栏代码块，包括代码围栏中的语言标记与缩进。样章的中英文页码均从 1 连续到 43。
- 对照各归档的题目条目数与中文题号，检查起始源码和路径是否出现在题目页。
- 解析本目录的导航页、原文索引和中文 Markdown，核对本地文件、图片及按标题推导的锚点。上游原文件中的站点宏、HTML、外部网页和未解析的引用式链接不在链接检查范围内。

本次复核通过，共检查 2,519 处本地 Markdown 链接与图片引用。另运行了 `pnpm check`，类型检查通过，样例测试通过 1 项。逐行识别日志的测试等待学习者实现 `classify.ts`，按项目设置跳过 1 项。

## 离线阅读限制

- 官网课程视频、付费讲解、完整商业出版物未下载或翻译。免费课的播放页和 Pro Essentials 的官网入口见[课程来源](original/README.md#total-typescript-练习包)。教练方法、扩展专题和文中外链未全部镜像。
- [出版社样章 PDF](original/courses/essentials-chapter-4-sample.pdf) 随项目保存，供本地阅读。文字提取可能带来断行和排版误差，遇到疑问可对照[出版社原件](https://nostarch.com/download/samples/TotalTypeScript_Chapter4.pdf)。
- 上游第 1 章缺两张原图，中文稿使用同仓库的[双流程图](original/book/images/workflow.png)。[附加书稿片段](zh/courses/total-typescript-book/book-content/fragments.md)的三处缺图改用配套练习中的同主题 SVG。英文原件保留上游原始路径，离线看图请打开中文稿。
