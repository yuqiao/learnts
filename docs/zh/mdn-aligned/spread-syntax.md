# 展开语法（...）

Mozilla Contributors · [英文原文](../../original/mdn/spread-syntax.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/spread-syntax.md)

展开语法（`...`）允许在接受零个或多个实参的函数调用中，或在接受零个或多个元素的数组字面量中，展开数组、字符串等可迭代对象。用在对象字面量里时，它会枚举对象的属性，将相应键值对添加到正在创建的对象中。

展开语法与剩余语法的写法完全相同，方向恰好相反。展开操作将数组拆成多个元素，剩余语法则把多个元素收集到一起。参见[剩余参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters)和[剩余属性](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring#rest_properties_and_rest_elements)。

```js interactive-example
function sum(x, y, z) {
  return x + y + z;
}

const numbers = [1, 2, 3];

console.log(sum(...numbers));
// Expected output: 6

console.log(sum.apply(null, numbers));
// Expected output: 6
```

> 代码注释译文　预期产出：6

## 语法

```js-nolint
myFunction(a, ...iterableObj, b)
[1, ...iterableObj, '4', 'five', 6]
{ ...obj, key: 'value' }
```

### 参数

- `iterableObj`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 2 (任务)或以上，对 [可执行](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#the_iterable_protocol) 进行评价的表达式。
- `obj`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 2 (任务)或以上且其可承担的属性被复制到对象字面量的表达式。

### 返回值

展开语法没有它自己的返回值。  在调用或数组字面量中，`iterableObj` 的每个值都成为单独的实参或数组元素。  在对象字面量中，从 `obj` 中传播属性密钥及其值的复制。

## 说明

当某个对象或数组的所有元素需要包含在新的数组或对象中时，或者应当在函数调用的实参列表中逐一应用时，可以使用展开语法。 接受展开语法的有 3 个不同的地方：

- [函数实参](#在函数调用中展开) 列表 (`myFunction(a, ...iterableObj, b)`) 互联网文件馆的存檔，存档日期 2011-09-02。
- [数组字面量](#以数组字面量展开) ( `[1, ...iterableObj, '4', 'five', 6]` )
- [对象字面量](#以对象字面量展开) ( `{ ...obj, key: 'value' }` )

虽然语法看起来是一样的，但它们的语义略有不同。

只有 [可执行](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols) 值，如 `Array` 和 `String`，可以在 [数组初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Array_initializer) 和实参列表中分布。  许多对象不易移动，包括所有缺少 [`Symbol.iterator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/iterator) 方法的 [普通对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)：

```js example-bad
const obj = { key1: "value1" };
const array = [...obj]; // TypeError: obj is not iterable
```

> 代码注释译文　类型错误：obj 无法使用

另一方面，在 [对象字面量](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer) [列表](guide/enumerability_and_ownership_of_properties/index.md) 中传播出自己的属性值。  对于典型的数组，所有指数都可以被假定为自有的属性，因此数组可以被分散到对象中。

```js
const array = [1, 2, 3];
const obj = { ...array }; // { 0: 1, 1: 2, 2: 3 }
```

所有 [基本类型](guide/data_structures/index.md) 都可以在对象中扩散。  只有字符串拥有可假设的自有属性，而传播其它任何事物不会在新对象上创建属性。

```js
const obj = { ...true, ..."test", ...10 };
// { '0': 't', '1': 'e', '2': 's', '3': 't' }
```

在使用展开语法进行函数调用时，要注意可能超过 JavaScript 引擎的实参长度限制。 详见 `Function.prototype.apply()`。

## 示例

### 在函数调用中展开

#### 替换应用程序( )

在想要将数组元素用作实参到函数的情况下，通常使用 `Function.prototype.apply()`。

```js
function myFunction(x, y, z) {}
const args = [0, 1, 2];
myFunction.apply(null, args);
```

使用展开语法，上面可以写成：

```js
function myFunction(x, y, z) {}
const args = [0, 1, 2];
myFunction(...args);
```

实参列表中任意的实参都可以使用分布式语法，分布式语法可以多次使用。

```js
function myFunction(v, w, x, y, z) {}
const args = [0, 1];
myFunction(-1, ...args, 2, ...[3]);
```

#### 应用到新运算符

在调用带有 `new` 的构造函数时，不能**直接**使用数组和 `apply()`，因为 `apply()`_调用_目标函数而不是_构造_，这意味着 [`new.target`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new.target) 会是 `undefined` 等。  然而，由于分布式语法，一个数组可以很容易地与 `new` 一起使用：

```js
const dateFields = [1970, 0, 1]; // 1 Jan 1970
const d = new Date(...dateFields);
```

### 以数组字面量展开

#### 更强大的数组字面量

没有展开语法，数组字面量语法就已经不足以用现有的数组作为其中的一部分来创建新的数组。  相反，必须使用方法的组合使用强制代码，包括 `Array/push`，`Array/splice`，`Array/concat` 等。 使用散开的语法，这个语法就变得更加简洁：

```js
const parts = ["shoulders", "knees"];
const lyrics = ["head", ...parts, "and", "toes"];
//  ["head", "shoulders", "knees", "and", "toes"]
```

与实参列表的扩展一样，`...` 可以在数组字面量的任何地方使用，并且可能不止一次使用。

#### 复制一个数组

可以用分布式语法来制作一个数组的 `shallow copy`.  每个数组元素保留其身份而不被复制。

```js
const arr = [1, 2, 3];
const arr2 = [...arr]; // like arr.slice()

arr2.push(4);
// arr2 becomes [1, 2, 3, 4]
// arr remains unaffected
```

> 代码注释译文　类似 arr.slic () ｜ rr2 改为[1，2，3，4] ｜ rr 仍然未受影响

扩展语法在复制一个数组时有效深入一个关卡。  因此，它可能不适合复制多层面数组。`Object.assign()` 也是如此——JavaScript 中没有任何本土操作做深克隆。 网络 API 方法 `Window.structuredClone` 允许某些 [支持的类型数据](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm#supported_types) 的深复制值。 详见 [浅副本](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy)。

```js example-bad
const a = [[1], [2], [3]];
const b = [...a];

b.shift().shift();
// 1

// Oh no! Now array 'a' is affected as well:
console.log(a);
// [[], [2], [3]]
```

> 代码注释译文　怎么会这样？也影响到数组 'a'：

#### 更好的解剖数组方法

`Array.prototype.concat()` 常用于将一个数组缩合到一个已有的数组的末端。 使用不扩展语法，这样做是：

```js
let arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

// Append all items from arr2 onto arr1
arr1 = arr1.concat(arr2);
```

> 代码注释译文　将所有从 arr2 的项目添加到 rr1

使用展开语法，

```js
let arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

arr1 = [...arr1, ...arr2];
// arr1 is now [0, 1, 2, 3, 4, 5]
```

> 代码注释译文　rr1 现在是[0，1，2，3，4，5]

`Array.prototype.unshift()` 常用于在已有的数组开头插入一个值的数组。使用不扩展语法，这样做是：

```js
const arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

//  Prepend all items from arr2 onto arr1
Array.prototype.unshift.apply(arr1, arr2);
console.log(arr1); // [3, 4, 5, 0, 1, 2]
```

> 代码注释译文　将所有项目从 arr2 置入 rr1

有了散开的语法，就变成了：

```js
let arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

arr1 = [...arr2, ...arr1];
console.log(arr1); // [3, 4, 5, 0, 1, 2]
```

> [！NOTE ]
> 与 `unshift()` 不同，这创造了一个新的 `arr1`，而不是修改原 `arr1` 数组的位置。

#### 有条件地添加到数组中

你可以根据条件，使用 [有条件的运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator) 来制作数组字面量中存在的元素或缺失元素。

```js
const isSummer = false;
const fruits = ["apple", "banana", ...(isSummer ? ["watermelon"] : [])];
// ['apple', 'banana']
```

当条件为 `false` 时，我们将一个空的数组展开，这样不会在最终数组中添加任何内容。 请注意，这与下列情况不同：

```js
const fruits = ["apple", "banana", isSummer ? "watermelon" : undefined];
// ['apple', 'banana', undefined]
```

在这种情况下，在 `isSummer` 是 `false` 时会添加额外的 `undefined` 元素，`Array.prototype.map()` 等方法会访问此元素。

### 以对象字面量展开

#### 复制和合并对象

你可以使用扩展语法将多个对象合并为一个新对象。

```js
const obj1 = { foo: "bar", x: 42 };
const obj2 = { bar: "baz", y: 13 };

const mergedObj = { ...obj1, ...obj2 };
// { foo: "bar", x: 42, bar: "baz", y: 13 }
```

单片散片会生成一个浅版的原物(但不会被非可假定的属性，也不会复制原型)，类似于 [复制一个数组](#复制一个数组)。

```js
const clonedObj = { ...obj1 };
// { foo: "bar", x: 42 }
```

#### 覆盖属性

当一个对象被分散到另一个对象，或者当多个对象被分散到一个对象，并且遇到名称相同的属性时，属性在保持原来设定的位置时，取最后指定的值。

```js
const obj1 = { foo: "bar", x: 42 };
const obj2 = { foo: "baz", y: 13 };

const mergedObj = { x: 41, ...obj1, ...obj2, y: 9 }; // { x: 42, foo: "baz", y: 9 }
```

#### 有条件地向对象添加属性

你可以根据条件，使用 [有条件的运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)，在对象字面量中使元素存在或缺席。

```js
const isSummer = false;
const fruits = {
  apple: 10,
  banana: 5,
  ...(isSummer ? { watermelon: 30 } : {}),
};
// { apple: 10, banana: 5 }
```

条件为 `false` 的大小写是空对象，这样任何事物都会被扩散到最终对象中。 请注意，这与下列情况不同：

```js
const fruits = {
  apple: 10,
  banana: 5,
  watermelon: isSummer ? 30 : undefined,
};
// { apple: 10, banana: 5, watermelon: undefined }
```

在这种情况下，`watermelon` 属性总是在场，并且 `Object.keys()` 等方法会访问。

由于基本类型也可以被扩散到对象中，从所有 `falsy` 值没有可假设的属性的观察，你可以简单地使用 [逻辑 AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND) 运算符：

```js
const isSummer = false;
const fruits = {
  apple: 10,
  banana: 5,
  ...(isSummer && { watermelon: 30 }),
};
```

在这种情况下，如果 `isSummer` 是任何假值值，则 `fruits` 对象上不会创建属性。

#### 与对象。 adign () 相比较

注意 `Object.assign()` 可用于对一个对象进行修改，而扩展开语法则不能。

```js
const obj1 = { foo: "bar", x: 42 };
Object.assign(obj1, { x: 1337 });
console.log(obj1); // { foo: "bar", x: 1337 }
```

此外，`Object.assign()` 触发器会设置在目标对象上，而展开语法则不会。

```js
const objectAssign = Object.assign(
  {
    set foo(val) {
      console.log(val);
    },
  },
  { foo: 1 },
);
// Logs "1"; objectAssign.foo is still the original setter

const spread = {
  set foo(val) {
    console.log(val);
  },
  ...{ foo: 1 },
};
// Nothing is logged; spread.foo is 1
```

> 代码注释译文　日志 "1"; objectAssign. foo 仍然是原始设置 ｜ 无记录; spread.foo 为 1

你不能天真地通过一个单一的传播来重新执行 `Object.assign()` 函数：

```js
const obj1 = { foo: "bar", x: 42 };
const obj2 = { foo: "baz", y: 13 };
const merge = (...objects) => ({ ...objects });

const mergedObj1 = merge(obj1, obj2);
// { 0: { foo: 'bar', x: 42 }, 1: { foo: 'baz', y: 13 } }

const mergedObj2 = merge({}, obj1, obj2);
// { 0: {}, 1: { foo: 'bar', x: 42 }, 2: { foo: 'baz', y: 13 } }
```

在上述例子中，展开语法不起作用，人们可能期望：由于剩余参数，它将实参的_array_扩散到对象字面量中。  以下是使用展开语法执行 `merge`，其行为与 `Object.assign()` 相似，只是它不会触发定点器，也不会使任何对象发生修改：。

```js
const obj1 = { foo: "bar", x: 42 };
const obj2 = { foo: "baz", y: 13 };
const merge = (...objects) =>
  objects.reduce((acc, cur) => ({ ...acc, ...cur }));

const mergedObj = merge(obj1, obj2);
// { foo: 'baz', x: 42, y: 13 }
```

## 规格

## 浏览器兼容性

## 另见

- [剩余参数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [休息属性时间](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring#rest_properties_and_rest_elements)
- `Function.prototype.apply()`
