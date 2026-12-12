# Node.js 中文速查

依据 [Node.js 24.x API 文档](../original/README.md#nodejs-24x-英文原稿) 中的相关段落整理。API、参数名和错误码保留英文。

[查看五篇 Node.js 文档的逐篇中文译稿](README.md#nodejs)

## 运行 TypeScript

Node.js 可直接运行只含可擦除 TypeScript 语法的文件。Type stripping 会移除类型语法，Node 在这一过程中不运行类型检查，也不读取 `tsconfig.json`。所以一段代码可以经由 Node 执行，同时被编译器诊断出类型不匹配。

本仓库里 `pnpm typecheck` 执行 `tsc --noEmit`，`pnpm test` 运行 `node --test`，`pnpm check` 按这个顺序执行两者。直接执行习题时，用 `node exercises/<文件名>.ts`。本项目在 ESM 相对导入里保留 `.ts` 扩展名，仅用作类型的名字写成 `import type`。查 [TypeScript 原稿](../original/node/typescript.md) 中的 **Type stripping** 和 **Determining module system**。

## 文件与行

- `node:fs/promises` 的 `readFile(path, 'utf8')` 将整个文件读成字符串，IO 失败会让 Promise rejected。先把文件读取与单行分类作为两个行为来测试。用小样例完成 CLI 后，如果确实需要处理大文件，再评估流式读取。[文件系统原稿](../original/node/fs.md)
- `node:readline` 的 `createInterface` 可接收可读流，使用 `for await...of` 消费行。处理 CRLF 时可查 `crlfDelay`。选择读取方式前，先为 LF、CRLF、空文件和尾部换行各写一条预期。[Readline 原稿](../original/node/readline.md)

## 命令行与退出状态

`process.argv` 的前两个位置是 Node 可执行文件和脚本路径，之后才是用户参数。用 stdout 输出正常结果，用 stderr 输出诊断。设置 `process.exitCode` 后可以让事件循环自然结束，给已安排的输出留出时间。用子进程执行 CLI 测试时，可分别断言两个输出流与退出状态。查 [Process 原稿](../original/node/process.md) 中的 `process.argv`、`process.exitCode`、`process.stdout` 和 `process.stderr`。

## Node.js 测试

用 `test()` 描述可观察行为，用 `node:assert/strict` 检查输出。一个修复的回归测试应能区分修复前后的行为。运行后核对名称、通过数和跳过数。当前仓库的逐行分类行为测试在 `classify` 尚未实现时会跳过，所以此时的成功退出只表明类型检查和已执行的测试通过。查 [Test runner 原稿](../original/node/test.md) 与[当前项目测试](../../projects/log-cli/classify.test.ts)。
