# 语法与类型

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/grammar_and_types/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/grammar_and_types/index.md)

本章讨论 JavaScript 的基本语法，变量声明，数据类型和字面量。

## 基础

JavaScript 向 Java，C，C++借入了大部分的语法，但也受到了 Awk，Perl，和 Python 的影响。

JavaScript 是**大小写敏感**，使用**Unicode**字符集。  例如，Früh(德语中意为"早")一词可以用作变量名称。

```js
const Früh = "foobar";
```

但是，变量 `früh` 与 `Früh` 并不相同，因为 JavaScript 对案件敏感。

JavaScript 中，指令称为 `Statement`，用分号分隔(;)。

如果一个分号是用自己的线写成的，则在声明后不需要。  但如果一行上需要多个声明，那么它们必须用分号分隔。

> [！NOTE ]
> ECMAScript 也有自动插入分号([ASI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion))以结束语句的规则(更多信息，请参见关于 JavaScript 的 [语法语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar) 的详细参考文献)。

然而，人们认为，最佳做法是，在声明之后总是写分号，即使并非绝对需要。这种做法减少了错误进入代码的机会。

JavaScript 脚本的源文本从左到右被扫描，并被转换成一个输入元素的序列，这些元素是_tokens_，_control choice choices_，_line terminators_，_comments_，或 `whitespace`(空间，标签，和新行字符被认为是白空格)。

## 注释

**comments**的语法与 C++和许多其他语言相同：

```js
// a one line comment

/* this is a longer,
 * multi-line comment
 */
```

> 代码注释译文　一条行注释

你不能窝屏蔽评论。这经常发生在你无意中在注释中包含一个 `*/` 序列，这将终止注释。

```js-nolint example-bad
/* You can't, however, /* nest comments */ SyntaxError */
```

在这种情况下，你需要打破 `*/` 模式。  例如，插入反斜线：

```js
/* You can /* nest comments *\/ by escaping slashes */
```

评论行为类似白空，在脚本执行时被丢弃。

> [！NOTE ]
> 你还可能看到一些 JavaScript 文件开头的第三个类型注释语法，它看起来是这样的：`#!/usr/bin/env node`。
>
> 这叫做**hashbang 注释**语法，是用于指定一个特定 JavaScript 引擎路径的特殊注释，该引擎应当执行脚本。 详见 [汉字评论](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#hashbang_comments)。

## 声明

JavaScript 有 5 种变量申报。

- `Statements/var`
- ：宣告一个变量，可选择初始化为值。
- `Statements/let`
- ：宣告块范围变量，可选择初始化为值。
- `Statements/const`
- ：宣告一个块状的变量不能重新指定，必须在声明时初始化。
- `Statements/using`
- ：宣告像 `const` 这样的变量为 _同步处理_。
- `Statements/await_using`
- ：宣告一个像 `const` 这样的变量，该变量是 _ a 同步处理_。

我们只谈前三篇：`var`，`let`，和 `const`，在本篇文章中。  `using` 和 `await using` 声明将在 [资源管理](../../../mdn/resource_management.md) 中介绍。

### 变量

你在应用程序中将变量作为值的符号名称。变量的名称，称为 `Identifier`，符合某些规则。

JavaScript 标识符通常以字母开头，下划线(`_`)，或美元符号(`$`)。 之后的字符也可以是数字(`0` – `9`)。  由于 JavaScript 是大小写敏感，字母包括字符 `A` 到 `Z`(上)以及 `a` 到 `z`(小写)。

你可以在标识符中使用大多数 Unicode 字母，如 `å` 和 `ü`。(详见 [语法语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers) 参考文献)你也可以使用 [Unicode 逃逸序列](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#string_literals) 来代表标识符中的字符。

法律名称的一些例子有 `Number_hits`，`temp99`，`$credit`，和 `_name`。

### 声明变量

你可以以两种方式声明变量：

- 与关键词 `Statements/var`.  例如，`var x = 42`。  此语法可用于同时声明**local**和**global** 变量，取决于_execution 上下文_。
- 与关键词 `Statements/const` 或 `Statements/let`。  例如，`let y = 13`。。  此语法可用于声明块- 作用域本地变量。 (见下文 [变量作用域](#变量作用域) )。

你可以使用 [解构](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) 语法声明变量以解析值。例如，`const { bar } = foo`。  这将创建一个名为 `bar` 的变量，从我们的对象 `foo` 中指定一个与同名密钥对应的值。

变量在使用前应始终申报。  JavaScript 用于允许分配未申报的变量，它产生了** [全球未申报](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var#description) ** 变量。  这是 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode#assigning_to_undeclared_variables) 中的一个错误，应当完全避免。

### 声明和初始化

在 `let x = 42` 这样的语句中，`let x` 部分称为_delation_，`= 42` 部分称为_初始化者_。声明允许在代码后期访问变量，而不扔 `ReferenceError`，而初始化者则为变量分配一个值。在 `var` 和 `let` 声明中，初始化是可选的。如果变量被声明为无初始化器，则它被分配到 [`undefined`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined) 的值。

```js
let x;
console.log(x); // logs "undefined"
```

> 代码注释译文　日志“ 未定义”

本质上，`let x = 42` 相当于 `let x; x = 42`。

`const` 声明总是需要初始化，因为它们禁止声明后的任何类型的转让，并且含蓄地以 `undefined` 初始化很可能是一个程序员错误。

```js-nolint example-bad
const x; // SyntaxError: Missing initializer in const declaration
```

> 代码注释译文　语法错误：康斯特声明缺少初始化器

### 变量作用域

变量可能属于以下 [范围](https://developer.mozilla.org/en-US/docs/Glossary/Scope) 之一：

- Global 作用域：用于所有以脚本模式运行的代码的默认作用域。
- 模块作用域：用于以模块模式运行的代码的作用域。
- 函数作用域：用 `function` 创建的作用域。

此外，用 [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 或 [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) 声明的变量可以属于额外的作用域：

- 块作用域：用一对卷曲的牙套(a [块](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block))创建的作用域。

当你在函数之外声明变量时，它被称为 _global_ 变量，因为当前文档中的其他代码都可以使用它。当你在函数中声明变量时，它被称为 _local_ 变量，因为它只在函数中可用。

`let` 和 `const` 声明也可以被范围到它们被声明的 [块语句](../control_flow_and_error_handling/index.md)。

```js
if (Math.random() > 0.5) {
  const y = 5;
}
console.log(y); // ReferenceError: y is not defined
```

> 代码注释译文　引用错误：y 未定义

然而，用 `var` 创建的变量并没有块范围，而只是局部到该块所居的_函数(或全球作用域)。

例如，以下代码将日志 `5`，因为 `x` 的作用域是全局背景(或者如果代码是函数的一部分，则是函数上下文)。  `x` 的作用域不仅限于直接的 `if` 语句块。

```js
if (true) {
  var x = 5;
}
console.log(x); // x is 5
```

> 代码注释译文　x 是 5 个

### 变量提升

`var` - 声明的变量是 [竖起](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)，意思是，你可以在其作用域的任何地方指变量，即使其声明还没有达成。你可以将 `var` 声明视为被"提升"到其函数或 Global 作用域的顶端。然而，如果在变量被宣告前访问，则其值总是 `undefined`，因为只有它的_delation_和_default 初始化(与 `undefined`)_才被提升，而不是它的_value adstruction_。

```js
console.log(x === undefined); // true
var x = 3;

(function () {
  console.log(x); // undefined
  var x = "local value";
})();
```

以上例子将作如下解释：

```js
var x;
console.log(x === undefined); // true
x = 3;

(function () {
  var x;
  console.log(x); // undefined
  x = "local value";
})();
```

由于竖起，函数中所有 `var` 的语句应尽量放在函数的顶部。  这种最佳做法提高了守则的清晰度。

`let` 和 `const` 是否被吊起来，是一个定义争论的问题。  在变量申报结果产生 `ReferenceError` 之前，参考区块中的变量，因为变量从区块开始直至处理申报时，都处于 " [时间枯燥区](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz) " 中。

```js
console.log(x); // ReferenceError
const x = 3;

console.log(y); // ReferenceError
let y = 3;
```

与 `var` 声明只举起声明却不举其价值不同的是，[函数声明](../functions/index.md) 完全被举起——你可以安全地将函数叫到它的作用域的任何地方。 详见 [举起](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting) 词汇条目。

### 全局变量

Global 变量实际上是_Global 对象的属性。

在网页中，全局对象为 `window`，因此可以使用 `window.variable` 语法读取和设置全局变量。 在所有环境中，[`globalThis`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis) 变量(它本身是全球变量)可能用于读取和设置全球变量。  这是在各种 JavaScript 运行时中提供一致的接口。

因此，你可以通过指定 `window` 或 `frame` 名称，从另一个窗口或框架访问在一个窗口或框架中声明的全局变量。例如，如果一个名为 `phoneNumber` 的变量在文档中被声明，那么你可以将这个 `iframe` 中的变量称为 `parent.phoneNumber`。

### 常量

你可以用 `Statements/const` 关键词创建只读的恒定名称。 常数标识符的语法与任何变量标识符相同：它必须从字母，下划线，或美元符号(`$`)开始，并且可以包含字母，数字，或下划线字符。

```js
const PI = 3.14;
```

常数不能通过任务更改值，也不能在脚本运行时被重新声明。其应初化为值。 恒定的作用域规则与 `let` 块-作用域变量的规则相同。

你不能在同一范围内将一个同名的常数声明为函数或变量。例如：

```js-nolint example-bad
// THIS WILL CAUSE AN ERROR
function f() {}
const f = 5;

// THIS WILL CAUSE AN ERROR TOO
function f() {
  const g = 5;
  var g;
}
```

> 代码注释译文　THIS WILL CAUSE AN ERROR ｜ THIS WILL CAUSE AN ERROR TOO

然而，`const` 只防止_重派_，但并不阻止_mutations_。 分配给常数的对象的属性不受到保护，因此以下语句可以毫无问题地执行。

```js
const MY_OBJECT = { key: "value" };
MY_OBJECT.key = "otherValue";
```

另外，数组的内容没有保护，因此以下语句可以毫无问题地执行。

```js
const MY_ARRAY = ["HTML", "CSS"];
MY_ARRAY.push("JAVASCRIPT");
console.log(MY_ARRAY); // ['HTML', 'CSS', 'JAVASCRIPT'];
```

## 数据结构和类型

### 数据类型

最新的 ECMAScript 标准定义了 8 个数据类型：

- 7 个数据类型为 `Primitive`：
1. `Boolean`。  `true` 和 `false` 数据数据
2. `null`。  一个特殊的关键字表示一个无效值。(因为 JavaScript 是大小写敏感的，`null` 与 `Null`，`NULL` 或任何其他变体不同。)
3. `undefined`。 顶级的属性，其值没有定义。
4. `Number`。 整数或浮动点数。例如：`42` 或 `3.14159`。
5. `BigInt`。 任意精度的整数。  例如：`9007199254740992n`。
6. `String`。 代表文本值的字符序列。例如：`"Howdy"`。
7. [符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)。 数据类型，其实例是独一无二的，并且不可变。

- 和 `Object` 数据

尽管这些数据类型相对较少，但它们使你能够用你的应用程序进行有用的操作。[函数](../functions/index.md) 是语言的其他基本要素。函数在技术上是一类对象，但可以认为对象是命名的容器，以表示值，函数是你的脚本可以执行的程序。

### 数据类型的转换

JavaScript 是位位于动画的键盘_语言。  这意味着在声明时不需要指定变量中的类型数据。  这也意味着数据类型在脚本执行过程中根据需要自动转换。

例如，你可以定义一个变量如下：

```js
let answer = 42;
```

之后，你可以将相同的变量指定为字符串值，例如：

```js
answer = "Thanks for all the fish!";
```

由于 JavaScript 是动态键入的，因此此任务不会引起错误消息。

### 数字和“+”运算符

在涉及数值和字符串值的表达式中，JavaScript 与 `+` 运算符，将数值转换为字符串。  例如，考虑以下声明：

```js
x = "The answer is " + 42; // "The answer is 42"
y = 42 + " is the answer"; // "42 is the answer"
z = "37" + 7; // "377"
```

与其他所有运算符一起，JavaScript 做 _ not_ 将数值转换为字符串。例如：

```js
"37" - 7; // 30
"37" * 7; // 259
```

### 字符串转换为数字

如果一个代表数字的值作为字符串在内存中，则有方法进行转换。

- `parseInt()`
- `parseFloat()`
- `Number()`

`parseInt` 只返回整数，因此其使用在小数位数中被减小。

> [！NOTE ]
> 此外，`parseInt` 的最佳做法是始终包括_radix_参数。光栅参数用于指定要使用何种数字系统。

```js
parseInt("101", 2); // 5
```

从字符串中获取数字的替代方法，是和 `+` (unary plus) 运算符的。  这暗含地执行 [数字转换](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion)，与 `Number()` 函数的过程相同。

```js-nolint
"1.1" + "1.1"; // '1.11.1'
(+"1.1") + (+"1.1"); // 2.2
// Note: the parentheses are added for clarity, not required.
```

> 代码注释译文　注：括号中为清晰起见而加，不需要。

## 字面量

_Literals_代表值在 JavaScript 中。  这些是固定的值，而不是变量，这些是你在脚本中提供的。本节介绍字面量中的类型如下：

- [数组字面量](#数组字面量)
- [布尔值字面量](#布尔字面量)
- [数字字面量](#数字字面量)
- [对象字面量](#对象字面量)
- [缩写字面量](#regexp-字面量)
- [字符串字面量](#字符串字面量)

### 数组字面量

数组字面量是零或更多表达式的列表，每个表达式代表一个数组元素，置于方括号内(`[]` )。  当使用数组字面量创建数组时，它以指定的值为元素初始化，其 `length` 设定为指定的实参数字。

以下示例创建了具有三个元素的 `coffees` 数组，以及一个 `length` 的三元：。

```js
const coffees = ["French Roast", "Colombian", "Kona"];
```

数组字面量每次评价字面量时都会产生一个新的数组对象。  例如，一个在全局作用域中定义的字面量的数组在脚本加载时创建一次。  然而，如果数组字面量在函数内部，则每次叫函数时，都会立即发出新的数组。

> [！NOTE ]
> 数组字面量创建 `Array` 对象。  `Array` 对象的详细情况见 `Array` 和 [索引收藏](../indexed_collections/index.md)。

#### 数组字面量中的多余逗号

如果你在数组字面量中将两个逗号放在一行，数组将给未指定元素留下空位。以下示例创建 `fish` 数组：

```js
const fish = ["Lion", , "Angel"];
```

当你登录此数组时，你会看到：

```js
console.log(fish);
// [ 'Lion', <1 empty item>, 'Angel' ]
```

注意第二个项是"空"，与实际的 `undefined` 值并不完全相同。  当使用数组 - 逆变方法如 [`Array.prototype.map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) 时，空位会被跳过。然而，索引访问 `fish[1]` 仍然返回 `undefined`。

如果元素列表末尾包含一个后缀逗号，则该逗号会被忽略。

如下例中，数组中的 `length` 为 3 个。  没有 `myList[3]`，`myList[1]` 空无一格。 列表中的所有其他逗号都表示一个新的元素。

```js
const myList = ["home", , "school"];
```

如下例中，数组中的 `length` 为 4，`myList[0]` 和 `myList[2]` 则缺失。

```js
const myList = [, "home", , "school"];
```

在以下例子中，数组的 `length` 是 4，`myList[1]` 和 `myList[3]` 则缺失。 ** 仅忽略了最后一个逗号。 **

```js
const myList = ["home", , "school", ,];
```

> [！NOTE ]
> [元组逗号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Trailing_commas) 帮助在你有多行数组时保持 git diffs 清洁，因为将一个项目附加到尾端只会增加一行，但不会修改上行。
>
> ```diff
> const myList = [
>   "home",
>   "school",
> + "hospital",
> ];
> ```

理解额外逗号的行为对于理解 JavaScript 作为一种语言很重要。

然而，在写自己的代码时，你应当明确声明缺失的元素为 `undefined`，或者至少插入一个注释来突出其缺失。 这样做会提高代码的清晰度和可维护性。

```js-nolint
const myList = ["home", /* empty */, "school", /* empty */, ];
```

### 布尔字面量

布尔值类型有两种字面量值：`true` 和 `false`。

> [！NOTE ]
> 不要将基本类型布尔值值的 `true` 和 `false` 与 `Boolean` 对象的真假值混淆。
>
> 布尔值对象是一个围绕基本类型布尔值数据类型的包装器。 更多信息请参见 `Boolean`。

### 数字字面量

JavaScript 数字字面量包括不同基座的整数字面量以及基座-10 的浮点字面量。

注意语言规格要求数字字面量不被签名。  尽管如此，像 `-123.4` 这样的代码片段还是好的，被解释为一个无用的 `-` 操作符，适用于数字字面量 `123.4`。

#### 整数字面量

整数和 `BigInt` 字面量可以写成十进制(第 10 个基数)，十六进制(第 16 个基数)，八进制(第 8 个基数)和二进制(第 2 个基数)。

- _小数_整数字面量是无主 `0`(零)的位数序列。
- 整数字面量上的导值 `0`(零)，或导值 `0o`(或 `0O`)表示在_octal_中。  八角整数字面量只包括数字 `0` – `7`。
- 领先的 `0x`(或 `0X`)表示一个_十六进制_整数字面量。 十六进制整数可以包括数字(`0` – `9`)和字母 `a` – `f` 和 `A` – `F`(字符的大小写不会改变其值)。  因此：`0xa` = `0xA` = `10` 和 `0xf` = `0xF` = `15` .)
- 一个导值 `0b`(或 `0B`)表示一个_二元_整数字面量。  二进制整数字面量只能包括数字 `0` 和 `1`。
- 整数字面量上一个后缀的 `n` 表示一个 `BigInt` 字面量。  `BigInt` 字面量型机车可以使用上述任何一种基座。 注意：像 `0123n` 这样的前方-零八元语法不允许，但 `0o123n` 是罚款。

整数字面量的一些例子是：

```plain
0, 117, 123456789123456789n             (decimal, base 10)
015, 0001, 0o777777777777n              (octal, base 8)
0x1123, 0x00111, 0x123456789ABCDEFn     (hexadecimal, "hex" or base 16)
0b11, 0b0011, 0b11101001010101010101n   (binary, base 2)
```

更多信息见 [语法参考中的数值字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#numeric_literals)。

#### 浮点数字面量

字面量浮点可以有以下部分：1。

- 未签名的小数整数，
- 小数点( `.` )，
- 分数(另一个小数)，
- 释义者。

expendent 部分是 `e` 或 `E`，之后是整数，可以签名(前缀为 `+` 或 `-`)。 浮点字面量必须至少有一位数字，或者小数点或者 `e`(或 `E` )。

更简洁的说法是：

```plain
[digits].[digits][(E|e)[(+|-)]digits]
```

例如：

```js-nolint
3.1415926
.123456789
3.1E+12
.1e-23
```

### 对象字面量

对象字面量是一对象的属性名称和相关值的零对或以上的列表，以卷曲括号(`{}` )作为附件。

> [！WARNING ]
> 声明开头不要使用对象字面量！这将导致一个错误(或者不按你预期的行为)，因为 `{` 将被解释为块的开始。

以下是一个对象字面量的例子。  `car` 对象的第一元素定义了属性，`myCar`，并给它指派了新的字符串，`"Saturn"`;第二元素 `getCar` 属性，立即被指派了引用函数 `(carTypes("Honda"))` 的结果;第三元素 `special` 属性，使用现有的变量(`sales`)。

```js
const sales = "Toyota";

function carTypes(name) {
  return name === "Honda" ? name : `Sorry, we don't sell ${name}.`;
}

const car = { myCar: "Saturn", getCar: carTypes("Honda"), special: sales };

console.log(car.myCar); // Saturn
console.log(car.getCar); // Honda
console.log(car.special); // Toyota
```

此外，你还可以使用一个数字或字符串字面量来表示一个属性的名称，或者将一个对象嵌入另一个对象内。  以下例子使用这些选项。

```js
const car = { manyCars: { a: "Saab", b: "Jeep" }, 7: "Mazda" };

console.log(car.manyCars.b); // Jeep
console.log(car[7]); // Mazda
```

对象属性名称可以是任意字符串，包括空的字符串。如果属性名称不是有效的 JavaScript `Identifier` 或数字，则必须用引号来附加。

属性名称为无效标识符，不能作为点( `.` ) 属性访问。

```js-nolint example-bad
const unusualPropertyNames = {
  "": "An empty string",
  "!": "Bang!",
};
console.log(unusualPropertyNames.""); // SyntaxError: Unexpected string
console.log(unusualPropertyNames.!); // SyntaxError: Unexpected token !
```

> 代码注释译文　语法错误：未预料到的字符串 ｜ 语法错误：意外的符号！

相反，必须用括号(`[]`)表示。

```js example-good
console.log(unusualPropertyNames[""]); // An empty string
console.log(unusualPropertyNames["!"]); // Bang!
```

> 代码注释译文　空字符串键

#### 增强的对象字面量

对象字面量支持一系列的短手语法，包括构建时设置原型，`foo: foo` 任务时的短手，定义方法，发出 `super` 呼叫，以及用表达式计算属性名称。

两者加在一起，也使对象字面量和类的宣告更加接近，使基于对象的设计能够从一些相同的便利中获益。

```js
const theProtoObj = {};
const handler = {};
const obj = {
  // __proto__
  __proto__: theProtoObj,
  // Shorthand for 'handler: handler'
  handler,
  // Methods
  toString() {
    // Super calls
    return `d ${super.toString()}`;
  },
  // Computed (dynamic) property names
  ["prop_" + (() => 42)()]: 42,
};
```

> 代码注释译文　手提箱的简称：处理器 ｜ 超级电话 ｜ 计算( 动态) 属性名称

### RegExp 字面量

regex 字面量(其定义详见 [以后再说](../regular_expressions/index.md))是鞭毛之间被围起来的一种图案。  下面是 regex 字面量的一个例子。

```js
const re = /ab+c/;
```

### 字符串字面量

字符串字面量是双(`"`)或单(`'`)引号所包围的零或更多字符。  字符串必须用相同的类型的引号(即双引号或双引号)来进行划界。

以下是字符串字面量的例子：

```js-nolint
'foo'
"bar"
'1234'
'one line \n another line'
"Joyo's cat"
```

你应该使用字符串字面量，除非你特别需要使用 `String` 对象。`String` 对象详情请参见 `String`。

你可以在字符串字面量值上调用 `String` 对象的方法中的任何一种。JavaScript 自动将字符串字面量转换为临时字符串对象，调用方法，然后丢弃临时字符串对象。  你也可以使用 `length` 属性并带有字符串字面量：

```js
// Will print the number of symbols in the string including whitespace.
console.log("Joyo's cat".length); // In this case, 10.
```

> 代码注释译文　将打印字符串中的符号数，包括白空间。 ｜ 本案为 10 人。

也可提供 [模板字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)。模板字面量由背式(`` ` ``)([重音重音](https://en.wikipedia.org/wiki/Grave_accent))字符而不是双引号或单引号所封。

Template 字面量为构建字符串提供了合成糖。 (这与 Perl，Python 等的字符串插值特征类似。

```js
// Basic literal string creation
`In JavaScript '\n' is a line-feed.`;

// Multiline strings
`In JavaScript, template strings can run
 over multiple lines, but double and single
 quoted strings cannot.`;

// String interpolation
const name = "Lev",
  time = "today";
`Hello ${name}, how are you ${time}?`;
```

> 代码注释译文　基本字面量字符串创建 ｜ 多线字符串 ｜ 字符串插值

[标记模板](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) 是用于指定模板字面量的紧凑语法，同时调用一个"tag" 函数来解析。标记模板只是更简洁和语义化的方式，可以引用一个函数，处理一个字符串和一组相关值。模板标记函数的名称在模板字面量之前——如在下面的例子中，模板标记函数被命名为 `print`。`print` 函数将插入实参，并将任何可能出现的对象或数组进行序列化，避免 pesky `[object Object]`。

```js
const formatArg = (arg) => {
  if (Array.isArray(arg)) {
    // Print a bulleted list
    return arg.map((part) => `- ${part}`).join("\n");
  }
  if (arg.toString === Object.prototype.toString) {
    // This object will be serialized to "[object Object]".
    // Let's print something nicer.
    return JSON.stringify(arg);
  }
  return arg;
};

const print = (segments, ...args) => {
  // For any well-formed template literal, there will always be N args and
  // (N+1) string segments.
  let message = segments[0];
  segments.slice(1).forEach((segment, index) => {
    message += formatArg(args[index]) + segment;
  });
  console.log(message);
};

const todos = [
  "Learn JavaScript",
  "Learn Web APIs",
  "Set up my website",
  "Profit!",
];

const progress = { javascript: 20, html: 50, css: 10 };

print`I need to do:
${todos}
My current progress is: ${progress}
`;

// I need to do:
// - Learn JavaScript
// - Learn Web APIs
// - Set up my website
// - Profit!
// My current progress is: {"javascript":20,"html":50,"css":10}
```

> 代码注释译文　打印一个圆形列表 ｜ 此对象将序列化为"[对象对象]"。 ｜ 让我们打印一些更好的东西。 ｜ 对于任何造型良好的模板字面量，将始终有 N args 和 ｜ 我必须这么做： ｜ 我目前的进展是：{"JavaScript"20"，html"50"，css"：10}

由于标记模板字面量只是函数调用中的糖，因此可以将上面的写法重写为等效的函数调用：

```js
print(["I need to do:\n", "\nMy current progress is: ", "\n"], todos, progress);
```

这也许可以让人想起 `console.log` 类插值：

```js
console.log("I need to do:\n%o\nMy current progress is: %o\n", todos, progress);
```

你可以看到标记模板读取比传统"formatter" 函数更自然，其中变量和模板本身必须分别声明。

#### 在字符串中使用的特殊字符

除了普通字符，还可以包括字符串中的特殊字符，如下例所示。

```js
"one line \n another line";
```

下表列出你可以在 JavaScript 字符串中使用的特殊字符。

 | 字符 | 含义 | 
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 | `\0` | 虚数字节 | 
 | `\b` | 后空格( T) | 
 | `\f` | 窗体种子 | 
 | `\n` | 新建线条 | 
 | `\r` | 返回载运 | 
 | `\t` | 标签 | 
 | `\v` | 垂直标签 | 
 | `\'` | 缩写或单引号 | 
 | `\"` | 双引号 | 
 | `\\` | 反斜线字符 | 
 | `\XXX` | 带有拉丁-1 编码的字符，在 `0` 和 `377` 之间以最多 3 个八进制数字指定的 `XXX`.  例如，`\251` 是版权符号的八进制序列。 | 
 | `\xXX` | `00` 和 `FF` 之间两个十六进制位数 `XX` 指定的带有拉丁-1 编码的字符。  例如，`\xA9` 是版权符号的十六进制序列。 | 
 | `\uXXXX` | 四个十六进制位数 `XXXX` 指定的 Unicode 字符。例如，`\u00A9` 是版权符号的 Unicode 序列。  见 [Unicode 逃逸序列](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#string_literals)。 | 
 | `\u{XXXXX}` | Unicode 代码点逃逸。  例如，`\u{2F804}` 与 Unicode 的逃逸 `\uD87E\uDC04` 相同。 | 

#### 转义字符

对于表中未列出的字符，忽略了之前的反弹，但这种用法被贬值，应当避免。

你可以在字符串中插入引号，其前方为反斜线。此为_escaping_引号。  例如：

```js-nolint
const quote = "He read \"The Cremation of Sam McGee\" by R.W. Service.";
console.log(quote);
```

其结果是：

```plain
He read "The Cremation of Sam McGee" by R.W. Service.
```

要在字符串内包含字面量反斜面，你必须避开反斜面字符。例如，要将文件路径 `c:\temp` 指定为字符串，请使用以下方法：

```js
const home = "c:\\temp";
```

也可以通过反弹在前面逃过线断。反斜线和换行线均从字符串的值中去除。

```js
const str =
  "this string \
is broken \
across multiple \
lines.";
console.log(str); // this string is broken across multiple lines.
```

> 代码注释译文　此字符串已突破多行。

## 更多信息

本章主要论述声明和类型的基本语法。 来了解更多 JavaScript '语言构造，另见本指南的以下章节：语言构造语言语言构造语言构造语言语言构造语言语言语言构造语言

- [控制流量和错误处理](../control_flow_and_error_handling/index.md) 指南
- [循环和迭代](../loops_and_iteration/index.md)
- [函数](../functions/index.md)
- [表达式和运算符](../expressions_and_operators/index.md) 指南

在下一章中，我们将审视控制流构造和错误处理。
