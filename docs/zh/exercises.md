# Total TypeScript 中文选题

下列 15 道是路线图精选题。[四套完整练习目录](README.md#练习) 收录了每个仓库的全部题号和对应文件。压缩包里保留原始代码、测试和解答。先看 `.problem`，独立尝试后再打开同题的 `.solution`。每次选一题即可。[原版练习与下载来源](../original/README.md#total-typescript-练习包)

## 本地运行

从本项目根目录执行以下命令，把 Pro Essentials 解压到单独的临时目录。首次安装依赖需要网络或完整的包管理器缓存。各练习仓库使用各自的 lockfile。

```sh
workshop_dir="$(mktemp -d)"
tar -xzf docs/original/courses/pro-essentials-workshop.tar.gz --strip-components 1 -C "$workshop_dir"
cd "$workshop_dir"
pnpm install --frozen-lockfile
pnpm run exercise
```

安装后也可用 `pnpm run e-066` 打开第 066 题。退出练习后回到本项目，用 `pnpm check` 独立检查日志分析器。

Beginner's TypeScript 用同样的方法单独解压，从解压目录运行 `npm ci` 和 `npm run exercise`。Solving TypeScript Errors 使用 `pnpm install --frozen-lockfile` 和 `pnpm run exercise`。在线版课程入口见[资源清单](../original/README.md#total-typescript-练习包)。

## Pro Essentials

以下题意译编自 Matt Pocock 的 [Pro Essentials 官方仓库](https://github.com/total-typescript/pro-essentials-workshop/tree/7491e6c5ed45dfcb3593289397e3a68244898128/src)，按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 提供。按题号在解压后的 `src/` 中查找下面的文件。

| 题号与文件 | 中文题意 |
| --- | --- |
| 025 · `025-object-literal-types.problem.ts` | 补全 `concatName` 的参数类型。输入对象包含名字和姓氏，函数返回拼接出的全名。 |
| 053 · `053-introduction-to-unions.problem.ts` | 修改 `getUsername` 对参数的类型要求，让它既能接收用户名字符串，也能接收 `null`。两种情况下的结果都是字符串，保留现有行为。 |
| 054 · `054-literal-types.problem.ts` | 收窄 `move` 的方向参数，只接受 `up`、`down`、`left`、`right`。斜向字符串应报错，距离继续接收数字。 |
| 059 · `059-narrowing-with-if-statements.problem.ts` | 改写用户名检查。用户名是长度大于 5 的字符串时返回 `true`，其他受支持的输入（包括 `null`）返回 `false`。 |
| 066 · `066-narrowing-unknown-to-a-value.problem.ts` | 处理 `unknown` 输入。合法输入里有嵌套的 `data.id` 字符串，返回这个字符串。对无法解析的输入抛出题目约定的错误。 |
| 074 · `074-intro-to-discriminated-unions.problem.ts` | 重新描述 `Shape`，让圆与正方形各自拥有面积计算需要的字段。保留现有两个面积用例及返回类型。 |
| 087 · `087-record-type-with-union-as-keys.problem.ts` | 补齐配置表类型。配置以三种环境名作为键，每条包含 API 地址和数字超时。额外的环境名应在测试给定的位置报错。 |
| 099 · `099-readonly-object-properties.problem.ts` | 更改 `User` 的字段约束。允许更新名字和年龄，编译器应拒绝给 `id` 重新赋值。 |
| 217 · `217-generic-functions-with-inference.problem.ts` | 重新描述数组去重函数的输入输出关系。输入数字数组仍返回数字数组，字符串数组同理。保留目前的去重结果和顺序。 |

## Beginner's TypeScript

| 题号与文件 | 中文题意 |
| --- | --- |
| 02 · `02-object-param.problem.ts` | 给 `addTwoNumbers` 的对象参数标出正确的类型。保留两个数相加的行为，用现有测试验证。 |
| 06 · `06-unions.problem.ts` | 限制用户角色的取值，只允许 `admin`、`user`、`super-admin`。核对无效角色确实触发编译器错误。 |
| 12 · `12-typeof-narrowing.problem.ts` | 实现 `coerceAmount`。输入可能是数字，也可能是带 `amount` 的对象。两种输入结果都应为对应的数字。 |

题意译编自 [Beginner's TypeScript 官方仓库](https://github.com/total-typescript/beginners-typescript-tutorial/tree/e430c2da7ab0043c39b1b14a7731a27f1677467e/src)，沿用该快照的 GPL-3.0 声明。参见[本地许可文本](../original/courses/GPL-3.0.txt)。

## Solving TypeScript Errors

| 题号与文件 | 排错任务 |
| --- | --- |
| 001 · `001-x-is-not-assignable-to-y.problem.ts` | 先找源值和目标类型，再沿诊断缩到具体的嵌套字段。说清哪个值超出了允许范围，再修改。 |
| 003 · `003-possibly-null-or-undefined.problem.ts` | 找到字段缺失时会走到哪里。保留有值的行为，为缺失情况决定并验证预期。 |
| 005 · `005-x-is-of-type-unknown.problem.ts` | 判断 `catch` 里的值能否访问 `message`。用一个常见异常和一个非 `Error` 值分别检验处理方式。 |

上表给出了针对[原版题目](https://github.com/total-typescript/error-messages-tutorial/tree/27a3c6c59e0e09e01d51ba21a694d1afa92f3f0c/src)的中文排错任务。读到 `is not assignable to` 等诊断时，可以查[编译器诊断中文选译](handbook.md#阅读编译器诊断)。
