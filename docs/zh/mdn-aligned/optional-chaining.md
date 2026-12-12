# 可选链运算符（?.）

Mozilla Contributors · [英文原文](../../original/mdn/optional-chaining.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/optional-chaining.md)

**可选链路(`?.`)**运算符访问对象的属性或调用一个函数。  如果使用此操作符访问的对象或称为函数的对象是 `undefined` 或 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)，则表达式短路和估价到 `undefined` 而不是抛出错误。

```js interactive-example
const adventurer = {
  name: "Alice",
  cat: {
    name: "Dinah",
  },
};

const dogName = adventurer.dog?.name;
console.log(dogName);
// Expected output: undefined

console.log(adventurer.someNonExistentMethod?.());
// Expected output: undefined
```

> 代码注释译文　预期产出：未定义

## 语法

```js-nolint
obj?.prop
obj?.[expr]
func?.(args)
```

### 参数

- `obj`
- ：与 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 17(访问和呼叫)或以上表达式。
- `prop`
- ：属性的 [标识符名称](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers) 对访问。
- `expr`
- ：任意 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 的表达式，仅在 `obj` 既不是 `null` 也不是 `undefined` 的情况下才评价。  它的价值被强制用属性键(a [字符串](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#string_coercion) 或符号)。
- `func`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 17(访问和呼叫)或以上，对函数，`null`，或 `undefined` 进行评价的表达式。
- `args`
- ：实参传递给 `func`，仅在 `func` 既不是 `null` 也不是 `undefined` 的情况下才评价。  每个实参可以是 [展开实参](spread-syntax.md)，也可以是带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 2(任务)或以上表达。

### 返回值

`undefined`  如果出现 `obj` 或或时间 `func` 谓 `null` 或或时间 `undefined`。  否则，则通过属性访问或函数调用的结果。

## 说明

`?.` 运算符与 `.` 链路运算符类似，只是如果引用为 [无效](https://developer.mozilla.org/en-US/docs/Glossary/Nullish)([`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null) 或 `undefined`)，则该表达式的短路与其造成错误，还原值为 `undefined`.  在使用函数调用时，如果给定的函数不存在，则返回 `undefined`。

这导致在访问链条的属性时，当可能缺少一个引用时，表达方式更短，更简单。  在对属性需要哪个已知的保证时，也可以在探索对象的内容的同时有所帮助。

例如，考虑一个具有嵌套结构的 `obj` 对象。 无需可选的链条，要查清深陷的子财产，就必须验证两者之间的引用，例如：

```js
const nestedProp = obj.first && obj.first.second;
```

`obj.first` 的值在获取 `obj.first.second` 的值前被确认为非 `null`(和 n`undefined`)。  这样可以防止在不测试 `obj.first` 的情况下直接访问 `obj.first.second` 时发生的错误。

这是 JavaScript 中的一种偏颇的图案，但当链条长时会得到动词，而且不安全。  例如，如果 `obj.first` 是 `Falsy` 值，而不是 `null` 或 `undefined`，如 `0`，那么它仍然会短路，使 `nestedProp` 成为 `0`，这也许不可取。

然而，与可选链路运算符(`?.`)一起，在尝试访问 `obj.first.second` 之前，你无需根据 `obj.first` 状态明确测试和短路：

```js
const nestedProp = obj.first?.second;
```

JavaScript 通过使用 `?.` 运算符而不是仅仅使用 `.`，知道暗中检查以确定 `obj.first` 在尝试访问 `obj.first.second` 之前不是 `null` 或 `undefined`.  如果 `obj.first` 是 `null` 或 `undefined`，则表达式自动短路，返回 `undefined`。

这相当于以下，只是临时变量实际上没有被创建：。

```js
const temp = obj.first;
const nestedProp =
  temp === null || temp === undefined ? undefined : temp.second;
```

可选链条不能用于非声明的根对象，但可以与具有 `undefined` 值的根对象一起使用。

```js example-bad
undeclaredVar?.prop; // ReferenceError: undeclaredVar is not defined
```

> 代码注释译文　引用错误：undeclaredVar 未定义

### 使用函数调用可选的链条

在试图调用可能不存在的方法时，你可以使用可选的链条。例如，在使用 API 时，由于执行时间的久远或由于用户设备上没有的特性，方法可能无法使用，这可能会有所帮助。

使用带有函数调用的可选链条使表达式自动返回 `undefined`，而不是在找不到方法时丢弃例外：

```js
const result = someInterface.customMethod?.();
```

但是，如果有一个属性这个名字不是函数，使用 `?.` 仍然会提出 `TypeError` 例外 " someInterface。customMethod 不是一个函数"。

> [！NOTE ]
> 如果 `someInterface` 本身为 `null` 或
> `undefined`，`TypeError` 的例外仍将是
> 已提高(“ someInterface 无效” )。如果你希望这样
> `someInterface` 本身可能是 `null` 或 `undefined`，
> 你必须在此位置使用 `?.`。
> 不错，`someInterface?.customMethod?.()`

`eval?.()` 是进入 [间接 eval _](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval#direct_and_indirect_eval) 模式的最短途径。

### 带有表达式的可选链条

你也可以使用带有 [括号表示](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#bracket_notation) 的可选链路操作符，允许通过一个表达式作为属性名称：

```js
const propName = "x";
const nestedProp = obj?.[propName];
```

这对数组特别有用，因为数组指数必须用方括号来查看。

```js
function printMagicIndex(arr) {
  console.log(arr?.[42]);
}

printMagicIndex([0, 1, 2, 3, 4, 5]); // undefined
printMagicIndex(); // undefined; if not using ?., this would throw an error: "Cannot read properties of undefined (reading '42')"
```

> 代码注释译文　未定义; 如果不使用...，则会丢出一个错误：“ 无法读取未定义的属性 (读取“ 42 ” )。

### 无效的可选链条

尝试指定可选链式表达式的结果无效：

```js-nolint example-bad
const object = {};
object?.property = 1; // SyntaxError: Invalid left-hand side in assignment
```

> 代码注释译文　语法错误：任务中无效的左手侧

[模板字面量标签](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) 不能是一个可选的链(参见 [语法错误：标签模板无法使用可选链](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_optional_template) )：

```js-nolint example-bad
String?.raw`Hello, world!`;
String.raw?.`Hello, world!`; // SyntaxError: Invalid tagged template on optional chain
```

> 代码注释译文　语法错误：可选链条上无效的标记模板

`new` 表达式的构造函数不能是一个可选的链(参见 [语法错误：无法使用可选链条的新关键字](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_new_optional))：

```js-nolint example-bad
new Intl?.DateTimeFormat(); // SyntaxError: Invalid optional chain from new expression
new Map?.();
```

> 代码注释译文　语法错误：无效的从新表达式中选择的链条

### 短路

当使用带有表达式的可选链条时，如果左侧的操作是 `null` 或 `undefined`，则表达式将不会被评价。  例如：

```js
const potentiallyNullObj = null;
let x = 0;
const prop = potentiallyNullObj?.[x++];

console.log(x); // 0 as x was not incremented
```

后续的属性访问也不会被评价。

```js
const potentiallyNullObj = null;
const prop = potentiallyNullObj?.a.b;
// This does not throw, because evaluation has already stopped at
// the first optional chain
```

> 代码注释译文　这并不表示，因为评价已经停止 ｜ 第一个可选链

这相当于：

```js
const potentiallyNullObj = null;
const prop =
  potentiallyNullObj === null || potentiallyNullObj === undefined
    ? undefined
    : potentiallyNullObj.a.b;
```

然而，这种短路行为只发生在属性访问的一个连续的"链"上。  如果你是链条的 [组](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Grouping) 之一，那么后续的属性访问仍然会被评价。

```js
const potentiallyNullObj = null;
const prop = (potentiallyNullObj?.a).b;
// TypeError: Cannot read properties of undefined (reading 'b')
```

> 代码注释译文　类型错误：无法读取未定义的属性 (读取“ b ”)

这相当于：

```js
const potentiallyNullObj = null;
const temp = potentiallyNullObj?.a;
const prop = temp.b;
```

除了 `temp` 变量没有被创建。

## 示例

### 基本实例

此示例在没有成员时，在地图中查找成员 `CSS` 的 `name` 属性值。  因此，结果为 `undefined`。

```js
const myMap = new Map();
myMap.set("JS", { name: "Josh", desc: "I maintain things" });

const nameBar = myMap.get("CSS")?.name;
```

### 处理可选回调函数或事件处理器

如果你使用回调函数或从一个具有 [解构](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring#object_destructuring) 模式的对象获取方法，则你可能存在不存在的值，除非你已经测试过它们的存在，否则你不能将其称为函数。使用 `?.`，你可以避免此额外测试：

```js
// Code written without optional chaining
function doSomething(onContent, onError) {
  try {
    // Do something with the data
  } catch (err) {
    // Testing if onError really exists
    if (onError) {
      onError(err.message);
    }
  }
}
```

> 代码注释译文　代码是非可选的链条 ｜ 做一些数据 ｜ 测试 onError 是否真的存在

```js
// Using optional chaining with function calls
function doSomething(onContent, onError) {
  try {
    // Do something with the data
  } catch (err) {
    onError?.(err.message); // No exception if onError is undefined
  }
}
```

> 代码注释译文　使用带有函数调用选项的链条 ｜ 做一些数据 ｜ onError 未定义的除外

### 堆叠可选链条运算符

有了巢状结构，可以多次使用可选的链：

```js
const customer = {
  name: "Carl",
  details: {
    age: 82,
    location: "Paradise Falls", // Detailed address is unknown
  },
};
const customerCity = customer.details?.address?.city;

// This also works with optional chaining function call
const customerName = customer.name?.getName?.(); // Method does not exist, customerName is undefined
```

> 代码注释译文　详细地址不详 ｜ 也可用可选的链式函数调用 ｜ 方法不存在，customerName 尚未定义

### 与无效的连接操作符组合

[无效的连接运算符](nullish-coalescing.md) 在可选链条后可以使用，以便在没有找到默认值时构建默认值：

```js
function printCustomerCity(customer) {
  const customerCity = customer?.city ?? "Unknown city";
  console.log(customerCity);
}

printCustomerCity({
  name: "Nathan",
  city: "Paris",
}); // "Paris"
printCustomerCity({
  name: "Carl",
  details: { age: 82 },
}); // "Unknown city"
```

## 规格

## 浏览器兼容性

## 另见

- [Nullish 结缔运算符( `??` )](nullish-coalescing.md)
