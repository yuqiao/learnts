# JavaScript 数据类型和数据结构

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/data_structures/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/data_structures/index.md)

编程语言都具有内置的数据结构，但这些结构往往因语言的不同而不同。  本條目试图列出 JavaScript 中可用的内置数据结构以及它们拥有的属性。  这些可以用来构建其他数据结构。

[语言概览](../language_overview/index.md) 提供了类似普通数据类型的汇总，但与其他语言的比较更多。

## 动态类型和弱类型

JavaScript 是带有 [动态类型](https://en.wikipedia.org/wiki/Type_system#DYNAMIC) 的 [动态](https://en.wikipedia.org/wiki/Dynamic_programming_language) 语言。  JavaScript 中的变量与任何特定的值类型没有直接关联，任何变量都可以被指定(并重新指定)所有类型的值：

```js
let foo = 42; // foo is now a number
foo = "bar"; // foo is now a string
foo = true; // foo is now a boolean
```

> 代码注释译文　`foo` 现在是数字 ｜ `foo` 现在是字符串 ｜ `foo` 现在是布尔值

JavaScript 也是 [输入弱](https://en.wikipedia.org/wiki/Strong_and_weak_typing) 语言，这意味着当操作涉及不匹配的类型时，它允许隐含的类型转换，而不是扔类型错误。

```js
const foo = 42; // foo is a number
const result = foo + "1"; // JavaScript coerces foo to a string, so it can be concatenated with the other operand
console.log(result); // 421
```

> 代码注释译文　福是数字 ｜ JavaScript 强迫 foo 用于字符串，这样它就可以与其它操作配合

隐性强制非常方便，但当转换发生时，在不期望的情况下，或者在预期发生于其他方向时(例如字符串改为数字而不是数字改为字符串)，可以产生微妙的 bug。用于 [符号](#symbol-类型) 和 [大写](#bigint-类型)，JavaScript 故意拒绝某些隐含类型转换。

## 原始值

除 [对象](#object) 外，所有类型定义直接代表语言最低水平的 [不可变](https://developer.mozilla.org/en-US/docs/Glossary/Immutable) 值。  我们把这些类型的值称为 _ 原始值_。

除 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) 外，所有基本类型都可以由 [`typeof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) 运算符进行测试。  `typeof null` 返回 `"object"`，所以必须使用 `=== null` 来测试 `null`。

所有原始类型，除了 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) 和 [`undefined`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined) 之外，都有相应的对象包装类型，这些类型为与原始值合作提供了有用的方法。例如，[`Number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) 对象提供方法类似 [`toExponential()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toExponential)。当属性在基本类型值上访问时，JavaScript 会自动将值包入相应的包装对象，而将属性在对象上访问。然而，访问 `null` 或 `undefined` 上的属性会丢弃 `TypeError` 例外，这就需要引入 [选择链式](../../optional-chaining.md) 运算符。

 | 类型 | `typeof` 返回值 | 对象包装器 | 
| ---------------------------- | --------------------- | --------------------- |
 | [零数](#number-类型) | `"object"` | N/A | 
 | [未定义](#undefined-类型) | `"undefined"` | N/A | 
 | [布尔值](#boolean-类型) | `"boolean"` | `Boolean` | 
 | [数字](#number-类型) | `"number"` | `Number` | 
 | [大点](#bigint-类型) | `"bigint"` | `BigInt` | 
 | [字符串](#string-类型) | `"string"` | `String` | 
 | [符号](#symbol-类型) | `"symbol"` | `Symbol` | 

对象包装类的参考页中包含更多关于每个类型可用的方法和属性的信息，以及基本类型本身的语义的详细说明。

### Null 类型

Null 类型的居住价值完全只有一个：[`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)。

### Undefined 类型

未定义的类型所居住着的值完全只有一个：[`undefined`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)。

`undefined` 在概念上表示没有_值_，而 `null` 则表示没有_object_(这也可能成为 [`typeof null === "object"`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#typeof_null) 的借口)。  当某物没有值时，语言通常默认为 `undefined`：

- 一个无值的 [`return`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return) 语句 (`return;`) 默认返回 `undefined`。
- 访问一个不存在的 [对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object) 属性(`obj.iDontExist`)返回 `undefined`。
- 变量声明不初始化(`let x;`)，含蓄地初始化变量到 `undefined`。
- 许多方法，如 `Array.prototype.find()` 和 `Map.prototype.get()`，在没有元素时返回 `undefined`。

`null` 在核心语言中被使用的次数少得多。 最重要的地方是 [原型链](../inheritance_and_the_prototype_chain/index.md) 的结束——后来，与原型机相互作用的方法，如 `Object.getPrototypeOf()`，`Object.create()` 等，接受或返回 `null` 而不是 `undefined`。

`null` 是 [关键词](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#keywords)，但 `undefined` 是普通的 [标识符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers)，恰好是全球的属性。 在实践中，差别不大，因为 `undefined` 不应该重新定义或阴影化。

### Boolean 类型

`Boolean` 类型代表一个逻辑实体，它居住着两个值：`true` 和 `false`。

布尔值值通常用于有条件的操作，包括 [三角运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)，[`if...else`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)，[`while`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while) 等。

### Number 类型

`Number` 类型是 [双精度 64 位二进制格式 IEEE 754 值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_encoding) 的车型。它能够存储 2 <sup> - 1074 </sup>(`Number.MIN_VALUE`)和 2 <sup> 1023 </sup> ×(2 - 2 <sup> - 52 </sup>)(`Number.MAX_VALUE`)之间的正浮点数以及同级的负浮点数，但只能安全存储范围为-(2 <sup> 53 </sup> - 1)(`Number.MIN_SAFE_INTEGER`)至 2 <sup> 53 </sup> − 1 (`Number.MAX_SAFE_INTEGER`)的整数。在这个范围之外，JavaScript 已经无法安全地代表整数;它们将取而代之的是双精度浮点近似。你可以检查数字是否在使用 `Number.isSafeInteger()` 的安全整数范围内。

可代表范围以外的值会自动转换：

- 大于 `Number.MAX_VALUE` 的正值转换为 `Infinity`。
- 大于 `Number.MIN_VALUE` 的正值转换为 `0`。
- 负值小于 - `Number.MAX_VALUE` 的转换为 `-Infinity`。
- 大于 - `Number.MIN_VALUE` 的负值转换为 `-0`。

`Infinity` 和 `-Infinity` 的行为与数学无限相似，但有一些微小的差异;详情见 `Number.POSITIVE_INFINITY` 和 `Number.NEGATIVE_INFINITY`。

数字类型只有一个值，有多个表示：`0` 既代表 `-0`，也代表 `+0`(其中 `0` 是 `+0` 的别名)。 在实践中，不同的表述几乎没有区别;例如，`+0 === -0` 是 `true`.  然而，你可以在除以 0 时注意到这一点：

```js
console.log(42 / +0); // Infinity
console.log(42 / -0); // -Infinity
```

`NaN`("**N**ot **a**N**umber")是算术操作的结果不能以数字表示时通常遇到的一种特殊的数字值。  它也是 JavaScript 中唯一一个不等于自身值的值。

虽然数字在概念上是"数学值"，并且总是含蓄地被浮动点编码，但 JavaScript 提供了 [位元运算符](../expressions_and_operators/index.md).  在应用位元运算符时，数字首先转换为 32 位整数。

> [！NOTE ]
> 虽然位元运算符_可以_在使用 [位掩码](https://en.wikipedia.org/wiki/Mask_%28computing%29) 的单个数字内用于表示数个布尔值值，但通常认为这是一个不良的做法。JavaScript 提供了其他手段来表示布尔值的一组(如布尔值的数组，或一个带有布尔值值的对象被指定给命名为属性)。位面罩也往往使代码更难读取，理解和维护。

可能有必要在非常受限制的环境中使用这种技术，例如在试图应对本地存储的局限性时，或在极端情况下(例如网络上每点数时)使用这种技术。只有在为优化尺寸而可采取的最后措施时，才应考虑采用这一技术。

### BigInt 类型

`BigInt` 类型是 JavaScript 中的一种数值基本类型，可以代表任意量级的整数。 有了 BigInts，可以安全存储并在大整数上操作，甚至超过数字的安全整数限制(`Number.MAX_SAFE_INTEGER`)。

一个大 INt 是通过将 `n` 附加到整数的结尾或者通过调用 [`BigInt()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt) 函数来创建的。

这个例子说明 `Number.MAX_SAFE_INTEGER` 的递增返回预期成果的方面：

```js
// BigInt
const x = BigInt(Number.MAX_SAFE_INTEGER); // 9007199254740991n
x + 1n === x + 2n; // false because 9007199254740992n and 9007199254740993n are unequal

// Number
Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2; // true because both are 9007199254740992
```

> 代码注释译文　虚假的，因为 9007199254740992n 和 9007199254740993n 是不平等的 ｜ 是真的因为两者都是 9007199254740992

你可以使用大多数运算符与 BigInts 合作，包括 `+`，`*`，`-`，`**`，和 `%`——唯一被禁止的就是 [`>>>`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unsigned_right_shift). BigInt 不是 [绝对平等](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality) 到一个数学值相同的数字，而是 [松动](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality) 的。

比奇因特数值并不总是比数字更精确，也总是更精确，因为比奇因特斯不能代表分数，而是可以更准确地代表大整数。类型两个都无法相互取代。如果将 BigInt 值与算术表达式中的正数混合，或者它们彼此是 [暗中转换](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion)，则将丢出 `TypeError`。

### String 类型

`String` 类型代表文字数据，被编码为 16 位无符号整数代表 [UTF - 16 个代码单元](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters) 的序列。字符串中的每个元素在字符串中占据一个位置。第一个元素位于索引 `0`，下一个元素位于索引 `1`，等等。字符串的 [长度](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length) 是其中 UTF-16 代码单位的编号，可能与 Unicode 字符的实际数字不符;详见 [`String`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters) 参考页。

JavaScript 字符串是不可改变的。这意味着一旦字符串被创建，就无法修改它。  字符串方法根据当前字符串的内容创建新的字符串——例如：

- 使用 [`substring()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/substring) 的原画的子串。
- 使用调试操作符(`+`)或 [`concat()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/concat) 的调试两个字符串。

#### 注意代码中的“字符串类型”！

它可能诱导使用字符串来代表复杂的数据。 这样做会带来短期利益：

- 结合性构建复合型字符串很容易。
- 字符串很容易调试(你看到的打印总是字符串中的)。
- 字符串是很多 APIs([输入字段](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement)，[本地存储](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) 值，[`fetch()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) 响应使用 `Response.text()` 等)的共分母，它可能诱导人们只与字符串合作。

与公约相比，可以在字符串中代表任何数据结构。这并不能使它成为一个好主意。例如，如果有一个分隔符，就可以仿照一个列表(而 JavaScript 数组则更合适)。不幸的是，当分离符用于"列表"元素之一时，那么该列表就被打破。可以选择一个逃脱角色等。所有这些都需要公约，并造成不必要的维持负担。

使用字符串来获取文本数据。当表示复杂数据时，_parse_ 字符串，并使用适当的抽象。

### Symbol 类型

`Symbol` 是**唯一**和**不可变 **基本类型值，可作为对象属性的密钥(见下文)。 在一些编程语言中，符号称为"原子"。 符号的目的在于创建独特的属性键，保证不与其他代码的键冲突。

## Object

在计算机科学中，一个对象是内存中可能被 [标识符](https://developer.mozilla.org/en-US/docs/Glossary/Identifier) 引用的值。  在 JavaScript 中，对象是唯一的 [可变](https://developer.mozilla.org/en-US/docs/Glossary/Mutable) 值。  [函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions) 事实上也是具有额外能力可调用(_callable_)的对象。

### 属性

在 JavaScript 中，可以将对象视为属性的集合。有了 [对象字面量语法](../grammar_and_types/index.md)，一个有限的属性集被初始化;然后属性可以被添加和去除。对象属性相当于键值对。属性键是 [字符串](#string-类型) 或 [符号](#symbol-类型)。当其他类型(如数字)用于索引对象时，数值被隐含地转换为字符串。属性值可以是任意类型的值，包括其它对象，它可以建立复杂的数据结构。

对象属性有 2 个类型：[_data_属性数据](#数据属性) 和 [_存取器_ 属性类型](#访问器属性).  每个属性都有相应的 _ 属性_。  每个属性都由 JavaScript 引擎内部访问，但可以通过 `Object.defineProperty()` 设置，也可以通过 `Object.getOwnPropertyDescriptor()` 读取。  你可以在 `Object.defineProperty()` 页上阅读更多关于各种细微差别的更多信息。

#### 数据属性

数据属性将一个密钥与一个值关联起来。 其可以通过以下属性来描述：

- `value`
- ：属性访问获取的值。可以是任何 JavaScript 值。
- `writable`
- ：布尔值值，表示属性是否可以随任务而更改。
- `enumerable`
- ：一个布尔值值，表示属性是否可以用 [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 环来列举。 也参见 [属性的可计性和所有权](../enumerability_and_ownership_of_properties/index.md)，关于可爆性如何与其他函数和语法相互作用。
- `configurable`
- ：一个布尔值值表示属性是否可以删除，可以更改为访问器属性，并且可以更改其属性。

#### 访问器属性

配属一个密钥，其中两个接入器函数(`get` 和 `set`)中有一个可以检索或存储一个值。

> [！NOTE ]
> 承认其为接入器_财产_——而非接入器_方法_。  我们可以通过使用函数作为值来给出 JavaScript 对象类——类似存取器——但这并不能使对象成为类。

访问器属性具有以下属性：

- `get`
- ：一个函数调用一个空的实参列表，以在每次获得该值时获取属性值。另见 [获取器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get)。可能是 `undefined` 号
- `set`
- ：使用含有指定值的实参调用的一个函数。每当试图更改指定的属性时都会执行。另见 [设置](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set)。可能是 `undefined` 号
- `enumerable`
- ：一个布尔值值，表示属性是否可以用 [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 环来列举。 也参见 [属性的可计性和所有权](../enumerability_and_ownership_of_properties/index.md)，关于可爆性如何与其他函数和语法相互作用。
- `configurable`
- ：一个布尔值值表示属性是否可以删除，可以更改为数据属性，并且可以改变其属性。

一个对象的 [原型](../inheritance_and_the_prototype_chain/index.md) 指向另一个对象或 `null`——它概念上是该对象的隐藏属性，通常代表为 `[[Prototype]]`. 天体的 `[[Prototype]]` 中的属性也可以在天体本身上访问。

对象是临时的密钥值对，因此常被用作地图。  然而，可能存在人机学，安全学，和性能问题。 使用 `Map` 来存储任意数据。[`Map` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map#objects_vs._maps) 包含更详细地讨论平面对象与地图之间的利弊，用于存储密钥值关联。

### Date

JavaScript 提供了代表日期的两套 APIs：遗产 `Date` 对象和现代 `Temporal` 对象。  `Date` 有许多不可取的设计选择，如果可能的话，应该在新代码中避免。

### 索引类集合：数组和类型化数组

[数组](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) 是正则对象，其整数键的属性与 `length` 属性之间有特殊的关系。

此外，数组继承了 `Array.prototype`，它提供了少数方便的方法来操纵数组。  例如，[`indexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) 在数组和 [`push()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) 附件中搜索一个值，将一个元素附加到数组中。  数组因此成为代表所订购名单的完美人选。

[已打入数组的](../typed_arrays/index.md) 呈现了一个数组 - 类似对一个基础二进制数据缓冲器的视图，并提供了许多与数组对等器具有相似语义的方法。 "Typed 数组"是用于一系列数据结构的伞形术语，包括 `Int8Array`，`Float32Array` 等。请检查 access-date=中的日期值 (帮助) [键入数组](../typed_arrays/index.md) 页了解更多信息。型号的数组常与 `ArrayBuffer` 和 `DataView` 同时使用。

### 带键的集合：Map、Set、WeakMap、WeakSet

这些数据结构将对象引用作为密钥。  `Set` 和 `WeakSet` 代表着一个独特的值集合，而 `Map` 和 `WeakMap` 则代表着一个键值关联集合。

你可以自己执行 `Map` s 和 `Set` s。然而，由于对象无法比较(例如 `<`"小于"的意义上)，引擎也无法暴露其散列函数对对象的处理，因此查询性能必然是线性的。原生执行它们(包括 `WeakMap` s)可以有约对数到恒定时间的仰视性能。

通常情况下，为了将数据绑定在一个 DOM 节点上，人们可以直接将属性设定在对象上，或者使用 `data-*` 属性。  这有一个缺点，即数据可以提供给在同一上下文中运行的任何脚本。  `Map` s 和 `WeakMap` s 使得数据很容易_私下绑定到一个对象上。

`WeakMap` 和 `WeakSet` 只允许垃圾可收集值作为密钥，这些密钥要么是对象，要么是 [未登记的编号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry)，即使这些密钥留在收藏中，也可能被收集。 专用于 [内存使用优化](../memory_management/index.md)。

### 结构化数据：JSON

JSON(**J**ava**S**脚本**O**弹出**N**otation)是一种轻量级数据交换格式，来源于 JavaScript，但被许多编程语言使用。  JSON 构建了通用数据结构，可以在不同的环境之间，甚至跨语言之间传输。 详见 `JSON`。

### 标准库中的更多对象

JavaScript 有一个内置对象的标准库。 读 [参考文献](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects) 以了解更多关于内置对象的更多信息。

## 强制类型转换

如上所述，JavaScript 是 [输入弱](#动态类型和弱类型) 语言。  这意味着你可以经常使用一个类型的值，其中另一个类型是期望的，语言会将其转换为你正确的类型。  为此，JavaScript 定义了少数强制规则。

### 原始值强制转换

[基本类型胁迫](https://tc39.es/ecma262/multipage/abstract-operations.html#sec-toprimitive) 过程用于一个基本类型值的预期，但对于实际类型应该是什么没有强烈的偏好。  这通常是当 [字符串](#string-类型)，[编号](#number-类型)，或 [大点](#bigint-类型) 是同等可接受时。  例如：

- [`Date()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date) 构造函数，当它收到一个实参，而不是 `Date` 实例——字符串代表日期字符串，而数字代表时间戳。
- [`+`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition) 操作符——如果一个操作符是字符串，则进行字符串的调和;否则，进行数字加成。
- [`==`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality) 操作符——如果一个操作符是基本类型而另一个是对象，则对象被转换成基本类型值，没有首选的类型。

如果值已经是基本类型，此操作不会进行任何转换。对象通过将它的 [`[Symbol.toPrimitive]() `](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive) (with `"默认"称为 ` as hint), ` valueOf() `, and ` toString() ` methods, in that order. Note that primitive conversion calls ` valueOf() ` before ` toString()'，而这种变化与 [数字强迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion) 的行为相似，但与 [字符串胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#string_coercion) 不同。

`[Symbol.toPrimitive]()` 方法如果存在，必须返回一个基本类型——返回一个对象会生成一个 `TypeError`.  对于 `valueOf()` 和 `toString()`，如果一个返回对象，则忽略返回值，而使用另一个返回值;如果两者均不存在，或者两个返回一个基本类型，则抛出一个 `TypeError`。例如，以下代码：

```js
console.log({} + []); // "[object Object]"
```

`{}` 和 `[]` 都没有 `[Symbol.toPrimitive]()` 方法。两者 `{}` 和 `[]` 继承 `valueOf()` 发件人 `Object.prototype.valueOf`，该对象返回对象本身。由于返回值是一个对象，所以被忽略。因此，`toString()` 被称作"代码"。[`{}.toString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString) 返回 `"[object Object]"`，而[`[].toString()`] (/en-US/docs/Web/JavaScript/Reference/Global_Objects/数组/toString]返回 `""`，结果就是它们的交配：`"[object Object]"`。

`[Symbol.toPrimitive]()` 方法在进行转换到任意基本类型时总是优先。基本类型转换一般表现为数字转换，因为 `valueOf()` 被优先使用;然而，自定义 `[Symbol.toPrimitive]()` 方法的对象可以选择返回任意一个基本类型。`Date` 和 `Symbol` 对象是唯一一个内置对象，可以覆盖 `[Symbol.toPrimitive]()` 方法。[`Date.prototype[Symbol.toPrimitive]() `](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Symbol.toPrimitive) treats the `"默认"` hint as if it's `"字符串"`, while [` 符号。 prototype [Symbol.toPrimitive]() `](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/Symbol.)。toPrimitive)忽略提示，总是返回一个符号。

### 数字类型强制转换

有两个数字类型：[数字](#number-类型) 和 [大点](#bigint-类型)。有时语言会特别期望一个数字或一个 BigInt(如 `Array.prototype.slice()`，索引必须是数字);有时，它可能会容忍或者执行不同的操作，取决于操作者的类型。关于不允许从其他类型中隐含转换的严格强制过程，参见 [数字强迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion) 和 [大不点胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#bigint_coercion)。

数字强迫几乎与 [数字强迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion) 相同，只是 BigInts 被作为-is 返回而不是导致 `TypeError`. 数字强制是所有算术运算符使用的，因为数字和 BigInts 都超载。 唯一的例外是 [免号加号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus)，它总是数强迫。

### 其他类型强制转换

除 Null，Underfine，和 Symost 之外，所有数据类型都有各自的强制过程。 详见 [字符串胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#string_coercion)，[布尔值胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean#boolean_coercion)，和 [强迫对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object#object_coercion)。

正如你可能注意到的那样，可以将对象转换为基本类型的三种不同的路径：

- [基本类型胁迫](#原始值强制转换)：`[Symbol.toPrimitive]("default")` → `valueOf()` → `toString()`
- [数字胁迫](#数字类型强制转换)，[数字强迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion)，[大不点胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#bigint_coercion)：`[Symbol.toPrimitive]("number")` → `valueOf()` → `toString()`
- [字符串胁迫](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#string_coercion)：`[Symbol.toPrimitive]("string")` → `toString()` → `valueOf()`

在所有情况下，`[Symbol.toPrimitive]()` 如果存在，必须被调用，并返回一个基本类型，而 `valueOf` 或 `toString` 如果不能调用或返回一个对象，则会被忽略。过程结束时，如果成功，则保证结果为基本类型。由此产生的基本类型随后会根据具体情况受到进一步胁迫。

## 参见

- [JavaScript 数据结构和算法](https://github.com/trekhleb/javascript-algorithms) 由 Oleksii Trekhleb 编写
- [JavaScript 计算机科学](https://github.com/humanwhocodes/computer-science-in-javascript) 由尼古拉斯·C. 扎卡斯语 Name
