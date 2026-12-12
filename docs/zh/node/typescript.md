# Node.js 24.x · 运行 TypeScript

Node.js contributors · [许可](../../original/node/LICENSE) · [英文原文](../../original/node/typescript.md) · [译文目录](../README.md)

> 稳定性等级 2（稳定）

## 启用方式

Node.js 在运行时支持 TypeScript 的方式有两种。

1. 如需[完整支持](#完整支持-typescript)全部语法和功能，包括自行选择 TypeScript 版本，可以使用第三方包。
2. 如需轻量支持，可以使用内置的[类型剥离](#类型剥离)功能。

## 完整支持 TypeScript

如果需要完整使用 TypeScript 的功能，包括读取 `tsconfig.json`，可以选用第三方包。这里以 [`tsx`][] 为例，其他同类库也可使用。

1. 用项目的包管理器把它安装为开发依赖。例如，使用 `npm` 时运行以下命令。

   ```bash
   npm install --save-dev tsx
   ```

2. 然后就可以直接运行 TypeScript 文件。

   ```bash
   npx tsx your-file.ts
   ```

   也可以使用 `node` 来运行。

   ```bash
   node --import=tsx your-file.ts
   ```

## 类型剥离

此功能于 v22.6.0 加入。默认情况下，只要文件里使用的 TypeScript 专有语法都可以擦除，Node.js 就能执行该文件。Node.js 会用空白字符替代这些语法，运行时不会执行类型检查。要转换需要生成 JavaScript 代码的语法，例如枚举声明和构造函数参数属性，可以启用 [`--experimental-transform-types`][]。要关闭类型剥离，请使用 [`--no-strip-types`][]。

Node.js 会忽略 `tsconfig.json`，因此无法使用依赖该文件的配置功能，例如路径映射或将较新的 JavaScript 语法降级到旧标准。需要这些功能时，请参阅[完整支持 TypeScript](#完整支持-typescript)。

类型剥离的设计目标是轻量。通过限制需要生成 JavaScript 的语法，并用空白字符代替行内类型，Node.js 无需 source map 就能运行 TypeScript 代码。

多数版本的 TypeScript 都可以配合类型剥离工作。推荐使用 5.8 或更新版本，并在 `tsconfig.json` 中应用以下配置。

```json
{
  "compilerOptions": {
     "noEmit": true, // Optional - see note below
     "target": "esnext",
     "module": "nodenext",
     "rewriteRelativeImportExtensions": true,
     "erasableSyntaxOnly": true,
     "verbatimModuleSyntax": true
  }
}
```

如果只需要执行 `*.ts` 文件，例如构建脚本，可以使用 `noEmit`。如果要发布 `*.js` 文件，就不需要启用此选项。

### 确定模块系统

在 TypeScript 文件中，Node.js 支持 [CommonJS][] 和 [ES Modules][] 两种语法，但它不会在两者之间转换。用 ES 模块运行时请使用 `import` 和 `export`，用 CommonJS 运行时请使用 `require` 和 `module.exports`。

- `.ts` 文件与 [.js 文件的判定规则相同][the same way as `.js` files.]。若要使用 `import` 和 `export`，就在最近一层的上级 `package.json` 中加入 `"type": "module"`。
- `.mts` 文件始终按 ES 模块运行，与 `.mjs` 一样。
- `.cts` 文件始终按 CommonJS 模块运行，与 `.cjs` 一样。
- 不支持 `.tsx` 文件。

和 JavaScript 一样，`import` 语句和 `import()` 表达式中的[文件扩展名不能省略][file extensions are mandatory]。例如，要写成 `import './file.ts'`，不能简写为 `import './file'`。出于向后兼容的考虑，`require()` 也必须写成 `require('./file.ts')`，不能简写为 `require('./file')`。这与 CommonJS 文件里使用 `require` 加载 `.cjs` 文件时必须保留扩展名的要求相似。

在 `tsconfig.json` 中启用 `allowImportingTsExtensions`，就可以让编译器 `tsc` 对导入路径包含 `.ts` 扩展名的文件执行类型检查。

### TypeScript 语法特性

默认情况下，Node.js 只移除行内类型。凡是需要把 TypeScript 语法转换成新 JavaScript 代码的功能，都会报错，除非启用 [`--experimental-transform-types`][]。常见的例子有以下几种。

- `enum` 声明
- 含运行时代码的 `namespace`
- 参数属性
- 导入别名

不含运行时代码的 `namespace` 可以正常使用。下面的命名空间仅导出类型，因此可以运行。

```ts
// This namespace is exporting a type
namespace TypeOnly {
   export type A = string;
}
```

下面的命名空间导出了值，会引发 [`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`][] 错误。

```ts
// This namespace is exporting a value
namespace A {
   export let x = 1
}
```

文档所述版本中，装饰器仍处于 [TC39 提案的第 3 阶段](https://github.com/tc39/proposal-decorators)。Node.js 不会转换装饰器语法，解析时会报错。Node.js 不提供 polyfill，因此要等 JavaScript 原生支持装饰器后才能使用它。

另外，Node.js 不读取 `tsconfig.json`，也不支持依赖该配置文件的功能，例如路径映射或将新版 JavaScript 语法转换为旧标准。

### 省略 `type` 关键字导入类型

类型剥离需要通过 `type` 关键字识别并移除类型导入。省略这个关键字时，Node.js 会把导入项当作运行时的值，从而导致运行时报错。可以通过 [`verbatimModuleSyntax`][] 选项让 TypeScript 与这一行为保持一致。

下面的写法可以正常运行。

```ts
import type { Type1, Type2 } from './module.ts';
import { fn, type FnParams } from './fn.ts';
```

下面的写法会在运行时报错。

```ts
import { Type1, Type2 } from './module.ts';
import { fn, FnParams } from './fn.ts';
```

### 非文件输入

使用 `--eval` 或标准输入（STDIN）时，也可以启用类型剥离。与 JavaScript 一样，模块系统由 `--input-type` 决定。

REPL、`--check` 和 `inspect` 均不支持 TypeScript 语法。

### Source map

行内类型被等长空白替代，因此即使没有 source map，调用栈也能显示正确行号。Node.js 默认不会为此生成 source map。开启 [`--experimental-transform-types`][] 时，默认会启用 source map。

### 依赖包中的类型剥离

为了避免包作者直接发布用 TypeScript 编写的包，Node.js 拒绝处理 `node_modules` 路径下的 TypeScript 文件。

### 路径别名

Node.js 不转换 [`tsconfig` 的 paths 选项][`tsconfig` "paths"] 所定义的别名，因此使用这些别名会报错。最接近的现有功能是[子路径导入][subpath imports]，它要求路径以 `#` 开头。

[CommonJS]: https://nodejs.org/docs/latest-v24.x/api/modules.html
[ES Modules]: https://nodejs.org/docs/latest-v24.x/api/esm.html
[Full TypeScript support]: https://nodejs.org/docs/latest-v24.x/api/typescript.html#full-typescript-support
[`--experimental-transform-types`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--experimental-transform-types
[`--no-strip-types`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--no-strip-types
[`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`]: https://nodejs.org/docs/latest-v24.x/api/errors.html#err_unsupported_typescript_syntax
[`tsconfig` "paths"]: https://www.typescriptlang.org/tsconfig/#paths
[`tsx`]: https://tsx.hirok.io/
[`verbatimModuleSyntax`]: https://www.typescriptlang.org/tsconfig/#verbatimModuleSyntax
[file extensions are mandatory]: https://nodejs.org/docs/latest-v24.x/api/esm.html#mandatory-file-extensions
[full support]: https://nodejs.org/docs/latest-v24.x/api/typescript.html#full-typescript-support
[subpath imports]: https://nodejs.org/docs/latest-v24.x/api/packages.html#subpath-imports
[the same way as `.js` files.]: https://nodejs.org/docs/latest-v24.x/api/packages.html#determining-module-system
[type stripping]: https://nodejs.org/docs/latest-v24.x/api/typescript.html#type-stripping

## 版本变更记录

- [v24.12.0](https://github.com/nodejs/node/pull/60600)　类型剥离成为稳定功能。
- [v24.3.0](https://github.com/nodejs/node/pull/58643)　类型剥离不再触发实验性功能警告。
- [v23.6.0](https://github.com/nodejs/node/pull/56350)　默认启用类型剥离。
- [v22.7.0](https://github.com/nodejs/node/pull/54283)　新增 `--experimental-transform-types` 选项。
