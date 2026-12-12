# JavaScript 模块

Mozilla Contributors · [英文原文](../../original/mdn/modules.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/modules.md)

此指南给出了你需要的 JavaScript 模块语法开始的全部内容。

## 模块哲学

在研究模块内部有什么语法之前，让我们先在高层次上讨论模块是什么，它们与传统脚本有什么不同，以及你为什么可能需要它们。

### 模块的背景

JavaScript 程序开始时相当小——它早期的大部分用途是执行孤立的脚本工作，在需要的时候为你的网页提供一点交互性，所以一般不需要大脚本。快速前进几年，我们现在在浏览器中运行了完整的应用程序，其中有很多 JavaScript，以及 JavaScript 正在其他场合使用(例如 [Node.js](https://developer.mozilla.org/en-US/docs/Glossary/Node.js))。

复杂的项目需要有一个机制，将 JavaScript 程序拆分为单独的模块：在需要时可以导入的代码单位。Node.js 已经拥有了很长一段时间的这种能力，并且有一些 JavaScript 库和工具可以使模块使用(例如 [AMD](https://github.com/amdjs/amdjs-api/blob/master/AMD.md) 加载器如 [需要 JS( 需要 JS )](https://requirejs.org/)，捆绑器如 [网络软件包](https://webpack.js.org/)，编译器如 [贝贝](https://babeljs.io/))。

所有现代浏览器都支持模块的本土特性，无需转录。这只能是一件好事——浏览器可以自动处理模块加载过程，而不需要库。它不像网络包装那样过时的捆绑者——捆绑者仍然在将分区代码分解成合理大小的块方面做得很好，并且能够做其他优化工作，如微缩化、死代码消除和 `tree shaking`。

### 何谓为模块？

JavaScript 代码可以有两种评价方式：作为_script_(也称为"经典脚本"或"传统脚本")或作为_模块_。 有两个主要区别：

1. 在解析时间，模块用略微不同的语法解析。 也就是说，它们自动在 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 中，而你只能在模块中使用 `Statements/import` 和 `Statements/export` 语句。
2. 运行时，模块执行时是自己的作用域，而不是全局的作用域。这意味着在模块中声明的变量，函数，类等，除非它们或者被明确出口(因此可以输入到其他模块中)，或者被附在全球对象上(例如浏览器中的 `window`)，否则在模块之外是看不见的。模块的未发现错误仍然显示在 DevTools 中，但你无法访问 JavaScript 控制台中的模块 - 扫描变量。

还有其他不同，但具体到网络上的模块。 找到他们在 [使用网络模块](guide/modules/modules_on_the_web/index.md)。

以下是脚本传统上附在网页上的方式：

```html
<head>
  <script src="external-script.js"></script>
</head>
<body>
  <!-- page content -->
  <script src="external-script-2.js"></script>
  <script>
    // inline script
  </script>
</body>
```

> 代码注释译文　内置脚本

```js
// -- external-script.js --
function $() {
  // …
}
// …
```

```js
// -- external-script-2.js --
$.ajax(/* … */);
// …
```

![Diagram showing how scripts are attached to web pages](../../original/mdn/script-loading.svg)

最值得注意的是，所有附在网页上的经典脚本都在同一作用域下执行——即全球作用域。任何变量，除非它们包含在其他函数或块内，都可以从页面的后面任何地方访问。这既方便又危险图片中显示的是第二和第三个脚本是如何访问第一个脚本中声明的 `$` 变量的，这要归功于它们都出现在了全球作用域中。

这种模式非常方便，但规模变得不灵活：

- 作用域污染和识别冲突成为一大关切问题。[jQuery](https://jquery.com/) 和 [着重说明](https://underscorejs.org/) 等受欢迎的库将所有东西置于 `$` 和 `_` 等特殊识别码之下，以尽量减少风险，但许多第三方库竞相寻找 `map`，`merge`，`debounce` 等常见名称。
- 所有依附关系必须由作者明确声明和管理。  如果 Libile A 导入库 B，那么应用程序作者的任务就是添加一个 `<script>` 元素，加载 Lburea B，并确保它发生在 A 之前。
- 迫于要求，很难加载库：每件东西都装入，一旦页面加载就初始化。

让我们来考虑一下这个代码与模块的相像第一部剧本 `external-script.js` 想与其余剧本分享变量 `$`. 将变量置于全球作用域中，在模块版本中，我们可以在其他脚本中使用导出的变量和导入。

```html
<head>
  <script type="module" src="external-script-2.js"></script>
  <script type="module">
    import { $ } from "./external-script.js";
    // inline script
  </script>
</head>
<body>
  <!-- page content -->
</body>
```

> 代码注释译文　内置脚本

```js
// -- external-script.js --
function $() {
  // …
}
// …
export { $ };
```

```js
// -- external-script-2.js --
import { $ } from "./external-script.js";

$.ajax(/* … */);
// …
```

![Diagram showing how modules are attached to web pages](../../original/mdn/module-loading.svg)

脚本版本形成了一个_线性_依赖顺序，其中每个代码块可以访问较早到来的所有代码，而模块版本则形成了一个 [依赖性图(_D)_](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph)，其中每个模块明确宣布它所依赖的模块，以及它需要这些依赖的变量是什么。

正如我们所说，模块与脚本解析不同——这意味着 JavaScript 引擎需要知道是应用模块还是脚本解析规则。主机通常使用 [_频段外信号机制_](https://github.com/tc39/how-we-work/blob/main/terminology.md#out-of-band) 指定此操作，代码的行为由代码本身以外的信息来配置。(这与 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 不同，解释模式在脚本中以 `"use strict"` 声明。) 提供此类信息的方式有很多：

- 如果此模块从 `<script>` 标记中引用，你可以使用 `type="module"` 属性。另见 [使用网络模块](guide/modules/modules_on_the_web/index.md)。
- 如果你正在使用 Node.js，你可以使用 `.mjs` 文件扩展名，或者将 `"type": "module"` 添加到最接近的 `package.json` 文件中。 另见 [模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms)。
- 如果这个模块要用作工人，在调用 `Worker/Worker` 构造函数时，可以通过 `type: "module"`。

> [！NOTE ]
> 某些运行时，如 Node.js，如果没有明确指示，基于代码是否使用像 `import`/`export` 这样的在非模块中无法使用的语法，也隐含模块类型检测。 浏览器不提供这个。

模块仍然可以访问全球变量。  例如，模块可以使用经典脚本所声明的变量：

```html
<script>
  var text = "Hello";
</script>
<script type="module" src="render.js"></script>
```

```js
// -- render.js --
document.body.textContent = text;
```

### 旁-Mjs 对.js

在整个文章中，我们用 `.js` 扩展来进行我们的模块文件，但在其他资源中，你可以看到 `.mjs` 扩展被使用代替。 以 [V8 的文档建议](https://v8.dev/features/modules#mjs) 为例。 提出的理由如下：

- 你可以从文件中直接看到一个文件是模块还是脚本，而无需查看 HTML 标记或包.json 等背景线索。
- 在浏览器之外，它几乎被普遍接受为直接进入模块模式，包括以 [Node.js](https://nodejs.org/api/esm.html#esm_enabling) 等运行时和 [贝贝](https://babeljs.io/docs/options#sourcetype) 等构建工具。

对于浏览器来说，区别纯粹是化妆品。文件扩展在网络上并不重要——JavaScript 由 [`Content-Type`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type) 头识别，模块由 `<script>` 标签中的 `type="module"` 属性识别。要让模块在浏览器中正确工作，需要确保你的服务器在为它们服务时使用一个包含 `text/javascript` 等 JavaScript MIME 类型的 `Content-Type` 头。否则，会得到严格的 MIME 类型检查错误，其大致意思是"服务器以非 JavaScript MIME 类型响应"，浏览器不会运行你的 JavaScript。

我们决定继续使用 `.js`  主要的好处是 `.js` 扩展比 `.mjs` 被广泛得多地理解，虽然后者正在追赶，但你可能总是会碰到某些不理解 `.mjs` 的软件。

- 大多数服务器会自动为 `.js` 文件设置正确的类型，但有些服务器不会为 `.mjs` 文件设置正确的类型。已经为 `.mjs` 文件服务的服务器正确包含 Node.js 的 [GitHub 页面](https://pages.github.com/) 和 [`http-server`](https://github.com/http-party/http-server#readme)。如果你已经使用过这样的环境，或者你没有使用，你可以配置你的服务器，设置 `.mjs` 文件的正确的 `Content-Type`，这是 OK。然而，如果你不控制你正在服务的文件的服务器，或者像我们这里一样，发布文件供公众使用，这可能会引起混乱。
- 文件扩展名被除 HTTP 服务器以外的许多工具所使用。它可能被你的编辑器，操作系统，静态分析工具，格式化器等使用。`.mjs` 可能通过工具在一般情况下的支持程度较低。例如，一些操作系统可能无法识别它，或者尝试用其他的东西来替换它，比如在尝试打开时暗中附加一个 `.js` 扩展。

如果你真的重视模块使用 `.mjs` 的清晰度，而使用 `.js` 使用 JavaScript 文件"正常"，但不想遇到上述问题，则你总是可以在开发过程中使用 `.mjs`，并在建设步骤中将其转换为 `.js`。

## 以实例为例开展工作

为了展示模块的用法，我们创建了 [简单示例集](https://github.com/mdn/js-examples/tree/main/module-examples)，可以在 GitHub 上找到。  这些例子显示了一套简单的模块，在网页上创建 [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas) 元素，然后在画布上绘制(并报告有关)不同的形状。

这些是相当微不足道的，但被刻意地简单地保留了以清晰地显示模块。

在我们的第一个例子(见 [基本- 模块数据](https://github.com/mdn/js-examples/tree/main/module-examples/basic-modules))中，我们有一个文件结构如下：

```plain
index.html
main.js
modules/
    canvas.js
    square.js
```

> [！NOTE ]
> 本指南中的所有例子基本上都有同样的结构。

`index.html` 文件只声明 DOM 和 [应用](guide/modules/modules_on_the_web/index.md) 为 `main.js` 模块;我们随后展示的所有代码只涉及 `.js` 文件。

`modules` 目录的两个模块描述如下：

- `canvas.js` — 包含与布局设置相关的函数：
- `create()` ——创建带有指定内容的画布 `width` 和 `height` 包装纸内 [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) 带有指定 ID，而该附件本身则附加在指定的父元素中。返回包含画布的 2D 上下文和包装器的 ID 的对象。
- `createReportList()` — 在指定的包件元素内创建一个附加的无序列表，用于输出数据到其中。 返回列表的 ID。
- `square.js`——包含：
- `name` — 包含字符串平方的常数。
- `draw()`——在指定的画布上画一个方形，带有指定的大小，位置，和颜色。 返回包含方块大小、位置和颜色的对象。
- `reportArea()` — 将一个方块的区域写成一个特定的报告列表，因其长度而异。
- `reportPerimeter()`——将一个方块的周长写成一个特定的报告列表，因为其长度很大。

在你下载这些实例后，[启动本地服务器](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server) 并访问 `index.html` 文件。

## 命名为导出

与脚本不同的是，在顶层声明的所有变量都隐含为后续脚本所访问，你必须明确 `Statements/export` 变量才能在其他模块中访问。你可以将这个关键词放在任意 [声明](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements#what_are_statements_declarations_and_expressions) —— 包括 `var`，`let`，`const`，`function`，`class` 等前面。它们需要为顶级项目：例如，不能在函数内使用 `export`。

```js
export const name = "square";

export function draw(ctx, length, x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, length, length);

  return { length, x, y, color };
}
```

等效地，你可以使用 `export` 并用 collic 括号内变量名称的逗号分隔列表，来表达你在此模块中已经声明的导出：

```js
export { name, draw, reportArea, reportPerimeter };
```

## 命名为导入

一旦你从模块中输出了变量，你需要导入它们进入另一个模块中才能使用。  你使用 `Statements/import` 语句，后面是用卷曲括号包裹的你想要导入名称的逗号分隔列表，后面是关键词 `from`，后面是 _ 模块指定符_。

```js
import { name, draw, reportArea, reportPerimeter } from "./modules/square.js";
```

你可以在 [`main.js`](https://github.com/mdn/js-examples/blob/main/module-examples/basic-modules/main.js) 中看到这样的行。

> [！NOTE ]
> _模块的规格为字符串，指模块即导出这些变量。在浏览器中，这通常是 URL 相对于当前模块的 URL，类似于 `a` 元素的 [`href`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#href) 属性。例如，如果上文的我们的模块在 `https://example.com/basic-modules/main.js` 服务，`square.js` 模块在 `https://example.com/basic-modules/modules/square.js` 服务，那么以下所有情况都相等：。
>
> ```plain
> "https://example.com/basic-modules/modules/square.js"
> "/basic-modules/modules/square.js"
> "./modules/square.js"
> ```
>
> 不同的运行时(浏览器，节点，捆绑器等)对规格格式有不同的规则。  你可以在 [使用网络模块](guide/modules/modules_on_the_web/index.md) 和 [模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms) 中读取更多关于这些差异的更多信息。

一旦你将特性导入你的脚本，你就可以使用它们就像它们被定义在同一文件。以下为 `main.js`，导入行以下：

```js
const myCanvas = create("myCanvas", document.body, 480, 320);
const reportList = createReportList(myCanvas.id);

const square = draw(myCanvas.ctx, 50, 50, 100, "blue");
reportArea(square.length, reportList);
reportPerimeter(square.length, reportList);
```

> [！NOTE ]
> 导入的值是对导出特性的只读视图。类似于 `const` 变量，你无法重新指定导入的变量，但你仍然可以修改对象值的属性。该值只能由模块导出它重新指定。 例见 [`import` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import#imported_values_can_only_be_modified_by_the_exporter)。

## 默认导出和导入

以上例导出和导入变量按名称排列。每个变量的名称必须在出口商和进口商之间匹配。你可以使用刚刚命名的导入和导出来写入功能模块代码。然而，如果想要从 [非 ESM 模块数据](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms)(如 CommonJS 或非 JavaScript 文件)导入，这些系统不使用命名导出。在这些系统中，每个模块对应的值正好是一个 JavaScript 值。要代表模块中的类型，JavaScript 提供了 _default export_。这还有其他使用案例，如模块围绕一个主要值——一个单类或函数——构建，默认导出让每个进口商自己选择本地名称，而不知道出口模块称之为什么。

与命名的导出不同，默认导出没有与之相关的名称。  每个模块最多可有一个默认的导出。  要创建默认导出，你不导出像 `const` 或 `function` 这样的 _delation_，而是将导出预置到 `export default` 上，来创建 _ expression_。例如，以下所有措施都可行：

```js
// An object literal is an expression
export default {
  some: "object",
};

// An addition is an expression
export default 1 + 1;

// An identifier is also an expression
export default randomSquare;
```

> 代码注释译文　对象字面量是一个表达式 ｜ 添加是表达式 ｜ 标识符也是表达式

你可以在我们的 Basic- 模块 `square.js` 中看到最后一个版本，导出 a 函数称为 `randomSquare()`，它创建了一个带有随机颜色，大小，位置的方块。 注意没有卷曲的牙套。

作为一种特殊的情况，函数和类作为_声明_，而不是表达式输出，这些声明可以是匿名的。  因此，也可以在声明时直接默认 - 导出 a 函数：

```js
export default function randomSquare(ctx) {
  // …
}
```

```js
// -- main.js --
import randomSquare from "./modules/square.js";
```

再次指出缺乏卷曲的支架。这是因为每模块只允许有一个默认的导出，我们知道 `randomSquare` 就是它。  你可以任意命名这个导入 —— 它不需要匹配导出方的函数名称。

命名为导出的导出的默认可以共存在同一模块中。

## 避免命名冲突

目前为止，我们的画布形状画模块似乎在工作 OK。但是如果我们试图添加一个模块，它处理的是画另一个形状，比如圆形或三角形，那么会发生什么？这些形状很可能也与 `draw()`，`reportArea()` 等函数相关联;如果我们试图将导入不同同名的函数输入到同一顶级的模块文件中，最终会出现冲突和错误。

让我们看看一个真正的例子。在我们的 [重命名](https://github.com/mdn/js-examples/tree/main/module-examples/renaming) 目录中，你会看到与前一个例子相同的模块系统，只是我们加入了 `circle.js` 和 `triangle.js` 模块来绘制并报告圆形和三角形。

在其中每个模块内部，我们都有相同名称的特征被输出，因此每个特征在底部都有相同的 `export` 语句：。

```js
export { name, draw, reportArea, reportPerimeter };
```

如果尝试使用，导入到 `main.js` 时

```js
import { name, draw, reportArea, reportPerimeter } from "./modules/square.js";
import { name, draw, reportArea, reportPerimeter } from "./modules/circle.js";
import { name, draw, reportArea, reportPerimeter } from "./modules/triangle.js";
```

浏览器会扔出诸如"语法错误：重声明导入名称"(Firefox)等错误。

幸运的是，有几种方法可以绕过这个。兹以下文各节，详此。

### 重命名导入和导出键

在你的 `import` 和 `export` 语句的卷曲括号内，你可以使用关键词 `as` 和一个新特征名称，来更改你将在顶层模块内用于特性的标识名称。

因此，在我们改名的例子中，我们可以重命名导入，这样它们才具有独特性：

```js
import {
  name as squareName,
  draw as drawSquare,
  reportArea as reportSquareArea,
  reportPerimeter as reportSquarePerimeter,
} from "./modules/square.js";

import {
  name as circleName,
  draw as drawCircle,
  reportArea as reportCircleArea,
  reportPerimeter as reportCirclePerimeter,
} from "./modules/circle.js";

import {
  name as triangleName,
  draw as drawTriangle,
  reportArea as reportTriangleArea,
  reportPerimeter as reportTrianglePerimeter,
} from "./modules/triangle.js";
```

注意你可以解决模块文件的问题，例如。

```js
// -- square.js --
export {
  name as squareName,
  draw as drawSquare,
  reportArea as reportSquareArea,
  reportPerimeter as reportSquarePerimeter,
};
```

```js
// -- main.js --
import {
  squareName,
  drawSquare,
  reportSquareArea,
  reportSquarePerimeter,
} from "./modules/square.js";
```

那样也一样你用什么风格来决定，但是，也许更合理的做法是，离开你的模块代码，并做出导入的修改。这特别合理当你从第三方进口模块时你没有任何控制权

顺便说一句，也可以通过引用导出名称 `default`(这是 [保留单词](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words)，实际上不是一个有效的标识名称)来使用相同的语法来表示默认的导出。与 `export default randomSquare;` 的区别在于，这个导出是现有的_live 绑定_，而不是捕捉表达式的值。如果你在出口商中重新指定 `randomSquare`，此表单允许进口商看到新值。命名默认函数和类声明，如 `export default function randomSquare() {}`，也为导出活绑定。

```js
import { default as randomSquare } from "./modules/square.js";

export { randomSquare as default };
```

### 创建模块命名空间对象

以上方法的操作是 OK，但有点乱，风长。  一个更好的解决方案是在_moule 命名空间对象_中导入每个模块的特性。  以下语法形式可以做到：语法形式：

```js
import * as Module from "./modules/module.js";
```

它将所有 `module.js` 内部可用的导出，并将其作为 `Module` 对象的成员提供，有效赋予它自己的命名空间。举例来说：

```js
Module.function1();
Module.function2();
```

复次请观一真谛之例。  如果你去我们的 [模块 - 对象](https://github.com/mdn/js-examples/tree/main/module-examples/module-objects) 目录，你会再次看到同样的例子，但会重写，以利用这个新的语法。  在模块中，出口均以下列简单形式进行：

```js
export { name, draw, reportArea, reportPerimeter };
```

导入的反面看起来是这样的：

```js
import * as Canvas from "./modules/canvas.js";

import * as Square from "./modules/square.js";
import * as Circle from "./modules/circle.js";
import * as Triangle from "./modules/triangle.js";
```

在每种情况下，你现在都可以访问指定对象名称下的模块的导入，例如：

```js
const square = Square.draw(myCanvas.ctx, 50, 50, 100, "blue");
Square.reportArea(square.length, reportList);
Square.reportPerimeter(square.length, reportList);
```

所以，现在你可以像以前一样写出代码(只要你在需要时包含对象名称)，导入更整洁。

### 模块和类别

正如我们早些时候暗示的那样，你也可以使用导出和导入类;这是避免代码中冲突的另一个选项，并且如果你已经用面向对象的风格写出了你的模块代码，则特别有用。

你可以看到一个实例，显示我们的形状图画模块用 ES 类重写在我们的 [类](https://github.com/mdn/js-examples/tree/main/module-examples/classes) 目录中。例如，[`square.js`](https://github.com/mdn/js-examples/blob/main/module-examples/classes/modules/square.js) 文件现在包含其全部功能在一个类中：

```js
class Square {
  constructor(ctx, listId, length, x, y, color) {
    // …
  }

  draw() {
    // …
  }

  // …
}
```

接下来我们导出：

```js
export { Square };
```

```js
// -- main.js --
import { Square } from "./modules/square.js";
```

然后用类画我们的方块：

```js
const square = new Square(myCanvas.ctx, myCanvas.listId, 50, 50, 100, "blue");
square.draw();
square.reportArea();
square.reportPerimeter();
```

## 合计模块

我们现在有多个模块，每个人做类似的事情。如果有人想使用其中几种，他们必须给每种都写一个单独的导入声明：

```js
import { Square } from "./modules/square.js";
import { Circle } from "./modules/circle.js";
import { Triangle } from "./modules/triangle.js";
```

但是，如果我们能把这些导出都放进同一个模块，那会更好，所以无论这些导出用户需要多少人，他们都可以用一个 `import` 抓住所有他们。

```js
import { Square, Circle, Triangle } from "./modules/shapes.js";
```

在我们的 [模块 - 汇总](https://github.com/mdn/js-examples/tree/main/module-examples/module-aggregation) 例子(基于我们先前的类例子)中，我们得到了一个额外的模块，叫做 `shapes.js`，它将 `circle.js`，`square.js`，和 `triangle.js` 的所有功能集合在一起。这被称为"桶模块"，因为它除了从所有其他模块中聚合导出之外，别无他法。我们还将我们的子模块移动在一个子目录内部的 `modules` 目录，名为 `shapes`。因此，这个例子中的模块结构是：

```plain
modules/
  canvas.js
  shapes.js
  shapes/
    circle.js
    square.js
    triangle.js
```

```js
// -- shapes.js --
import { Circle } from "./shapes/circle.js";
import { Square } from "./shapes/square.js";
import { Triangle } from "./shapes/triangle.js";

export { Circle, Square, Triangle };
```

这些从单个子模块中抓取导出，并有效使其从 `shapes.js` 模块中获取。  但是不需要 `import` 的东西只是为了 `export` 而已你可以使用 `export ... from` 语法直接使用导入，并在一行中重新使用导出。

```js
export { Square } from "./shapes/square.js";
export { Triangle } from "./shapes/triangle.js";
export { Circle } from "./shapes/circle.js";
```

> [！NOTE ]
> `shapes.js` 中引用的导出基本上通过文件被重定向，并不真正存在在那里，因此在同一文件内无法写入任何有用的相关代码。

或者，你可以用特殊的 `export * from` 语法来取代 `shapes.js`：

```js
export * from "./shapes/square.js";
export * from "./shapes/triangle.js";
export * from "./shapes/circle.js";
```

这个重写——导出_all_导出(默认除外)从当前模块的模块中命名为导出，所以如果导出是 `square.js` 的别的东西，你不必也修改 `shapes.js`. 只有在你真正想要 `shapes.js` 重新从 `square.js` 中将导出的所有东西都重现时，或者你可能意外暴露事物时，才这样做。

几乎所有我们引入的 `import` 语法都有 `export ... from` 等效。 唯一的例外是默认的导入 `import x from "mod"`，`export x from "mod"` 不存在，你必须使用特殊的 `export { default } from` 语法。

```js
export { x } from "mod";
export { x as v } from "mod";
export * as ns from "mod";
export { default } from "mod";
```

## 导入模块的副作用

有时，你想要运行一个模块的初始化代码而不导入它的导出中的任何一个，例如安装一个多填充。 使用一个只有模块规格的导入：

```js
import "./modules/polyfills.js";
```

更多信息请参见 [`import` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import#import_a_module_for_its_side_effects_only)。

## 导入声明被竖起

导入声明为 [竖起](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)。  在这种情况下，这意味着在模块代码中，甚至在声明其位置之前，就可以得到导入值，并且进口的模块的副作用在模块代码的其余部分开始运行之前就已经产生。

例如，在 `main.js` 中，在代码中间导入 `Canvas` 仍然有效：

```js
// …
const myCanvas = new Canvas("myCanvas", document.body, 480, 320);
myCanvas.create();
import { Canvas } from "./modules/canvas.js";
myCanvas.createReportList();
// …
```

然而，将你的导入全部放在代码的顶端被认为是良好做法，这使得分析依赖性变得更容易。

## 导入 JSON 模块

我们已看到 JavaScript 模块的导入，数据用 `export` 语句输出。你也可以使用其他语言书写模块的导入值，只要运行时环境知道如何解释。规格只定义了另外两个资源类型：JSON 模块和 [文本模块语句](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with#text_modules_type_text)。这里，我们看 JSON 模块，它们比较常见。

JSON 模块基本上是一个独立的 JSON 文件。 导入时，它提供了一个包含解析的 JSON 值的单默认导出。  你这样导入就..。

```js
import data from "./data.json" with { type: "json" };
```

注意最后的 `with { type: "json" }` 额外值。这是一个 [导入属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with)，它告诉运行时环境验证所装文件的确是 JSON。我们将在 [使用网络模块](guide/modules/modules_on_the_web/index.md) 指南中更多地谈论它们，因为其语义没有在核心语言中定义。你也许可以不用 `with { type: "json" }` 就可以得到导入 JSON 模块。唯一的要求是，如果指定 `with { type: "json" }`，那么装入的模块必须解析为 JSON。总是申报你正在进口的模块中的类型，这样它就能在任何地方工作，这是一种良好做法。

文本模块工作类似，并产生字符串。

```js
import text from "./text.txt" with { type: "text" };
```

## 动态模块装入

只有在需要时，你才能动态地加载模块，而不是不得不将所有东西装到前面。  这有一些明显的性能优势;让我们看看它是如何工作的。

[`import()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) 运算符可以使用模块的路径作为参数调用。  它返回一个 `Promise`，它与一个模块命名空间对象(参见 [创建模块命名空间对象](#创建模块命名空间对象))一起实现，使你能够访问该对象的导出。  例如：

```js
import("./modules/myModule.js").then((module) => {
  // Do something with the module.
});
```

> 代码注释译文　做一些与模块的东西。

> [！NOTE ]
> 动态导入在浏览器主线程中，以及共享和专用的工人中都是允许的。
> 但是，如果服务员或工人被传唤，`import()` 将拒绝。

举个例子吧在 [动态 - 模块 - 导入](https://github.com/mdn/js-examples/tree/main/module-examples/dynamic-module-imports) 目录中，我们又根据我们的类实例有了另一个例子。但是，这次我们并没有在画布上画任何东西，当例子加载时。相反，我们包括三个按钮——"循环"，"平方"，"三角"——在按下时，动态地加载所需的模块，然后用它来绘制相关的形状。

在这个例子中，我们只修改了我们的 [`index.html`](https://github.com/mdn/js-examples/blob/main/module-examples/dynamic-module-imports/index.html) 和 [`main.js`](https://github.com/mdn/js-examples/blob/main/module-examples/dynamic-module-imports/main.js) 文件——模块导出仍然和以前一样。

`main.js` 中我们用 [`document.querySelector()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) 呼叫来获取每个按钮的引用，例如：

```js
const squareBtn = document.querySelector(".square");
```

然后我们在每个按钮上附加一个事件倾听器，这样，按下时，相关的模块会被动态加载，并用来绘制形状：

```js
squareBtn.addEventListener("click", () => {
  import("./modules/square.js").then((Module) => {
    const square = new Module.Square(
      myCanvas.ctx,
      myCanvas.listId,
      50,
      50,
      100,
      "blue",
    );
    square.draw();
    square.reportArea();
    square.reportPerimeter();
  });
});
```

注意，由于 Promise 实现返回一个模块命名空间对象，类随后被制成了对象的次特征，因此我们现在需要用 `Module.` 预留的构造函数访问，例如 `Module.Square( /* … */ )`。

动态导入的另一个优点是它们总是可以提供的，即使在脚本环境中也一样。  因此，如果在 HTML 中有一个不存在 `type="module"` 的 `<script>` 标记，仍然可以通过动态导入以模块分配的再利用代码。

```html
<script>
  import("./modules/square.js").then((module) => {
    // Do something with the module.
  });
  // Other code that operates on the global scope and is not
  // ready to be refactored into modules yet.
  var btn = document.querySelector(".square");
</script>
```

> 代码注释译文　做一些与模块的东西。 ｜ 其他在全局作用域上运行且不是的代码 ｜ 准备重置到模块中。

## 顶级等待

顶级 `await` 是模块内部可用的特性：`await` 关键词可以在顶级使用，在任意的 ASync 函数之外。它允许一个模块作为大 [同步函数函数](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Introducing) 的作用，意思是它可以在依赖于它的模块执行之前完成同步工作，而不会阻碍对不依赖于它的兄弟姐妹模块的评价。

举一譬喻。  你可以在 [`top-level-await`](https://github.com/mdn/js-examples/tree/main/module-examples/top-level-await) 目录中找到本节描述的所有文件和代码，该目录从先前的例子中延伸。

首先，我们将在单独的 [`colors.json`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/data/colors.json) 文件中声明我们的色Discord：

```json
{
  "yellow": "#F4D03F",
  "green": "#52BE80",
  "blue": "#5499C7",
  "red": "#CD6155",
  "orange": "#F39C12"
}
```

然后我们再创建一个名为 [`getColors.js`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/modules/getColors.js) 的模块，它使用一个获取请求来加载 [`colors.json`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/data/colors.json) 文件，并将数据作为对象返回。

```js
// fetch request
const colors = fetch(
  "https://mdn.github.io/js-examples/module-examples/top-level-await/data/colors.json",
).then((response) => response.json());

export default await colors;
```

> 代码注释译文　获取请求

注意这里的导出线最后一线。

在指定常数 `colors` 到导出之前，我们使用关键词 `await`.  这意味着包括这个模块的任何其他模块将等待 `colors` 下载和解析后再使用。

```js
// -- main.js --
import colors from "./modules/getColors.js";
import { Canvas } from "./modules/canvas.js";

const circleBtn = document.querySelector(".circle");

// …
```

在调用形状函数时，我们将使用 `colors`，而不是以前使用的字符串：

```js
const square = new Module.Square(
  myCanvas.ctx,
  myCanvas.listId,
  50,
  50,
  100,
  colors.blue,
);

const circle = new Module.Circle(
  myCanvas.ctx,
  myCanvas.listId,
  75,
  200,
  100,
  colors.green,
);

const triangle = new Module.Triangle(
  myCanvas.ctx,
  myCanvas.listId,
  100,
  75,
  190,
  colors.yellow,
);
```

这样做是有用的，因为 [`main.js`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/main.js) 内部的代码在 [`getColors.js`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/modules/getColors.js) 中的代码运行之前不会执行。  然而，它并没有阻止对独立模块的评价：我们的 [`canvas.js`](https://github.com/mdn/js-examples/blob/main/module-examples/top-level-await/modules/canvas.js) 模块在 `colors` 被获取时仍然在评价。

顶级 `await` 不是免费的;它具有深刻的影响，因为它意味着 [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph) 的一部分只能同步地被评价。 更多信息请参见 [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph#top-level_await_and_asynchronous_evaluation) 指南。

## 模块元数据

脚本是在全球背景下执行的，因此可以使用全球变量获得有关其环境的信息，如 `Window.document` 或 `Window.location`。每个模块也有自己的执行上下文，通过模块 - 特定的 [`import.meta`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta) 对象访问。此对象的属性由主机环境定义;核心语言 spec 不定义任何属性。浏览器信息参见 [使用网络模块](guide/modules/modules_on_the_web/index.md)，[模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms) 信息参见 Node.js，捆绑机等。

仅举一个例子，在大多数类似网络的环境(浏览器，Node.js，捆绑器等)中，`import.meta.url` 提供了模块的 URL，你可以用来定位相对于模块的资源：

```js
// -- modules/getColors.js --
const colorsURL = new URL("../data/colors.json", import.meta.url);
```

这保持了资源 URL 相对于 `getColors.js` 的相对关系，即使模块是从一个页面或另一个目录中的模块导入的。

## 语言与东道国责任

本条引入 ECMAScript 规格中定义的模块。  JavaScript 模块在本质上与宿主环境相连。  他们需要适应不同的 I/O 条件，不同的建筑，以及不同的工程需求。  因此，核心语言仅界定如下：

- 模块特征的语法，如 [`import`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import) 和 [`export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) 声明，[`import.meta`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta)，和 [`import()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) 表达式。
- [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph) 建置，连接，以及评价，包括周期检测。
- [模块命名空间对象](#创建模块命名空间对象) 的形状。

核心语言的语境_不_关心以下内容：语言

- "文件"的概念。  虽然每个模块在传统上都是一个单独的文件，但它也很有可能是一个内在对象，动态获取的字符串，或者任何可以作为 JavaScript 值表示的东西。
- 模块规格字符串的结构。  它可以是 URL，文件路径，或者主机识别的任何其他标识符。
- `import.meta` 的属性号机。  属性包括 `import.meta.url` 在内，全部由主机定义。
- 模块装入过程。主机环境负责获取模块，包括应用任意的 [导入属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with)，但需符合语言要求，如 JSON 模块的要求。

在现实中，浏览器，Node.js 等运行时环境，以及 Deno 往往最终会执行相同的一组功能，因此该代码更有可能跨平台工作。这个指南走过一个在浏览器中运行的示例，但我们侧重于适用于所有环境的核心概念。在 [使用网络模块](guide/modules/modules_on_the_web/index.md) 指南中，我们将涵盖模块在浏览器中加载的细节，特别是导入的规格。然后，在 [模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms) 指南中，我们将进一步探讨模块系统如何与其他环境融合。

## 另见

- [使用网络模块](guide/modules/modules_on_the_web/index.md)
- [理解模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph)
- [模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms)
- v8.dev 上的 [JavaScript 模块](https://v8.dev/features/modules)(2018) 互联网文件馆的存檔，存档日期 2013-09-02。
- [ES 模块：一款漫画深潜](https://hacks.mozilla.org/2018/03/es-modules-a-cartoon-deep-dive/) org(2018 年) 互联网文件馆的存檔，存档日期 2013-03-02。
- 2015 年)，于 2015 年 1 月 1 日查阅。 [深度为 ES6：模块](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/) on hacks.mozila.org (2015)。
- [探索 JS，Ch.16：模块](https://exploringjs.com/es6/ch_modules.html) 由医生编剧。 阿克塞尔·劳施迈尔
