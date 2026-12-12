# 索引集合

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/indexed_collections/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/indexed_collections/index.md)

本章介绍按指数值排列的数据收集。这包括数组和数组——类似构造的对象，如 `Array` 对象和 `TypedArray` 对象。

array_是你所参考的有名称和索引的按顺序排列的值列表。

例如，考虑一个叫 `emp` 的数组，它包含雇员姓名，按雇员数字编号索引。`emp[0]` 是零号员工，`emp[1]` 是一号员工，等等。

JavaScript 没有明确的数组数据类型。然而，你可以使用预定义的 `Array` 对象及其方法与你的应用程序中的数组合作。`Array` 对象有方法，用于以加入，反转，排序等多种方式操纵数组。它有一个属性，用于确定数组长度，其他属性用于正则表达式。

我们将集中关注此条中的数组，但许多相同的概念也适用于打入的数组，因为数组和打入的数组有很多相似的方法。 有关已打入数组的更多信息，请参见 [键入的数组引导](../typed_arrays/index.md)。

## 创建数组

以下语句创建等效的数组：

```js
const arr1 = new Array(element0, element1, /* …, */ elementN);
const arr2 = Array(element0, element1, /* …, */ elementN);
const arr3 = [element0, element1, /* …, */ elementN];
```

`element0, element1, …, elementN` 是数组元素的值列表。  当指定这些值时，数组会随其初始化，成为数组的元素。  数组的 `length` 属性设定为实参的编号。

括号语法称为"数组字面量"或"数组初始化器"，比其他形式数组的创建要短，因此一般比较喜欢。 详情请参见 [数组初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Array_initializer)。

创建非零长度的数组，但没有任何项目，以下任一都可以使用：1。

```js
// This...
const arr1 = new Array(arrayLength);

// … results in the same array as this
const arr2 = Array(arrayLength);

// This has exactly the same effect
const arr3 = [];
arr3.length = arrayLength;
```

> 代码注释译文　这效果完全一样

> [！NOTE ]
> 在上述代码中，`arrayLength` 必须是 `Number`.  否则，将创建一个具有单一元素(所提供的值)的数组。 呼叫 `arr.length` 会返回 `arrayLength`，但数组没有包含任何元素。  `Statements/for...in` 环将找不到数组上的属性。

除了上面所示的新定义的变量外，数组还可以被指定为新对象或现有对象的属性：

```js
const obj = {};
// …
obj.prop = [element0, element1, /* …, */ elementN];

// OR
const obj = { prop: [element0, element1, /* …, */ elementN] };
```

如果你想要初始化一个具有单一元素的数组，而该元素恰好是 `Number`，则必须使用括号语法。  当一个单 `Number` 值传递到 `Array()` 构造函数或函数时，它被解释为 `arrayLength`，而不是单个元素。

这创造了一个只有一个元素的数组：数字 42。

```js
const arr = [42];
```

这创造了一个没有元素的数组，`arr.length` 设置为 42。

```js
const arr = Array(42);
```

这相当于：

```js
const arr = [];
arr.length = 42;
```

调用 `Array(N)` 的结果为 `RangeError`，如果 `N` 是一个非整数，其分数部分为非零。  以下例子说明了这种行为。

```js
const arr = Array(9.3); // RangeError: Invalid array length
```

> 代码注释译文　范围错误：无效的数组长度

如果你的代码需要创建数组，并带有任意数据单项的类型，使用数组字面量比较安全。或者，在添加单元素之前先创建空数组。

也可以使用 `Array.of` 静态方法来创建单元素的数组。

```js
const arr = Array.of(9.3); // arr contains only one element 9.3
```

> 代码注释译文　rr 只包含一个元素 9.3

## 提及数组要素

由于元素也是属性，所以可以使用 [属性访问器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors) 来访问它们。 假设你定义以下数组：

```js
const myArray = ["Wind", "Rain", "Fire"];
```

你可以将数组的第一个元素称为 `myArray[0]`，数组的第二个元素称为 `myArray[1]` 等。 元素的索引以零开头。

> [！NOTE ]
> 你也可以使用 [属性访问器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors) 访问数组中的其他属性，就像与对象一样。
>
> ```js
> const arr = ["one", "two", "three"];
> arr[2]; // three
> arr["length"]; // 3
> ```

## 输入数组

你可以通过分配一个数组元素的值来填充它。例如：

```js
const emp = [];
emp[0] = "Casey Jones";
emp[1] = "Phil Lesh";
emp[2] = "August West";
```

> [！NOTE ]
> 如果你在以上代码中向数组运算符提供非整数，则在代表数组的对象中将创建属性，而不是数组元素。
>
> ```js
> const arr = [];
> arr[3.4] = "Oranges";
> console.log(arr.length); // 0
> console.log(Object.hasOwn(arr, 3.4)); // true
> ```

当创建时，你也可以填充一个数组：

```js
const myArray = new Array("Hello", myVar, 3.14159);
// OR
const myArray = ["Mango", "Apple", "Orange"];
```

### 理解长度

在实施层面，JavaScript 的数组实际上将元素作为标准对象属性存储，使用数组指数作为属性名称。

`length` 属性型机车是特殊的。  它的值总是一个大于最后一个元素的指数的正整数，如果存在的话。 (在下面的例子中，`'Dusty'` 是以 `30` 的索引，所以 `cats.length` 返回 `30 + 1` )。

记住，JavaScript 数组指数是 0 基的：它们从 `0` 开始，而不是 `1`.  这意味着 `length` 属性将比数组中存储的最高指数多出一个：

```js
const cats = [];
cats[30] = ["Dusty"];
console.log(cats.length); // 31
```

你也可以指定 `length` 属性。

写入一个比存储项数短的值，将数组切换为。写入 `0` 完全空置：

```js
const cats = ["Dusty", "Misty", "Twiggy"];
console.log(cats.length); // 3

cats.length = 2;
console.log(cats); // [ 'Dusty', 'Misty' ] - Twiggy has been removed

cats.length = 0;
console.log(cats); // []; the cats array is empty

cats.length = 3;
console.log(cats); // [ <3 empty items> ]
```

### 挂载在数组上

共同操作是将数组的值进行推移，以某种方式处理每个值，如下所示：

```js
const colors = ["red", "green", "blue"];
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}
```

如果你知道数组中的元素没有一个在布尔值上下文中评价到 `false`——如果数组只包含 [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) 节点，例如，你可以使用更高效的 idiom：

```js
const divs = document.getElementsByTagName("div");
for (let i = 0, div; (div = divs[i]); i++) {
  /* Process div in some way */
}
```

这样可以避免检查数组长度的间接，确保 `div` 变量每次绕圈被重新赋值给当前项目，以获得更多的便利。

[`forEach()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) 方法提供了另一种在数组上漫游的方式：

```js
const colors = ["red", "green", "blue"];
colors.forEach((color) => console.log(color));
// red
// green
// blue
```

传递到 `forEach` 的函数，在数组中每个项目都执行一次，数组项目作为参数传递到函数。  未指定值不在一个 `forEach` 循环中重复。

注意数组定义时省略的数组元素在 `forEach` 重复时不列出，但在 `undefined` 被手动指定为元素时_are_ 列出：

```js
const sparseArray = ["first", "second", , "fourth"];

sparseArray.forEach((element) => {
  console.log(element);
});
// Logs:
// first
// second
// fourth

if (sparseArray[2] === undefined) {
  console.log("sparseArray[2] is undefined"); // true
}

const nonsparseArray = ["first", "second", undefined, "fourth"];

nonsparseArray.forEach((element) => {
  console.log(element);
});
// Logs:
// first
// second
// undefined
// fourth
```

由于 JavaScript 数组元素被保存为标准对象属性，因此使用 `Statements/for...in` 环绕通过 JavaScript 数组进行斜拉，是不可取的，因为正常元素和所有可假设的属性会被列出。

### 数组方法

`Array` 天体的方法具有以下特性：

[`concat()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat) 方法加入两个或两个以上的数组并返回一个新的数组。

```js
let myArray = ["1", "2", "3"];
myArray = myArray.concat("a", "b", "c");
// myArray is now ["1", "2", "3", "a", "b", "c"]
```

> 代码注释译文　myArray 是现在的["1"，"2"，"3"，"a"，"b"，"c"]。

[`join()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) 方法将一个数组的所有元素合并到一个字符串中。

```js
const myArray = ["Wind", "Rain", "Fire"];
const list = myArray.join(" - "); // list is "Wind - Rain - Fire"
```

> 代码注释译文　列表为“风雨火”

[`push()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) 方法在数组的结尾处添加了一个或多个元素，并返回由此得到的数组的 `length`。

```js
const myArray = ["1", "2"];
myArray.push("3"); // myArray is now ["1", "2", "3"]
```

> 代码注释译文　myArray 现在是["1"，"2"，"3"]。

[`pop()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) 方法从一个数组中去除最后一个元素，并返回该元素。

```js
const myArray = ["1", "2", "3"];
const last = myArray.pop();
// myArray is now ["1", "2"], last = "3"
```

> 代码注释译文　myArray 是现在的["1"，"2"，最后="3"。

[`shift()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) 方法从一个数组中移除第一个元素，并返回该元素。

```js
const myArray = ["1", "2", "3"];
const first = myArray.shift();
// myArray is now ["2", "3"], first is "1"
```

> 代码注释译文　myArray 是现在的["2"，"3"]，首先是"1"。

[`unshift()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift) 方法在数组的前部添加了一个或多个元素，并返回数组的新长度。

```js
const myArray = ["1", "2", "3"];
myArray.unshift("4", "5");
// myArray becomes ["4", "5", "1", "2", "3"]
```

> 代码注释译文　myArray 变为["4"，"5"，"1"，"2"，"3"]。

[`slice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) 方法提取一个数组的一节，并返回一个新的数组。

```js
let myArray = ["a", "b", "c", "d", "e"];
myArray = myArray.slice(1, 4); // [ "b", "c", "d"]
// starts at index 1 and extracts all elements
// until index 3
```

> 代码注释译文　以索引 1 开始并提取所有元素 ｜ 直至索引 3

[`at()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at) 方法返回数组中指定索引中的元素，如果索引超出范围则返回 `undefined`。它主要用于数组末端的负指数访问元素。

```js
const myArray = ["a", "b", "c", "d", "e"];
myArray.at(-2); // "d", the second-last element of myArray
```

[`splice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) 方法从一个数组中去除元素，并且(可选)替换它们。  它返回从数组中移除的物品。

```js
const myArray = ["1", "2", "3", "4", "5"];
myArray.splice(1, 3, "a", "b", "c", "d");
// myArray is now ["1", "a", "b", "c", "d", "5"]
// This code started at index one (or where the "2" was),
// removed 3 elements there, and then inserted all consecutive
// elements in its place.
```

> 代码注释译文　myArray 是现在["1"，"a"，"b"，"c"，"d"，"5"]。 ｜ 这个代码始于索引一(或“2”是在哪里)， ｜ 删除了 3 个元素，然后插入所有连续的元素 ｜ 元素在它的位子。

[`reverse()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse) 方法转录了数组的元素，在位：第一个数组元素成为最后一个元素，最后一个成为第一个元素。  它返回了数组的引用。

```js
const myArray = ["1", "2", "3"];
myArray.reverse();
// transposes the array so that myArray = ["3", "2", "1"]
```

> 代码注释译文　转录数组，使 myArray=["3"，"2"，"1"]。

[`flat()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat) 方法返回一个新的数组，其中所有子数组元素均被缩合到它中，递归到指定的深度。

```js
let myArray = [1, 2, [3, 4]];
myArray = myArray.flat();
// myArray is now [1, 2, 3, 4], since the [3, 4] subarray is flattened
```

> 代码注释译文　myArray 是[1，2，3，4]，因为[3，4]子阵列被平整了。

[`sort()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) 方法排序一个数组的元素，并返回一个引用数组的引用。

```js
const myArray = ["Wind", "Rain", "Fire"];
myArray.sort();
// sorts the array so that myArray = ["Fire", "Rain", "Wind"]
```

> 代码注释译文　排序数组，使 myArray = [“ 火”、“ 光”、“ 风 ]

`sort()` 也可以使用一个回调函数函数来确定数组元素的对比方式。回调函数函数被称作两个实参，这两个值是数组的两个值。函数比较这两个值，返回正数，负数，或 0，表示这两个值的顺序。例如，以下将按字符串的最后一个字母排序数组：

```js
const sortFn = (a, b) => {
  if (a[a.length - 1] < b[b.length - 1]) {
    return -1; // Negative number => a < b, a comes before b
  } else if (a[a.length - 1] > b[b.length - 1]) {
    return 1; // Positive number => a > b, a comes after b
  }
  return 0; // Zero => a = b, a and b keep their original order
};
myArray.sort(sortFn);
// sorts the array so that myArray = ["Wind","Fire","Rain"]
```

> 代码注释译文　负数 ++ a < b，a 来历在 b 之前 ｜ 正数 QQ a > b，a 出现在 b 之后 ｜ 零 = a = b 、 a 和 b 保持原顺序 ｜ 排序数组，使 myArray = [“ 风” 、 “ 火” 、 “ 光]

- 如果 `a` 的排序系统小于 `b`，则返回 `-1`(或任何负数)
- 如果 `a` 通过排序系统大于 `b`，则返回 `1`(或任何正数)
- 如果 `a` 和 `b` 被视为等价，则返回 `0`。

[`indexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) 方法为 `searchElement` 搜索数组，并返回首个匹配的索引。

```js
const a = ["a", "b", "a", "b", "a"];
console.log(a.indexOf("b")); // 1

// Now try again, starting from after the last match
console.log(a.indexOf("b", 2)); // 3
console.log(a.indexOf("z")); // -1, because 'z' was not found
```

> 代码注释译文　现在再试一次，从上次比赛后开始

[`lastIndexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf) 方法的作品类似 `indexOf`，但从结尾开始，向后搜索。

```js
const a = ["a", "b", "c", "d", "a", "b"];
console.log(a.lastIndexOf("b")); // 5

// Now try again, starting from before the last match
console.log(a.lastIndexOf("b", 4)); // 1
console.log(a.lastIndexOf("z")); // -1
```

> 代码注释译文　现在再试一次，从上次比赛开始

[`forEach()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) 方法在每个数组项上执行 `callback`，并返回 `undefined`。

```js
const a = ["a", "b", "c"];
a.forEach((element) => {
  console.log(element);
});
// Logs:
// a
// b
// c
```

取回调函数的 `forEach` 方法(和下面其他)被称为_titerative methods_，因为它们以某种方式在数组整个上进行支架。每个都使用一个可选的第二实参，称为 `thisArg`。如果提供，`thisArg` 成为回调函数函数正文内 `this` 关键字的值。如果不提供，如同其他在显式对象上下文之外引用函数的情况一样，`this` 在函数为 [不严格](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 时，将指代全局对象([`window`](https://developer.mozilla.org/en-US/docs/Web/API/Window)，[`globalThis`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis) 等)，在函数严格时，则指代 `undefined`。

> [！NOTE ]
> 上面引入的 `sort()` 方法并不是迭代方法，因为其回调函数函数只用于比较，可能不会在任何基于元素顺序的特定顺序中被调用。  `sort()` 也不接受 `thisArg` 参数的设定。

[`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) 方法返回每个数组项执行 `callback` 后返回值的一个新的数组。

```js
const a1 = ["a", "b", "c"];
const a2 = a1.map((item) => item.toUpperCase());
console.log(a2); // ['A', 'B', 'C']
```

[`flatMap()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap) 方法运行 `map()`，之后是深度 1 的 `flat()`。

```js
const a1 = ["a", "b", "c"];
const a2 = a1.flatMap((item) => [item.toUpperCase(), item.toLowerCase()]);
console.log(a2); // ['A', 'a', 'B', 'b', 'C', 'c']
```

[`filter()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) 方法返回了包含 `callback` 返回 `true` 的项目的新数组。

```js
const a1 = ["a", 10, "b", 20, "c", 30];
const a2 = a1.filter((item) => typeof item === "number");
console.log(a2); // [10, 20, 30]
```

[`find()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find) 方法返回 `callback` 返回 `true` 的第一个项目。

```js
const a1 = ["a", 10, "b", 20, "c", 30];
const i = a1.find((item) => typeof item === "number");
console.log(i); // 10
```

[`findLast()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast) 方法返回 `callback` 返回 `true` 的最后一个项目。

```js
const a1 = ["a", 10, "b", 20, "c", 30];
const i = a1.findLast((item) => typeof item === "number");
console.log(i); // 30
```

[`findIndex()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex) 方法返回 `callback` 返回 `true` 的第一个项的索引。

```js
const a1 = ["a", 10, "b", 20, "c", 30];
const i = a1.findIndex((item) => typeof item === "number");
console.log(i); // 1
```

[`findLastIndex()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLastIndex) 方法返回 `callback` 返回 `true` 的最后一个项目的索引。

```js
const a1 = ["a", 10, "b", 20, "c", 30];
const i = a1.findLastIndex((item) => typeof item === "number");
console.log(i); // 5
```

[`every()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) 方法返回 `true`，如果 `callback` 返回 `true`，则它会为阵列中的每一个项目。

```js
function isNumber(value) {
  return typeof value === "number";
}
const a1 = [1, 2, 3];
console.log(a1.every(isNumber)); // true
const a2 = [1, "2", 3];
console.log(a2.every(isNumber)); // false
```

[`some()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some) 方法返回 `true`，如果 `callback` 返回 `true`，则至少要返回数组中的一个项目。

```js
function isNumber(value) {
  return typeof value === "number";
}
const a1 = [1, 2, 3];
console.log(a1.some(isNumber)); // true
const a2 = [1, "2", 3];
console.log(a2.some(isNumber)); // true
const a3 = ["1", "2", "3"];
console.log(a3.some(isNumber)); // false
```

[`reduce()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) 方法对数组中的每个值应用 `callback(accumulator, currentValue, currentIndex, array)`，目的是将项目列表缩小为单个值。  `reduce` 函数返回 `callback` 函数返回的最终值。

如果指定 `initialValue`，则 `callback` 被以 `initialValue` 作为第一个参数值，并将数组中的第一个项的值作为第二个参数值。

如果 `initialValue` 是 _ not_ 指定，那么 `callback` 的前两个参数值将是数组的第一和第二个元素。  在_Every_后续的呼叫中，第一个参数的值将是 `callback` 在上次的呼叫中返回的任意，第二个参数的值将是数组中的下一个值。

如果 `callback` 需要访问正在处理的项目的索引，或者访问整个数组，它们可以作为可选参数。

```js
const a = [10, 20, 30];
const total = a.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0,
);
console.log(total); // 60
```

[`reduceRight()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight) 方法的功能类似 `reduce()`，但从最后一个元素开始。

`reduce` 和 `reduceRight` 是迭代数组方法中最不明显的。  它们应该用于将两个值递归结合的算法，以便将一个序列降低到一个单一值。

## 数组转换

你可以在数组和其他数据结构之间进行回转和变换。

### 数组元素的组合

`Object.groupBy()` 方法可用于组合一个数组的元素，使用返回一个字符串表示当前元素的组的测试函数。

这里有一个数组清单，里面有"食物"的对象，有 `name` 和 `type`。

```js
const inventory = [
  { name: "asparagus", type: "vegetables" },
  { name: "bananas", type: "fruit" },
  { name: "goat", type: "meat" },
  { name: "cherries", type: "fruit" },
  { name: "fish", type: "meat" },
];
```

要使用 `Object.groupBy()`，你提供一个带有当前元素的调用回调函数函数，并选择当前索引和数组，返回一个字符串，表示元素的组。

下面的代码使用箭头函数返回每个数组元素的 `type`(这使用 [函数实参对象解构语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring#unpacking_properties_from_objects_passed_as_a_function_parameter) 从通过的对象中解开 `type` 元素)。  结果是一个以回调函数返回的独特字符串命名的属性对象。  每个属性被分配到一个包含组中元素的数组。

```js
const result = Object.groupBy(inventory, ({ type }) => type);
console.log(result);
// Logs
// {
//   vegetables: [{ name: 'asparagus', type: 'vegetables' }],
//   fruit: [
//     { name: 'bananas', type: 'fruit' },
//     { name: 'cherries', type: 'fruit' }
//   ],
//   meat: [
//     { name: 'goat', type: 'meat' },
//     { name: 'fish', type: 'meat' }
//   ]
// }
```

注意返回的对象引用的_same_元素为原数组(而不是 `deep copy`)。 改变这些元素的内部结构，既会在原数组中反映，也会在返回的对象中反映。

如果无法使用字符串作为键，例如，如果给组的信息与可能改变的对象相关，那么可以使用 `Map.groupBy()`。  这与 `Object.groupBy()` 非常相似，只是它将数组的元素组合成一个可以使用任意值(`object` 或 `primitive`)作为键的 `Map`。

## 分层数组

数组可以包含"空位"，与填充值 `undefined` 的空位不同。 空槽可以通过以下方式之一创建：

```js
// Array constructor:
const a = Array(5); // [ <5 empty items> ]

// Consecutive commas in array literal:
const b = [1, 2, , , 5]; // [ 1, 2, <2 empty items>, 5 ]

// Directly setting a slot with index greater than array.length:
const c = [1, 2];
c[4] = 5; // [ 1, 2, <2 empty items>, 5 ]

// Elongating an array by directly setting .length:
const d = [1, 2];
d.length = 5; // [ 1, 2, <3 empty items> ]

// Deleting an element:
const e = [1, 2, 3, 4, 5];
delete e[2]; // [ 1, 2, <1 empty item>, 4, 5 ]
```

> 代码注释译文　数组构造函数： ｜ 数组字面量中的连续逗号： ｜ 直接设置一个指数大于数组。长度的槽： ｜ 通过直接设置。长度来延长数组： ｜ 删除元素：

在一些操作中，空位表现得好像被 `undefined` 填充一样。

```js
const arr = [1, 2, , , 5]; // Create a sparse array

// Indexed access
console.log(arr[2]); // undefined

// For...of
for (const i of arr) {
  console.log(i);
}
// Logs: 1 2 undefined undefined 5

// Spreading
const another = [...arr]; // "another" is [ 1, 2, undefined, undefined, 5 ]
```

> 代码注释译文　创建一个稀疏的数组 ｜ 索引访问 ｜ 日志：1 2 未定义 5

但在其他(最显著的是数组迭代方法)中，空位被跳过。

```js
const mapped = arr.map((i) => i + 1); // [ 2, 3, <2 empty items>, 6 ]
arr.forEach((i) => console.log(i)); // 1 2 5
const filtered = arr.filter(() => true); // [ 1, 2, 5 ]
const hasFalsy = arr.some((k) => !k); // false

// Property enumeration
const keys = Object.keys(arr); // [ '0', '1', '4' ]
for (const key in arr) {
  console.log(key);
}
// Logs: '0' '1' '4'
// Spreading into an object uses property enumeration, not the array's iterator
const objectSpread = { ...arr }; // { '0': 1, '1': 2, '4': 5 }
```

> 代码注释译文　属性计数 ｜ 向对象扩展使用属性计数器，而不是数组的延展器

数组方法如何与稀疏的数组行为完整的列表，参见 [`Array` 参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#array_methods_and_empty_slots)。

## 多维数组

数组可以被嵌入，意思是数组可以包含另一个数组作为元素。 利用 JavaScript 数组的这一特征，可以创建多维数组。

以下代码创建二维数组。

```js
const a = new Array(4);
for (let i = 0; i < 4; i++) {
  a[i] = new Array(4);
  for (let j = 0; j < 4; j++) {
    a[i][j] = `[${i}, ${j}]`;
  }
}
```

此示例创建了数组，其列如下：

```plain
Row 0: [0, 0] [0, 1] [0, 2] [0, 3]
Row 1: [1, 0] [1, 1] [1, 2] [1, 3]
Row 2: [2, 0] [2, 1] [2, 2] [2, 3]
Row 3: [3, 0] [3, 1] [3, 2] [3, 3]
```

## 使用数组存储其他属性

数组也可以像对象一样使用，以存储相关信息。

```js
const arr = [1, 2, 3];
arr.property = "value";
console.log(arr.property); // "value"
```

例如，当数组是正则表达式和字符串的匹配结果时，数组返回属性，以及提供匹配信息的元素。 An 数组是 [`RegExp.prototype.exec()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec)，[`String.prototype.match()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match)，和 [`String.prototype.split()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) 的返回值。  关于使用数组的正则表达式的信息，见 [正则表达式](../regular_expressions/index.md)。

## 与数组类对象一起工作

一些 JavaScript 对象，如 [`document.getElementsByTagName()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagName) 返回的 [`NodeList`](https://developer.mozilla.org/en-US/docs/Web/API/NodeList) 或者函数体内提供的 `Functions/arguments` 对象，表面看起来和行为上都像数组，但并不共享其所有方法。  `arguments` 对象提供了 `Function/length` 属性，但不像 [`forEach()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) 那样执行数组方法。

数组方法不能直接在数组上调用——类似对象。

```js example-bad
function printArguments() {
  arguments.forEach((item) => {
    console.log(item);
  }); // TypeError: arguments.forEach is not a function
}
```

> 代码注释译文　类型错误：实参。forEach 不是函数类型

但你可以间接地用 `Function.prototype.call()` 来称呼他们。

```js example-good
function printArguments() {
  Array.prototype.forEach.call(arguments, (item) => {
    console.log(item);
  });
}
```

数组原型方法也可以在字符串上使用，因为其以类似数组的方式提供对其字符的顺序访问：

```js
Array.prototype.forEach.call("a string", (chr) => {
  console.log(chr);
});
```
