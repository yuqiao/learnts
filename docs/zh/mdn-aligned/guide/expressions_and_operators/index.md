# 表达式与运算符

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/expressions_and_operators/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/expressions_and_operators/index.md)

本章描述了 JavaScript 的表达式和运算符，包括指派，比较，算术，位法，逻辑，字符串，三角等。

在高水平上，_expression_是解析到一个值的有效代码单位。 表达式有两个类型：具有副作用(如分配值)的表达式和纯粹_评价_的表达式。

表示 `x = 7` 是第一个类型的一个例子。  此表达式使用 `=`_ 运算符_ 来指定值 7 到变量 `x`。表达式本身对 `7` 进行评价。

表示 `3 + 4` 是第二个类型的一个例子。此表达式使用 `+` 运算符加进 `3` 和 `4` 并生成一个值，`7`。然而，如果它最终不是更大的构造的一部分(例如，一个 [变量声明](../grammar_and_types/index.md) 像 `const z = 3 + 4` 一样)，其结果会立即被丢弃——这通常是程序员的错误，因为评价不会产生任何效果。

如以上例子也说明，所有复杂的表达式都与_operators_(英语：Operators_)结合，如 `=` 和 `+`.  在本节中，我们将介绍以下操作人员：

- [转让经营者](#赋值运算符)
- [比较运算符](#比较运算符)
- [算术运算符](#算术运算符)
- [位元运算符](#按位运算符)
- [逻辑运算符](#逻辑运算符)
- [大 INt 运算符](#bigint-运算符)
- [字符串运算符](#字符串运算符)
- [有条件( 临时) 运算符](#条件三元运算符)
- [逗号运算符](#逗号运算符)
- [统一操作符](#一元运算符)
- [关系运算符](#关系运算符)

这些运算符要么加入由高优先运算符组成的运算符，要么加入 [基本表达式](#基本表达式) 中的其中之一。  [参考文献](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators) 中还提供了完整详细的运算符和表达式清单。

操作者的_ 优先_ 确定在评价表达式时所应用的顺序。例如：

```js
const x = 1 + 2 * 3;
const y = 2 * 3 + 1;
```

尽管 `*` 和 `+` 的排列顺序不同，但这两个表达式都会产生 `7`，因为 `*` 优先于 `+`，所以 `*`-结合的表达式总是会首先被评价。你可以使用括号(创建 [分组表达式](#分组运算符) – 基本表达式)来推翻运算符优先级。欲查看完整的操作者优先级表以及各种提示，请参看 [运算符优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 页。

JavaScript 同时设有_二元_和_unary_运算符，以及一个特殊的三元运算符，即有条件的运算符。  二进制运算符需要两个操作符，一个在操作符之前，一个在操作符之后：

```plain
operand1 operator operand2
```

例如，`3 + 4` 或 `x * y`。  此表单称为_infix_二进制运算符，因为运算符被放置在两个运算符之间。  JavaScript 中所有二进制操作符都是内置的。

单行操作符需要单行操作符，在操作符之前或之后：

```plain
operator operand
operand operator
```

例如，`x++` 或 `++x`。  `operator operand` 形式称为_prefix_unary 运算符，`operand operator` 形式称为_postfix_unary 运算符。  `++` 和 `--` 是 JavaScript 中唯一的后缀操作符——所有其他操作符，如 `!`，`typeof` 等都是前缀。

## 赋值运算符

任务运算符根据它右侧操作的值为其左侧操作符分配一个值。 简单的指派操作符是等值的( `=`)，它将其右操作符的值分配到它的左操作符上。 即 `x = f()` 是一种指派表达式，它将 `f()` 的值指定为 `x`。

还有一些复合派任运算符是下表所列操作的简称：

 | 名称 | 直接操作符 | 含义 | 
| ----------------------------------------------------------------------------------------------------------------- | ------------------ | ------------------ |
 | [赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Assignment) | `x = f()` | `x = f()` | 
 | [加法赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment) | `x += f()` | `x = x + f()` | 
 | [减法赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment) | `x -= f()` | `x = x - f()` | 
 | [乘法赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication_assignment) | `x *= f()` | `x = x * f()` | 
 | [除法赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment) | `x /= f()` | `x = x / f()` | 
 | [求余赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder_assignment) | `x %= f()` | `x = x % f()` | 
 | [幂赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation_assignment) | `x **= f()` | `x = x ** f()` | 
 | [左移赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift_assignment) | `x <<= f()` | `x = x << f()` | 
 | [右移赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift_assignment) | `x >>= f()` | `x = x >> f()` | 
 | [无符号右移赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift_assignment) | `x >>>= f()` | `x = x >>> f()` | 
 | [按位与赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND_assignment) | `x &= f()` | `x = x & f()` | 
 | [按位异或赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR_assignment) | `x ^= f()` | `x = x ^ f()` | 
 | [按位或赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR_assignment) | `x \|= f()` | `x = x \| f()` | 
 | [逻辑与赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND_assignment) | `x &&= f()` | `x && (x = f())` | 
 | [逻辑或赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR_assignment) | `x \|\|= f()` | `x \|\| (x = f())` | 
 | [空值合并赋值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment) | `x ??= f()` | `x ?? (x = f())` | 

### 给属性赋值

如果表达式对 [对象](../working_with_objects/index.md) 进行评价，那么一个指派表达式的左侧可以对这个表达式的属性进行转让。例如：

```js
const obj = {};

obj.x = 3;
console.log(obj.x); // Prints 3.
console.log(obj); // Prints { x: 3 }.

const key = "y";
obj[key] = 5;
console.log(obj[key]); // Prints 5.
console.log(obj); // Prints { x: 3, y: 5 }.
```

> 代码注释译文　印刷品 3 号。 ｜ 印  {×：3}。 ｜ 印数五。 ｜ 打印{x：3，y：5}。

有关对象的更多信息，请改为 [与对象合作](../working_with_objects/index.md)。

如果一个表达式不向对象进行评价，那么该表达式的属性的指派则不指定：

```js
const val = 0;
val.x = 3;

console.log(val.x); // Prints undefined.
console.log(val); // Prints 0.
```

> 代码注释译文　打印未定义。 ｜ 印数 0。

在 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode#converting_mistakes_into_errors) 中，上面的代码会抛出，因为人们不能将属性指定为基本类型。

给一个没有属性( `null` 或 `undefined` ) 的表达式的不可修改属性或属性分配值，是一种错误。

### 解构

对于更复杂的任务，[解构](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) 语法是一种 JavaScript 表达式，使得使用一个反射数组和对象字面量构造的语法从数组或对象中提取数据成为可能。

没有解构，需要多个语句从数组和对象中提取值：

```js
const foo = ["one", "two", "three"];

const one = foo[0];
const two = foo[1];
const three = foo[2];
```

使用解构，你可以使用单个语句将多个值提取为单独的变量：

```js
const [one, two, three] = foo;
```

### 求值与嵌套

一般来说，转让在变量声明(即带有 [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)，[`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)，或 [`var`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var))内使用，或作为独立声明使用。

```js
// Declares a variable x and initializes it to the result of f().
// The result of the x = f() assignment expression is discarded.
let x = f();

x = g(); // Reassigns the variable x to the result of g().
```

> 代码注释译文　宣告一个变量 x，并初始化为 f () 的结果。 ｜ x=f() 指派表达式的结果被丢弃。 ｜ 将变量 x 重新指定为 g () 的结果。

然而，与其他表达式一样，像 `x = f()` 这样的指派表达式会评价成结果值。  虽然这个结果值通常不使用，但之后可以被另一个表达式使用。

链式任务或其他表达式的巢穴任务，可能导致令人惊讶的行为。  为此，一些 JavaScript 风格指导 [阻止链条或筑巢任务](https://github.com/airbnb/javascript/blob/master/README.md#variables--no-chain-assignment).  尽管如此，有时可能会出现派任链和筑巢，因此了解他们是如何工作的非常重要。

通过链式或嵌入一个指派表达式，其结果可以自己被分配到另一个变量。  可以登录，可以放入数组字面量或函数调用器内，等等。

```js-nolint
let x;
const y = (x = f()); // Or equivalently: const y = x = f();
console.log(y); // Logs the return value of the assignment x = f().

console.log(x = f()); // Logs the return value directly.

// An assignment expression can be nested in any place
// where expressions are generally allowed,
// such as array literals' elements or as function calls' arguments.
console.log([0, x = f(), 0]);
console.log(f(0, x = f(), 0));
```

> 代码注释译文　或等效：const y = x = f (); ｜ 记录任务 x=f()的返回值。 ｜ 直接记录返回值。 ｜ 任务表达式可以嵌入到任何地方 ｜ 通常允许表达的， ｜ ，例如数组字面量元素或作为函数调用' 实参。

评价结果与上表"计量"栏中 `=` 标志右侧的表示相匹配。  这意味着 `x = f()` 对 `f()` 的任意结果进行评价，`x += f()` 对结果的和 `x + f()` 进行评价，`x **= f()` 对结果的功率 `x ** f()` 进行评价，等等。

在逻辑任务中，`x &&= f()`，`x ||= f()`，和 `x ??= f()` 的返回值是没有任务逻辑操作的返回值，因此分别是 `x && f()`，`x || f()` 和 `x ?? f()`。

当将这些表达式链起来，而不带括号，或者像数组字面量那样的其他分组运算符时，指派表达式被**右对左**(它们都是 [右联](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#precedence_and_associativity))，但被**评价为左对右**。

注意，对于除 `=` 本身以外的所有任务运算符，所产生的值总是基于操作符的值_在操作前_。

例如，假设已声明以下函数 `f` 和 `g` 以及变量 `x` 和 `y`：

```js
function f() {
  console.log("F!");
  return 2;
}
function g() {
  console.log("G!");
  return 3;
}
let x, y;
```

考虑这三个例子：

```js-nolint
y = x = f();
y = [f(), x = g()];
x[f()] = g();
```

#### 求值示例 1

`y = x = f()` 相当于 `y = (x = f())`，因为指派运算符 `=` 是 [右联](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#precedence_and_associativity).  然而，它从左到右评价：

1. 任务表达式 `y = x = f()` 开始评价。
1. 这个任务中的 `y` 左侧评价为参考了命名为 `y` 的变量。
2. 任务表达式 `x = f()` 开始评价。
1. 这个任务中的 `x` 左侧评价为参考了命名为 `x` 的变量。
2. 函数将 `f()` 打印的"F！"呼叫控制台，然后评价到数字 `2`。
3. `f()` 的 `2` 结果被分配到 `x`..。
3. 任务表达式 `x = f()` 现已完成评价;其结果是 `x` 的新值，即 `2`。
4. `2` 的结果也分配给 `y`。
2. 任务表达式 `y = x = f()` 现已完成评估;
其结果是 `y` 的新值 — 恰好是 `2`。`x` 和 `y` 被分配到 `2`，控制台已经打印了"F！"。

#### 求值示例 2

`y = [ f(), x = g() ]` 也从左到右进行评价：

1. 任务表达式 `y = [ f(), x = g() ]` 开始评价。
1. 这个任务上的 `y` 左手评价为参考了命名为 `y` 的变量。
2. 内置数组字面量 `[ f(), x = g() ]` 开始评价。
1. 函数将 `f()` 打印的"F！"呼叫控制台，然后评价到数字 `2`。
2. 任务表达式 `x = g()` 开始评价。
1. 这个任务中的 `x` 左侧评价为参考了命名为 `x` 的变量。
2. 函数将 `g()` 打印的"G！"呼叫控制台，然后评价到数字 `3`。
3. `g()` 的 `3` 结果被分配到 `x`..。
3. 任务表达式 `x = g()` 现已完成评价;其结果是 `x` 的新值，即 `3`。  `3` 结果成为内数组字面量(在 `2` 从 `f()` .)的下一个元素。
3. 内置数组字面量 `[ f(), x = g() ]` 现已完成评价;其结果是一个数组，其值有两个：`[ 2, 3 ]`。
4. `[ 2, 3 ]` 数组现在被分配到 `y`..。
2. `y = [ f(), x = g() ]` 的指派表达式
现在完成了评价;其结果是 `y` 的新值 — — 恰好是 `[ 2, 3 ]`。`x` 现在被分配到 `3`，`y` 现在被分配到 `[ 2, 3 ]`，控制台已经打印了"F！"，然后是"G！"。

#### 求值示例 3

`x[f()] = g()` 也从左到右评价。(此示例假设 `x` 已经指定给某些对象。) 有关对象的更多信息，请改为 [与对象合作](../working_with_objects/index.md). )

1. 任务表达式 `x[f()] = g()` 开始评价。
1. 这个任务左手的 `x[f()]` 属性访问开始评价。
1. 此属性访问中的 `x` 将评价为一个名为 `x` 的变量的参考文献。
2. 然后函数将 `f()` 的指纹"F！"呼叫控制台，然后评价到数字 `2`。
2. 本次任务上的 `x[f()]` 属性访问现已完成评价;其结果是变量属性参考：`x[2]`。
3. 然后函数将 `g()` 的指纹"G！"呼叫控制台，然后评价到数字 `3`。
4. `3` 现在被分配到 `x[2]`。(只有 `x` 被分配到 [对象](../working_with_objects/index.md) 时，此步骤才会成功。)
2. 任务表达式 `x[f()] = g()` 现已完成评估;
其结果是 `x[2]` 的新值 — 恰好是 `3`。`x[2]` 现在被分配到 `3`，控制台已经打印了"F！"，然后是"G！"。

### 避免链式赋值

链式任务或其他表达式的巢穴任务，可能导致令人惊讶的行为。  为此，[同一语句中的链条任务不鼓励](https://github.com/airbnb/javascript/blob/master/README.md#variables--no-chain-assignment)。

特别是，在 [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)，[`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 或 [`var`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var) 语句中设置一个变量链经常做_不做_工作。  只有最外/最左的变量才能被声明;任务链中的其他变量是 `const` / `let` / `var` 语句所声明的_not_。  例如：

```js-nolint
const z = y = x = f();
```

这份声明似乎声明了变量 `x`，`y`，和 `z`.  然而，它实际上只声明变量 `z`.  `y` 和 `x` 要么是无效的引用不存在的变量(在 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 中)，要么是更糟糕的是，会暗中为 `x` 和 `y` 在 [粗鲁模式](https://developer.mozilla.org/en-US/docs/Glossary/Sloppy_mode) 中创建 [全球变量](https://developer.mozilla.org/en-US/docs/Glossary/Global_variable)。

## 比较运算符

比较操作符比较其操作，并返回一个基于比较是否真实的逻辑值。操作符可以是数字，字符串，逻辑，或 [对象](../working_with_objects/index.md) 值。字符串根据标准词典顺序进行对比，使用 Unicode 值。在大多数情况下，如果两个操作符不是同一类型，JavaScript 试图将其转换成适当的类型来进行比较。这种行为一般会导致在数字上比较操作。比较中类型转换的唯一例外涉及 `===` 和 `!==` 操作者，它们进行严格的平等和不平等比较。这些操作符在检查平等性之前不会试图将操作符转换为兼容类型。下表以本样码来描述比较操作符：使用该样码的比较操作符，使用该样码的比较符。

```js
const var1 = 3;
const var2 = 4;
```

<table class="standard-table">
  <caption>
比较运算符
  </caption>
  <thead>
    <tr>
<th scope="col"> 运算符 </th> <th scope="col"> 描述 </th> <th scope="col"> 实例返回真实 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality"> 平等 </a> ( <code> == </code> )
      </td>
<td> 如果操作是等效的，则返回 <code> 真 </code>。</td>
      <td>
<code> 3 == var1 </code> <p> <code> "3" == var1 </code> </p> <code> 3 == '3' </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Inequality"> 不等于 </a>(<code>！=</code>) 单曲
      </td>
<td> 如果操作不等于 <code> 返回真 </code>。</td>
      <td>
<code> 4 个 <br /> 3 号 </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality"> 严格等价 </a> ( <code> === </code> )
      </td>
      <td>
如果操作是等同的，返回 <code> 真 </code>。另见 `Object.is` 和 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness"> 在 JS </a> 中的相同性。
      </td>
<td> <code> 3 单位 1 </code> </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality"> 严格不等于 </a> ( <code>！== </code> )
      </td>
      <td>
如果操作符为相同的类型，但不等于，或为不同的类型，则返回 <code> 真 </code>。
      </td>
      <td>
<code> var1！== "3" <br /> 3！== '3' </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than"> 大于 </a>( <code> > </code>)
      </td>
      <td>
如果左侧的操作大于右侧的操作，则返回 <code> 真 </code>。
      </td>
      <td>
<code> var2 > var1 (中文(简体) )。 <br /> "12" > 2 </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal"> 大于或等于 </a>( <code> + </code> )
      </td>
      <td>
如果左侧的操作大于或等于右侧的操作，则返回 <code> 真 </code>。
      </td>
      <td>
<code> var2 >= var1 <br /> 区划 1 + 3 </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than"> 少于 </a>( <code> ××3C; </code> )
      </td>
      <td>
如果左侧的操作小于右侧的操作，则返回 <code> 真 </code>。
      </td>
      <td>
<code> var1 ××3C; var2 维基月球在线解说-维月球在线解说-维基月球在线解说-维基月球在线解说-维度。 <br /> "2" &#x3C; 12 </code>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal"> 少于或等于 </a>(<code> ××3C;= </code>)
      </td>
      <td>
如果左侧的操作小于或等于右侧的操作，则返回 <code> 真 </code>。
      </td>
      <td>
<code> var1 &#x3C;= var2 <br /> var2 &#x3C;= 5 </code>
      </td>
    </tr>
  </tbody>
</table>

> [！NOTE ]
> `=>` 不是一个比较操作符，而是标记
> [箭头函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 的计算公式。

## 算术运算符

算术运算符将数值(字面量或变量)作为其操作符，并返回一个单一数值。标准算术操作符为加(`+`)，减(`-`)，乘(`*`)，除(`/`)。这些运算符在使用浮点数时，与大多数其他编程语言一样工作(特别注意以零表示的除法产生 `Infinity`)。例如：

```js
1 / 2; // 0.5
1 / 2 === 1.0 / 2.0; // this is true
```

> 代码注释译文　是真的，我说真的

标准算术操作之外( `+`，`-`，`*`，`/` )，JavaScript 提供下表所列算术运算符：

<table class="fullwidth-table">
  <caption>
算术运算符
  </caption>
  <thead>
    <tr>
<th scope="col"> 操作器 </th> <th scope="col"> 描述 </th> <th scope="col"> 示例 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder"> 余号 </a>(<code>% </code>)
      </td>
      <td>
二进制运算符。 返回除法两个操作的整数剩余部分。
      </td>
<td> 12% 5 返回 2。</td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment"> 增额 </a> ( <code> ++ </code> )
      </td>
      <td>
统一运算符。在其操作中添加一个。如果用作前缀运算符(<code>++x </code>)，在添加一个后返回其操作符的值;如果用作后缀运算符(<code> x++ </code>)，在添加一个前返回其操作符的值。
      </td>
      <td>
如果 <code> x </code> 是 3，那么 <code> ++ x </code> 将 <code> x </code> 设置为 4，返回 4，而 <code> x++ </code> 返回 3，并且只有那时，才设置 <code> x </code> 至 4。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Decrement"> 减值 </a>(<code>-</code>)
      </td>
      <td>
统一运算符。减其操作中之一。 回报值与增量运算符类似。
      </td>
      <td>
如果 <code> x </code> 是 3，那么 <code> - x </code> 设置 <code> x </code> 到 2，返回 2，而 <code> x - </code> 返回 3，只有那时，才设置 <code> x </code> 到 2。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_negation"> 无效否定 </a>( <code> - </code>)
      </td>
<td> 统一操作器。返回其操作的否定值。</td> <td> 如果 <code> x </code> 是 3，那么 <code> - x </code> 返回 -3. </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus"> 统一加 </a>( <code> + </code>)。
      </td>
      <td>
统一运算符。如果还没有，则尝试将 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion"> 转换为数字 </a>。
      </td>
      <td>
<p> <code> +"3" </code> 返回 <code> 3 </code>.  </p> <p> <code>+real </code> 返回 <code> 1 </code>. </p>
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Exponentiation"> 运算操作器 </a>(<code> ** </code>)
      </td>
      <td>
计算 <code> 基数 </code> 到 <code> 表示 </code> 功率，即 <code> 碱值 ^ 表示 </code>
      </td>
      <td>
<code> 2 ** 3 </code> 返回 <code> 8 </code>。  <br /> <code> 10 ** -1 </code> 返回 <code> 0.1 </code>。
      </td>
    </tr>
  </tbody>
</table>

## 按位运算符

一个位元运算符将其操作符视为 32 位(零和零)的一组，而不是十进制，十六进制，或八进制数字。例如，小数第九的二进制代表值为 1001。比特运算符在这样的二进制表示式上进行操作，但它们返回标准 JavaScript 数值。

下表总结了 JavaScript 的位元运算符。

 | 运算符 | 用法 | 说明 | 
| -------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 | [Bitwise AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND) | `a & b` | 返回每个位点的一个位点，这两个位点的相应位点都是该位点。 | 
 | [Bitwise OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR) | `a \| b` | 返回每个位位置的零，这两个操作的对应位是零。 | 
 | [Bitwise XOR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR) | `a ^ b` | 返回每个位位位置的零，对应位位是相同的。[返回每个位位位置的零，对应位位是不同的。] | 
 | [Bitwise NOT](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT) | `~ a` | 倒置其操作的位数。 | 
 | [左转](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift) | `a << b` | 移动 `a`  二进制表示 `b` 位数左侧，从右侧以零移动。 | 
 | [Sign-propagating right shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift) | `a >> b` | 将二进制表示式中的 `a` 移动到右侧的 `b` 位，丢弃位移掉。 | 
 | [右零填充的换乘](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift) | `a >>> b` | 将二进制表示式中的 `a` 移动到右侧的 `b` 位，丢弃位移，以零位移到左侧的位。 | 

### 按位逻辑运算符

从概念上讲，位逻辑运算符的工作原理如下：

- 操作符被转换成 32 位整数，并用一系列比特(零和 1)表示。 超过 32 位的数字会被丢弃其最重要的位。  例如，以下的大于 32 位的整数将转换为 32 位的整数：

  ```plain
  Before: 1110 0110 1111 1010 0000 0000 0000 0110 0000 0000 0001
  After:                 1010 0000 0000 0000 0110 0000 0000 0001
  ```

- 首部剧本中的每个位都与第二部剧本中对应的位对齐：第一位到第一位，第二位到第二位等等。
- 运算符被应用到每个位数的对位，结果是构造的位元。

例如，9 个的二进制代表为 1001 个，15 个的二进制代表为 1111.  因此，当将位元运算符应用于这些值时，结果如下：

 | 表达式 | 结果 | 二进制描述 | 
| ---------- | ------ | ------------------------------------------------- |
 | `15 & 9` | `9` | `1111 & 1001 = 1001` | 
 | `15 \| 9` | `15` | `1111 \| 1001 = 1111` | 
 | `15 ^ 9` | `6` | `1111 ^ 1001 = 0110` | 
 | `~15` | `-16` | `~ 0000 0000 … 0000 1111 = 1111 1111 … 1111 0000` | 
 | `~9` | `-10` | `~ 0000 0000 … 0000 1001 = 1111 1111 … 1111 0110` | 

注意所有 32 位位都是使用比特的 NOT 运算符进行反转，而最显著(左-最)位值设置为 1 的值代表负数(2's-complement differentation)。  `~x` 的评价值与 `-x - 1` 的评价值相同。

### 移位运算符

位移运算符要采取两个操作符：第一个是要转换的数量，第二个是指定要转换第一个操作符的位位数位置。 转向运行的方向由使用的运算符控制。

Shift 运算符将其操作符转换为 32 位整数，并返回类型 `Number` 或 `BigInt` 的结果：具体来说，如果左操作符的类型是 `BigInt`，则返回 `BigInt`;否则，返回 `Number`。

班次运营商列表如下：

<table class="fullwidth-table">
  <caption>
位元移运算符
  </caption>
  <thead>
    <tr>
<th scope="col"> 操作器 </th> <th scope="col"> 描述 </th> <th scope="col"> 示例 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift"> 左转 </a> <br /> ( <code> &#x3C;&#x3C; </code> )
      </td>
      <td>
此操作符将第一个操作符将指定的位数移到左边。左侧的多余位数被丢弃。零位从右侧移入。
      </td>
      <td>
<code> 9××3C;××3C;2 </code> 产量 36，因为 1001 向左移动 2 位变为 100100，即 36 位。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift"> 信号宣传右班 </a>( <code> Q</code> )
      </td>
      <td>
此操作符将第一个操作符指定的位数移到右边。向右移去的多余位被丢弃。  最左边的位子从左边移到里面。
      </td>
      <td>
<code> 9>>2 </code> 等值 2，因为 1001 向右移动 2 位成为 10，也就是 2。同样，<code> -9>>2 </code> 3，因为符号被保存。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift"> 右零填充的换乘 </a> ( <code> >>> </code> )
      </td>
      <td>
此操作符将第一个操作符指定的位数移到右边。向右移去的多余位被丢弃。 零位从左侧移入。
      </td>
      <td>
<code> 19>>>2 </code> 输出 4，因为 10011 向右移动 2 位成为 100，也就是 4 位。对于非负数，零填充右移和标注的右移产生相同的结果。
      </td>
    </tr>
  </tbody>
</table>

## 逻辑运算符

逻辑运算符一般使用布尔值(逻辑)值;当使用时，它们返回一个布尔值值。然而，`&&`，`||`，`??` 运算符实际上返回了指定的操作符之一的值，因此如果这些运算符被使用时带有非布尔值值，它们可能返回非布尔值值。因此，它们更适合称为"价值选择运算符"。逻辑运算符如下表所示。

<table class="fullwidth-table">
  <caption>
逻辑运算符
  </caption>
  <thead>
    <tr>
<th scope="col"> 运算符 </th> <th scope="col"> 使用量 </th> <th scope="col"> 说明 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND"> 逻辑 AND </a> ( <code> &#x26;&#x26; </code> )
      </td>
<td> <code> expr1 ××26; ××26; expr2 </code> </td> 等。
      <td>
如果可以转换为 <code> 假 </code>，则返回 <code> expr1 </code>;否则，返回 <code> expr2 </code>.  因此，在使用布尔值值时，<code> Qx26; x26; </code> 如果两个操作都是真实的，则返回 <code> 真 </code>; 否则，返回 <code> 假 </code>。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR"> 逻辑 OR </a> ( <code> || </code> )
      </td>
<td> <code> expr1 + expr2 数据 </code> </td>
      <td>
如果可以转换为 <code> real </code>，则返回 <code> expr1 </code>;否则，返回 <code> expr2 </code>.  因此，在使用布尔值值时，<code> Q</code> 如果操作中任何一个都是真实的，则返回 <code> 真实 </code>; 如果两者都是虚假的，则返回 <code> 假 </code>。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing"> Nullish 结晶运算符 </a>(<code>？</code> )
      </td>
* <td> <code> expr1？* expr2 </code> </td> 时空时间轴：
      <td>
如果既不是 <code> 无效 </code>，也不是 <code> 未定义 </code>，则返回 <code> expr1 </code>;否则，返回 <code> expr2 </code>。
      </td>
    </tr>
    <tr>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT"> 逻辑 NOT </a> (<code>！</code> )
      </td>
<td> <code>！expr </code> </td> 车站列表
      <td>
如果其单行本可以转换为 <code> real </code>，则返回 <code> 假 </code>;否则，返回 <code> real </code>。
      </td>
    </tr>
  </tbody>
</table>

可转换为 `false` 的表达式的例子有：评估为 `null`，`0`，`0n`，`NaN`，空字符串 (`""`)，或 `undefined`。

以下代码显示了 `&&`(逻辑 AND) 运算符的例子。

```js
const a1 = true && true; // t && t returns true
const a2 = true && false; // t && f returns false
const a3 = false && true; // f && t returns false
const a4 = false && 3 === 4; // f && f returns false
const a5 = "Cat" && "Dog"; // t && t returns Dog
const a6 = false && "Cat"; // f && t returns false
const a7 = "Cat" && false; // t && f returns false
```

> 代码注释译文　t QQ t 返回真实 ｜ t QQ f 返回错误 ｜ f QQ 返回为假 ｜ f 返回错误 ｜ t QT 返回狗

以下代码显示了 `||`(逻辑 OR) 运算符的例子。

```js
const o1 = true || true; // t || t returns true
const o2 = false || true; // f || t returns true
const o3 = true || false; // t || f returns true
const o4 = false || 3 === 4; // f || f returns false
const o5 = "Cat" || "Dog"; // t || t returns Cat
const o6 = false || "Cat"; // f || t returns Cat
const o7 = "Cat" || false; // t || f returns Cat
```

> 代码注释译文　t QQ t 返回真实 ｜ f QQ t 返回真实 ｜ t QQ f 返回真实 ｜ f 返回错误 ｜ t QQ T 返回猫 ｜ f QQ 返回猫 ｜ t QQ f 返回猫

以下代码显示了 `??`(nullish conescing) 操作符的例子。

```js
const n1 = null ?? 1; // 1
const n2 = undefined ?? 2; // 2
const n3 = false ?? 3; // false
const n4 = 0 ?? 4; // 0
```

注意 `??` 如何像 `||` 一样工作，但当第一个表达式是"[无效](https://developer.mozilla.org/en-US/docs/Glossary/Nullish)"时，它只返回第二个表达式，即 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) 或 [`undefined`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined).  `??` 是 `||` 更好的替代物，用于设定可能是 `null` 或 `undefined` 的值的默认值，特别是在像 `''` 或 `0` 这样的值是有效的值，而默认值不应适用的情况下。

以下代码显示了 `!`(逻辑 NOT) 运算符的例子。

```js
const n1 = !true; // !t returns false
const n2 = !false; // !f returns true
const n3 = !"Cat"; // !t returns false
```

### 短路求值

由于逻辑表达式被评价为左到右，因此使用以下规则测试其可能的"短路"评价：1。

- `falsy && anything` 是被评价为假值值的短路。
- `truthy || anything` 是被评价为真值值的短路。
- `nonNullish ?? anything` 是被评价为非无核值的短路。

逻辑规则保证这些评价总是正确的。 注意上述表达式中的_任何_部分不进行评估，因此这样做的任何副作用都不会生效。

## BigInt 运算符

大多数可以在数字之间使用的运算符也可以在 [`BigInt`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 值之间使用。

```js
// BigInt addition
const a = 1n + 2n; // 3n
// Division with BigInts round towards zero
const b = 1n / 2n; // 0n
// Bitwise operations with BigInts do not truncate either side
const c = 40000000000000000n >> 2n; // 10000000000000000n
```

> 代码注释译文　添加大内 ｜ 与 BigInts 回合对零的分区 ｜ 用 BigInts 进行位元操作时，双方都不会截断

一个例外是 [未签名的右移 (`>>>` )](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift)，它没有定义 BigInt 值。 这是因为 BigInt 没有固定的宽度，所以技术上它没有"最高的位"。

```js
const d = 8n >>> 2n; // TypeError: BigInts have no unsigned right shift, use >> instead
```

> 代码注释译文　类型错误：BigInts 没有未签名的右移，改用 QQ。

BigInts 和数字是不能互相替代的——在计算中不能混合。

```js example-bad
const a = 1n + 2; // TypeError: Cannot mix BigInt and other types
```

> 代码注释译文　类型错误：无法混合 BigInt 和其他类型

这是因为 BigInt 既不是子集，也不是超集数字。BigInts 在代表大整数时精度高于数字，但不能代表小数，因此两边的隐含转换可能失去精度。使用明确的转换来表示你是否希望操作是数字操作还是大 Int 操作。

```js example-good
const a = Number(1n) + 2; // 3
const b = 1n + BigInt(2); // 3n
```

你可以把 BigInts 和数字比较。

```js
const a = 1n > 2; // false
const b = 3 > 2n; // true
```

## 字符串运算符

除了比较运算符，可以在字符串值上使用外，连结运算符(+)将两个字符串值合并在一起，返回另一个字符串，即两个操作字符串的联合类型。

例如，

```js
console.log("my " + "string"); // console logs the string "my string".
```

> 代码注释译文　控制台日志字符串 "我的字符串"。

短手任务运算符 `+=` 也可以用来将字符串进行调制。

例如，

```js
let myString = "alpha";
myString += "bet"; // evaluates to "alphabet" and assigns this value to myString.
```

> 代码注释译文　将评价值“alphabet”并指定为 myString。

## 条件（三元）运算符

[有条件的运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator) 是唯一一个需要 3 个操作符的 JavaScript 操作符。 运算符可以根据条件拥有两个值中的一个。 语法为：

```js-nolint
condition ? val1 : val2
```

如果 `condition` 是真的，则运算符的值为 `val1`。否则其值为 `val2`.  你可以在任何地方使用标准操作符的有条件操作符。

例如，

```js
const status = age >= 18 ? "adult" : "minor";
```

本语句将 `age` 为十八或以上时的值"adult"指定为变量 `status`.  否则，它会将"次要"的值指定为 `status`。

## 逗号运算符

[逗号运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Comma_operator) (`,`) 评估其两个操作，并返回上一个操作的值。这个运算符主要在一个 `for` 循环内使用，以便每次通过循环更新多个变量。在没有必要的时候，在其他地方使用它被视为不雅的风格。通常可以而且应该使用两个单独的说明。

例如，如果 `a` 是一面有 10 个元素的二维数组，那么以下代码使用逗号操作符同时更新两个变量。 代码打印数组中的对角元素的值：

```js
const x = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const a = [x, x, x, x, x];

for (let i = 0, j = 9; i <= j; i++, j--) {
  //                              ^
  console.log(`a[${i}][${j}]= ${a[i][j]}`);
}
```

## 一元运算符

单行操作(英語：unary operation)是指只有一个操作的操作。

### `delete`

[`delete`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/delete) 运算符删除对象的属性。语法为：

```js
delete object.property;
delete object[propertyKey];
delete objectName[index];
```

其中 `object` 是对象的名称，`property` 是现存的属性，`propertyKey` 是字符串或符号，指代现存的属性。

如果 `delete` 运算符成功，它会从对象中移除属性。 试图在之后访问它将产生 `undefined`。`delete` 运算符如果操作是可能的，则返回 `true`;如果操作是不可能的，则返回 `false`。

```js
delete Math.PI; // returns false (cannot delete non-configurable properties)

const myObj = { h: 4 };
delete myObj.h; // returns true (can delete user-defined properties)
```

> 代码注释译文　返回虚假( 无法删除不可配置的属性 ) ｜ 返回真(可以删除用户定义的属性)

#### 删除数组元素

由于数组只是对象，因此技术上可以从它们中获取 `delete` 元素。然而，这被视为一种不良做法——试图避免这种做法。当删除一个数组属性时，数组长度不受影响，其他元素不重新索引。为了实现这个行为，最好用 `undefined` 值来覆盖元素。要实际操控数组，请使用 [`splice`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) 等各种数组方法。

### `typeof`

[`typeof` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) 返回一个字符串，表示未评价的操作的类型。  `operand` 是字符串，变量，关键词，或类型要返回的对象。 括号是可选的。

假设你定义以下变量：

```js
const myFun = () => 5 + 2;
const shape = "round";
const size = 1;
const foo = ["Apple", "Mango", "Orange"];
const today = new Date();
```

`typeof` 运算符返回这些变量的以下结果：

```js
typeof myFun; // returns "function"
typeof shape; // returns "string"
typeof size; // returns "number"
typeof foo; // returns "object"
typeof today; // returns "object"
typeof doesntExist; // returns "undefined"
```

> 代码注释译文　返回 " 函数 "。 ｜ 返回 " 字符串 "。 ｜ 返回“数字” ｜ 返回对象 ｜ 返回“未定义”

对于关键词 `true` 和 `null`，`typeof` 运算符返回以下结果：

```js
typeof true; // returns "boolean"
typeof null; // returns "object"
```

> 代码注释译文　返回 " 布尔值 "。 ｜ 返回对象

对于数字或字符串，`typeof` 运算符返回以下结果：

```js
typeof 62; // returns "number"
typeof "Hello world"; // returns "string"
```

> 代码注释译文　返回“数字” ｜ 返回 " 字符串 "。

对于属性值，`typeof` 运算符返回属性包含的值的类型：

```js
typeof document.lastModified; // returns "string"
typeof window.length; // returns "number"
typeof Math.LN2; // returns "number"
```

> 代码注释译文　返回 " 字符串 "。 ｜ 返回“数字”

方法和函数的 `typeof` 运算符返回结果如下：

```js
typeof blur; // returns "function"
typeof parseInt; // returns "function"
typeof shape.split; // returns "function"
```

> 代码注释译文　返回 " 函数 "。

对于预定义的对象，`typeof` 运算符返回结果如下：

```js
typeof Date; // returns "function"
typeof Function; // returns "function"
typeof Math; // returns "object"
typeof Option; // returns "function"
typeof String; // returns "function"
```

> 代码注释译文　返回 " 函数 "。 ｜ 返回对象

### `void`

[`void` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/void) 指定一个要评价的表达式，而不返回一个值。`expression` 是用于评价的 JavaScript 表达式。 围绕表达式的括号是可选的，但使用它们来避免优先问题，是很好的风格。

## 关系运算符

一个关系运算符比较其操作，然后根据比较是否真实返回一个布尔值值。

### `in`

[`in` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in) 如果指定的属性在指定的对象中，则返回 `true`。语法为：

```js-nolint
propNameOrNumber in objectName
```

，其中 `propNameOrNumber` 是字符串，数字，或代表属性名称或数组索引的符号表达式，而 `objectName` 是对象的名称。

以下例子显示了 `in` 操作符的一些用途。

```js
// Arrays
const trees = ["redwood", "bay", "cedar", "oak", "maple"];
0 in trees; // returns true
3 in trees; // returns true
6 in trees; // returns false
"bay" in trees; // returns false
// (you must specify the index number, not the value at that index)
"length" in trees; // returns true (length is an Array property)

// built-in objects
"PI" in Math; // returns true
const myString = new String("coral");
"length" in myString; // returns true

// Custom objects
const myCar = { make: "Honda", model: "Accord", year: 1998 };
"make" in myCar; // returns true
"model" in myCar; // returns true
```

> 代码注释译文　返回正则 ｜ 返回不真实 ｜ 返回真(长度为数组属性 ) ｜ 内置对象 ｜ 自定义对象

### `instanceof`

[`instanceof` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof) 如果指定对象为指定的对象类型，则返回 `true`。语法为：

```js-nolint
object instanceof objectType
```

其中 `object` 是测试对象对 `objectType` 的，`objectType` 是代表类型的构造函数，如 `Map` 或 `Array`。

在运行时需要确认一个对象的类型时使用 `instanceof`。例如，在抓取例外时，可以根据所抛出的例外的类型，将例外处理代码分解到不同的例外处理代码。

例如，以下代码使用 `instanceof` 来确定 `obj` 是否为 `Map` 对象。  由于 `obj` 是 `Map` 对象，`if` 块内部的语句执行。

```js
const obj = new Map();
if (obj instanceof Map) {
  // statements to execute
}
```

> 代码注释译文　要执行的语句

## 基本表达式

所有运算符最终都运行在一个或多个基本表达式上。  这些基本表达包括 [识别符](../grammar_and_types/index.md) 和 [字面量](../grammar_and_types/index.md)，但也有一些其他类型。  下文将简要介绍这些内容，并在各自的参考章节中详细叙述其语义。

### `this`

[`this` 关键词](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) 通常在函数内部使用。一般来说，当函数作为方法的附着物附着时，`this` 指的是方法被调用的对象。它的功能类似一个隐藏的参数，它被传递到函数上。`this` 是一种对对象进行评价的表达式，因此可以使用我们引入的所有对象操作。

```js
this["propertyName"];
this.propertyName;
doSomething(this);
```

例如，假设函数的定义如下：

```js
function getFullName() {
  return `${this.firstName} ${this.lastName}`;
}
```

我们现在可以将这个函数附加到一个对象上，它会在调用时使用该对象的属性：

```js
const person1 = {
  firstName: "Chris",
  lastName: "Martin",
};

const person2 = {
  firstName: "Chester",
  lastName: "Bennington",
};

// Attach the same function
person1.getFullName = getFullName;
person2.getFullName = getFullName;

console.log(person1.getFullName()); // "Chris Martin"
console.log(person2.getFullName()); // "Chester Bennington"
```

> 代码注释译文　附加相同的函数选项

### 分组运算符

分组运算符 `( )` 控制表达式中的评价优先级。  例如，可以先推翻乘法和除法，然后加减，以首先评价加法。

```js-nolint
const a = 1;
const b = 2;
const c = 3;

// default precedence
a + b * c; // 7
// evaluated by default like this
a + (b * c); // 7

// now overriding precedence
// addition before multiplication
(a + b) * c; // 9

// which is equivalent to
a * c + b * c; // 9
```

> 代码注释译文　默认优先 ｜ 默认情况下像这样评估 ｜ 现居压倒一切 ｜ 乘法前添加 ｜ 等于“E”

### 属性访问器

[属性访问器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors) 语法在对象上获得属性值，使用点注或括号注。

```js
object.property;
object["property"];
```

[与对象一起工作](../working_with_objects/index.md) 指南更详细地介绍了对象属性。

### 可选链

[选择链式](../../optional-chaining.md) 语法(`?.`)如果定义了对象和非 `null`，则在对象上执行链式操作，否则会短路操作并返回 `undefined`. 这使得你可以在一个可能是 `null` 或 `undefined` 的值上操作，而不会导致 `TypeError`。

```js
maybeObject?.property;
maybeObject?.[property];
maybeFunction?.();
```

### `new`

你可以使用 [`new` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 创建用户定义的对象类型实例，或者创建内置对象类型的实例。使用 `new` 如下：

```js
const objectName = new ObjectType(param1, param2, /* …, */ paramN);
```

### `super`

[`super` 关键词](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super) 用于在对象的父上呼叫函数。 与 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 相比，使用母建构器是有用的。

```js-nolint
super(args); // calls the parent constructor.
super.functionOnParent(args);
```

> 代码注释译文　给父母打电话构造函数。
