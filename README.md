# 用 TypeScript 写一个日志分析器

在这个仓库里对 AI 说 **「继续学习」**。它会从 [当前进度](./PROGRESS.md) 接着问，一次一题。你负责预测、写代码和解释，AI 负责出题、给提示和验证。随时可以说「暂停，记录断点」。

## 第一次开始

先用约 10 分钟做 4 道 JavaScript 预测题。可以直接在对话中答，也可以用 [离线答题页](./lessons/0001-js-baseline.html) 集中答完、复制答卷到对话。两种方式任选一种。遇到没学过的内容，写「不确定」即可。

完成诊断后，从 [JSONL 日志分析器](./projects/log-cli/README.md) 的合适位置开始练。第一关是判断一行文本能否作为日志使用。

## 本地练习

使用 Node.js 24 或更新版本和 pnpm 10。在仓库根目录执行。

```sh
pnpm install --frozen-lockfile   # 首次配置
pnpm typecheck                 # 严格类型检查
pnpm test                      # 运行行为测试
pnpm check                     # 依次运行以上两项
```

初始有一项行为测试显示跳过，写好 `classify` 后会自动启用。跳过的测试不算通关。

[学习目标](./MISSION.md) · [进度与复习](./PROGRESS.md) · [教练规则](./AGENTS.md) · [学习资料与技能](./RESOURCES.md)
