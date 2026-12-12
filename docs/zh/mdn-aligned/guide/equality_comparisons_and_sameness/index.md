# 相等比较和相同

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/equality_comparisons_and_sameness/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/equality_comparisons_and_sameness/index.md)

JavaScript 提供了三种不同的价值比较操作：

- [`===`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)——严格平等(三等)。
- [`==`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality) — 松散的平等( 双等)
- [`Object.is()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)

你选择哪种操作取决于你想要进行什么样的比较。 简而言之：

- 双等值(`==`)在比较两件事时将进行类型转换，并专门处理 `NaN`，`-0`，和 `+0`，以符合 IEEE 754(因此是 `NaN != NaN`，和 `-0 == +0`);
- 三重等值(`===`)将进行与双等值(包括 `NaN`，`-0`，和 `+0` 的特殊处理)相同的比较，但不进行类型转换;如果类型不同，则返回 `false`。
- `Object.is()` 不进行类型转换，也不进行 `NaN`，`-0`，和 `+0` 的特殊处理(除了这些特殊数值外，赋予它与 `===` 相同的行为)。

它们对应 JavaScript 中四个平等算法中的三个：

- [偏移平等](https://tc39.es/ecma262/multipage/abstract-operations.html#sec-islooselyequal)：`==`
- [正在分步平方](https://tc39.es/ecma262/multipage/abstract-operations.html#sec-isstrictlyequal)：`===`
- [相同数值](https://tc39.es/ecma262/multipage/abstract-operations.html#sec-samevalue)：`Object.is()`
- [同一 ValueZero 软件](https://tc39.es/ecma262/multipage/abstract-operations.html#sec-samevaluezero)：许多内置操作使用

注意，两者的区别都与它们处理基本类型有关;没有任何一个比较参数在结构上是否在概念上相似。对于任何具有相同结构但本身是不同对象的非基本类型对象 `x` 和 `y`，上述所有形式都将对 `false` 进行评价。

比较不同对象或数组的递归性内容称为 `deep equality`.  JavaScript 不提供一般的深层比较运算符;库和主机 APIs 可以提供与不同规则的比较公用设施。

## 使用 === 进行严格相等比较

严格平等比较两个平等价值观。在进行比较之前，两个值都暗中转换成其他值。如果值有不同的类型，则值被视为不平等。如果数值具有相同的类型，不是数字，并且具有相同的值，则它们被认为是等值的。最后，如果两个值都是数字，如果两者都不是 `NaN`，而且都是同值，或者一个是 `+0`，一个是 `-0`，则它们被认为是等值的。

```js
const num = 0;
const obj = new String("0");
const str = "0";

console.log(num === num); // true
console.log(obj === obj); // true
console.log(str === str); // true

console.log(num === obj); // false
console.log(num === str); // false
console.log(obj === str); // false
console.log(null === undefined); // false
console.log(obj === null); // false
console.log(obj === undefined); // false
```

严格平等几乎总是正确的比较操作来使用。对于除数字之外的所有值，它使用明显的语义：一个值只等于自身。对于数字，它使用略微不同的语义来遮盖两个不同的边缘案例。首先是浮点零要么是正的，要么是负的签名。这在代表某些数学解决方案方面是有用的，但由于大多数情况并不关心 `+0` 和 `-0` 的区别，严格平等把它们当作是相同的价值。第二种是浮点包括一个非数字值 `NaN` 的概念，以代表某些定义不清的数学问题的解决方案：负无限加成正无限等。严格平等将 `NaN` 视为与其它每个值——包括自身——不平等(`(x !== x)` 是 `true` 的唯一情况是 `x` 是 `NaN`.)。

除了 `===`，数组指数调查方法也使用严格平等，包括 [`Array.prototype.indexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf)，[`Array.prototype.lastIndexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf)，[`TypedArray.prototype.indexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/indexOf)，[`TypedArray.prototype.lastIndexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/lastIndexOf)，和 [`case`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch) 的配对。  这意味着你无法使用 `indexOf(NaN)` 在数组中找到 `NaN` 值的索引，或者在 `switch` 语句中将 `NaN` 作为 `case` 值，使其匹配任何内容。

```js
console.log([NaN].indexOf(NaN)); // -1
switch (NaN) {
  case NaN:
    console.log("Surprise"); // Nothing is logged
}
```

> 代码注释译文　没有记录

## 使用 == 进行宽松相等比较

Loose 等值为_对称_：`A == B` 对于任意一个值的 `A` 和 `B`，总是有与 `B == A` 相同的语义(应用转换的顺序除外)。 使用 `==` 实现松散平等的行为如下：

1. 如果操作符具有相同的类型，则比较如下：
- 对象：只有在两个操作符都引用同一对象时，才返回 `true`。
- 字符串：只有在两个运算符的字符顺序相同时，才返回 `true`。
- 数字：只有在两个操作符都有相同值时才返回 `true`。`+0` 和 `-0` 作为同值处理。  如果任意一个操作是 `NaN`，请返回 `false` ;所以 `NaN` 永远不能等于 `NaN`。
- 布尔值：只有在操作既为 `true`，又为 `false` 的情况下，才返回 `true`。
- BigInt：只有在两个操作符都有相同值时才返回 `true`。
- 符号：只有在两个操作符都引用同一符号时，才返回 `true`。
2. 如果其中的操作符是 `null` 或 `undefined`，则另一个也必须是 `null` 或 `undefined` 才能返回 `true`.  否则返回 `false`。
3. 如果其中之一的运算符是对象，而另一个是基本类型，[将对象转换为基本类型](../data_structures/index.md)。
4. 在这个步骤中，两部歌剧都转换为基本类型(其中之一为字符串，编号，布尔值，符号，和 BigInt)。 其余转法则依例办理。
- 如果它们属于同一类型，则用第 1 步来比较它们。
- 如果其中一项操作是符号，但另一项不是符号，请返回 `false`。
- 如果其中的运算符是布尔值，但另一个不是，则 [将布尔值转换为数字](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion)：`true` 转换为 1，`false` 转换为 0.  然后再比较一下这两部剧目
- 编号为字符串：[将字符串转换为数字](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion). 转换失败导致 `NaN`，这将保证平等性为 `false`。
- 数字到 BigInt：以它们的数学值比较。  如果数字是±无限或 `NaN`，则返回 `false`。
- 字符串改为 BigInt：使用与 [`BigInt()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt) 构造函数相同的算法将字符串转换为 BigInt.  如果转换失败，则返回 `false`。

传统上，并且根据 ECMAScript，所有基本类型和对象都与 `undefined` 和 `null` 松散的不平等。但大多数浏览器允许一个非常狭义的类对象(具体来说，任意页面的 `document.all` 对象)，在某些情况下，可以像它们_emulate_值 `undefined` 一样行动。自由平等就是其中一种上下文：`null == A` 和 `undefined == A` 如果并且只有在 A 是_emulate_`undefined` 的对象时，才对它进行真实评价。在所有其他情况下，一个对象永远不能松散地等于 `undefined` 或 `null`。

在大多数情况下，使用松散的平等是劝阻的。使用严格平等进行对比的结果比较容易预测，并且由于类型胁迫的缺乏，可能更快地进行评估。

以下例子显示了松散的等价比较，涉及数字基本类型 `0`，大写基本类型 `0n`，字符串基本类型 `'0'`，以及一个 `toString()` 值为 `'0'` 的对象。

```js
const num = 0;
const big = 0n;
const str = "0";
const obj = new String("0");

console.log(num == str); // true
console.log(big == num); // true
console.log(str == big); // true

console.log(num == obj); // true
console.log(big == obj); // true
console.log(str == obj); // true
```

Loose 平等只用于 `==` 运算符。

## 使用 Object.is() 进行同值相等比较

同值平等决定了两种值在所有情况下是否_功能上完全相同_(这个使用例显示一个 [利斯科夫替代原则](https://en.wikipedia.org/wiki/Liskov_substitution_principle) 的例子。 ) 当尝试变换一个不可变属性时，一个实例发生：

```js
// Add an immutable NEGATIVE_ZERO property to the Number constructor.
Object.defineProperty(Number, "NEGATIVE_ZERO", {
  value: -0,
  writable: false,
  configurable: false,
  enumerable: false,
});

function attemptMutation(v) {
  Object.defineProperty(Number, "NEGATIVE_ZERO", { value: v });
}
```

> 代码注释译文　在编号构造函数中加入一个不可变 NEGATION_ZERO 属性。

`Object.defineProperty` 在尝试更改一个不可变属性时会丢弃一个例外，但如果没有要求实际更改，它将不起作用。如果 `v` 是 `-0`，则未请求更改，也不会抛出错误。内部，当不可变属性重新定义时，使用同值平等将新指定的值与现值进行比较。

同值平等由 `Object.is` 方法提供。  它几乎在语言中到处使用，其中期望有等同身份的值。

## 零值相等

与同值平等类似，但+0 和−0 被认为是等价的。

同值- 0 平等不作为 JavaScript API 被曝光，但可以用自定义代码执行：

```js
function sameValueZero(x, y) {
  if (typeof x === "number" && typeof y === "number") {
    // x and y are equal (may be -0 and 0) or they are both NaN
    return x === y || (x !== x && y !== y);
  }
  return x === y;
}
```

> 代码注释译文　x 和 y 相等( 可以是 - 0 和 0) 或两者均为 NaN

同值-零只与严格平等不同，将 `NaN` 视为等价，而只与同值平等不同，将 `-0` 视为等价 `0`。这使得它在搜索过程中通常有最明智的行为，特别是在与 `NaN` 合作时。其用于 [`Array.prototype.includes()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)，[`TypedArray.prototype.includes()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/includes)，以及 [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) 和 [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) 方法比较键平等。

## 相等性方法比较

人们常常比较双等和三等，说一个是另一个的"增强"版本。例如，双等号可以说是一个扩展的三等号版本，因为前者做后者所做的一切，但随着类型转换在其操作上——例如 `6 == "6"`。或者，可以声称双等号是基线，三等号是增强版本，因为它要求两个操作符是相同的类型，所以增加了额外的约束。

然而，这种思维方式意味着平等比较形成一个单维的"谱"，其中"完全严格"位于一端，"完全松散"位于另一端。这个模型与 `Object.is` 不匹配，因为它不是"looser"比双等或"cripter"比三等，也不是在某个地方适合(即两者比双等，但比三等)。从下面的同理比较表可以看出，这是由于 `Object.is` 处理 `NaN` 的方式。注意如果 `Object.is(NaN, NaN)` 被评价为 `false`，我们_可以_表示它适合松散/限制谱系，作为更严格的三等分形式，一种区分 `-0` 和 `+0` 的。`NaN` 处理方式表明这是不真实的。遗憾的是，`Object.is` 必须根据其具体特点，而不是从它对于平等经营者的松散或严格程度来考虑。

 | x | y | `==` | `===` | `Object.is` | `SameValueZero` | 
| ------------------- | ------------------- | ---------- | ---------- | ----------- | --------------- |
 | `undefined` | `undefined` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `null` | `null` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `true` | `true` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `false` | `false` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `'foo'` | `'foo'` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `0` | `0` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `+0` | `-0` | `✅ true` | `✅ true` | `❌ false` | `✅ true` | 
 | `+0` | `0` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `-0` | `0` | `✅ true` | `✅ true` | `❌ false` | `✅ true` | 
 | `0n` | `-0n` | `✅ true` | `✅ true` | `✅ true` | `✅ true` | 
 | `0` | `false` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `""` | `false` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `""` | `0` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `'0'` | `0` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `'17'` | `17` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `[1, 2]` | `'1,2'` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `new String('foo')` | `'foo'` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `null` | `undefined` | `✅ true` | `❌ false` | `❌ false` | `❌ false` | 
 | `null` | `false` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `undefined` | `false` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `{ foo: 'bar' }` | `{ foo: 'bar' }` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `new String('foo')` | `new String('foo')` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `0` | `null` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `0` | `NaN` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `'foo'` | `NaN` | `❌ false` | `❌ false` | `❌ false` | `❌ false` | 
 | `NaN` | `NaN` | `❌ false` | `❌ false` | `✅ true` | `✅ true` | 

### 何时使用 Object.is() 而不是三等号

一般来说，`Object.is` 对零的特殊行为唯一可能引人注意的，是追求某些元编程方案，尤其是属性描述符，此时你的工作最好能反映 `Object.defineProperty` 的一些特征。如果你的用法不需要，则建议避免使用 `Object.is`，改用 [`===`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)。即使你的要求涉及将两个 `NaN` 值比对评价到 `true`，通常也更容易于特殊处理 `NaN` 检查(使用以前版本的 ECMAScript 的 `isNaN` 方法)，而不是研究周围的计算会如何影响你在比较时遇到的任何零的标志。

以下是一个不完全的列表，列出内置的方法和操作符，这些操作符可能会导致 `-0` 和 `+0` 之间的区别在你的代码中表现出来：。

- [`-`( 无效否定)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_negation)
- ：考虑以下例子：

    ```js
    const stoppingForce = obj.mass * -obj.velocity;
    ```

如果 `obj.velocity` 是 `0`(或计算为 `0`)，则在该地点引入一个 `-0`，并传播到 `stoppingForce`。

- `Math.atan2`，`Math.ceil`，`Math.pow`，`Math.round`
- ：在某些情况下，即使 `-0` 不存在作为参数之一存在，`-0` 也可以被引入到这些方法的返回值的表达式中。  例如，使用 `Math.pow` 将 `Infinity` 提升到任何负，奇的解析器的评分的功率到 `-0`. 参见个人方法的文件。
- `Math.floor`，`Math.max`，`Math.min`，`Math.sin`，`Math.sqrt`，`Math.tan`
- ：在一些 `-0` 作为参数之一存在的情况下，可以从这些方法中获取 `-0` 返回值。  例如，`Math.min(-0, +0)` 评价为 `-0`. 参见个人方法的文件。
- [`~`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT)，[`<<`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift)，[`>>`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift)
- ：这些运算符中每一个都内部使用 ToInt32 算法。  由于内部 32 位整数类型中只有 0 的表示值，`-0` 在逆向操作后无法幸存一次往返。  例如，`Object.is(~~(-0), -0)` 和 `Object.is(-0 << 2 >> 2, -0)` 都对 `false` 进行评价。

依靠 `Object.is`，当零的标志没有被考虑时，可能是危险的。  当然，当意图是区分 `-0` 和 `+0` 时，它完全按照期望去做。

### 注意：Object.is() 和 NaN

`Object.is()` 将所有 `NaN` 的例都作为相同的值。  然而，由于 [键入数组](../typed_arrays/index.md) 是可用的，我们可以有不同的浮点表示 `NaN`，它们并不是在所有情况下都具有相同的表现。  例如：

```js
const f2b = (x) => new Uint8Array(new Float64Array([x]).buffer);
const b2f = (x) => new Float64Array(x.buffer)[0];
// Get a byte representation of NaN
const n = f2b(NaN);
// Change the first bit, which is the sign bit and doesn't matter for NaN
n[7] |= 0x80;
const nan2 = b2f(n);
console.log(nan2); // NaN
console.log(Object.is(nan2, NaN)); // true
console.log(f2b(NaN)); // Uint8Array(8) [0, 0, 0, 0, 0, 0, 248, 127]
console.log(f2b(nan2)); // Uint8Array(8) [0, 0, 0, 0, 0, 0, 248, 255]
```

> 代码注释译文　获取 NAN 的字节代表 ｜ 更改第一个位，即符号位，与 NaN 无关

> [！NOTE ]
> 执行被允许将 `NaN` 的位代表化，因此 `nan2` 在转换回浮点时，可能与原 `NaN` 的位代表相同。

## 参见

- [JS 比较表](https://dorey.github.io/JavaScript-Equality-Table/) 由 [多莉玛莉](https://github.com/dorey) 编辑。
