# 控制流与错误处理

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/control_flow_and_error_handling/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/control_flow_and_error_handling/index.md)

JavaScript 支持一组紧凑的语句，具体来说是控制流语，可以用来在应用程序中包含大量的交互性。 本章概述了这些发言。

[JavaScript 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements) 载有本章发言的详尽细节。分号(`;`)字符用于在 JavaScript 代码中将语句分开。

任意的 JavaScript 表达式也是声明。  关于表达式的完整信息，请参见 [表达式和运算符](../expressions_and_operators/index.md)。

## 块语句

最基本的语句是_块语句_，用于组合语句。 区块由一对卷曲的支架划定：

```js
{
  statement1;
  statement2;
  // …
  statementN;
}
```

### 示例

块语句通常与控制流语句(`if`，`for`，`while`)一起使用。

```js
while (x < 10) {
  x++;
}
```

这里，`{ x++; }` 是块语句。

> [！NOTE ]
> [`var`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var) - 声明的变量不是块状的，而是被范围到包含的函数或脚本，设置它们的效果在块本身之外持续存在。  例如：
>
> ```js
> var x = 1;
> {
>   var x = 2;
> }
> console.log(x); // 2
> ```
>
> 此输出 `2`，因为块内的 `var x` 语句与块前的 `var x` 语句在相同的作用域中。(在 C 或 Java 中，等效的代码会输出 `1`。 )
>
> 这种范围界定效应可以通过使用 `Statements/let` 或 `Statements/const` 来缓解。

## 条件语句

有条件的语句是一组命令，如果指定的条件属实，则执行。  JavaScript 支持两个有条件的声明：`if...else` 和 `switch`。

### `if...else` 语句

如果逻辑条件为 `true`，则使用 `if` 语句执行语句。  如果条件为 `false`，则使用可选的 `else` 条款执行语句。

`if` 声明是这样的：

```js
if (condition) {
  statement1;
} else {
  statement2;
}
```

这里，`condition` 可以是任何对 `true` 或 `false` 进行评价的表达式。 (关于对 `true` 和 `false` 进行评价的解释，参见 [布尔值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean#description))。

如果 `condition` 向 `true` 进行评价，`statement1` 将被执行。  否则，`statement2` 会被处决。  `statement1` 和 `statement2` 可以是任何声明，包括进一步嵌入的 `if` 声明。

也可以使用 `else if` 对语句进行复合，以进行顺序测试的多种条件，具体如下：1。

```js
if (condition1) {
  statement1;
} else if (condition2) {
  statement2;
} else if (conditionN) {
  statementN;
} else {
  statementLast;
}
```

在多个条件的情况下，只有第一个对 `true` 进行评价的逻辑条件才会执行。  要执行多个语句，请将它们分组到块语句(`{ /* … */ }`)中。

#### 最佳实践

一般来说，总是使用块语句，特别是_当筑巢时_是好的做法。 `if` 语句：

```js
if (condition) {
  // Statements for when condition is true
  // …
} else {
  // Statements for when condition is false
  // …
}
```

> 代码注释译文　当条件属实时的发言 ｜ 条件不实时的陈述

一般来说，没有 `if...else` 的类似 `x = y` 的指派作为条件是好的：

```js-nolint example-bad
if (x = y) {
  // statements here
}
```

> 代码注释译文　这里的声明

然而，在罕见的情况下，你发现自己想做这样的事情，[`while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while) 文档有一个 [以任务为条件](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while#using_an_assignment_as_a_condition) 部分，其中包含一个一般最佳实践语法的指导，你应该知道并遵循。

#### 假值

下列值评价为 `false`(又称 [假值](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) 值)：

- `false`
- `undefined`
- `null`
- `0`
- `NaN`
- 空的字符串 (`""` )。

所有其他值——包括所有对象——在被传递到有条件的语句时，会被评价到 `true`。

> [！NOTE ]
> 不要混淆基本类型布尔值值
> `true` 和 `false` 带有真实和虚假值
> `Boolean` 对象！
>
> 例如：
>
> ```js
> const b = new Boolean(false);
> if (b) {
>   // this condition evaluates to true
> }
> if (b == true) {
>   // this condition evaluates to false
> }
> ```

> 代码注释译文　此条件评价为真 ｜ 此条件被评为虚假

#### 示例

在下面的例子中，函数 `checkData` 如果 `Text` 对象中的字符数是 3，则返回 `true`.  否则，它会显示一个提醒并返回 `false`。

```js
function checkData() {
  if (document.form1.threeChar.value.length === 3) {
    return true;
  }
  alert(
    `Enter exactly three characters. ${document.form1.threeChar.value} is not valid.`,
  );
  return false;
}
```

### `switch` 语句

`switch` 语句允许程序评价一个表达式，并尝试将表达式的值与 `case` 标签相匹配。  如果找到匹配，程序执行相关的语句。

`switch` 声明是这样的：

```js
switch (expression) {
  case label1:
    statements1;
    break;
  case label2:
    statements2;
    break;
  // …
  default:
    statementsDefault;
}
```

JavaScript 评价上述开关语句如下：

- 程序首先寻找一个 `case` 条款，其标签与表达式的值相符，然后将控制转移到该条款，执行相关的语句。
- 如果没有找到匹配的标签，程序会寻找可选的 `default` 条款：
- 如果找到 `default` 条款，程序会将控制权转移至该条款，执行相关语句。
- 如果没有找到 `default` 条款，程序会在 `switch` 结束后的语句中恢复执行。
- (以公约，`default` 条款为最后一条，但不必如此。 )

#### `break` 语句

与每个 `case` 条款相关的可选的 `break` 语句，确保程序一旦匹配语句执行后就会从 `switch` 中突破，然后在 `switch` 之后的语句中继续执行。如果省略 `break`，程序将继续在 `switch` 语句内执行(并将在下 `case` 下执行语句，等等)。

##### 示例

在下面的例子中，如果 `fruitType` 评价到 `"Bananas"`，程序会与 `case "Bananas"` 匹配值，执行相关的语句。  当遇到 `break` 时，程序会退出 `switch`，并继续从 `switch` 之后的语句中执行。  如果省略 `break`，则 `case "Cherries"` 的语句也将执行。

```js
switch (fruitType) {
  case "Oranges":
    console.log("Oranges are $0.59 a pound.");
    break;
  case "Apples":
    console.log("Apples are $0.32 a pound.");
    break;
  case "Bananas":
    console.log("Bananas are $0.48 a pound.");
    break;
  case "Cherries":
    console.log("Cherries are $3.00 a pound.");
    break;
  case "Mangoes":
    console.log("Mangoes are $0.56 a pound.");
    break;
  case "Papayas":
    console.log("Papayas are $2.79 a pound.");
    break;
  default:
    console.log(`Sorry, we are out of ${fruitType}.`);
}
console.log("Is there anything else you'd like?");
```

## 异常处理语句

你可以使用 `throw` 语句丢弃例外，并使用 `try...catch` 语句处理这些例外。

- [`throw` 语句](#throw-语句)
- [`try...catch` 语句](#trycatch-语句)

### 异常类型

任何对象都可以扔进 JavaScript  尽管如此，并非所有抛物都是平等的。虽然通常将数字或字符串作为错误扔出，但使用为此目的专门设定的类型例外之一往往更为有效：

- [ECMAScript 例外](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error#error_types)
- [`DOMException`](https://developer.mozilla.org/en-US/docs/Web/API/DOMException)

### `throw` 语句

使用 `throw` 语句来丢出一个例外。`throw` 语句指定要抛出的值：

```js
throw expression;
```

你可以丢弃任何表达式，而不仅仅是特定的类型的表达式。以下代码会抛出多个不同类型的例外：

```js
throw "Error2"; // String type
throw 42; // Number type
throw true; // Boolean type
throw {
  toString() {
    return "I'm an object!";
  },
};
```

> 代码注释译文　字符串类型 ｜ 编号类型 ｜ 布尔值类型

### `try...catch` 语句

`try...catch` 语句标志着一组要尝试的语句，并指定了在出现例外时的一个或多个响应。  如果出现例外，则 `try...catch` 语句会抓住它。

`try...catch` 语句包括一个包含一个或多个语句的 `try` 块，和一个 `catch` 块，其中包含在 `try` 块中抛出例外时指定该如何处理的语句。

换句话说，你希望 `try` 块成功——但是如果它不成功，你希望控制传递到 `catch` 块。如果 `try` 块(或 `try` 块内调用的一个函数)内的任何语句都会抛出一个例外，控制_立即_转至 `catch` 块。如果在 `try` 块中没有出现例外，`catch` 块会被跳过。`finally` 块执行后，`try` 和 `catch` 块执行后，但在 `try...catch` 语句之后的语句之前执行。

以下示例使用 `try...catch` 语句。示例称一个函数，它根据传递到函数的值从数组中检索到一个月的名称。如果值与月数(`1` – `12` )不符，则会丢弃一个例外值与值 `'Invalid month code'`，`catch` 块中的语句将 `monthName` 变量设置为 `'unknown'`。

```js
function getMonthName(mo) {
  mo--; // Adjust month number for array index (so that 0 = Jan, 11 = Dec)
  // prettier-ignore
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  if (!months[mo]) {
    throw new Error("Invalid month code"); // throw keyword is used here
  }
  return months[mo];
}

try {
  // statements to try
  monthName = getMonthName(myMonth); // function could throw exception
} catch (e) {
  monthName = "unknown";
  logMyErrors(e); // pass exception object to error handler (i.e. your own function)
}
```

> 代码注释译文　调整数组指数的月份数(因此 0=Jan，11=Dec) ｜ 丢出关键字在此使用 ｜ 要尝试的语句 ｜ 函数可能丢弃例外 ｜ 将例外对象传递到错误处理器(即你自己的函数 )

#### `catch` 块

你可以使用 `catch` 块来处理 `try` 块中可能生成的所有例外。

```js-nolint
catch (exception) {
  statements
}
```

`catch` 块指定了标识符(在前一个语法中为 `exception`)，它持有 `throw` 语句指定的值。  你可以使用此标识符获取被丢弃的例外信息。

JavaScript 输入 `catch` 块时创建此标识符。 标识符仅持续到 `catch` 块的期间。  `catch` 块完成执行后，标识符就不复存在。

例如，以下代码会抛出一个例外。  当出现例外时，控制转移至 `catch` 区块。

```js
try {
  throw "myException"; // generates an exception
} catch (err) {
  // statements to handle any exceptions
  logMyErrors(err); // pass exception object to error handler
}
```

> 代码注释译文　生成例外 ｜ 处理任何例外的语句 ｜ 将例外对象传递到错误处理器

> [！NOTE ]
> 当记录到内部控制台时
> a `catch` 块，使用 `console.error()` 而不是
> `console.log()` 调试时建议使用。  它将信件格式化为
> 错误，并添加到页面生成的错误消息列表中。

#### `finally` 块

`finally` 块包含要执行的语句_after_`try` 和 `catch` 块执行。  此外，`finally` 块执行_ 在_ 后面的代码 `try...catch...finally` 语句。

也必须指出，`finally` 块将执行_ 不论是否_ 排除。但如果抛出例外，则 `finally` 块中的语句即使没有 `catch` 块处理被抛出的例外，也会执行。

你可以使用 `finally` 块来让你的脚本在出现例外时优雅的失败。例如，你可能需要释放你脚本绑定的资源。

以下示例打开一个文件然后执行使用文件的语句。(Server- side JavaScript 允许你访问文件。) 如果在文件打开时抛出一个例外，`finally` 块会在脚本失败前关闭文件。在此使用 `finally`_ 确定_，即使出错，文件也永远不会被打开。

```js
openMyFile();
try {
  writeMyFile(theData); // This may throw an error
} catch (e) {
  handleError(e); // If an error occurred, handle it
} finally {
  closeMyFile(); // Always close the resource
}
```

> 代码注释译文　这可能会产生错误 ｜ 如果发生错误，请处理 ｜ 总是关闭资源

如果 `finally` 块返回一个值，则这个值成为整个 `try...catch...finally` 生产的返回值，而不论 `try` 和 `catch` 块中是否有任何 `return` 语句：

```js
function f() {
  try {
    console.log(0);
    throw "bogus";
  } catch (e) {
    console.log(1);
    // This return statement is suspended
    // until finally block has completed
    return true;
    console.log(2); // not reachable
  } finally {
    console.log(3);
    return false; // overwrites the previous "return"
    // `f` exits here
    console.log(4); // not reachable
  }
  console.log(5); // not reachable
}
console.log(f()); // 0, 1, 3, false
```

> 代码注释译文　此返回语句已中止 ｜ 直到最后块完成 ｜ 无法达到 ｜ 覆盖上一个“ 返回 ”

`finally` 块对返回值的覆盖也适用于在 `catch` 块内抛出或重掷的例外：

```js
function f() {
  try {
    throw "bogus";
  } catch (e) {
    console.log('caught inner "bogus"');
    // This throw statement is suspended until
    // finally block has completed
    throw e;
  } finally {
    return false; // overwrites the previous "throw"
    // `f` exits here
  }
}

try {
  console.log(f());
} catch (e) {
  // this is never reached!
  // while f() executes, the `finally` block returns false,
  // which overwrites the `throw` inside the above `catch`
  console.log('caught outer "bogus"');
}

// Logs:
// caught inner "bogus"
// false
```

> 代码注释译文　此丢弃语句暂停至 ｜ 终于完成封堵 ｜ 覆盖上一个“ 扔” ｜ 从来没有达到！ ｜ 当 f () 执行时，`finally` 块返回错误， ｜ 覆盖以上 `catch` 中的 `throw` 的 ｜ 被内在的"博格斯"抓住了

#### 嵌套的 `try...catch` 语句

你可以嵌入一个或多个 `try...catch` 语句。

如果一个内部 `try` 块确实_ not_ 具有相应的 `catch` 块：

1. 它的 _ must_ 包含一个 `finally` 块，并且
2. 所附 `try...catch` 语句的 `catch` 块是
检查匹配。

更多信息见 [`try...catch`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch) 参考页的 [筑巢尝试区块](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch#nested_try_blocks)。

### 使用错误对象

根据错误的类型，你可能可以使用 `name` 和 `message` 属性来获得更精细的信息。

`name` 属性提供了 `Error` 中的一般类(如 `DOMException` 或 `Error`)，而 `message` 一般通过将错误对象转换为字符串而提供比一个得到的更简洁的信息。

如果你在抛出自己的例外，为了利用这些属性(例如你的 `catch` 块对自己的例外和系统例外没有区别)，你可以使用 `Error` 构造函数。

例如：

```js
function doSomethingErrorProne() {
  if (ourCodeMakesAMistake()) {
    throw new Error("The message");
  }
  doSomethingToGetAJavaScriptError();
}

try {
  doSomethingErrorProne();
} catch (e) {
  // Now, we actually use `console.error()`
  console.error(e.name); // 'Error'
  console.error(e.message); // 'The message', or a JavaScript error message
}
```

> 代码注释译文　现在，我们实际使用 `console.error()`
