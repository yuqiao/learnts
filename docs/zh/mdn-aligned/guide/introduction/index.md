# 介绍

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/introduction/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/introduction/index.md)

本章介绍 JavaScript 并讨论其一些基本概念。

## 你应该已经掌握哪些知识？

本指南假设你有以下基本背景：1。

- 对互联网和万维网的一般了解([WWW](https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web) )。
- 高超 Text Markup 语言([HTML](https://developer.mozilla.org/en-US/docs/Glossary/HTML))的熟练工作知识。
- 一些编程经验。  如果你是程序的新手，请尝试在主页上链接到 [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) 的其中一个教程。

## 去哪里获取有关 JavaScript 的信息？

关于 MDN 的 JavaScript 文件包括：

- [动态脚本使用 JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) 为初学者提供结构化的 JavaScript 指南，并引入编程和互联网的基本概念。
- [JavaScript 指南](../index.md)(本指南)提供了 JavaScript 语言及其对象的概述。
- [JavaScript 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) 为 JavaScript 提供了详细的参考材料。

## 什么是 JavaScript?

JavaScript 是一种跨平台，面向对象的脚本语言，用于使网页互动(例如，有复杂的动画，可点击按钮，弹出菜单等)。也有更先进的服务器侧式 JavaScript，如 Node.js，这使得你可以在一个网站中添加比下载文件(如多个计算机之间的实时协作)更多的功能。在主机环境(例如网页浏览器)内，JavaScript 可以连接到其环境的对象上，以提供程序控制。

JavaScript 包含一个标准对象库，如 `Array`，`Map`，和 `Math`，以及一个核心语言元素集，如运算符，控制结构，和语句。 核心 JavaScript 可以通过补充附加对象来扩展其各种用途;例如：

- _Client-side JavaScript_通过提供对象来控制浏览器及其_Document Object Model_(DOM)来扩展核心语言。  例如，客户端扩展允许应用程序将元素放置在 HTML 表单上，并响应鼠标点击，格式输入，页面导航等用户事件。
- _Server-side JavaScript_通过在服务器上提供运行 JavaScript 的相关对象来扩展核心语言。例如，服务器侧扩展允许应用程序与数据库进行通信，提供从一个引用到另一个应用程序的信息的连续性，或者在服务器上进行文件操作。

这意味着在浏览器中，JavaScript 可以改变网页(DOM)的外观。 并且同样，服务器上的 Node.js JavaScript 也可以对浏览器中执行的代码发送的自定义请求做出响应。

## JavaScript 和 Java

JavaScript 和 Java 在某些方面相似，但在另一些方面则从根本上不同。JavaScript 语言类似 Java，但没有 Java 的静态打字和强类型检查。JavaScript 遵循大多数 Java 表达式语法，命名惯例和基本控制流构造，这也是它从 LiveScript 改名为 JavaScript 的原因。

与 Java 的编译时段系统类由声明建立形成形成相反，JavaScript 支持基于少量数据类型代表数字，布尔值，和字符串值的运行时系统。JavaScript 具有原型对象模型，而不是更为常见的类型对象模型。基于原型的模型提供了动态继承;即，继承的事物对于单个对象来说可以有所不同。JavaScript 也支持函数，没有特殊声明要求。函数可以是对象的属性，执行时为松散的键入方法。

JavaScript 与 Java 相比是一种非常自由的形式语言。你不必声明全部变量 、 类和方法。你不必担心方法是公共的、私有的还是受保护的，你也不必执行接口。变量，参数，和函数返回类型没有明确打字。

Java 是一种基于类的编程语言，设计用于快速执行和类型安全。类型安全指例如，不能通过腐蚀 Java 字节码将一个 Java 整数投放到对象参考物中或访问私人内存。Java 的类基型意味着程序完全由类及其方法组成。Java 的类继承和强打字一般需要紧密结合的对象等级。这些要求使得 Java 编程比 JavaScript 编程更加复杂。

相比之下，JavaScript 在精神上从 HyperTalk 和 dBase 等较小，动态的排版语言的一行降。  这些脚本语言因其语法更方便，内置功能更专业，对对象创建的要求也最小，因此为更广泛的受众提供了编程工具。

 | JavaScript | 爪哇语 Name | 
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 | 面向对象。 对象的类型没有区别。 继承是通过原型机机制，属性和方法可以被动态地添加到任何对象中。 | 类 - 基于。 对象分为类和所有继承通过类等级的例。  类和实例不能动态添加属性或方法。 | 
 | 变量数据类型不声明(动态打字，松动打字)。 | 变量数据类型必须声明(静态打字，强键)。 | 
 | 无法自动写入硬盘。 | 可以自动写入硬盘。 | 

## JavaScript 和 ECMAScript 规范

JavaScript 在 [埃克马国际](https://ecma-international.org/) 实现标准化——欧洲信息通信系统标准化协会(ECMA 曾是欧洲计算机制造商协会的缩写)，以提供基于 JavaScript 的标准化国际编程语言。这个名为 ECMAScript 的 JavaScript 的标准化版本，在所有支持标准的应用中都表现得相同。公司可以使用开放的标准语言来发展其 JavaScript 的应用。ECMAScript 标准在 ECMA - 262 规格中记载。

ECMA-262 标准也获得 [ISO](https://www.iso.org/home.html)(国际标准化组织)批准为 ISO-16262。你也可以在 [爱克玛国际网站](https://ecma-international.org/publications-and-standards/standards/ecma-262/) 上找到规格。ECMAScript 规格没有描述文件对象模型(DOM)，该模型由 [万维网联合会(W3C)](https://www.w3.org/) 和/或 [WHATWG(网络超文本应用技术工作组)](https://whatwg.org/) 标准化。DOM 定义了 HTML 文档对象暴露于你的脚本的方式。为了更好地了解在与 JavaScript 编程时所使用的不同技术，请参考 [JavaScript 技术概览](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/JavaScript_technologies_overview) 条。

### JavaScript 文档和 ECMAScript 规范

ECMAScript 规格是实施 ECMAScript 的一套要求。  如果你想在你的 ECMAScript 执行或引擎中执行符合标准的语言特性(例如 Firefox 中的 SpiderMonkey，或 Chrome 中的 V8)，则有用。

ECMAScript 文档是_ not_ 旨在帮助脚本程序员。 编写脚本时使用 JavaScript 文档作为参考。

ECMAScript 规格使用 JavaScript 程序员可能不熟悉的术语和语法。  虽然在 ECMAScript 中对该语言的描述可能有所不同，但语言本身仍然不变。  JavaScript 支持 ECMAScript 规格中概述的所有功能。

JavaScript 文档描述了适合 JavaScript 程序员的语言的方面。

## JavaScript 入门

要开始使用 JavaScript，你只需要一个现代的网页浏览器。 最近的版本 [火狐( 火狐)](https://www.firefox.com/en-US/)，[颜色](https://www.google.com/chrome/index.html)，[微软边缘](https://explore.microsoft.com/en-us/edge)，[萨法里](https://www.apple.com/safari/) 都支持本指南中讨论的功能。

探索 JavaScript 的一个非常有用的工具是 JavaScript 控制台(有时称为 Web Console，或只是控制台)：这是一个工具，可以使你输入 JavaScript，并在当前页面中运行。

这里的截图显示的是 [Firefox 网络控制台](https://firefox-source-docs.mozilla.org/devtools-user/web_console/)，但所有现代浏览器的船都有一个操纵台，工作方式类似。

### 打开控制台

打开控制台的确切指示因浏览器不同而不同：

- [在 Firefox 打开控制台](https://firefox-source-docs.mozilla.org/devtools-user/web_console/#opening-the-web-console)
- [在 Chrome 打开控制台](https://developer.chrome.com/docs/devtools/open)
- [在 Microsoft Edge 中打开控制台](https://learn.microsoft.com/en-us/microsoft-edge/devtools/console/)

### 输入并运行 JavaScript

控制台出现在浏览器窗口的底部。 控制台底部是一条输入线，可以输入 JavaScript，输出出现在上面的面板中：

![A browser window with the web console open at the bottom, containing two lines of input and output. Text can be entered below that.](../../../../original/mdn/guide/introduction/2019-04-04_00-15-29.png)

控制台的工作方式与 `eval` 完全相同：最后一个输入的表达式被返回。  为了简单起见，可以想象，每当有东西进入控制台时，它实际上被 `console.log` 包围在 `eval` 周围，就像：

```js
console.log(eval("3 + 5"));
```

### 控制台的多行输入模式

默认情况下，如果在输入代码行后按 <kbd> 输入 </kbd>(或 <kbd> Return </kbd>，取决于键盘)，那么你输入的字符串会被执行。  要输入多行输入：

- 如果你输入的字符串不完整(例如你输入 `function foo() {`)，那么控制台将把 <kbd> Enter </kbd> 当作换行，让你再使用类型个换行。
- 如果你按下 <kbd> 输入 </kbd> 键时按下 <kbd> Shift </kbd>，那么控制台会将其作为换行，让类型换行。
- 仅在 Firefox 中，你可以激活 [多行输入模式](https://firefox-source-docs.mozilla.org/devtools-user/web_console/the_command_line_interpreter/index.html#multi-line-mode)，其中你可以在迷你编辑器中输入多行，然后在你准备好后运行整件事。

要开始写 JavaScript，打开控制台，复制以下代码，并在提示时粘贴：

```js
(function () {
  "use strict";
  /* Start of your code */
  function greetMe(yourName) {
    alert(`Hello ${yourName}`);
  }

  greetMe("World");
  /* End of your code */
})();
```

按 <kbd> 输入 </kbd> 以在你的浏览器中观看它展开！

## 接下来

本指南在以下几页中向你介绍 JavaScript 语法和语言特征，这样你就可以写出更复杂的应用程序。

但是现在，记住始终在代码前加上 `(function(){"use strict";`，并在代码的结尾加上 `})();`.  [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 和 [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) 条款解释了这些内容，但目前可以认为它们做了以下工作：

1. 在 JavaScript 中防止语义学初学者的绊脚石。
2. 防止控制台中执行的代码片段相互影响(例如，在一个控制台执行中创建某种东西用于不同的控制台执行)。
