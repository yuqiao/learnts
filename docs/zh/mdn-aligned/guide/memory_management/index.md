# 内存管理

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/memory_management/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/memory_management/index.md)

C 等低级语言，有 [`malloc()`](https://pubs.opengroup.org/onlinepubs/009695399/functions/malloc.html) 和 [`free()`](https://en.wikipedia.org/wiki/C_dynamic_memory_allocation#Overview_of_functions) 等手动内存管理基本类型。相比之下，JavaScript 在对象被创建时会自动分配内存，在不再使用时会释放(_garbage collection_)。这种自动性是潜在的混淆来源：它可以给开发者一个错误的印象，即他们不需要担心内存管理。

## 内存生命周期

无论编程语言如何，记忆生命周期几乎总是一样：

1. 分配所需的内存
2. 使用分配的内存( 读、 写)
3. 不再需要时释放已分配的内存

第二部分在所有语言中都明确。第一部分和最后一部分在低层次语言中是明确的，但大多在 JavaScript 等高层次语言中是隐含的。

### JavaScript 的内存分配

#### 值的初始化

为了不以分配来困扰程序员，JavaScript 会在最初声明值时自动分配内存。

```js
const n = 123; // allocates memory for a number
const s = "string"; // allocates memory for a string

const o = {
  a: 1,
  b: null,
}; // allocates memory for an object and contained values

// (like object) allocates memory for the array and
// contained values
const a = [1, null, "str2"];

function f(a) {
  return a + 2;
} // allocates a function (which is a callable object)

// function expressions also allocate an object
someElement.addEventListener("click", () => {
  someElement.style.backgroundColor = "blue";
});
```

> 代码注释译文　分配数字的内存 ｜ 分配字符串的内存 ｜ 分配对象的内存和包含的值 ｜ 包含的数值 ｜ 分配一个函数(即一个可调用的对象) ｜ 函数表达式也指定对象

#### 通过函数调用分配内存

一些函数调用导致对象分配。

```js
const d = new Date(); // allocates a Date object

const e = document.createElement("div"); // allocates a DOM element
```

> 代码注释译文　分配日期对象 ｜ 分配一个 DOM 元素

一些方法分配新值或对象：

```js
const s = "string";
const s2 = s.substring(0, 3); // s2 is a new string
// Since strings are immutable values,
// JavaScript may decide to not allocate memory,
// but just store the [0, 3] range.

const a = ["yeah yeah", "no no"];
const a2 = ["generation", "no no"];
const a3 = a.concat(a2);
// new array with 4 elements being
// the concatenation of a and a2 elements.
```

> 代码注释译文　s2 是新字符串键 ｜ 由于字符串是不可变值， ｜ JavaScript 可能决定不分配内存， ｜ 但只要存储 [0，3] 范围。 ｜ 4 个要素的新数组 ｜ a 和 a2 元素的调和。

### 使用值

使用值基本是指在分配的内存中读写。  这可以通过读取或写入变量或对象属性的值，甚至通过实参传递到函数。

### 当内存不再需要使用时释放

大部分记忆管理问题都发生在这一阶段。这一阶段最困难的方面是确定何时不再需要分配的内存。

低级语言要求开发者手动确定程序中哪个时点不再需要分配的内存，并释放。

一些高层次语言，如 JavaScript，使用一种被称为 [垃圾收集](<https://en.wikipedia.org/wiki/Garbage_collection_(computer_science) > 的自动内存管理形式(GC)。垃圾收集器的目的是监测内存分配，并确定何时不再需要一组分配的内存，并回收。这种自动过程是一种近似，因为确定是否仍然需要一个特定块内存的一般问题是 [不可决定](https://en.wikipedia.org/wiki/Decidability_%28logic%29)。

## 垃圾回收

如上所述，自动发现一些记忆是否"不再需要"这个普遍问题是无法确定的。因此，垃圾收集者对一般问题的解决方案实行限制。本节将解释理解主要垃圾收集算法及其各自局限性所必须的概念。

### 引用

垃圾收集算法所依赖的主要概念是_参考_。在内存管理范围内，如果一个对象可以访问后一种对象(或者暗示或者明示)，则据说该对象会引用另一个对象。例如，JavaScript 对象可以参考其 [原型](../inheritance_and_the_prototype_chain/index.md)(隐性参考)及其属性值(显性参考)。

在这方面，"对象"的概念被扩展至比普通 JavaScript 对象更广泛的事物，并且还包含函数范围(或全球词典作用域 )。

### 引用计数垃圾回收

> [！NOTE ]
> 现代 JavaScript 引擎不再使用参考计数来收集垃圾。

这是最天真垃圾收集算法。这个算法从确定是否仍然需要一个对象来判断一个对象是否仍然有其他任何对象引用它来减轻问题。 某个对象据说是"垃圾"，或者如果零引用指向它，则可以收集。

例如：

```js
let x = {
  a: {
    b: 2,
  },
};
// 2 objects are created. One is referenced by the other as one of its properties.
// The other is referenced by virtue of being assigned to the 'x' variable.
// Obviously, none can be garbage-collected.

let y = x;
// The 'y' variable is the second thing that has a reference to the object.

x = 1;
// Now, the object that was originally in 'x' has a unique reference
// embodied by the 'y' variable.

let z = y.a;
// Reference to 'a' property of the object.
// This object now has 2 references: one as a property,
// the other as the 'z' variable.

y = "mozilla";
// The object that was originally in 'x' has now zero
// references to it. It can be garbage-collected.
// However its 'a' property is still referenced by
// the 'z' variable, so it cannot be freed.

z = null;
// The 'a' property of the object originally in x
// has zero references to it. It can be garbage collected.
```

> 代码注释译文　另一部则因被分配到变量而引用。 ｜ 显然，没有人可以被收集到垃圾。 ｜ 'y' 变量是第二件提到对象的东西。 ｜ 现在，原来在"x"中的对象有一个独特的参考 ｜ 由“y” 变量所表示。 ｜ 指该对象的 'a' 属性。 ｜ 此天体现在有 2 个参考文献：1 作为属性， ｜ 另一边是"z"变量 ｜ 原为“ x” 的对象现在为零 ｜ 参考它。它可以被垃圾收集。 ｜ 但它的 'a' 属性仍然被引用为： ｜ z 的变量，所以它不能释放。 ｜ 对象的 'a' 属性原为 x ｜ 上面没有参考文献可能是垃圾收集出来的

关于循环参考，有一定限制。在下面的例子中，两个对象与属性一起被创建，它们相互参照，从而形成一个循环。在函数调用完成后，他们将离开作用域。此时，它们变得没有必要，分配的记忆应该重新恢复。然而，参考计算算法将不认为它们可以回收，因为两个对象中每个对象至少有一个参考指向它们，导致它们都没有被标记为垃圾收集。循环引用是内存漏泄的一个常见原因。

```js
function f() {
  const x = {};
  const y = {};
  x.a = y; // x references y
  y.a = x; // y references x

  return "azerty";
}

f();
```

> 代码注释译文　参考文献 y ｜ y 参考文献 x

### 标记清除算法

这种算法将"一个对象不再需要"的定义简化为"一个对象是无法到达的"。

此算法假定一组名为_ broot._ 在 JavaScript 中，root 是全局对象。垃圾收集器会定期从这些根开始，找到这些根中引用的所有对象，然后找到这些根中引用的所有对象等。从根开始，垃圾收集器将因此找到所有_可接触_对象并收集所有不可接触对象。

这个算法比之前的算法有改进，因为一个零引用的对象实际上无法到达。 与此相反，我们从循环参考中看到的并非如此。

目前，所有现代引擎都运送了一台标清垃圾收集器。在过去几年中 JavaScript 垃圾收集领域(代/增/并行/平行垃圾收集)所做的所有改进都是对这个算法的实施改进，但并没有改进垃圾收集算法本身，也没有减少"一个对象不再需要"的定义。

这种办法的直接好处是，周期不再是问题。在上述第一个例子中，在函数调用返回后，两个对象不再被任何从全局对象可以达到的资源引用。因此，垃圾收集者将发现他们无法接触，并已重新修复分配给他们的记忆。

然而，仍然无法人工控制垃圾收集。有时，手动决定何时和何种记忆释放是方便的。为了释放一个对象的内存，需要使它明确不可达到。在 JavaScript 中也不可能在程序上触发垃圾收集——而且很可能永远也不会在核心语言中，尽管引擎可能会暴露在选入旗后的 APIs。

## 配置引擎的内存模型

JavaScript 引擎一般提供暴露内存模型的旗帜。  例如，Node.js 提供了更多选项和工具，揭示了基本的 V8 机制，用于配置和调试内存问题。  这种配置可能无法在浏览器中提供，对于网页来说(通过 HTTP 头等)则更少。

可用旗子增加最多堆积内存：

```bash
node --max-old-space-size=6000 index.js
```

使用旗子和 [调试器](https://nodejs.org/learn/getting-started/debugging) 调试内存问题的垃圾收集器也会曝光：

```bash
node --expose-gc --inspect index.js
```

## 帮助内存管理的数据结构

虽然 JavaScript 并不直接暴露垃圾收集器 API，但语言提供了几个数据结构，可以间接观察垃圾收集，并可用于管理内存使用。

### WeakMap 和 WeakSet

[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) 和 [`WeakSet`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet) 是数据结构，其 APIs 紧密地与非弱对应体：[`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) 和 [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set).  `WeakMap` 允许你维护一个密钥值对的集合，而 `WeakSet` 允许你维护一个独特的值集合，既包括表演者添加，删除，也包括查询。

`WeakMap` 和 `WeakSet` 从_weakly holding_值的概念中获得了这个名称。如果 `x` 被 `y` 弱控，则意味着虽然你可以通过 `y` 访问 `x` 的值，但如果没有其它东西_强控_的到来，标记和擦拭算法将不会认为 `x` 可以达到。大部分的数据结构，除了这里讨论的那些结构，都强烈地坚持着通过的对象，这样你就可以随时检索它们。`WeakMap` 和 `WeakSet` 的键可以被垃圾收集(对于 `WeakMap` 对象，那么这些值也有资格进行垃圾收集)，只要程序里没有其它的字可以引用该键。这一点由两个特点所保证：

- `WeakMap` 和 `WeakSet` 只能存储对象或符号。这是因为只有对象是收集的垃圾——基本类型值总是可以被伪造(即 `1 === 1` 但 `{} !== {}`)，使得它们永远留在收藏中。[已注册的符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry)(类似 `Symbol.for("key")`)也可以被伪造，因此不能收集垃圾，但用 `Symbol("key")` 创建的符号是可收集的垃圾。[知名符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#well-known_symbols) 类似 `Symbol.iterator`，是固定的集，在程序整个生命周期都是独一无二的，类似于 `Array.prototype` 等内在对象，因此它们也被允许作为密钥。
- `WeakMap` 和 `WeakSet` 是无法使用的。  这阻止你使用 `Array.from(map.keys()).length` 来观察对象的活性，或获取一个任意的密钥，否则它就有资格收集垃圾。( 收集垃圾应该尽量隐蔽。)

在 `WeakMap` 和 `WeakSet` 的典型解释(如上)中，常暗示密钥是垃圾收集先，也释放垃圾收集值。  然而，考虑到将关键点作为参考的价值：

```js
const wm = new WeakMap();
const key = {};
wm.set(key, { key });
// Now `key` cannot be garbage collected,
// because the value holds a reference to the key,
// and the value is strongly held in the map!
```

> 代码注释译文　现在 `key` 不能被收集到垃圾了， ｜ 因为值中包含着对键的参考， ｜ 并且价值在地图中被强烈地持有！

如果 `key` 作为实际的参考物存储，它会创建一个循环参考物，并使键和值都不符合收集垃圾的条件，即使没有其他参考物可参考 `key`——因为如果 `key` 是收集垃圾，这意味着在某个特定瞬间，`value.key` 会指向一个不存在的地址，这不符合法律。为了修复这一点，`WeakMap` 和 `WeakSet` 的条目并不是实际的参考，而是 [麻黄](https://dl.acm.org/doi/pdf/10.1145/263700.263733)，是对标记和擦拭机制的一种增强。[巴罗斯等人。](https://www.jucs.org/jucs_14_21/eliminating_cycles_in_weak/jucs_14_21_3481_3497_barros.pdf) 提供了算法的很好的总结(第 4 页)。引出一段：

> 以弗美因子是弱对子的完善，其中键或值都不能归类为弱或强。键的连接决定了值的连接，但值的连接不影响键的连接。 [.]当垃圾收集为麻黄素提供支持时，它分三个阶段进行，而不是两个阶段(标记和扫描)。

作为一种粗糙的心理模型，将 `WeakMap` 视为以下执行：。

> [！WARNING ]
> 这不是一个多填充，它也并非接近引擎中如何执行(它会钩入垃圾收集机制)。

```js
class MyWeakMap {
  #marker = Symbol("MyWeakMapData");
  get(key) {
    return key[this.#marker];
  }
  set(key, value) {
    key[this.#marker] = value;
  }
  has(key) {
    return this.#marker in key;
  }
  delete(key) {
    delete key[this.#marker];
  }
}
```

可见，`MyWeakMap` 型机车实际上从未持有过一批密钥。它只是给传递的每个对象添加元数据。对象通过标记和擦拭可以收集垃圾。因此，无法在 `WeakMap` 中对密钥进行斜拉，也无法清除 `WeakMap`(因为这也依赖于整个密钥集的知识)。

有关其 APIs 的更多信息，请参见 [密钥收藏](../keyed_collections/index.md) 指南。

### WeakRefs 和 FinalizationRegistry

> [！NOTE ]
> `WeakRef` 和 `FinalizationRegistry` 为垃圾收集机械提供直接的内向。  [尽可能避免使用这些工具](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef#avoid_where_possible) 因为运行时语义几乎完全未加保障。

以对象为值的所有变量都指该对象。然而，这种参考文献是_强_——它们的存在会阻止垃圾收集器将物品标记为有资格收集。[`WeakRef`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) 是允许对象被收集为垃圾的参考_微弱的参考物，同时保留了在对象存在期间读取其内容的能力。

`WeakRef` 的一个使用例是一个缓存系统，它将字符串 URL 映射到大对象。我们不能为此使用 `WeakMap`，因为 `WeakMap` 对象的_keys_弱控，但不能使用他们的_values_——如果你访问一个键，你总是会决定性地得到这个值(因为有访问键表示它还活着)。在这里，我们可以为一个密钥获得 `undefined`(如果对应值已经不存在)，因为我们可以仅仅重新计算，但我们不希望无法到达的对象留在缓存中。在这种情况下，我们可以使用一个普通的 `Map`，但每个值都是对象的 `WeakRef` 而不是实际对象值。

```js
function cached(getter) {
  // A Map from string URLs to WeakRefs of results
  const cache = new Map();
  return async (key) => {
    if (cache.has(key)) {
      const dereferencedValue = cache.get(key).deref();
      if (dereferencedValue !== undefined) {
        return dereferencedValue;
      }
    }
    const value = await getter(key);
    cache.set(key, new WeakRef(value));
    return value;
  };
}

const getImage = cached((url) => fetch(url).then((res) => res.blob()));
```

> 代码注释译文　从字符串 URL 到结果的弱参考地图

[`FinalizationRegistry`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry) 提供了更强大的机制来观察垃圾收集。允许你注册物品，并在收集垃圾时得到通知。例如，对于上面所举例说明的缓存系统，即使 blobs 本身可以自由收藏，持有它们的 `WeakRef` 对象并不是——随着时间的推移，`Map` 可能积累了大量无用的条目。使用 `FinalizationRegistry` 可以让一人在此情况下进行清理。

```js
function cached(getter) {
  // A Map from string URLs to WeakRefs of results
  const cache = new Map();
  // After each value is garbage collected, the callback might
  // eventually be called with the key in the cache as argument,
  // allowing us to remove the cache entry
  const registry = new FinalizationRegistry((key) => {
    // Note: it's important to test that the WeakRef is indeed empty.
    // Otherwise, the callback may be called after a new object has been
    // added with this key, and that new, alive object gets deleted
    if (!cache.get(key)?.deref()) {
      cache.delete(key);
    }
  });
  return async (key) => {
    if (cache.has(key)) {
      // Note: there are no guarantees when (or even if) the registry's
      // callback will fire, so it is still possible to see a WeakRef in
      // the cache even if it is empty
      const dereferencedValue = cache.get(key).deref();
      if (dereferencedValue !== undefined) {
        return dereferencedValue;
      }
    }
    const value = await getter(key);
    cache.set(key, new WeakRef(value));
    registry.register(value, key);
    return value;
  };
}

const getImage = cached((url) => fetch(url).then((res) => res.blob()));
```

> 代码注释译文　从字符串 URL 到结果的弱参考地图 ｜ 每个值被收集后，回调函数可能 ｜ 最终被用缓存中的密钥称为实参， ｜ 允许我们删除缓存条目 ｜ 注：必须检验弱参考文献确实为空。 ｜ 否则，在新对象被调用后，回调函数可能调用 ｜ 添加此密钥，而新有生命的天体会被删除 ｜ 注：登记处(或即使登记处)在下列情况下没有担保： ｜ 回调函数会开火所以仍然有可能看到一个弱参考器 ｜ 缓存即使为空

由于性能和安全方面的考虑，无法保证何时将调用回调函数，或是否完全调用。它只应用于清理——和非关键清理。还有其他方法可以进行更决定性的资源管理，例如 [`try...finally`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)，它总是执行 `finally` 块。`WeakRef` 和 `FinalizationRegistry` 的存在完全是为了优化长期运行程序中的内存使用。

关于 [`WeakRef`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) 和 [`FinalizationRegistry`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry) 的 API 的更多信息，请参见其参考页。
