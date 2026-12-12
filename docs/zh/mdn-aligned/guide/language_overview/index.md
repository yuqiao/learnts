# JavaScript 语言概览

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/language_overview/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/language_overview/index.md)

JavaScript 是一种多派式，动态语言，带有类型和运算符，标准内置对象，以及方法。其语法以爪哇语和 C 语为基础——从这些语言中的许多结构也适用于 JavaScript。JavaScript 支持以 [对象原型](../inheritance_and_the_prototype_chain/index.md) 和类为对象编程。它还支持功能编程，因为函数是 [首个 - 类](https://developer.mozilla.org/en-US/docs/Glossary/First-class_Function) 对象，可以像其他对象一样，通过表达式很容易地创建并传递到周围。

本页面为各种 JavaScript 语言特征的快速综述，为有背景的读者编写，使用其他语言，如 C 或 Java。

## 数据类型

首先要审视任何语言的构件：类型。  JavaScript 程序操纵值，这些值都属于类型。  JavaScript 提供了 7 个_ 原始类型_：

- [数字](../data_structures/index.md)：除了_very_大整数，所有数字值(整数和浮点)都使用。
- [大点](../data_structures/index.md)：任意大整数使用。
- [字符串](../data_structures/index.md)：用于存储文本。
- [布尔值](../data_structures/index.md)：`true` 和 `false`——通常用于条件逻辑。
- [符号](../data_structures/index.md)：用于创建不会碰撞的独特识别符。
- [未定义](../data_structures/index.md)：表示一个变量没有被指定值。
- [零数](../data_structures/index.md)：表示故意非值。

其他的都叫 [对象](../data_structures/index.md) 号常见的对象类型包括：

- `Function`
- `Array`
- `Map`
- `RegExp`
- `Error`

函数并不是 JavaScript 中的特殊数据结构——它们只是可以称呼的对象的类型的特殊。

### 数字

JavaScript 有两个内置数字类型：数字和 BigInt。

数字类型是 [IEEE 754 64 位双精度浮点值](https://en.wikipedia.org/wiki/Double_precision_floating-point_format)，表示整数可以在 [-(2<sup>53</sup> − 1)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) 和 [2<sup>53</sup> − 1](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) 之间安全地表示，而不失去精度，浮点数可以一直存储到 [1.79 × 10<sup>308</sup>](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_VALUE).  在数字内，JavaScript 不区分浮点数和整数。

```js
console.log(3 / 2); // 1.5, not 1
```

所以，一个_显式整数_实际上_隐式是一个浮点_。  由于 IEEE 754 编码，有时浮点算术可能不精确。

```js
console.log(0.1 + 0.2); // 0.30000000000000004
```

对于期望整数的操作，如位元操作，数字将转换为 32 位整数。

[编号字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#numeric_literals) 也可以有前缀来表示底数(二进制，八进制，十进制，或十六进制)，或表示后缀。

```js
console.log(0b111110111); // 503
console.log(0o767); // 503
console.log(0x1f7); // 503
console.log(5.03e2); // 503
```

[大点](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 类型是任意长度整数。  它的行为类似于 C 的整数类型(例如，除差为零)，但可以无限增长。 BigInts 的指定数字为字面量，后缀为 `n`。

```js
console.log(-3n / 2n); // -1n
```

标准 [算术运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#arithmetic_operators) 得到支持，包括加法，减法，余算法等。  大 INTs 和数字不能在算术操作中混合。

`Math` 对象提供了标准的数学函数和常数。

```js
Math.sin(3.5);
const circumference = 2 * Math.PI * r;
```

将一个字符串转换为数字有三种方法：

- `parseInt()`，它将字符串描述为整数。
- `parseFloat()`，它将字符串描述为浮动点数。
- [`Number()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) 函数，将一个字符串描述为数字字面量，并支持许多不同的数字表示。

也可以使用 [免号加 `+`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus) 作为 `Number()` 的简称。

数字值还包括 `NaN`(简称为"非数字")和 `Infinity`.  许多"无效数学"操作会返回 `NaN`——例如，如果试图解析一个非数字字符串，或者在负值上使用 [`Math.log()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/log). 以零除法产生 `Infinity`(正或负)。

`NaN` 具有传染性：如果作为运算符提供给任何数学操作，结果也会是 `NaN`。  `NaN` 是 JavaScript 中唯一一个不等于自身值的值(每 IEEE 754 个规格)。

### 字符串

JavaScript 中的字符串是 Unicode 字符的序列。 对于那些必须处理国际化问题的任何人来说，这应该是值得欢迎的消息。更准确的说，它们就是 [UTF - 16 编码](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters)。

```js
console.log("Hello, world");
console.log("你好，世界！"); // Nearly all Unicode characters can be written literally in string literals
```

> 代码注释译文　几乎所有 Unicode 字符都可以用字符串字面量字面写成

字符串可以用单词或双词的引号写成——JavaScript 没有字符和字符串的区别。  如果你想代表一个单一字符，只需要使用由该单一字符组成的字符串。

```js
console.log("Hello"[1] === "e"); // true
```

要找到字符串的长度(在 [代码单位](https://developer.mozilla.org/en-US/docs/Glossary/Code_unit) 中)，请访问它的 [`length`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length) 属性。

字符串拥有 [工具方法设备](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#instance_methods) 来操纵字符串，并访问字符串的信息。  因为所有基本类型都是不可变的设计，这些方法返回了新的字符串。

`+` 运算符为字符串超载：当其中一种运算符是字符串时，它执行字符串的调和而不是数字加法。一个特殊的 [模板字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) 语法允许你用更简洁的嵌入式表达式来写字符串。与 Python 的 f-字符串或 C#的插值字符串不同，模板字面量使用回转(不是单引或双引)。

```js
const age = 25;
console.log("I am " + age + " years old."); // String concatenation
console.log(`I am ${age} years old.`); // Template literal
```

> 代码注释译文　字符串调试 ｜ 模板字面量

### 其他类型

JavaScript 区分了 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)，表示故意非值(并且只能通过 `null` 关键字访问)，`undefined` 则表示没有值。 获取 `undefined` 的方法有很多：

- 一个无值的 [`return`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return) 语句 (`return;`) 默认返回 `undefined`。
- 访问一个不存在的 [对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object) 属性(`obj.iDontExist`)返回 `undefined`。
- 变量声明未初始化(`let x;`)将暗含初始化变量至 `undefined`。

JavaScript 有一个布尔值类型，可能值为 `true` 和 `false`——两者都是关键词。 任何值都可以按照以下规则转换为布尔值：1。

1. `false`，`0`，空字符串(`""`)，`NaN`，`null`，`undefined` 都变为 `false`。
2. 所有其他值成为 `true`。

你可以使用 [`Boolean()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean/Boolean) 函数明确执行此转换：

```js
Boolean(""); // false
Boolean(234); // true
```

然而，这很少有必要，因为 JavaScript 在期望布尔值时会默默地进行这种转换，比如在 `if` 语句(参见 [控制结构](#控制结构))中。  为此，我们有时会提到 " [真值](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) " 和 " [假值](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) "，意思是，在布尔值上下文中，分别成为 `true` 和 `false` 的数值。

`&&`(逻辑_和_)，`||`(逻辑_或_)，`!`(逻辑_not_)等布尔值操作均得到支持;参见 [运算符](#运算符)。

符号类型常用于创建独特的标识符。每个与 [`Symbol()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) 函数一起创建的符号都保证是独一无二的。此外，还有注册符号，即共享常数，以及知名符号，被语言用作某些操作的"protocols"。你可以在 [符号参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) 中读到更多关于它们的信息。

## 变量

JavaScript 中的变量使用三个关键词之一进行声明：[`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)，[`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)，或 [`var`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var)。

`let` 允许你声明块级变量。已申报的变量可从附件的_块_获取。

```js
let a;
let name = "Simon";

// myLetVariable is *not* visible out here

for (let myLetVariable = 0; myLetVariable < 5; myLetVariable++) {
  // myLetVariable is only visible in here
}

// myLetVariable is *not* visible out here
```

> 代码注释译文　myLetVariable 是*不*在这里可见 ｜ myLetVariable 只在此处可见

`const` 允许你声明其值永远不会改变的变量。变量可以从 _ block_ 中获取，声明在其中。

```js
const Pi = 3.14; // Declare variable Pi
console.log(Pi); // 3.14
```

> 代码注释译文　声明变量皮尔

与 `const` 声明的变量无法重新赋值。

```js-nolint example-bad
const Pi = 3.14;
Pi = 1; // will throw an error because you cannot change a constant variable.
```

> 代码注释译文　将丢出一个错误，因为你无法更改一个常数变量。

`const` 声明只防止_重派_——它们不阻止变量值的_ mutations_，如果它是对象。

```js
const obj = {};
obj.a = 1; // no error
console.log(obj); // { a: 1 }
```

> 代码注释译文　无错误

`var` 声明可以有令人惊讶的行为(例如，它们没有被块范围化)，在现代 JavaScript 代码中它们被抑制。

如果你声明一个变量而不给它分配任何值，则其值为 `undefined`。没有初始化器，不能声明 `const` 变量，因为无论如何以后也不能更改。

`let` 和 `const` 声明的变量仍然占据着整个作用域，它们被定义在，在实际申报线之前，它们所在的区域被称为 [时间枯燥区](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz).  这与变量阴影有一些有趣的互动，其他语言中并不出现这种互动。

```js
function foo(x, condition) {
  if (condition) {
    console.log(x);
    const x = 2;
    console.log(x);
  }
}

foo(1, true);
```

在大多数其他语言中，这将会记录"1"和"2"，因为在 `const x = 2` 行之前，`x` 仍应指上作用域的参数 `x`。在 JavaScript 中，由于每个声明占据了整个作用域，这将会给第一个 `console.log` 投出一个错误："在初始化前不能访问'x'"。更多信息见 [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 参考页。

JavaScript 是_动力键入_。  类型(如 [上一节](#数据类型) 所描述)仅与值相关，但与变量无关。  对于 `let` - 声明的变量，你可以随时通过调任来更改其类型。

```js
let a = 1;
a = "foo";
```

## 运算符

JavaScript 的数值操作符包括 `+`，`-`，`*`，`/`，`%`(剩余)，`**`(责任)。 值使用 `=` 来指定。每个二进制运算符还拥有一个复合任务对应器，如 `+=` 和 `-=`，扩展至 `x = x operator y`。

```js
x += 5;
x = x + 5;
```

分别可以使用 `++` 和 `--` 进行增减。  这些可以用作前缀或后缀操作符。

[`+` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition) 也进行字符串调试：

```js
"hello" + " world"; // "hello world"
```

如果在数字(或其他值)中添加一个字符串，则所有东西首先被转换成字符串。 这会让你感到迷惑：

```js
"3" + 4 + 5; // "345"
3 + 4 + "5"; // "75"
```

将空的字符串添加到某物中，是将其转换成字符串本身的有用方法。

JavaScript 中的 [比较](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#relational_operators) 可以使用 `<`，`>`，`<=` 和 `>=` 两种双机制成，它们同时为字符串和数字工作。  为了平等，[双等运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality) 执行类型强制，如果给它不同的类型，有时会得到有趣的结果。  另一方面，[三等号运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality) 并不尝试类型的强制，通常更受青睐。

```js
123 == "123"; // true
1 == true; // true

123 === "123"; // false
1 === true; // false
```

双等和三等平等也有其不平等的对应：`!=` 和 `!==`。

JavaScript 也有 [位元运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#bitwise_shift_operators) 和 [逻辑运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#binary_logical_operators)。 值得注意的是，逻辑运算符不只使用布尔值值——它们使用值的 " 真值判断 "。

```js
const a = 0 && "Hello"; // 0 because 0 is "falsy"
const b = "Hello" || "world"; // "Hello" because both "Hello" and "world" are "truthy"
```

`&&` 和 `||` 运算符使用短路逻辑，这意味着他们是否将执行他们的第二部操作，取决于第一部。 用于在访问无效对象属性前检查其属性：

```js
const name = o && o.getName();
```

或用于缓存值( 当假值值无效时)：

```js
const name = cachedName || (cachedName = getName());
```

操作符的完整列表，请参见 [指导页](../expressions_and_operators/index.md) 或 [参考部分](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators)。  你对 [操作优先](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence) 特别感兴趣

## 语法

JavaScript 语法与 C 家族非常相似。 值得一提的有几点：

- [标识符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers) 可以有 Unicode 字符，但不能是 [保留词](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#keywords) 的其中之一。
- [评论](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#comments) 通常为 `//` 或 `/* */`，而许多其他脚本语言如 Perl，Python，和 Bash 则使用 `#`。
- JavaScript 中的分号是可选的——需要时语言 [自动插入](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion).  然而，有些警告需要注意，因为与 Python 不同的是，分号仍然是语法的一部分。

关于 JavaScript 语法的深入考察，参见 [语法参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar)。

## 控制结构

JavaScript 拥有与 C 家族中其他语言类似的控制结构。 条件语句由 [`if` 和 `else`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else) 支持; 你可以将它们连在一起：

```js
let name = "kittens";
if (name === "puppies") {
  name += " woof";
} else if (name === "kittens") {
  name += " meow";
} else {
  name += "!";
}
name === "kittens meow";
```

JavaScript 没有 `elif`，`else if` 其实只是由单 `if` 语句组成的 `else` 分支。

JavaScript 有 [`while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while) 环路和 [`do...while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while) 环路。  第一个是有利于基本循环的;第二个是用于循环的，在你希望确保循环的正文至少执行一次的地方：

```js
while (true) {
  // an infinite loop!
}

let input;
do {
  input = get_input();
} while (inputIsNotValid(input));
```

> 代码注释译文　无限的循环！

JavaScript 的 [`for` 环](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for) 与 C 和 Java 中的相同：它允许你为单行的循环提供控制信息。

```js
for (let i = 0; i < 5; i++) {
  // Will execute 5 times
}
```

> 代码注释译文　将执行 5 次

JavaScript 还包含另外两个用于循环的显著位置：[`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)，其比 [移动](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols) 更迭，最显著的是数组，[`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)，其访问对象的所有 [可假设](../enumerability_and_ownership_of_properties/index.md) 属性。

```js
for (const value of array) {
  // do something with value
}

for (const property in object) {
  // do something with object property
}
```

> 代码注释译文　用价值做一些事情 ｜ 以对象属性做一些事情

`switch` 语句可以用于基于平等检查的多个分支。

```js
switch (action) {
  case "draw":
    drawIt();
    break;
  case "eat":
    eatIt();
    break;
  default:
    doNothing();
}
```

与 C 类似，案例条款在概念上与 [标签](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/label) 相同，因此如果不添加 `break` 语句，执行会"通过"到下一个关卡。然而，它们实际上并不是跳跃表——任何表达式都可以是 `case` 条款的一部分，而不仅仅是字符串或数字字面量，它们会被逐一评价，直到一个值等于被比对的值。二者使用 `===` 运算符进行比较。

与 Rust 等一些语言不同，控制流结构是 JavaScript 中的语句，意思是不能将其分配到变量中，比如 `const a = if (x) { 1 } else { 2 }`。

JavaScript 错误使用 [`try...catch`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch) 语句处理。

```js
try {
  buildMySite("./website");
} catch (e) {
  console.error("Building site failed:", e);
}
```

错误可以使用 [`throw`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw) 语句来抛出。许多内置操作也可能投放。

```js
function buildMySite(siteDirectory) {
  if (!pathExists(siteDirectory)) {
    throw new Error("Site directory does not exist");
  }
}
```

一般来说，你不能将你刚刚发现的错误告诉类型，因为任何东西都可以从 `throw` 语句中抛出。然而，通常可以假设是 [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) 实例，如上例。有一些子类的 `Error` 内置，如 [`TypeError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError) 和 [`RangeError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RangeError)，可以用来提供额外的关于错误的语义。JavaScript 没有有条件的捕获——如果只想要处理一个类型错误，就需要抓住一切，用 [`instanceof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof) 识别错误的类型，然后重新删除其他的病例。

```js
try {
  buildMySite("./website");
} catch (e) {
  if (e instanceof RangeError) {
    console.error("Seems like a parameter is out of range:", e);
    console.log("Retrying...");
    buildMySite("./website");
  } else {
    // Don't know how to handle other error types; throw them so
    // something else up in the call stack may catch and handle it
    throw e;
  }
}
```

> 代码注释译文　无法处理其它错误类型 ; 丢弃它们 ｜ 呼叫堆里还有东西可能会接住它

如果调用堆栈中的任何 `try...catch` 未发现错误，程序将退出。

控制流语句的综合列表见 [参考部分](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements)。

## 对象

JavaScript 对象可以被认为是密钥值对的集合。  因此，它们与下列文书相似：

- 临沂词典。
- 佩尔和鲁比的哈谢斯
- C 和 C++中的散列表。
- 爪哇的哈什马普斯语。
- PHP 中的关联数组。

JavaScript 对象为散列。与静态打字语言的对象不同，JavaScript 中的对象没有固定的形状——属性可以随时添加，删除，重排，修改，或动态询问。对象键总是 [字符串](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) 或 [符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)——甚至数组指数，它们都是单数整数，实际上是在罩下字符串。

对象通常使用字面量语法创建：

```js
const obj = {
  name: "Carrot",
  for: "Max",
  details: {
    color: "orange",
    size: 12,
  },
};
```

对象属性可以使用点(`.`)或方括号(`[]`)表示 [访问](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors). 使用点标记时，键必须是有效的 [标识符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers)。另一方面，方括号允许将对象索引为动态密钥值。

```js
// Dot notation
obj.name = "Simon";
const name = obj.name;

// Bracket notation
obj["name"] = "Simon";
const name = obj["name"];

// Can use a variable to define a key
const userName = prompt("what is your key?");
obj[userName] = prompt("what is its value?");
```

> 代码注释译文　点标记 ｜ 括号标记 ｜ 可用变量定义密钥

属性访问可以连锁在一起：

```js
obj.details.color; // orange
obj["details"]["size"]; // 12
```

对象总是参考物，所以除非有东西明确复制对象，否则对对象的突变就会被外界所看到。

```js
const obj = {};
function doSomething(o) {
  o.x = 1;
}
doSomething(obj);
console.log(obj.x); // 1
```

这也意味着两个单独创建的对象永远不会是相等的(`!==`)，因为它们是不同的引用。  如果持有两个相同对象的引用，则一个修改会通过另一个被观察到。

```js
const me = {};
const stillMe = me;
me.x = 1;
console.log(stillMe.x); // 1
```

更多关于对象和原型，请参见 [`Object` 参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)。  关于对象初始化语法的更多信息，请参见其 [参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)。

本页面省略了所有关于对象原型和继承的细节，因为你通常可以在不触及基础机制(你可能听说过是空洞的)的情况下用 [类](#类) 实现继承。 了解这些知识，见 [继承和原型链](../inheritance_and_the_prototype_chain/index.md)。

## 数组

JavaScript 中的数组实际上是对象的类型的特殊。  它们的工作非常像普通对象(数字属性自然只能使用 `[]` 语法才能访问)，但它们有一个叫做 `length` 的魔法属性。  这总是比数组指数最高的多一个。

数组通常以数组字面量创建：

```js
const a = ["dog", "cat", "hen"];
a.length; // 3
```

JavaScript 数组仍然是对象——你可以将任意属性指定给它们，包括任意数字指数。 唯一的"魔法"是 `length` 在设置特定索引时会自动更新。

```js
const a = ["dog", "cat", "hen"];
a[100] = "fox";
console.log(a.length); // 101
console.log(a); // ['dog', 'cat', 'hen', empty × 97, 'fox']
```

上面的数组被称作 [分页数组(_S)](../indexed_collections/index.md)，因为中间有无人居住的插槽，并且会让发动机从数组到散列台都失去优化。 确定数组的人稠密！

出界索引不掷。  如果你查询一个不存在的数组索引，则你可以得到一个 `undefined` 的值，作为回报：

```js
const a = ["dog", "cat", "hen"];
console.log(typeof a[90]); // undefined
```

数组可以拥有任何元素，并且可以任意生长或收缩。

```js
const arr = [1, "foo", true];
arr.push({});
// arr = [1, "foo", true, {}]
```

> 代码注释译文　arr= [1，"foo"，真，]。

数组可以和 `for` 循环一起被重迭，如同其他 C 类语言一样：

```js
for (let i = 0; i < a.length; i++) {
  // Do something with a[i]
}
```

> 代码注释译文　用一个[i]做点什么

或者，由于数组是可执行的，因此可以使用 [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) 循环，这是 C++/Java 的 `for (int x : arr)` 语法的同义词：

```js
for (const currentValue of a) {
  // Do something with currentValue
}
```

> 代码注释译文　用 currentValue 做点什么

数组带着大量的 [数组方法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) 来。 其中许多人会将数组进行斜体化——例如，[`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) 将每个数组元素应用回调函数，并返回一个新的数组：

```js
const babies = ["dog", "cat", "hen"].map((name) => `baby ${name}`);
// babies = ['baby dog', 'baby cat', 'baby hen']
```

> 代码注释译文　宝宝=['小狗'，'小猫'，'母鸡']

## 函数

与对象一起，函数是理解 JavaScript 的核心组件。 最基本的函数声明是这样的：

```js
function add(x, y) {
  const total = x + y;
  return total;
}
```

JavaScript 函数可以服用 0 或以上参数。函数机构可以包含你喜欢的尽可能多的声明，并可以声明它自己的变量，这些声明是本地的函数。[`return`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return) 语句可以随时返回一个值，终止函数。如果未使用返回语句(或空返回，没有值)，JavaScript 返回 `undefined`。

函数可以用比它指定的多或少的参数来称呼。  如果你在不通过它预期的参数的情况下拨打函数，它们将被设定为 `undefined`.  如果通过参数比预期的多，函数会忽略额外的参数。

```js
add(); // NaN
// Equivalent to add(undefined, undefined)

add(2, 3, 4); // 5
// added the first two; 4 was ignored
```

> 代码注释译文　等值添加( 未定义，未定义) ｜ 添加前两个; 4 被忽略

还有其他一些参数语法可用。  例如，[剩余参数语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) 允许将呼叫者通过的所有附加参数收集成数组，类似于 Python 的 `*args`(由于 JS 在语言级别上没有命名参数，没有 `**kwargs`)。

```js
function avg(...args) {
  let sum = 0;
  for (const item of args) {
    sum += item;
  }
  return sum / args.length;
}

avg(2, 3, 4, 5); // 3.5
```

在上述代码中，变量 `args` 持有所有被传递到函数的值。

剩余参数会将所有实参_after_存放在申报的地方，但不会在之前。 也就是说，`function avg(firstValue, ...args)` 将存储第一个传入函数的值在 `firstValue` 变量中，其余的实参则存储在 `args` 中。

如果函数接受实参列表，而你已经将其保存在数组中，你可以使用函数调用中的 [展开语法](../../spread-syntax.md) 来 _spread_ 数组来作为元素列表。例如：`avg(...numbers)`。

我们提到 JavaScript 没有命名参数..。  不过，有可能使用 [对象解构](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) 来实施它们，这可以方便地将对象包装和打包。

```js
// Note the { } braces: this is destructuring an object
function area({ width, height }) {
  return width * height;
}

// The { } braces here create a new object
console.log(area({ width: 2, height: 3 }));
```

> 代码注释译文　注意 {} 括号：这是解构对象 ｜ {} 这里的括号创建新对象

还有 [默认参数_](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters) 语法，允许省略的参数(或以 `undefined` 通过)具有默认值。

```js
function avg(firstValue, secondValue, thirdValue = 0) {
  return (firstValue + secondValue + thirdValue) / 3;
}

avg(1, 2); // 1, instead of NaN
```

### 匿名函数

JavaScript 让你创建匿名函数——即没有名字的函数。 在实践中，匿名函数通常作为实参用于其他函数，立即被分配到一个变量上，可以用来引用函数，或者从另一个函数返回。

```js
// Note that there's no function name before the parentheses
const avg = function (...args) {
  let sum = 0;
  for (const item of args) {
    sum += item;
  }
  return sum / args.length;
};
```

> 代码注释译文　注意括号前没有函数名称

这使得匿名函数可以通过用一些实参来呼叫 `avg()` 而被援引——即它与使用 `function avg() {}` 声明语法来宣告函数的语法在语义上是等同的。

另一种方法来定义匿名函数——使用 [箭头函数表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)。

```js
// Note that there's no function name before the parentheses
const avg = (...args) => {
  let sum = 0;
  for (const item of args) {
    sum += item;
  }
  return sum / args.length;
};

// You can omit the `return` when simply returning an expression
const sum = (a, b, c) => a + b + c;
```

> 代码注释译文　注意括号前没有函数名称 ｜ 只需返回表达式即可省略 `return`

箭函数在表征上并不等同于函数表达式——关于更多信息，请参见其 [参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)。

匿名函数可以有另一种方法：它可以同时被宣告和引用在一个单词中，称为 [立即引用函数表达式 (IIFE )](https://developer.mozilla.org/en-US/docs/Glossary/IIFE)：

```js
(function () {
  // …
})();
```

IIFEs 的使用大小写可改为 [模拟关闭的私人方法](../closures/index.md)。

### 递归函数

JavaScript 允许你递归调用函数。这对于处理树结构特别有用，比如在浏览器 DOM 中发现的树结构。

```js
function countChars(elm) {
  if (elm.nodeType === 3) {
    // TEXT_NODE
    return elm.nodeValue.length;
  }
  let count = 0;
  for (let i = 0, child; (child = elm.childNodes[i]); i++) {
    count += countChars(child);
  }
  return count;
}
```

函数表达式也可以命名，这样可以使其具有递归性。

```js
const charsInBody = (function counter(elm) {
  if (elm.nodeType === 3) {
    // TEXT_NODE
    return elm.nodeValue.length;
  }
  let count = 0;
  for (let i = 0, child; (child = elm.childNodes[i]); i++) {
    count += counter(child);
  }
  return count;
})(document.body);
```

上面为函数表达式提供的名称仅提供给函数自己的作用域。这样可以让引擎进行更多的优化，并产生更可读的代码。 名称也出现在调试器和一些堆栈痕迹中，这可以节省调试时的时间。

如果习惯于函数编程，请注意 JavaScript 中复发的性能影响。虽然语言规格指定了 [尾调优化](https://en.wikipedia.org/wiki/Tail_call)，但由于难以恢复堆栈痕迹和调试，只有 JavaScriptCore(被 Safari 使用)实施。对于深层的重复，考虑使用迭代来避免堆叠溢出。

### 函数是一等对象

JavaScript 函数是第一-类对象。  这意味着它们可以被分配到变量，作为实参传递到其他函数，并从其他函数返回。  此外，JavaScript 支持 [关闭](../closures/index.md) 在未明确捕获的情况下外置，使你能够方便地应用功能编程风格。

```js
// Function returning function
const add = (x) => (y) => x + y;
// Function accepting function
const babies = ["dog", "cat", "hen"].map((name) => `baby ${name}`);
```

> 代码注释译文　函数返回函数键 ｜ 函数接受函数选项

注意 JavaScript 函数本身是对象——和 JavaScript 中的其他所有东西一样——你可以像早些时候在对象部分看到的一样，在上面添加或更改属性。

### 内部函数

JavaScript 函数声明允许在其他函数内。  JavaScript 中巢的函数的一个重要细节是，它们可以在母函数的作用域中访问变量：

```js
function parentFunc() {
  const a = 1;

  function nestedFunc() {
    const b = 4; // parentFunc can't use this
    return a + b;
  }
  return nestedFunc(); // 5
}
```

> 代码注释译文　parentFunc 无法使用此功能

这在写作中提供了大量更可维护的代码的实用性。  如果一个叫函数的用户依赖于对代码中其他部分没有作用的另外一两个函数，可以将那些通用函数嵌入其中。  这保持了全球作用域中函数的编号下降。

这也与全球变量的诱惑大相径庭。在写入复杂代码时，往往会诱导使用全球变量在多个函数之间共享值，这会导致代码难以维护。巢巢函数可以分享变量在他们的父体内，所以你可以使用这个机制将函数一对在一起，而不会污染你的全球命名空间。

## 类

JavaScript 提供了与 Java 等语言非常相似的 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 语法。

```js
class Person {
  constructor(name) {
    this.name = name;
  }
  sayHello() {
    return `Hello, I'm ${this.name}!`;
  }
}

const p = new Person("Maria");
console.log(p.sayHello());
```

JavaScript 类只是函数，必须和 [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 运算符进行即时化。每次一个类被即时化，它都会返回一个包含类指定的方法和属性的对象。类不强制任何代码组织——例如，你可以拥有函数返回类，也可以每个文件拥有多个类。以下是一个类的特设创建可以如何进行的例子：它只是一个从箭头函数返回的表达式。这个图案叫做 [混合](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends#mix-ins)。

```js
const withAuthentication = (cls) =>
  class extends cls {
    authenticate() {
      // …
    }
  };

class Admin extends withAuthentication(Person) {
  // …
}
```

静态属性由预耗 `static` 创建。私人字段和方法是通过预先花费散列 `#`(而不是 `private`)来创建的。散列是元素名称的一个组成部分，将其与正则字符串 - 键的属性区分开来。 (在 Python 中将 `#` 视为 `_`) 与其他大多数语言不同，在类体外绝对没有读取私元素的方法——甚至衍生类中也无从考证。

各类型特性的详细指南，可以读作 [指导页](../using_classes/index.md)。

## 异步编程

JavaScript 是自然界的单线形。  没有 [平行](https://en.wikipedia.org/wiki/Parallel_computing);只有 [货币](https://en.wikipedia.org/wiki/Concurrent_computing). 同步编程由 [事件循环](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) 驱动，它允许一组任务排队并进行投票以完成。

JavaScript 中有三种异构的写同步代码方法：

- 回调函数 - 基于(例如 `Window.setTimeout` )
- `Global_Objects/Promise` - 基于
- `Statements/async_function` / `Operators/await`，是 Promises 的合成糖。

例如，这里的文档读取操作在 JavaScript 中可能看起来是：

```js
// Callback-based
fs.readFile(filename, (err, content) => {
  // This callback is invoked when the file is read, which could be after a while
  if (err) {
    throw err;
  }
  console.log(content);
});
// Code here will be executed while the file is waiting to be read

// Promise-based
fs.readFile(filename)
  .then((content) => {
    // What to do when the file is read
    console.log(content);
  })
  .catch((err) => {
    throw err;
  });
// Code here will be executed while the file is waiting to be read

// Async/await
async function readFile(filename) {
  const content = await fs.readFile(filename);
  console.log(content);
}
```

> 代码注释译文　此回调函数在读取文件时被引用，可能要等一段时间 ｜ 正在等待读取文件时执行这里的代码 ｜ 读取文件时怎么办

核心语言没有指定任何同步编程特征，但在与外部环境互动时至关重要——从 [询问用户权限](https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API)，到 [获取数据](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)，到 [读取文件](https://nodejs.org/api/fs.html)。保持潜在的长期运行操作 async 可以确保其他进程在等待时仍然可以运行——例如，浏览器在等待用户点击一个按钮以给予许可时不会冻结。

如果有同位素值，则不可能同步获得其值。例如，如果你有 Promise，则只能通过 [`then()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then) 方法访问最终结果。同样，`Operators/await` 只能用于一个 Async 语境，通常是一个 Async 函数或模块。Promises 是_绝不阻塞_——只有根据 Promise 结果的逻辑才会被推迟;其他所有的东西在此期间继续执行。如果你是功能程序员，你可以识别 Promise 为 [摩纳多](<https://en.wikipedia.org/wiki/Monad_(functional_programming) >)，可以与 `then()` 映射(然而，它们不是_proper_monads，因为它们是自动充气的;即不能拥有 `Promise<Promise<T>>`)。

事实上，单行本模型由于它没有封堵 IO，使得 Node.js 成为服务器侧编程的流行选择，使得处理大量数据库或文件系统请求的操作非常出色。然而，纯 JavaScript 的 CPU - 捆绑(相形之下密集)任务仍然会阻断主线。要实现真正的平行，可能需要使用 [工人](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)。

要更多地了解同步编程，可以读取 [使用 Promise 键](../../using-promises.md) 或跟随 [同步 JavaScript 函数](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS) 的教程。

## 模块

JavaScript 还指定了一个由大多数运行时支持的模块系统。  模块通常是一个文件，由其文件路径或 URL 识别。  你可以使用 `Statements/import` 和 `Statements/export` 的语句在模块之间交换数据：

```js
import { foo } from "./foo.js";

// Unexported variables are local to the module
const b = 2;

export const a = 1;
```

> 代码注释译文　未导出变量是本地端到模块

与哈斯凯尔，Python，Java 等不同的是，JavaScript 模块分辨率完全由主机定义——它通常基于 URL 或文件路径，因此相对的文件路径"只是工作"，相对当前模块的路径而不是一些项目根路径。

然而，JavaScript 语言并不提供标准库模块——所有核心功能都由 [`Math`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math) 和 [`Intl`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) 等全球变量供电。 这是因为 JavaScript 的漫长历史缺少模块系统，选择进入模块系统涉及运行时设置的一些改变。

不同的运行时可能使用不同的模块系统。  例如，[Node.js](https://nodejs.org/en/) 使用包管理器 [npm](https://www.npmjs.com/)，并且大多基于文件系统，而 [德诺](https://deno.com/) 和浏览器则完全基于 URL-，模块可以从 HTTP URL 中解析。

更多信息见 [模块指导页](../../modules.md)。

## 语言与运行时

在整个这页中，我们不断提到某些功能是_语言-级别_，而其他的则是_runtime-level_。

JavaScript 是一种通用的脚本语言。  [核心语言规格](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/JavaScript_technologies_overview#javascript_the_core_language_ecmascript) 专注于纯计算逻辑。  它不处理任何输入/输出——事实上，没有额外的运行时——级别 APIs(最显著的是 [`console.log()`](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static))，一个 JavaScript 程序的行为是完全无法观察的。

运行时，或称主机，是将数据输入 JavaScript 引擎(解释器)，提供额外的全球属性，为引擎提供钩子与外界互动的某种东西。模块分辨率，读取数据，打印消息，发送网络请求等都是运行时级操作。自其诞生以来，JavaScript 已经在各种环境中被采用，例如浏览器(提供 APIs 像 [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model))，Node.js(提供 APIs 像 [文件系统访问](https://nodejs.org/api/fs.html))等。JavaScript 已经成功整合到 web(其首要目的)，移动应用，桌面应用，服务器侧应用，无服务器，嵌入式系统等多个系统。在学习 JavaScript 核心特征的同时，理解主机提供的特征，以便将知识投入使用，也是很重要的。例如，你可以读取所有 [APIs 网络平台](https://developer.mozilla.org/en-US/docs/Web/API)，这些由浏览器执行，有时是非浏览器。

## 深入阅读

本页面为各种 JavaScript 特性如何与其他语言进行比较提供了非常基本的见解。  如果你想更多地了解语言本身和每个特征的细微差别，可以读取 [JavaScript 指南](../index.md) 和 [JavaScript 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)。

语言中有一些由于空间和复杂性而省略了的要点，但你可以自行探索：

- [继承和原型链](../inheritance_and_the_prototype_chain/index.md)
- [结论](../closures/index.md)
- [正则表达式](../regular_expressions/index.md)
- [重复](../iterators_and_generators/index.md)
