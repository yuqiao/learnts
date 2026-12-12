# 数值和字符串

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/numbers_and_strings/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/numbers_and_strings/index.md)

本章介绍 JavaScript 中两个最基本数据类型：数字和字符串。  我们将介绍他们的基本陈述，函数用来与他们合作并进行计算。

## 数值

内 JavaScript 数字，数字在 [双精度 64 位二进制格式 IEEE 754](https://en.wikipedia.org/wiki/Double-precision_floating-point_format) (即数字介于±2  1022 到±2  1023 之间，或约±10  308 到±10  308 之间，数字精度为 53 位)。 整数最高为±2^53−1，可以精确表示。

除了能够代表浮点数，数字类型还有三个符号值：`Infinity`，`-Infinity`，和 `NaN`(不是数字)。

与 JavaScript 中其他基本类型的上下文，另见 [JavaScript 数据类型和结构](../data_structures/index.md)。

你可以使用字面量数字中的 4 个类型：小数，二进制，八进制，和十六进制。

### 十进制数字

```js-nolint
1234567890
42
```

十进制字面量可以先以零(`0`)开头，然后是另一个小数位数，但如果领先 `0` 之后的所有数字都小于 8，则数字被解释为八进制数字。这被认为是遗留的语法，数字字面量前缀为 `0`，无论是解释为八进制还是十进制，都会导致 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode#legacy_octal_literals) 的语法错误——所以使用 `0o` 前缀代替。

```js-nolint example-bad
0888 // 888 parsed as decimal
0777 // parsed as octal, 511 in decimal
```

> 代码注释译文　解为八进制，小数为 511

### 二进制数字

二进制数字语法使用前置零，后置小写或大写拉丁字母"B"(`0b` 或 `0B` )。  如果 `0b` 后的位数不是 0 或 1，则抛出以下 `SyntaxError`："0b 后的二进制位数缺失"。

```js-nolint
0b10000000000000000000000000000000 // 2147483648
0b01111111100000000000000000000000 // 2139095040
0B00000000011111111111111111111111 // 8388607
```

### 八进制数字

八进制数字的标准语法是用 `0o` 来前缀。  例如：

```js-nolint
0O755 // 493
0o644 // 420
```

八元数字也有遗留的语法——通过前缀八元数字为零：`0644 === 420` 和 `"\045" === "%"`.  如果 `0` 之后的位数在 0 至 7 之间，则数字将被解释为小数。

```js
const n = 0755; // 493
const m = 0644; // 420
```

[严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 禁止这种八进制语法。

### 十六进制

十六进制数语法使用前置的零，后置小写或大写拉丁字母"X"(`0x` 或 `0X` )。  如果 0x 后的位数在范围(0123456789ABCDEF)之外，则抛出以下 `SyntaxError`："识别器在数字字面量后立即开始"。

```js-nolint
0xFFFFFFFFFFFFF // 4503599627370495
0xabcdef123456  // 188900967593046
0XA             // 10
```

### 指数形式

```js-nolint
0e-5   // 0
0e+5   // 0
5e1    // 50
175e-2 // 1.75
1e3    // 1000
1e-3   // 0.001
1E3    // 1000
```

### 数值分隔符

对于上面显示的所有字面量语法，可以在数字之间插入一个下划线(`_`)，以提高可读性。

```js-nolint
1_000_000_000_000
1_050.95
0b1010_0001_1000_0101
0o2_2_5_6
0xA0_B0_C0
1_000_000_000_000_000_000_000n
```

关于字面量号的更多详情，请参见 [语法语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#numeric_literals) 参考文献。

## Number 对象

内置的 `Number` 对象对数值常数有属性，如最大值，非数字，和无限。  你不能更改这些属性的值，你使用如下：

```js
const biggestNum = Number.MAX_VALUE;
const smallestNum = Number.MIN_VALUE;
const infiniteNum = Number.POSITIVE_INFINITY;
const negInfiniteNum = Number.NEGATIVE_INFINITY;
const notANum = Number.NaN;
```

你总是指上面所显示的预定义的 `Number` 对象的属性，而不是你自己创建的 `Number` 对象的属性。

下表汇总了 `Number` 对象的属性。

 | 属性 | 说明 | 
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
 | `Number.MAX_VALUE` | 最大正代表数字 (`1.7976931348623157e+308` ) | 
 | `Number.MIN_VALUE` | 最小正可代表数字 (`5e-324`) | 
 | `Number.NaN` | 特殊“ 不为数字” 值 | 
 | `Number.NEGATIVE_INFINITY` | 特殊负无限值; 溢出时返回 | 
 | `Number.POSITIVE_INFINITY` | 特殊正无限值; 溢出时返回 | 
 | `Number.EPSILON` | `1` 与比 `1` 大到最小值之间的差额，可以作为 `Number`(`2.220446049250313e-16`)表示。 | 
 | `Number.MIN_SAFE_INTEGER` | JavaScript 中的最低安全整数(−2^53+1，或 `−9007199254740991`) | 
 | `Number.MAX_SAFE_INTEGER` | JavaScript 中的最大安全整数(+2^53−1，或 `+9007199254740991`) | 

 | 方法 | 说明 | 
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
 | `Number.parseFloat()` | 解析一个字符串实参，并返回一个浮点数。与全球 `parseFloat()` 函数相同。 | 
 | `Number.parseInt()` | 解析一个字符串实参，并返回指定的弧度或基数的整数。与全球 `parseInt()` 函数相同。 | 
 | `Number.isFinite()` | 确定传递的值是否为有限数字。 | 
 | `Number.isInteger()` | 确定传递值是否为整数。 | 
 | `Number.isNaN()` | 确定传递值是否为 `NaN`。更强壮的版本原版全球 `isNaN()`。 | 
 | `Number.isSafeInteger()` | 确定所提供的值是否是一个数字，即 _security c 整数_。 | 

`Number` 原型提供方法，用于从 `Number` 对象中以不同格式检索信息。  下表汇总了 `Number.prototype` 中的方法。

 | 方法 | 说明 | 
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
 | `Number/toExponential` | 返回一个字符串，表示指数表示的数字。 | 
 | `Number/toFixed` | 返回一个字符串，表示固定点标记中的数字。 | 
 | `Number/toPrecision` | 返回一个字符串，表示数字在固定点标记中指定精确度。 | 

## Math 对象

内置的 `Math` 对象有属性和方法，用于数学常数和函数。  例如，`Math` 对象的 `PI` 属性具有 pi(3.141...)的值，你将在应用程序中作为使用

```js
Math.PI;
```

同样，标准数学函数是 `Math` 的方法。 其中包括三角、对数、指数等函数。例如，如果想要使用三角函数正弦，你会写

```js
Math.sin(1.56);
```

注意 `Math` 的所有三角方法在弧度中都取实参。

下表汇总了 `Math` 对象的方法。

<table class="standard-table">
  <caption>
<code> 的方法数学 </code>
  </caption>
  <thead>
    <tr>
<th scope="col"> 方法 </th> <th scope="col"> 说明 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
<td> `Math.abs` </td> <td> 绝对值 </td>
    </tr>
    <tr>
      <td>
`Math.sin`，`Math.cos`，`Math.tan`
      </td>
<td> 标准三角函数;以弧度为实参。 </td>
    </tr>
    <tr>
      <td>
`Math.asin`，`Math.acos`，`Math.atan`，`Math.atan2`
      </td>
<td> 反三角函数; 弧度值返回。</td>
    </tr>
    <tr>
      <td>
`Math.sinh`，`Math.cosh`，`Math.tanh`
      </td>
<td> 双曲函数; 双曲角度的实参。 </td>
    </tr>
    <tr>
      <td>
`Math.asinh`，`Math.acosh`，`Math.atanh`
      </td>
<td> 反双曲函数; 返回双曲角度值。 </td>
    </tr>
    <tr>
      <td>
        <p>
`Math.pow`，`Math.exp`，`Math.expm1`，`Math.log`，`Math.log10`，`Math.log1p`，`Math.log2`
        </p>
      </td>
<td> 标注和对数函数。 </td>
    </tr>
    <tr>
      <td>
`Math.floor`，`Math.ceil`
      </td>
      <td>
返回小于或等于实参的最大/最小整数。
      </td>
    </tr>
    <tr>
      <td>
`Math.min`，`Math.max`
      </td>
      <td>
返回逗号分离数字列表中最小或最大值(分别)为实参。
      </td>
    </tr>
    <tr>
<td> `Math.random` </td> <td> 返回 0 到 1 之间的随机数字。 </td>
    </tr>
    <tr>
      <td>
`Math.round`，`Math.fround`，`Math.trunc`，
      </td>
<td> 圆形和截流函数。 </td>
    </tr>
    <tr>
      <td>
`Math.sqrt`，`Math.cbrt`，`Math.hypot`
      </td>
      <td>
方根，立方根，方根总和实参的方根。
      </td>
    </tr>
    <tr>
<td> `Math.sign` </td>
      <td>
数字的标志，表示数字是正数，负数还是零数。
      </td>
    </tr>
    <tr>
      <td>
`Math.clz32`，<br /> `Math.imul`
      </td>
      <td>
32 位二进制表示中领先的零位数。<br /> 两种实参的 C 类 32 位乘法的结果。
      </td>
    </tr>
  </tbody>
</table>

与其他许多对象不同，你从不创建自己的 `Math` 对象。  你总是使用内置的 `Math` 对象。

## BigInt

数字值的一个缺点是它们只有 64 位。在实践中，由于使用 IEEE 754 编码，它们不能精确地代表任何大于 [`Number.MAX_SAFE_INTEGER`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)(即 2 <sup> 53 </sup> - 1)的整数。为了满足编码二进制数据的需求，并与提供 `i64`(64 位整数)和 `i128`(128 位整数)等宽整数的其他语言进行互操作，JavaScript 还提供了另一个数据类型来表示_任意大整数_：[`BigInt`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)。

BigInt 可以定义为 `n` 后缀的整数字面量：

```js
const b1 = 123n;
// Can be arbitrarily large.
const b2 = -1234567890987654321n;
```

> 代码注释译文　可能是一个任意的庞大。

BigInts 也可以使用 [`BigInt`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt) 构造函数来从数字值或字符串值中构建。

```js
const b1 = BigInt(123);
// Using a string prevents loss of precision, since long number
// literals don't represent what they seem like.
const b2 = BigInt("-1234567890987654321");
```

> 代码注释译文　使用字符串防止精度丧失，因为长号 ｜ 字面量并不代表他们看起来的样子。

从概念上来说，一个大 INt 只是任意的长序位，它编码了一个整数。 可以在不丧失精度或过度/下流的情况下安全地进行任何算术操作。

```js
const integer = 12 ** 34; // 4.9222352429520264e+36; only has limited precision
const bigint = 12n ** 34n; // 4922235242952026704037113243122008064n
```

与数字相比，BigInt 值在代表大_integers_时产生更高的精度;然而，它们不能代表_浮点数_。  例如，除法将圆形为零：

```js
const bigintDiv = 5n / 2n; // 2n, because there's no 2.5 in BigInt
```

`Math` 函数不能用于 BigInt 值上;它们只与数字配合。

BigInt 和数字之间的选择取决于你的使用大小写和输入范围。 数字的精度应该能够满足大部分已经完成的日常任务，而 BigInts 最适合处理二进制数据。

更多信息，请查看 [表达式和运算符](../expressions_and_operators/index.md) 区中 BigInt 值，或 [BigInt 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 中你所能做的。

## 字符串

JavaScript 的 [字符串](https://developer.mozilla.org/en-US/docs/Glossary/String) 类型用于表示文字数据。它是一组 16 位无符号整数(UTF - 16 个代码单位)的"元素"。字符串中的每个元素在字符串中占据一个位置。第一个元素位于指数 0，下一个元素位于指数 1，等等。字符串的长度是其中元素的数量。你可以使用字符串字面量或字符串对象创建字符串。

### 字符串字面量

你可以使用单引号或双引号在源代码中声明字符串：

```js-nolint
'foo'
"bar"
```

在字符串字面量内，大多数字符都可以按字面输入。 唯一的例外是反斜拉(`\`，它开始一个逃逸序列)，引号字符用于附加字符串，它终止了字符串，以及新线字符，如果不前加反斜拉，则属于语法错误。

更高级的字符串可以使用逃生序列创建：

#### 十六进制转义序列

\x 之后的编号被解释为 [十六进制](https://en.wikipedia.org/wiki/Hexadecimal) 数字。

```js-nolint
"\xA9" // "©"
```

#### Unicode 转义序列

Unicode 逃生序列需要在 `\u` 之后至少四个十六进制位数。

```js-nolint
"\u00A9" // "©"
```

#### Unicode 码位转义

随着 Unicode 代码点的逃逸，任何字符都可以使用十六进制数字来逃避，这样就可以使用 Unicode 代码点到 `0x10FFFF`.  随着四位数的 Unicode 逃生，往往需要将代词半身分别写出来，以达到同样的结果。

另见 `String.fromCodePoint()` 或 `String.prototype.codePointAt()`。

```js-nolint
"\u{2F804}"

// the same with simple Unicode escapes
"\uD87E\uDC04"
```

> 代码注释译文　简单的 Unicode 逃逸方式相同

## String 对象

你可以直接用字符串值调用方法：

```js
console.log("hello".toUpperCase()); // HELLO
```

`String` 值的方法如下：

- 查询：在特定的字符串索引中获取字符或字符代码。  方法包括 `String/at`，`String/charAt`，`String/charCodeAt`，和 `String/codePointAt`。
- 搜索：获取符合图案的子串的信息，或者如果存在特定的子串，则进行测试。  方法包括 `String/indexOf`，`String/lastIndexOf`，`String/startsWith`，`String/endsWith`，`String/includes`，`String/match`，`String/matchAll`，以及 `String/search`。
- 组成：将字符串结合为更长的字符串。  方法包括 `String/padStart`，`String/padEnd`，`String/concat`，和 `String/repeat`。
- 分解：将一个字符串分解为较小的字符串。  方法包括 `String/split`，`String/slice`，`String/substring`，`String/substr`，`String/trim`，`String/trimStart`，和 `String/trimEnd`。
- 转换：根据当前字符串的内容返回一个新的字符串。  方法包括 `String/toLowerCase`，`String/toUpperCase`，`String/toLocaleLowerCase`，`String/toLocaleUpperCase`，`String/normalize`，和 `String/toWellFormed`。

在与字符串合作时，还有另外两个对象为字符串的操纵提供了重要的功能：`RegExp` 和 `Intl`. 分别在 [常规表达式](../regular_expressions/index.md) 和 [国际化](../../../mdn/internationalization.md) 中引入了这些技术。

## 模板字面量

[模板字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) 是字符串字面量允许嵌入式表达式。  你可以使用多线字符串和字符串插值特性。

模板字面量由背书([重音重音](https://en.wikipedia.org/wiki/Grave_accent))字符(`` ` ``)而不是双引号或单引号所封。 模板字面量可以包含占位符。  这些符号用美元符号和卷曲支架(`${expression}`)表示。

### 多行文本

源代码中插入的任何新行字符都是模板字面量的一部分。 使用普通字符串，你需要使用以下语法才能获得多行字符串：

```js
console.log(
  "string text line 1\n\
string text line 2",
);
// "string text line 1
// string text line 2"
```

> 代码注释译文　字符串文本行 2"

要获得多行字符串的相同效果，你现在可以写：

```js
console.log(`string text line 1
string text line 2`);
// "string text line 1
// string text line 2"
```

> 代码注释译文　字符串文本行 2"

### 嵌入表达式

为了将表达式嵌入到普通的字符串中，你会使用以下语法：

```js
const five = 5;
const ten = 10;
console.log(
  "Fifteen is " + (five + ten) + " and not " + (2 * five + ten) + ".",
);
// "Fifteen is 15 and not 20."
```

有了字面量模板，你就可以使用合成糖来替代这种更易读的糖：

```js
const five = 5;
const ten = 10;
console.log(`Fifteen is ${five + ten} and not ${2 * five + ten}.`);
// "Fifteen is 15 and not 20."
```

更多信息，请参见 [JavaScript 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) 中的 [模板字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) 左右。
