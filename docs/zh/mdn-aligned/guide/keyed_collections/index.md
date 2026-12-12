# 带键的集合

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/keyed_collections/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/keyed_collections/index.md)

本章介绍按密钥索引的数据集合;`Map` 和 `Set` 对象包含按插入顺序可移动的元素。

## Map

### Map 对象

`Map` 对象是一个按插入顺序排列其元素的密钥/值映射。

以下代码显示一些使用 `Map` 的基本操作。 更多实例和完整的 API 也请参见 `Map` 参考页。  你可以使用 `Statements/for...of` 循环返回 `[key, value]` 的数组。

```js
const sayings = new Map();
sayings.set("dog", "woof");
sayings.set("cat", "meow");
sayings.set("elephant", "toot");
sayings.size; // 3
sayings.get("dog"); // woof
sayings.get("fox"); // undefined
sayings.has("bird"); // false
sayings.delete("dog");
sayings.has("dog"); // false

for (const [key, value] of sayings) {
  console.log(`${key} goes ${value}`);
}
// "cat goes meow"
// "elephant goes toot"

sayings.clear();
sayings.size; // 0
```

### Object 和 Map 的比较

传统上，`Object` 被用于将字符串映射到值上。 对象允许你设置值的密钥，获取这些值，删除密钥，并检测某物是否存储在密钥上。然而，`Map` 对象还有一些优势，使得它们能更好的地图。

- `Object` 的键是 [字符串](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) 或 [符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)，而对于 `Map` 来说，它们可能具有任何价值。
- 你可以轻松地获得 `Map` 的 `size`，同时你必须手动保持 `Object` 的大小跟踪。
- 地图的重排按元素的插入顺序进行。
- `Object` 有原型，因此地图中存在默认的密钥。 (这可以使用 `map = Object.create(null)` 绕过。

这三种提示可以帮助你决定是使用 `Map` 还是 `Object`：

- 在运行时之前未知密钥时，使用地图覆盖对象，尤其是如果密钥来自外部输入。
- 映射支持任意类型的密钥和值，不需要密钥序列到字符串或符号。
- 当形状提前已知，所有键都以字符串表示时，使用对象。

### WeakMap 对象

`WeakMap` 是密钥/值对的集合，其密钥必须是对象或 [未登记的编号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry)，其值为任意的 [JavaScript 类型](../data_structures/index.md)，并不产生对其密钥的强烈引用。也就是说，一个对象作为 `WeakMap` 中的密钥存在并不妨碍该对象被收集成为垃圾。一旦一个用作钥匙的对象被收集，它在任何 `WeakMap` 中的相应值也成为垃圾收集的候选对象——只要它们不在别处被强烈提及。唯一可以用作 `WeakMap` 键的基本类型是符号——更具体地说就是 [未登记的编号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry)——因为非注册符号保证是独一无二的，不能再创建。

`WeakMap` API 型与 `Map` API 型基本相同。  然而，`WeakMap` 不允许观察其键的活性，这就是为什么它不允许计数。  因此没有方法来获取 `WeakMap` 中的密钥列表。  如果有，清单将取决于垃圾收集状况，引入非决定因素。

更多信息和示例代码，另见 `WeakMap` 参考页面上的"Why weakMap？"。

`WeakMap` 对象的一个使用例是存储某个对象的私人数据，或者隐藏执行细节。在以下例子中，私自数据和方法属于对象内部，并存储在 `privates` 对象，即 `WeakMap`。实验和原型上的所有暴露都是公开的;由于 `privates` 不是模块输出的，所以外界无法获取其他一切。

```js
const privates = new WeakMap();

export default function Public() {
  const me = {
    // Private data goes here
  };
  privates.set(this, me);
}

Public.prototype.method = function () {
  const me = privates.get(this);
  // Do stuff with private data in `me`
  // …
};
```

> 代码注释译文　私人资料在这里 ｜ 在 `me` 中做一些私密数据

> [！NOTE ]
> 此使用例现在可以使用 [类和私人领域](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) 执行。

## Set

### Set 对象

`Set` 对象是独有的值的集合。  你可以按插入顺序排列其元素。`Set` 中的一个值可能只发生一次;它是 `Set` 收藏中独一无二的。

以下代码显示一些使用 `Set` 的基本操作。 更多实例和完整的 API 也请参见 `Set` 参考页。

```js
const mySet = new Set();
mySet.add(1);
mySet.add("some text");
mySet.add("foo");

mySet.has(1); // true
mySet.delete("foo");
mySet.size; // 2

for (const item of mySet) {
  console.log(item);
}
// 1
// "some text"
```

### 数组和 Set 之间的转换

你可以使用 `Array.from` 或 [展开语法](../../spread-syntax.md) 创建 Set 的 `Array`。另外，`Set` 构造函数接受一个 `Array`，以向另一个方向转换。

> [！NOTE ]
> `Set` 对象存储 _ 唯一值 _%% 所以数组中的任何重复元素在转换时都会被删除！

```js
Array.from(mySet);
[...mySet2];

mySet2 = new Set([1, 2, 3, 4]);
```

### 数组和 Set 的对比

传统上，在很多情况下，一组元素被存储在 JavaScript 中的数组中。  `Set` 对象虽然有一定优势，但有：

- 按值(`arr.splice(arr.indexOf(val), 1)`)删除数组元素的速度非常缓慢。
- `Set` 对象允许你按其值删除元素。使用数组，你必须基于元素的索引进行 `splice`。
- 值 `NaN` 无法在数组中与 `indexOf` 一同找到。
- `Set` 对象存储独有的值。不需要手动跟踪重复的。

### WeakSet 对象

`WeakSet` 对象是收集垃圾可收集值的集合，包括对象和 [未登记的编号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry).  `WeakSet` 中的值只能发生一次。在 `WeakSet` 的收藏中是独一无二的。

与 `Set` 对象的主要区别是：

- 与 `Sets` 相对，`WeakSets` 是**只收集_对象或符号的_Q，而不是任意收集任何类型的值。
- `WeakSet` 是_weak_：收藏中对象的引用被弱持。  如果没有其他提及存储在 `WeakSet` 中的对象，它们可以是收集的垃圾。  这也意味着没有收藏中当前对象的列表。
- `WeakSets` 无法假定。

`WeakSet` 对象的使用大小写有限。  它们不会泄露内存，因此可以安全地使用 DOM 元素作为密钥，并标记它们，例如用于跟踪目的。

## Map 和 Set 的键值相等

`Map` 对象的键性等值和 `Set` 对象的值均基于 [相同的 ValueZero 算法](../equality_comparisons_and_sameness/index.md)：

- 平等的作用像身份比较运算符 `===`。
- `-0` 和 `+0` 被认为是平等的。
- `NaN` 被认为与自身相等(与 `===` 相反)。
