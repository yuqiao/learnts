# 闭包

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/closures/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/closures/index.md)

**闭合**是将函数捆绑在一起(闭合)，并参照其周围状态(** 语法环境**)的组合。 换句话说，关闭可以让函数进入它的外作用域。  在 JavaScript 中，每次创建函数时都会创建封口，时间为函数创建时间。

## 词法作用域

考虑以下示例代码：

```js
function init() {
  var name = "Mozilla"; // name is a local variable created by init
  function displayName() {
    // displayName() is the inner function, that forms a closure
    console.log(name); // use variable declared in the parent function
  }
  displayName();
}
init();
```

> 代码注释译文　名称是 Init 创建的本地变量。 ｜ displayName () 是内在函数，构成一个关闭。 ｜ 使用在父函数中声明的变量

`init()` 创建了本地变量，称为 `name`，函数则称为 `displayName()`。`displayName()` 函数是内置函数，在 `init()` 内定义，并且只在 `init()` 函数的体内可用。注意 `displayName()` 函数型机车没有本地的变量型机车。然而，由于内函数可以访问外在范围变量，`displayName()` 可以访问在母函数，`init()` 中声明的变量 `name`。

如果你在控制台中运行此代码，则可以看到 `displayName()` 函数内部的 `console.log()` 语句成功显示 `name` 变量的值，该值在它的母函数中声明。这是_ lexical roisgation_ 的例子，它描述了一个解析器在函数嵌入时如何解析变量名称。_lexical_指词范围界定法使用源代码内声明的变量的位置来确定变量的可用位置。巢函数在它们的外作用域中可以访问变量的申报。

### let 和 const 的作用域

传统上(ES6 以前)，JavaScript 变量只有两种范围：_函数范围_和_全球范围_。`var` 申报的变量或函数范围，或全球范围，取决于是在函数内或函数以外申报。这可能很棘手，因为带卷曲支架的块不会产生瞄准镜：

```js
if (Math.random() > 0.5) {
  var x = 1;
} else {
  var x = 2;
}
console.log(x);
```

对于来自其他语言(如 C，Java)，块创建范围的人，上述代码应该将一个错误投到 `console.log` 线上，因为我们在两个块中都处于 `x` 的作用域之外。然而，由于块不会为 `var` 创建范围，所以这里的 `var` 语句实际上创造了一个全局的变量。下文还引入了 [实例](#在循环中创建闭包一个常见错误)，说明在与关闭相结合时，这可如何引起实际错误。

ES6 中，JavaScript 引入了 `let` 和 `const` 的宣告，这些声明，除了其他的 [死亡时间区](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz) 之外，允许你创建块形的变量。

```js
if (Math.random() > 0.5) {
  const x = 1;
} else {
  const x = 2;
}
console.log(x); // ReferenceError: x is not defined
```

> 代码注释译文　引用错误：x 未定义

本质上，块最终在 ES6 中作为范围处理，但只有在你以 `let` 或 `const` 声明变量时才进行。  此外，ES6 引入了 [模块](../../modules.md)，其中引入了另一种作用域。 关闭可以捕捉变量在所有这些范围，我们稍后将介绍。

## 闭包

考虑以下代码示例：

```js
function makeFunc() {
  const name = "Mozilla";
  function displayName() {
    console.log(name);
  }
  return displayName;
}

const myFunc = makeFunc();
myFunc();
```

运行此代码与前面的 `init()` 函数的例子具有完全相同的效果。 不同的(和有趣的)是，`displayName()` 内置函数是从外置函数中返回的_执行前_。

乍一看，这个代码似乎并不直觉，它仍然有效。在一些编程语言中，函数中的本地变量仅存在于该函数执行期间。`makeFunc()` 完成执行后，你可能会期望 `name` 变量不再可以访问。然而，由于代码仍然有效，JavaScript 显然并非如此。

原因是 JavaScript 中的函数构成关闭。a_closs_是函数与声明该函数的词典环境的结合。这种环境包括了在关闭时在作用域中的任何变量。在这种情况下，`myFunc` 是参考 `makeFunc` 运行时创建的函数 `displayName` 的实例。`displayName` 的例子保留了对其词典环境的参考，其中变量 `name` 存在。为此，在引用 `myFunc` 时，变量 `name` 仍然可用，"Mozilla"则传递给 `console.log`。

以一个更有趣的例子为例——a `makeAdder` 函数：

```js
function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);

console.log(add5(2)); // 7
console.log(add10(2)); // 12
```

在这个例子中，我们已经定义了一个函数 `makeAdder(x)`，它需要一个实参 `x`，并返回一个新的函数。它返回的函数需要单张实参 `y`，并返回 `x` 和 `y` 的总和。

本质上，`makeAdder` 是函数工厂。  它创建了函数，可以给它们的实参添加一个特定的值。 在上述例子中，函数工厂创造了两个新的函数——一个是它的实参增加了 5 个，另一个是增加了 10 个。

`add5` 和 `add10` 均构成关闭。  它们共享相同的函数体定义，但存储不同的词典环境。  在 `add5` 的词典环境中，`x` 是 5，而在 `add10` 的词典环境中，`x` 是 10。

## 实用的闭包

关闭是有用的，因为它们让你将数据(词汇环境)与在这些数据上运行的函数联系起来。  这与面向对象的编程明显相似，对象允许你将数据(对象的属性)与一个或多个方法关联。

因此，你可以在任何你通常可能仅使用一个方法对象的地方使用关闭。

网络上特别常见你可能想要这样做的情况。前面的 JavaScript 中写下的代码大多以事件为主。你定义一些行为，然后将其附加到用户触发的事件(如点击或按键)中。代码作为回调函数(针对事件执行的单函数)附后。

例如，假设我们希望在页面中添加按钮以调整文本大小。一种方法是指定 `body` 元素的字体大小(以像素计)，然后使用相对的 `em` 单位设定页面上其他元素的大小(如头)：

```css
body {
  font-family: "Helvetica", "Arial", sans-serif;
  font-size: 12px;
}

h1 {
  font-size: 1.5em;
}

h2 {
  font-size: 1.2em;
}
```

这种交互式文本大小按钮可以改变 `body` 元素的 `font-size` 属性，由于相对单位的关系，调整被页面上的其他元素所拾取。

这儿有 JavaScript：

```js
function makeSizer(size) {
  return () => {
    document.body.style.fontSize = `${size}px`;
  };
}

const size12 = makeSizer(12);
const size14 = makeSizer(14);
const size16 = makeSizer(16);
```

`size12`，`size14`，`size16` 现在分别是将正文大小分别调整为 12，14 和 16 像素的函数。  你可以在下面的代码示例中显示的按钮中附加它们。

```js
document.getElementById("size-12").onclick = size12;
document.getElementById("size-14").onclick = size14;
document.getElementById("size-16").onclick = size16;
```

```html
<button id="size-12">12</button>
<button id="size-14">14</button>
<button id="size-16">16</button>
<p>This is some text that will change size when you click the buttons above.</p>
```

## 用闭包模拟私有方法

Java 等语言允许你声明方法为私语，这意味着它们只能由同名类中的其他方法调用。

JavaScript 在 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 之前，没有本地的申报 [私人方法设备](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements#private_methods) 的方式，但有可能使用关闭来模拟私家方法。 私人方法不仅仅是用来限制对代码的访问。 也提供了管理你全球命名空间的有力方式。

以下代码说明了如何使用关闭来定义可以访问私有函数和变量的公函数。 请注意，这些关闭是在 [模块设计模式](https://www.google.com/search?q=javascript+module+pattern) 之后。

```js
const counter = (function () {
  let privateCounter = 0;
  function changeBy(val) {
    privateCounter += val;
  }

  return {
    increment() {
      changeBy(1);
    },

    decrement() {
      changeBy(-1);
    },

    value() {
      return privateCounter;
    },
  };
})();

console.log(counter.value()); // 0.

counter.increment();
counter.increment();
console.log(counter.value()); // 2.

counter.decrement();
console.log(counter.value()); // 1.
```

在前几个例子中，每次关闭都有自己的词汇环境。  不过，这里有一个单一的词典环境，由三个函数共同组成：`counter.increment`，`counter.decrement`，`counter.value`。

共享的词典环境是在一个匿名的函数的正文中创建的，_一旦定义了就执行_(也称为 [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE))。词典环境包含两个私用项目：一个叫 `privateCounter` 的变量，另一个叫 `changeBy` 的函数。无法进入这些匿名的函数之外的任何私人成员相反，你间接地使用从匿名包装器返回的 3 个公共函数访问它们。

这三种公共函数形成相同的词典环境的封闭。  由于 JavaScript 的词典范围界定，他们各自可以访问 `privateCounter` 变量和 `changeBy` 函数。

```js
function makeCounter() {
  let privateCounter = 0;
  function changeBy(val) {
    privateCounter += val;
  }
  return {
    increment() {
      changeBy(1);
    },

    decrement() {
      changeBy(-1);
    },

    value() {
      return privateCounter;
    },
  };
}

const counter1 = makeCounter();
const counter2 = makeCounter();

console.log(counter1.value()); // 0.

counter1.increment();
counter1.increment();
console.log(counter1.value()); // 2.

counter1.decrement();
console.log(counter1.value()); // 1.
console.log(counter2.value()); // 0.
```

注意两台柜台如何保持彼此独立。每封封号通过自己的封号，都参考了 `privateCounter` 变量的不同版本。每次一个计数器被调用，它的词典环境都会通过改变这个变量的值而改变。一个关闭中变量值的改变不影响另一个关闭中值。

> [！NOTE ]
> 这样使用关闭提供了通常与面向对象编程相关的好处。 特别是，_data 隐藏_和_封装_。

## 闭包作用域链

一个巢的函数对外函数的作用域的访问包括外函数的附加作用域——有效创建了函数射程的链。  为证明，考虑以下示例代码。

```js
// global scope
const e = 10;
function sum(a) {
  return function (b) {
    return function (c) {
      // outer functions scope
      return function (d) {
        // local scope
        return a + b + c + d + e;
      };
    };
  };
}

console.log(sum(1)(2)(3)(4)); // 20
```

> 代码注释译文　全球作用域 ｜ 外部函数作用域数据 ｜ 本地作用域数据

你也可以不匿名的写函数：

```js
// global scope
const e = 10;
function sum(a) {
  return function sum2(b) {
    return function sum3(c) {
      // outer functions scope
      return function sum4(d) {
        // local scope
        return a + b + c + d + e;
      };
    };
  };
}

const sum2 = sum(1);
const sum3 = sum2(2);
const sum4 = sum3(3);
const result = sum4(4);
console.log(result); // 20
```

> 代码注释译文　全球作用域 ｜ 外部函数作用域数据 ｜ 本地作用域数据

以上例子中，有一系列的巢函数，它们都能够进入外函数 ' 作用域。  在这方面，我们可以说，关闭可以进入_所有_外部范围。

关闭也可以捕获块范围中的变量和模块范围。  例如，以下在块状变量 `y` 上创建闭合：

```js
function outer() {
  let getY;
  {
    const y = 6;
    getY = () => y;
  }
  console.log(typeof y); // undefined
  console.log(getY()); // 6
}

outer();
```

关闭模块可能会更有趣。

```js
// myModule.js
let x = 5;
export const getX = () => x;
export const setX = (val) => {
  x = val;
};
```

这里，模块导出是一对 Getter-setter 函数，它关闭在模块 -scoped 变量 `x` 上。  即使 `x` 不能直接从其他模块处进入，也可以与函数一起读写。

```js
import { getX, setX } from "./myModule.js";

console.log(getX()); // 5
setX(6);
console.log(getX()); // 6
```

关闭也可以关闭超过导入值，这些值被视为_live `binding`_，因为当原始值改变时，导入值也相应改变。

```js
// myModule.js
export let x = 1;
export const setX = (val) => {
  x = val;
};
```

```js
// closureCreator.js
import { x } from "./myModule.js";

export const getX = () => x; // Close over an imported live binding
```

> 代码注释译文　关闭导入的活绑

```js
import { getX } from "./closureCreator.js";
import { setX } from "./myModule.js";

console.log(getX()); // 1
setX(2);
console.log(getX()); // 2
```

## 在循环中创建闭包：一个常见错误

在引入 [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 关键字之前，当你在一个循环内创建关闭时，就出现了一个常见的问题。  为证明，考虑以下示例代码。

```html live-sample___closures_bad
<p id="help">Helpful notes will appear here</p>
<p>Email: <input type="text" id="email" name="email" /></p>
<p>Name: <input type="text" id="name" name="name" /></p>
<p>Age: <input type="text" id="age" name="age" /></p>
```

```js example-bad live-sample___closures_bad
function showHelp(help) {
  document.getElementById("help").textContent = help;
}

function setupHelp() {
  var helpText = [
    { id: "email", help: "Your email address" },
    { id: "name", help: "Your full name" },
    { id: "age", help: "Your age (you must be over 16)" },
  ];

  for (var i = 0; i < helpText.length; i++) {
    // Culprit is the use of `var` on this line
    var item = helpText[i];
    document.getElementById(item.id).onfocus = function () {
      showHelp(item.help);
    };
  }
}

setupHelp();
```

> 代码注释译文　罪责是使用此线上的 `var`

`helpText` 数组定义了三个有用的提示，每个提示都与文档中输入字段的 ID 相关。  通过这些定义的循环循环，将一个 `onfocus` 事件连接到每个显示关联帮助方法的事件中。

如果你尝试这个代码，你会看到它没有预期的效果。  无论你专注于什么领域，关于你年龄的信息都会被显示。

其原因是函数被分配到 `onfocus` 的形态封存;它们由函数定义和从 `setupHelp` 函数的作用域中捕获的环境组成。环路已经创造了三个封口，但每个封口都共享同一个单词环境，它有一个变量，值在变化(`item` )。这是因为变量 `item` 与 `var` 一同宣告，因此由于升降而函数作用域也随之出现。`item.help` 的值在 `onfocus` 回调函数执行时确定。由于该环路已经运行了到那时的路线，`item` 变量对象(与所有三个封口共用)被留到 `helpText` 列表中最后一个条目。

采用更多关闭方式是解决这一难题：特别是如前所述，使用函数工厂：

```html hidden live-sample___closures_factory
<p id="help">Helpful notes will appear here</p>
<p>Email: <input type="text" id="email" name="email" /></p>
<p>Name: <input type="text" id="name" name="name" /></p>
<p>Age: <input type="text" id="age" name="age" /></p>
```

```js live-sample___closures_factory
function showHelp(help) {
  document.getElementById("help").textContent = help;
}

function makeHelpCallback(help) {
  return function () {
    showHelp(help);
  };
}

function setupHelp() {
  var helpText = [
    { id: "email", help: "Your email address" },
    { id: "name", help: "Your full name" },
    { id: "age", help: "Your age (you must be over 16)" },
  ];

  for (var i = 0; i < helpText.length; i++) {
    var item = helpText[i];
    document.getElementById(item.id).onfocus = makeHelpCallback(item.help);
  }
}

setupHelp();
```

这一点是预期的。回调函数并非全部共享单一的词典环境，`makeHelpCallback` 函数创建了_ a 新的词典环境_每个回调函数，其中 `help` 是指 `helpText` 数组中对应的字符串。

使用匿名关闭方式写上述内容的另一种方法是：

```js
function showHelp(help) {
  document.getElementById("help").textContent = help;
}

function setupHelp() {
  var helpText = [
    { id: "email", help: "Your email address" },
    { id: "name", help: "Your full name" },
    { id: "age", help: "Your age (you must be over 16)" },
  ];

  for (var i = 0; i < helpText.length; i++) {
    (function () {
      var item = helpText[i];
      document.getElementById(item.id).onfocus = function () {
        showHelp(item.help);
      };
    })(); // Immediate event listener attachment with the current value of item (preserved until iteration).
  }
}

setupHelp();
```

> 代码注释译文　直接事件收听器附加项目当前值( 保留到重排)。

如果你不想使用更多的封存，可以使用 [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 或 [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) 关键词：

```js
function showHelp(help) {
  document.getElementById("help").textContent = help;
}

function setupHelp() {
  const helpText = [
    { id: "email", help: "Your email address" },
    { id: "name", help: "Your full name" },
    { id: "age", help: "Your age (you must be over 16)" },
  ];

  for (let i = 0; i < helpText.length; i++) {
    const item = helpText[i];
    document.getElementById(item.id).onfocus = () => {
      showHelp(item.help);
    };
  }
}

setupHelp();
```

这个例子使用 `const` 而不是 `var`，所以每次关闭都会绑定块范围变量，这意味着不需要额外的关闭。

如果你无论如何都在写现代 JavaScript，你可以考虑更多的替代 plain `for` 循环的选项，比如使用 `Statements/for...of` 循环并声明 `item` 为 `let` 或 `const`，或者使用 `Array/forEach` 方法，两者都避免了关闭问题。

```js
for (const item of helpText) {
  document.getElementById(item.id).onfocus = () => {
    document.getElementById("help").textContent = item.help;
  };
}

helpText.forEach((item) => {
  document.getElementById(item.id).onfocus = () => {
    showHelp(item.help);
  };
});
```

## 性能考量

如前所述，每个函数实例管理自己的作用域和关闭。  因此，如果某一项特定任务不需要关闭，就没有必要在其他函数内创建函数是不明智的，因为这会在处理速度和内存消耗两方面对脚本性能产生不利影响。

例如，在创建新对象/类时，方法通常应该与对象的原型相关联，而不是被定义为对象构造函数。 原因是每当构造函数被调用时，方法会被重新赋值(即每件对象的创建)。

考虑以下情况：

```js
function MyObject(name, message) {
  this.name = name.toString();
  this.message = message.toString();
  this.getName = function () {
    return this.name;
  };

  this.getMessage = function () {
    return this.message;
  };
}
```

由于先前的代码没有利用在此特定情况下使用关闭的好处，我们反而可以改写它，以避免使用以下关闭：使用关闭方式。

```js
function MyObject(name, message) {
  this.name = name.toString();
  this.message = message.toString();
}
MyObject.prototype = {
  getName() {
    return this.name;
  },
  getMessage() {
    return this.message;
  },
};
```

但是，建议不重新界定原型。以下例子转而补充现有的原型：

```js
function MyObject(name, message) {
  this.name = name.toString();
  this.message = message.toString();
}
MyObject.prototype.getName = function () {
  return this.name;
};
MyObject.prototype.getMessage = function () {
  return this.message;
};
```

在前两个例子中，继承的原型可以被所有对象共享，方法定义不需要在每一个对象创建时出现。 更多见 [继承和原型链](../inheritance_and_the_prototype_chain/index.md)。
