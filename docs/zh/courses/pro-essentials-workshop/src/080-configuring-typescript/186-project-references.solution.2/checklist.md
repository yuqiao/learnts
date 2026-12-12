# Pro Essentials · 186-project-references.solution.2

Matt Pocock · [课程原包](../../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../../original/README.md) · [英文原文](../../../../../../original/courses/pro-essentials-workshop/src/080-configuring-typescript/186-project-references.solution.2/checklist.md) · [译文目录](../../../../../README.md)

1. 在练习文件夹的根部添加一个 `tsconfig.json` 文件。
2. 将 `"files": []` 添加到 `tsconfig.json` 中。
3. 在 `tsconfig.json` 中添加一个 `"references"` 字段，其中引用了 `client` 和 `server` `tsconfig.json` 文件。
4. 调查 `"composite": true` 字段，找出如何将其添加到 `client` 和 `server` 中。
5. 调查 `tsc -b` 做什么，并找出是否需要添加到任何地方。
