# 空值合并运算符（??）

Mozilla Contributors · [英文原文](../../original/mdn/nullish-coalescing.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/nullish-coalescing.md)

**nullish collesing (`??`) ** 运算符是一个逻辑运算符，当它的左侧操作符是 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) 或 `undefined` 时，返回它的右侧操作符，否则返回它的左侧操作符。

```js interactive-example
const foo = null ?? "default string";
console.log(foo);
// Expected output: "default string"

const baz = 0 ?? 42;
console.log(baz);
// Expected output: 0
```

> 代码注释译文　预期输出："default 字符串" ｜ 预期产出：0

## 语法

```js-nolint
x ?? y
```

### 参数

- `x`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 5(比特 OR)或以上，或另一个无效的结合表达式的表达式。
- `y`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 5(比特 OR)或以上表达式。 仅在 `x` 是 `null` 或 `undefined` 的情况下才进行评估。

### 返回值

如果 `x` 是 `null` 或 `undefined`，则 `y` 的值，或者 `x` 的值。

## 说明

无效的联结运算符可以看作是 [逻辑 OR (`||`) 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR) 的特殊案例。如果左侧的操作是_ 任意_ `falsy` 值，则返回右侧操作，不仅 `null` 值或 `undefined` 值。换句话说，如果使用 `||` 为另一个变量 `foo` 提供一些默认值，如果认为一些假值值是可用的(例如 `''` 或 `0`)，则可能会遇到意外行为。更多例子请参见 [下级](#将默认值指定为变量)。

无效的联结运算符拥有第 5 位最低的 [操作优先](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)，直接低于 `||`，直接高于 [有条件( 永久) 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)。

无法将 AND (`&&`) 或 OR 运算符 (`||`) 直接与 `??` 合并。  在这种情况下，将投掷 [语法错误](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_use_nullish_coalescing_unparenthesized)。

```js-nolint example-bad
null || undefined ?? "foo"; // raises a SyntaxError
true && undefined ?? "foo"; // raises a SyntaxError
```

> 代码注释译文　提起语法错误

相反，括号中应明确指明优先：

```js example-good
(null || undefined) ?? "foo"; // returns "foo"
```

> 代码注释译文　返回“foo”

## 示例

### 使用无效的连接操作符

在此示例中，我们将提供默认值，但保留 `null` 或 `undefined` 以外的值。

```js
const nullValue = null;
const emptyText = ""; // falsy
const someNumber = 42;

const valA = nullValue ?? "default for A";
const valB = emptyText ?? "default for B";
const valC = someNumber ?? 0;

console.log(valA); // "default for A"
console.log(valB); // "" (as the empty string is not null or undefined)
console.log(valC); // 42
```

### 将默认值指定为变量

早先，当人们想要给变量指定默认值时，一个常见的规律是使用逻辑 OR 运算符( [`||`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR) )：

```js
let foo;

// foo is never assigned any value so it is still undefined
const someDummyText = foo || "Hello!";
```

> 代码注释译文　foo 从未被分配任何值，因此它仍然未定义

但由于 `||` 是布尔值逻辑操作符，左手边的操作符被强迫布尔值进行评价，任何_falsy_值(包括 `0`，`''`，`NaN`，`false` 等)都没有被退回。  如果将 `0`，`''`，或 `NaN` 视为有效值，则这种行为可能造成意想不到的后果。

```js
const count = 0;
const text = "";

const qty = count || 42;
const message = text || "hi!";
console.log(qty); // 42 and not 0
console.log(message); // "hi!" and not ""
```

无效的连接运算符只返回第二个操作符，当第一个操作符对 `null` 或 `undefined` 进行评价时( 但没有其他假值值)，就可以避免这个陷阱：

```js
const myText = ""; // An empty string (which is also a falsy value)

const notFalsyText = myText || "Hello world";
console.log(notFalsyText); // Hello world

const preservingFalsy = myText ?? "Hi neighborhood";
console.log(preservingFalsy); // '' (as myText is neither undefined nor null)
```

> 代码注释译文　空的字符串( 也是假值值) ｜ 这个世界啊

### 短路

和 ' OR' 和 ' AND' 逻辑运算符一样，如果左侧证明既不是 `null`，也不是 `undefined`，则右侧表达式不进行评估。

```js
function a() {
  console.log("a was called");
  return undefined;
}
function b() {
  console.log("b was called");
  return false;
}
function c() {
  console.log("c was called");
  return "foo";
}

console.log(a() ?? c());
// Logs "a was called" then "c was called" and then "foo"
// as a() returned undefined so both expressions are evaluated

console.log(b() ?? c());
// Logs "b was called" then "false"
// as b() returned false (and not null or undefined), the right
// hand side expression was not evaluated
```

> 代码注释译文　日志"a"后叫"c"，然后叫"foo" ｜ 返回的 a () 未定义，因此两个表达式都得到评价 ｜ 日志"b"被称作"假" ｜ b() 返回虚假(而不为无效或未定义)，权利 ｜ 手侧表达式没有被评价

### 与可选链路操作者的关系(？)。

无效的联结运算符将 `undefined` 和 `null` 视为特定值。  [选择性链路操作符 (`?.`)](optional-chaining.md) 也是，它对于访问一个可能是 `null` 或 `undefined` 的对象的属性是有用的。组合它们，你可以安全地访问一个可能无效的对象的属性，如果是，则提供默认值。

```js
const foo = { someFooProp: "hi" };

console.log(foo.someFooProp?.toUpperCase() ?? "not available"); // "HI"
console.log(foo.someBarProp?.toUpperCase() ?? "not available"); // "not available"
```

## 规格

## 浏览器兼容性

## 另见

- [核电联结任务( `??=` )](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment)
- [选择链( `?.` )](optional-chaining.md)
- [逻辑 OR (`||`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)
- [默认参数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
