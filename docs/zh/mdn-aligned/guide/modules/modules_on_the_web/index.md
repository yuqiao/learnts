# 在 web 上使用模块

Mozilla Contributors · [英文原文](../../../../../original/mdn/guide/modules/modules_on_the_web/index.md) · [CC BY-SA 2.5](../../../../../original/mdn/LICENSE.md) · [目录](../../../../README.md) · [MDN 中文](../../../../mdn/guide/modules/modules_on_the_web/index.md)

本页面讨论 JavaScript 模块如何与网络平台整合。这里讨论的特征在 HTML spec 和其他网页规格中定义，而不是由核心语言定义，它们一般只与网页相关。如果你正在为其它环境写入模块，你可能想要读取 [JavaScript 模块](../../../modules.md) 和 [模块跨平台](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms) 指南。

## 服务器配置

在将网页迁移到模块时，你将遇到的第一个不同是，你无法再使用 `file://` 协议查看你的 HTML。通过 [本地 HTTP 服务器](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server) 服务包含你的 HTML 和模块的目录，然后使用服务器的 URL 打开页面，如 `http://localhost:8000/`。

其原因是模块请求使用 [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)，`file://` URL 从来就不是同源的。当从另一个来源导入时，该服务器必须允许你通过它的 CORS 响应头，例如 `Access-Control-Allow-Origin` 来获取页面的源。默认情况下，跨源模块请求是在没有 cookie 等证书的情况下发送的。在 `<script>` 元素上设置 [`crossorigin="use-credentials"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin) 属性会发送证书，前提是服务器的 CORS 头允许(这适用于通过该脚本获取的整个图表)。

服务器必须发送 JavaScript 模块并带有 JavaScript [MIME 类型](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types)，如 `Content-Type: text/javascript`。  请检查 `.js` 和 `.mjs` 文件是否同时存在此选项。如果导入与 MIME 类型错误失败，请检查浏览器网络工具中的反应：丢失的文件或 HTML 的倒置页可能已被返回，而不是模块。

## 将模块应用到 HTML

要声明一个脚本是 [`<script>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) 元素中的模块，你需要包含 `type="module"`。例如，到 `main.js` 脚本导入，我们使用这个：

```html
<script type="module" src="main.js"></script>
```

只有切入点需要 `<script type="module">` 元素：任何模块它导入都是自动装入模块的，所以你不需要只为了声明某物是模块而添加 `<script>` 元素。

你也可以将模块的脚本直接嵌入 HTML 文件，将 JavaScript 代码置于 `<script>` 元素的正文内：

```html
<script type="module">
  /* JavaScript module code here */
</script>
```

你通常应该在单独的文件中定义你的模块。HTML 中声明的模块内含只能是导入其他模块，但任何它们导出的功能都会被其他模块所无法访问(因为他们没有 URL)。

你只能使用模块内部的 `import` 和 `export` 语句，而非普通脚本。如果你的 `<script>` 元素没有 `type="module"` 属性，并尝试导入其他模块，则会出现错误。例如：

```html example-bad
<script>
  import mod from "./mod.js"; // SyntaxError: import declarations may only appear at top level of a module
  // ...
</script>
<script src="a-module-using-import-statements.js"></script>
<!-- SyntaxError: import declarations may only appear at top level of a module -->
```

> 代码注释译文　语法错误：导入声明可能只出现在模块的顶级

[分资源完整性](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity) 通过 [`integrity`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/integrity) 属性也为模块脚本工作，但属性只覆盖条目模块。 其依赖的完整元数据可以通过导入映射的 `integrity` 密钥提供。

> [！NOTE ]
> 模块及其依赖性可以通过在带有 [`rel="modulepreload"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/modulepreload) 的 [`<link>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link) 元素中指定它们来预加载。
> 这在模块被使用时可以显著缩短载荷时间。

如果你已经熟悉了传统的 `<script>` 元素，这里还有一些行为差异需要注意：

- 在同一环境中，一个模块只执行一次，即使它已被多次导入或被多次 `<script>` 标记引用。
- 在加载一个模块脚本时不需要使用 `defer` 属性(参见 [`<script>` 属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#attributes));文档中声明的没有 `async` 的模块脚本会自动延期。
- 添加 `async` 属性使得模块图在完成加载后即能进行评价，而无需等待 HTML 解析完成，且相对于其他脚本没有任何命令保证。 与经典剧本不同，`async` 也使用内置的模块剧本。

## Worker 中的模块

文档并非模块运行的唯一地点：[工人](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) 也可以是模块。  你需要选择进入模块，将 `type: "module"` 传递到 `Worker/Worker` 或 `SharedWorker/SharedWorker` 构造函数，或 `ServiceWorkerContainer/register`：

```js
const worker = new Worker("./worker.js", { type: "module" });
```

工人文件成为了自己 [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph) 的切入点。

只能使用 `import` 声明或 `import()` 到导入的其他模块在模块工人体内。 呼叫 `WorkerGlobalScope/importScripts` 扔一个 `TypeError` 注意动态 `import()` 在服务工人中是没有的，所以模块服务工人的代码必须通过静态导入可以全部达到。  [工作](https://developer.mozilla.org/en-US/docs/Web/API/Worklet) 装入他们的代码为 `addModule()`，它总是一个模块。

## web 上的模块说明符

模块的规格是 `from` 关键词之后的字符串：

```js
import { name } from "./module.js";
```

在 [模块](../../../modules.md) 指南中我们已经说过，模块的规格格式是运行时 - 依赖的。  让我们看看他们在浏览器中是如何工作的。

首先，网上的一切都是 URL - 基于。  每个模块都有它的 URL，所以可以导入 a 模块通过它的绝对 URL 直接：

```js
import { name } from "https://example.com/js/modules/module.js";
```

浏览器向给定的 URL 发送 HTTP 请求，如果服务器返回与 `Content-Type: text/javascript` 的成功响应，那么模块加载过程将继续。

> [！NOTE ]
> 民间认为"ESM 需要在模块的规格中文件扩展"。此是真假无相。JavaScript 运行时不为你添加_add_扩展名。如果你写入 `import { name } from "https://example.com/modules/module";`，浏览器仍然会向 URL 发送请求，而无需 `.js` 扩展。如果该请求以 JavaScript 内容成功，模块仍然按常态加载。唯一的问题是服务器通常会解释无扩展请求，成为 HTML 文件的请求，因此你几乎总是需要额外的配置才能获得它服务于 JavaScript 文件。

你也可以使用其它 URL 方案作为资源位置，如 [`data:`](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data)。读 [`import` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import#module_specifier_resolution) 以了解更多信息。

从绝对 URL 导入总是有与使用绝对 URL 来连接目标相同的问题：它们很长，如果将你的网站移动到另一个域，它们就行不通，如果移动你的整个 JavaScript 资产路径，它们就行不通。模块的比喻也可以是相对的 URL，类似于 `a` 元素的 [`href`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#href) 属性。唯一的区别是所有相对的 URL 必须从 `/`，`./`，或 `../` 的其中之一开始——即不能像 `modules/module.js` 那样使用"bare"相对 URL，而必须写 `./modules/module.js`。这种限制保留了光谱，以便赋予它们特殊的意义——生态系统公约，被 Node.js 所普及，就是像 `"jquery"` 这样的光名称指的是一个包。在网络上，这个特殊意义现在由 [导入地图](#使用导入映射导入模块) 指定。光谱符不是由导入映射重现的，则会丢出 `TypeError`。

模块规格中的 URL 相对于当前模块的 URL 解决，而不是 HTML 文档的 URL 解决。  例如，在 `https://example.com/js/main.js` 的模块内，到导入 `https://example.com/js/modules/module.js` 内，写：

```js
import { name } from "./modules/module.js";
```

## 使用导入映射导入模块

除了相对和绝对的 URL 外，[导入地图](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) 允许开发者在导入一个模块时，在模块规格中指定他们想要的几乎所有文本;地图提供了相应的值，在模块 URL 解决后将替换文本。导入映射使用 `<script>` 元素内部的 [JSON 对象](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap#import_map_json_representation) 定义，其 `type` 属性设定为 [`importmap`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap)。

> [！NOTE ]
> 导入地图仅适用于文档——规格没有定义如何在工人或工人的场合应用导入地图。 <!-- https://github.com/WICG/import-maps/issues/2 -->

例如，下面的导入地图中的 `imports` 键定义了"模块规格地图"JSON 对象，其中属性名称可以用作模块规格，当浏览器解决模块 URL 时，相应的数值将被替换。

```html
<script type="importmap">
  {
    "imports": {
      "shapes": "./shapes/square.js",
      "shapes/square": "./modules/shapes/square.js",
      "https://example.com/shapes/square.js": "./shapes/square.js",
      "https://example.com/shapes/": "/shapes/square/",
      "../shapes/square": "./shapes/square.js"
    }
  }
</script>
```

> [！NOTE ]
> 从此，我们省略了包 `<script type="importmap">` 元素，直接将导入地图作为 JSON 代码。  只要记住 JSON 必须在 HTML 中内含，不能成为引用到 `src` 的外部文件。

有了这张地图，你现在可以使用 `shapes` 和 `shapes/square` 等光谱符，默认会被拒绝：

```js
// Bare module names as module specifiers
import { name as squareNameOne } from "shapes";
import { name as squareNameTwo } from "shapes/square";

// Remap a URL to another URL
import { name as squareNameThree } from "https://example.com/shapes/square.js";
```

> 代码注释译文　以模块规格命名的模块名称 ｜ 将 URL 重映射到另一个 URL

导入地图有很多使用案例：

- 它们允许使用光模块名称(如 Node.js)导入模块，允许模块直接部署到网络上的导入 npm 包(只要这些包也可以在某些 URL 上访问)。  见 [字面量匹配](#字面匹配) 和 [前缀匹配](#前缀匹配)。
- 它们允许使用完整 URL 导入的模块在必要时与其他 URL 互换，而无需更改源代码。  见 [URL 常规绘图](#通用-url-重映射)。
- 它们允许根据导入模块的脚本路径导入一个库的特定版本。见 [`scopes` 对象](#scopes-对象)。

这可以减少浏览器和服务器使用相同的 JavaScript 库所需的努力。

此外，导入地图还允许模块依赖具有散列集成(`<script>` 上的 [`integrity`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/integrity) 属性仅适用于切入点模块)。 此处不引入，是因为与分辨分辨率无关。  见 [完整性元数据映射](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap#integrity_metadata_map)。

### 特性检测

你可以使用 [`HTMLScriptElement.supports()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLScriptElement/supports_static) 静态方法检查导入地图的支持( 这一点本身得到了广泛支持)：

```js
if (HTMLScriptElement.supports?.("importmap")) {
  console.log("Browser supports import maps.");
}
```

### `imports` 对象

`imports` 属性包含一个对象，其中每个属性值为字符串。其他作为值使用的类型数据将变为 `null`。下面还引入了许多其他条件，这些条件也会使值变为 `null`。当解析器击中一个值为 `null` 的条目时，该指定符的解析度立即失效。

每把钥匙必须是两种钥匙之一：

- 键不以 `/` 结尾：它会和比对的比对为-is。
- 键在 `/` 中结尾：将比较为比对符的前缀。  在这种情况下，值也必须在 `/` 中结束，否则它就变成 `null`. 稍后更多关于前缀匹配的描述。

值必须是 URL，相对于包含导入映射的文档的 [基数 URL](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base) 解析。  如果 URL 解析失败，值变为 `null`。 (注意相对的 URL 可以是"bare"; 只有模块的指定符不被允许裸露 )。

`imports` 对象的属性顺序并不重要：内部，它们总是按按键排列的降词法顺序排序。  在解析过程中，属性按顺序进行配对。

#### 字面匹配

如果 `https://example.com/welcome` 的页面中包含以下 `<script>` 元素。

```json
{
  "imports": {
    "square": "./shapes/square.js"
  }
}
```

在这里，我们使用相对的 URL 作为值，相对于文档的基数 URL 解决，所以它相当于写入 `https://example.com/shapes/square.js`.  如果这个 `<script>` 元素包含在页 `https://example.com/welcome/` 中，则该值将等于 `https://example.com/welcome/shapes/square.js`。

当指定解析器遇到如下的指定解析器时：

```js
import { name, draw, reportArea, reportPerimeter } from "square";
```

它会逐个通过 `imports` 条目(其中只有一个)，看到 `"square"` 键等于请求的指定符，并使用它的值。  现在将要求 `https://example.com/shapes/square.js` 的模块。

#### 前缀匹配

如果键有后缀斜拉 `/`(在这种情况下，值还需要后缀斜拉)，那么除了字面量匹配外，还可以作为前缀匹配。

例如，考虑以下导入地图：

```json
{
  "imports": {
    "shapes/": "./shapes/"
  }
}
```

同样，相对的 URL 值在解析导入映射时解决，相对文档 URL，所以相当于写入 `https://example.com/shapes/`。

当指定解析器遇到如下的指定解析器时：

```js
import { name as squareNameFour } from "shapes/square.js";
```

它会逐个通过 `imports` 条目(其中只有一个)，看到 `"shapes/"` 键是请求的指定符的前缀，并使用其映射值。键前缀从谱位中剥离，留下 `square.js`。剩余部分用绘图值( `https://example.com/shapes/`)作为底值 URL 来解决。现在将要求 `https://example.com/shapes/square.js` 的模块。

其余的标注者不得"逃避"所绘制的数值。  例如，如果你写到以下：

```js
import { name as squareNameFour } from "shapes/../square.js";
```

其余的则为 `../square.js`，当相对于 `https://example.com/shapes/` 解决后，则会给出 `https://example.com/square.js`. 映射值不再是最终 URL 的前缀。解脱者会在此案中投出错误。

以 `/` 结尾的密钥仍可按字面匹配。例如：

```js
import { name as squareNameFour } from "shapes/";
```

解题者将解决这个给 `https://example.com/shapes/`，并要求 URL。

再次，`imports` 对象的条目总是排序，如果密钥 A 是密钥 B 的前缀，那么 B 就比 A 先到，所以有以下的导入映射：。

```json
{
  "imports": {
    "shapes/": "./shapes/",
    "shapes/square/": "./squares/"
  }
}
```

模块的规格 `shapes/square/index.js` 仍然会和 `shapes/` 优先级中更具体的 `shapes/square/` 匹配。

#### 混合字面匹配和前缀匹配

在节点中，你可以使用导入来进行包本身，即 [`main`](https://docs.npmjs.com/cli/configuring-npm/package-json/#main) 文件的导入，也可以使用包内的文件(假设包.json 没有 [`exports`](https://docs.npmjs.com/cli/configuring-npm/package-json/#exports) 字段)：

```js
import _ from "lodash";
import fp from "lodash/fp.js";
```

在这种情况下，你必须提供 `lodash` 和 `lodash/` 前缀的单独条目：

```json
{
  "imports": {
    "lodash": "/node_modules/lodash-es/lodash.js",
    "lodash/": "/node_modules/lodash-es/"
  }
}
```

#### 通用 URL 重映射

键不需要是赤裸的名字。 也可以是绝对的或相对的 URL.  鉴于导入地图如下：

```json
{
  "imports": {
    "https://www.unpkg.com/lodash/": "/node_modules/lodash-es/"
  }
}
```

当指定解析器遇到如下的指定解析器时：

```js
import { name as squareNameFour } from "https://www.unpkg.com/lodash/fp.js";
```

它会使用相应的前缀条目，并解决此问题到 `https://example.com/node_modules/lodash-es/fp.js`。这对测试特别有用，因为你可以用替代版本来嘲弄模块。

URL 重映射也有助于从模块名称中去除散列。网站使用的脚本文件经常会散列文件名来简化缓存。这种方法的缺点是，如果模块改变，导入使用其散列文件名的任何模块也都需要更新/再生成。这可能导致一系列更新，浪费网络资源。

导入地图为这个问题提供了方便的解决办法。 应用程序和脚本与其依赖于特定的散列文件名，不如依赖于模块名称的未覆盖版本。 类似下面的导入地图，然后提供对实际脚本文件的映射。

```json
{
  "imports": {
    "/node/srcs/application.js": "/node/srcs/application-fg7744e1b.js",
    "/node/srcs/dependency.js": "/node/srcs/dependency-3qn7e4b1q.js"
  }
}
```

如果 `dependency.js` 更改，则文件名中包含的散列也会改变。在这种情况下，我们只需要更新导入地图以反映模块的更名。  JavaScript 源代码继续从 `"/node/srcs/dependency.js"` 得到导入。

不幸的是，导入地图没有提供"后缀匹配"，因此不能说"用 `application-fg7744e1b.js` 替换 `application.js`，无论它之前的道路是什么"。你现在必须总是从 `/node/srcs/application.js` 开始使用导入而不是 `./application.js`，`https://example.com/node/srcs/application.js` 等。最终，你可能仍然会发现使用捆绑器来编译代码并重写导入更方便。

### `scopes` 对象

`imports` 对象为全局：重新映射应用到应用程序中的所有模块，无论它们居住在何处。 相同的 `lodash` 规格总是会解决相同的模块。

在现实生活中，不同的模块可能想要导入的不同版本的 `lodash` 包。  例如，包 A 可能依赖于 `lodash` v3，而包 B 可能依赖于 `lodash` v4.  在节点中，通过给每个软件包自己的 `node_modules` 实现：

```plain
https://example.com
└── node_modules
    ├── lodash          <-- v4; your application and package B will use this
    ├── package-a
    │   └── node_modules
    │       └── lodash  <-- v3; package A will use this
    └── package-b
```

要直接将此 `node_modules` 部署到你的网站上，而不重写其源代码，你必须写入导入映射，使 `package-a` 中的模块具有与 `package-b` 不同的地址的 `lodash` 指定解析度。你用 `scopes` 对象执行此操作，如：

```json
{
  "imports": {
    "lodash": "/node_modules/lodash/lodash.js"
  },
  "scopes": {
    "/node_modules/package-a/": {
      "lodash": "/node_modules/package-a/lodash/lodash.js"
    }
  }
}
```

`scopes` 对象内，每个键为作用域，每个值为模块的比对图，和 `imports` 一样。 和 `imports` 的键一样：

- 作用域要么不能在 `/` 中结束，在这种情况下，它从字面上比对进口商的 URL，要么可以在 `/` 中结束，在这种情况下，它可以作为进口商的 URL 的前缀额外匹配。
- 作用域键按降序词法排序(在 URL 解析后)，因此更具体的前缀优先与不太具体的前缀匹配。

唯一的区别是，范围必须是相对于文档底座 URL 解决的有效 URL。

瞄准镜的尝试顺序是：如果作用域没有为请求的指定符提供相应的导入映射，解析器会移动到下一个匹配的作用域，如果有的话。如果没有作用域密钥匹配进口商，或者所有匹配的瞄准镜不提供导入映射，则使用全局 `imports` 映射。然而，如果它确实击中了此过程中的任意一个条目，但值是 `null`(例如，如果该值不是有效的 URL)，那么解析就立即失败，而不退缩。

例如，在上述例子中，作用域键是 `/node_modules/package-a/`，它被解决为 `https://example/node_modules/package-a/`.  如果 `https://example.com/node_modules/package-a/index.js` 中的模块包含：

```js
import _ from "lodash";
```

解析器将查看优先级的 `scopes`，看到进口商的 URL 是作用域密钥的前缀，并使用它的规格图，它定义 `lodash` 应该映射到 `https://example.com/node_modules/package-a/lodash/lodash.js`，v3 版本。

另一方面，如果 `https://example.com/node_modules/package-b/index.js` 的模块包含同一行，那么解析器会检查 `scopes`，发现没有匹配的密钥，然后返回到全球 `imports` 地图，即导入 `https://example.com/node_modules/lodash/lodash.js` 的 v4 版本。

注意作用域键仅用于匹配进口商的 URL 键;它不提供用于解析或验证任何其他 URL 键的底 URL 键。 最终映射的 URL 不需要匹配作用域路径，相对映射的 URL 仍然解析到包含导入映射的脚本底部 URL。

## 加载非 JavaScript 资源

[模块](../../../modules.md) 指南已经引入了 [导入属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) 语法，允许你使用导入非 JavaScript 资源。 核心语言指定的资源类型为 `type: "json"` 和 `type: "text"`。

```js
import colors from "./colors.json" with { type: "json" };
```

在网络上，还有 `type: "css"`，导入 CSS 文件作为 `CSSStyleSheet` 对象。

```js
import styles from "./styles.css" with { type: "css" };

document.adoptedStyleSheets = [styles];
```

虽然核心语言 spec 对 `type` 属性一般没有太多的表述(除了 `type: "json"` 必须如何导致 JSON 模块和 `type: "text"` 必须导致文本模块)，但 HTMLspec 要求浏览器出于安全原因严格执行模块类型检查。如果你指定了 `type: "json"` 或 `type: "css"`，则结果必须随相应的 `Content-Type`(例如 `application/json` 或 `text/css` )一同送达。如果你没有指定任何类型，结果也必须是 JavaScript 或 Web Assembly (`text/javascript` 或 `application/wasm` )。

在以上与 `type: "css"` 的示例中，如果这个文件证明是 JavaScript(它被服务于 `text/javascript` 的 `Content-Type`)，导入将失败。  这样可以确保你不会意外地执行代码在那里你不打算。更多信息请查看 [导入属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) 参考文献。

其他环境，包括 Node.js 和 Deno，经常模仿网络语义，因此它们也要求严格的类型匹配。

在网络上，`type` 属性也改变请求的 [目标](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-Fetch-Dest)，所以即使使用相同的字符串规格，你也可能最终会得到不同的模块内容。

```js
import code from "./module";
// This sends a request with Sec-Fetch-Dest: script
// The server may respond with JavaScript: `export default 1;`

import data from "./module" with { type: "json" };
// This sends a request with Sec-Fetch-Dest: json
// The server may respond with JSON: `{ "value": 1 }`

import styles from "./module" with { type: "css" };
// This sends a request with Sec-Fetch-Dest: style
// The server may respond with CSS: `.value { color: green; }`

import text from "./module" with { type: "text" };
// This sends a request with Sec-Fetch-Dest: text
// The server may respond with text: `Hello world!`
```

> 代码注释译文　这与 Sec- Fetch- Dest 一起发送请求：脚本 ｜ 服务器可能以 JavaScript 响应：`export default 1;` ｜ 这与 Sec-Fetch-Dest 发送请求：json ｜ 服务器可能以 JSON 响应：`{ "value": 1 }` ｜ 这与 Sec- Fetch- Dest 请求：样式 ｜ 服务器可能以 CSS 响应：`.value { color: green; }` ｜ 使用 Sec- Fetch- Dest 发送请求：文本 ｜ 服务器可能以文本回复：`Hello world!`

## 模块缓存

[模块缓存](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph#module_caching) 让导入重新使用一个模块及其状态。  在网络上，HTML 规格定义了哪些请求共享一个模块。

在浏览器中，[模块地图](https://html.spec.whatwg.org/multipage/webappapis.html#module-map) 使用解析的请求 URL 和模块类型作为键。因此，不同的规格字符串可以识别相同的模块。例如，虽然以下两个请求使用不同的字符串规格，但它们指向相同的模块(假设没有导入地图可以改变分辨率)：。

```js
// -- https://example.com/main.js --
import * as config1 from "./config.js";
import * as config2 from "https://example.com/config.js";

console.log(config1 === config2); // true
```

通过 [导入属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) 选择的模块类型也是密钥的一部分，因此请求一个带有 `{ type: "json" }` 的 URL，没有 `type`(含 JavaScript)，就不会重新使用该 URL 的条目。单独的文档和工人有单独的模块地图，因此在页面和工人中导入一个模块并不在他们之间共享模块的变量。

模块缓冲与 [HTTP 缓存](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) 分开。  HTTP caching 可以再利用响应字节; 模块 caching 再利用模块的身份和状态。  新文档即使其来源来自 HTTP 缓存，仍可以再次评价模块。 反之，`Cache-Control: no-store` 并不使已经评估的模块在每导入上再次执行。

浏览器将不同查询字符串的 URL 或片段作为不同的模块身份处理，即使它们检索到相同的源代码：

```js
import * as config1 from "./config.js?version=1";
import * as config2 from "./config.js?version=2";

console.log(config1 === config2); // false
```

这创造了两个来自同一源代码的模块实例。 任何进一步的依赖关系仍然共享——如果两者都是导入 `"./logger.js"`，那么该规格仍然能解决两个规格中的同一位 URL，所以它们共享 `logger.js`。

对于 [装入错误](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph#errors_from_loading)，[HTML 规格](https://html.spec.whatwg.org/multipage/webappapis.html#fetch-a-single-module-script) 需要从模块映射中移除失败的获取，包括 HTTP 错误响应，这样后期导入就可以重试。  HTTP 缓存可能仍然提供缓存错误响应。  然而，解析错误在模块映射中被保留，因此重试相同的模块不会获取更正的源。

## `import.meta` 对象

[模块](../../../modules.md) 指南还引入了 [`import.meta`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta) 对象，并提到其属性中的_all_是主机定义的。

当资源定位到相对于你的模块时，使用 [`import.meta.url`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta) 与 `URL/URL` 构造函数：

```js
// -- modules/set-user.js --
const apiURL = new URL("../api/set-user", import.meta.url);

export async function setUser(name) {
  const response = await fetch(apiURL, {
    method: "POST",
    body: JSON.stringify({ name }),
  });
  if (!response.ok) {
    throw new Error(`Unable to set user: ${response.status}`);
  }
}
```

在窗口中，直接传递到 `fetch()` 的相对 URL，如 `fetch("../api/set-user")`，则以文档的底座 URL 来解决。 相对于包含该呼叫的 JavaScript 模块，它没有解决。 构造 URL 明确使资源位置独立于导入的模块的页面。

要使用主机的模块分辨率规则解决模块的规格，请使用 [`import.meta.resolve()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta/resolve)。  例如，在带有导入映射定义 `"shapes"` 的浏览器中，`import.meta.resolve("shapes")` 返回其解析的 URL. 与 `import()` 不同，这可以不装入或评价模块而解决该规格。

## 参见

- [HTML `<script>` 元素( 双倍)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)
- [`<script type="importmap">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap)
- [JavaScript 模块](../../../modules.md)
