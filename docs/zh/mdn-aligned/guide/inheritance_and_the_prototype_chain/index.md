# 继承与原型链

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/inheritance_and_the_prototype_chain/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/inheritance_and_the_prototype_chain/index.md)

在编程中，_inheritance_是指将一个父母的特性传给一个孩子，这样新的代码可以重新使用，并借鉴一个已有的特性。JavaScript 通过使用 [对象](../data_structures/index.md) 实现继承。每个对象与另一个称为_原型_的对象都有内部链接。该原型天体拥有自己的原型，在以 `null` 作为原型的对象到达之前，等等。顾名思义，`null` 没有原型，在这种**原型链**中充当最后的链接。有可能修改原型链的任何成员，甚至可以互换运行时的原型，因此 [静态发送](https://en.wikipedia.org/wiki/Static_dispatch) 这样的概念在 JavaScript 中并不存在。

JavaScript 对于在类-基于语言(如 Java 或 C++)中体验的开发者来说，有点令人困惑，因为它是 [动态](../data_structures/index.md)，没有静态类型。虽然这种混淆常被认为是 JavaScript 的弱点之一，但原型继承模式本身实际上比经典模式更强大。例如，在原型模型之上建立一个经典模型是相当微不足道的，这就是 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 是如何实施的。

虽然类现在被广泛采用，并在 JavaScript 中成为了一个新的范式，但类并没有带来新的继承模式。  类抽象了大部分原型机理的离场，但理解原型机如何在机盖下工作仍然有用。

## 基于原型链的继承

### 继承属性

JavaScript 对象为属性的动态"bags"(简称为**own 属性 **)。JavaScript 对象与原型对象有联系。在尝试访问一个对象的属性时，属性不仅会被寻找到对象上，而且还会寻找对象的原型，原型的原型等，直到找到一个具有匹配名称的属性或者到达原型链的末端。

> [！NOTE ]
> 遵循 ECMAScript 标准，标记 `someObject.[[Prototype]]` 用于指定 `someObject` 的原型。`[[Prototype]]` 内部槽可分别与 `Object.getPrototypeOf()` 和 `Object.setPrototypeOf()` 函数一同访问和修改。这相当于 JavaScript 存取器 [`__proto__`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)，它不是标准但是由许多 JavaScript 引擎所执行的事实上的。为了防止混淆，同时保持简洁，我们将在注解中避免使用 `obj.__proto__`，而是使用 `obj.[[Prototype]]`。这与 `Object.getPrototypeOf(obj)` 相对应。
>
> 不应与函数的 `func.prototype` 属性混淆，它相反指定了 `[[Prototype]]` 指定给定函数在作为构造函数使用时所创建对象的所有_ints_。  我们将讨论构造函数函数中的 `prototype` 属性，[后一节](#构造函数) 中。

指定一个对象的 `[[Prototype]]` 有几种方法，这些方法在 [后一节](#使用不同的方法来创建对象和改变原型链) 中列出。  目前，我们将使用 [`__proto__` 语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer#prototype_setter) 来说明。值得注意的是，`{ __proto__: ... }` 语法与 `obj.__proto__` 存取器不同：前者是标准语法，不堕落语法。

在像 `{ a: 1, b: 2, __proto__: c }` 的对象字面量中，值 `c`(必须是 `null` 或另一个对象)将成为字面量所代表的对象的 `[[Prototype]]`，而其他键如 `a` 和 `b` 则成为对象的_自有属性_。这个语法读法非常自然，因为 `[[Prototype]]` 只是对象的"内部属性"。

尝试访问属性时会发生什么：

```js
const o = {
  a: 1,
  b: 2,
  // __proto__ sets the [[Prototype]]. It's specified here
  // as another object literal.
  __proto__: {
    b: 3,
    c: 4,
  },
};

// o.[[Prototype]] has properties b and c.
// o.[[Prototype]].[[Prototype]] is Object.prototype (we will explain
// what that means later).
// Finally, o.[[Prototype]].[[Prototype]].[[Prototype]] is null.
// This is the end of the prototype chain, as null,
// by definition, has no [[Prototype]].
// Thus, the full prototype chain looks like:
// { a: 1, b: 2 } ---> { b: 3, c: 4 } ---> Object.prototype ---> null

console.log(o.a); // 1
// Is there an 'a' own property on o? Yes, and its value is 1.

console.log(o.b); // 2
// Is there a 'b' own property on o? Yes, and its value is 2.
// The prototype also has a 'b' property, but it's not visited.
// This is called Property Shadowing

console.log(o.c); // 4
// Is there a 'c' own property on o? No, check its prototype.
// Is there a 'c' own property on o.[[Prototype]]? Yes, its value is 4.

console.log(o.d); // undefined
// Is there a 'd' own property on o? No, check its prototype.
// Is there a 'd' own property on o.[[Prototype]]? No, check its prototype.
// o.[[Prototype]].[[Prototype]] is Object.prototype and
// there is no 'd' property by default, check its prototype.
// o.[[Prototype]].[[Prototype]].[[Prototype]] is null, stop searching,
// no property found, return undefined.
```

> 代码注释译文　以另一个对象字面量表示。 ｜ o. [[原型]]有属性 b 和 c。 ｜ o.[[原型]]。[原型]是 Object.prototype(我们将解释 ｜ 后谓何等为。 ｜ 最后，o.[[原型]].[原型]].[原型]]无效。 ｜ 这是原型链的末端，因为无效， ｜ 定义上，没有[原型]。 ｜ 因此，整个原型链看起来像： ｜ o 上有"a"的属性吗？是的，它的值是 1。 ｜ o 上有 B 的属性吗？是的，它的价值是 2。 ｜ 原型机还设有"b"属性，但并未访问。 ｜ 这叫做属性阴影 ｜ o 上有"c"自己的属性吗？不，检查它的原型。 ｜ o.[原型]上是否有 'c' 自己的属性？是的，它的价值是 4。 ｜ o 上有"d"自己的属性吗？不，检查它的原型。 ｜ o.[原型]上是否有 'd' 自己的属性？不，检查它的原型。 ｜ o.[[原型]]。[原型]是对象。原型和 ｜ 默认情况下没有“ d” 属性，请检查它的原型。 ｜ o.[[原型]].[原型]].[原型]]无效，停止搜索， ｜ 未找到属性，返回未定义。

设置一个属性到一个对象，创建自己的属性。获取和设定行为规则的唯一例外是被 [获取或设置](../working_with_objects/index.md) 拦截时。

同样，你可以创建更长的原型链，并且会在所有链条上寻找一个属性。

```js
const o = {
  a: 1,
  b: 2,
  // __proto__ sets the [[Prototype]]. It's specified here
  // as another object literal.
  __proto__: {
    b: 3,
    c: 4,
    __proto__: {
      d: 5,
    },
  },
};

// { a: 1, b: 2 } ---> { b: 3, c: 4 } ---> { d: 5 } ---> Object.prototype ---> null

console.log(o.d); // 5
```

> 代码注释译文　以另一个对象字面量表示。

### 继承“方法”

JavaScript 没有类语言定义的 " [方法](https://developer.mozilla.org/en-US/docs/Glossary/Method) " 形式。在 JavaScript 中，任何函数都可以以属性的形式添加到一个对象上。 继承的函数行为与任何其他属性一样，包括上面显示的属性阴影(在此情况下，是一种_方法压倒_)。

当一个继承的函数执行时，[`this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) 的值指代继承对象，而不是函数是自己属性的原型对象。

```js
const parent = {
  value: 2,
  method() {
    return this.value + 1;
  },
};

console.log(parent.method()); // 3
// When calling parent.method in this case, 'this' refers to parent

// child is an object that inherits from parent
const child = {
  __proto__: parent,
};
console.log(child.method()); // 3
// When child.method is called, 'this' refers to child.
// So when child inherits the method of parent,
// The property 'value' is sought on child. However, since child
// doesn't have an own property called 'value', the property is
// found on the [[Prototype]], which is parent.value.

child.value = 4; // assign the value 4 to the property 'value' on child.
// This shadows the 'value' property on parent.
// The child object now looks like:
// { value: 4, __proto__: { value: 2, method: [Function] } }
console.log(child.method()); // 5
// Since child now has the 'value' property, 'this.value' means
// child.value instead
```

> 代码注释译文　当给父母打电话时。方法此处“ this” 指父母 ｜ 子是继承父方对象 ｜ 当孩子。方法被称为“ 此” 指的是孩子。 ｜ 所以当孩子继承了父母的方法时， ｜ 儿童身上要找到属性值。然而，由于儿童 ｜ 属性没有自己的属性，称为"值"，是 ｜ 在 [[Prototype]] 上找到，它是父值。 ｜ 将值 4 指定为属性的“值”。 ｜ 这给父的“ 值” 属性阴影。 ｜ 儿童对象现在看起来像： ｜ 由于孩子现在有"值"属性，"这个值"的意思是 ｜ 子值( v)

## 构造函数

原型的威力是，如果每一次都有属性的一组，我们可以再用，特别是方法。 假设我们创建一系列的框，每个框是一个包含一个值的对象，通过 `getValue` 函数访问。执行的幼稚方式是：

```js-nolint
const boxes = [
  { value: 1, getValue() { return this.value; } },
  { value: 2, getValue() { return this.value; } },
  { value: 3, getValue() { return this.value; } },
];
```

这是亚 par，因为每个实例都有自己的函数属性，做同样的事情，这是多余的，也是不必要的。  相反，我们可以将 `getValue` 移动到所有框的 `[[Prototype]]`：

```js
const boxPrototype = {
  getValue() {
    return this.value;
  },
};

const boxes = [
  { value: 1, __proto__: boxPrototype },
  { value: 2, __proto__: boxPrototype },
  { value: 3, __proto__: boxPrototype },
];
```

这样，所有框'`getValue` 方法都会指代相同的函数，降低内存使用。然而，手动将 `__proto__` 绑定在每一个对象的创建上仍然非常不方便。我们此时将使用一个_ 构造器_ 函数，它自动为每个制造的对象设置 `[[Prototype]]`。构造函数是函数与 [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 一起调用。

```js
// A constructor function
function Box(value) {
  this.value = value;
}

// Properties all boxes created from the Box() constructor
// will have
Box.prototype.getValue = function () {
  return this.value;
};

const boxes = [new Box(1), new Box(2), new Box(3)];
```

> 代码注释译文　A 构造函数函数 ｜ 从框中创建的属性全部框 () 构造函数 ｜ 将会有

我们说 `new Box(1)` 是一个_instance_创建自 `Box` 构造函数函数。`Box.prototype` 与我们之前创造的 `boxPrototype` 对象没有太大区别——它只是一个平庸的对象。从构造函数函数创建的每一例都会自动将构造函数的 [`prototype`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype) 属性作为其 `[[Prototype]]`——即 `Object.getPrototypeOf(new Box()) === Box.prototype`。`Constructor.prototype` 默认有一个自有的属性：[`constructor`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)，它引用了构造函数函数本身——即 `Box.prototype.constructor === Box`。这样一来，人们就可以从任何实例中访问原始的构造函数。

> [！NOTE ]
> 如果从构造函数函数返回一个非基本类型，则该值将成为 `new` 表达式的结果。  在这种情况下，`[[Prototype]]` 可能没有受到正确的约束——但在实践中这不应该发生很多。

上述构造器函数可以在 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 中重写为：

```js
class Box {
  constructor(value) {
    this.value = value;
  }

  // Methods are created on Box.prototype
  getValue() {
    return this.value;
  }
}
```

> 代码注释译文　方法创建于 Box. prototype

类是构造函数函数之上的语法糖，这意味着你仍然可以操纵 `Box.prototype` 来改变所有实例的行为。然而，由于类的设计是相对于基础原型机理的抽象，我们将使用这个教程中较轻的构造函数函数语法来充分展示原型是如何工作的。

因为 `Box.prototype` 引用了所有实例中的 `[[Prototype]]` 的相同对象，所以可以通过突变 `Box.prototype` 来改变所有实例的行为。

```js
function Box(value) {
  this.value = value;
}
Box.prototype.getValue = function () {
  return this.value;
};
const box = new Box(1);

// Mutate Box.prototype after an instance has already been created
Box.prototype.getValue = function () {
  return this.value + 1;
};
box.getValue(); // 2
```

> 代码注释译文　实例创建后发生变形框。 prototype

一种推论是，_重新指派_`Constructor.prototype`(`Constructor.prototype = ...`)是一个错误的想法，原因有二：

- 在调任之前创建的 `[[Prototype]]` 例现在引用的是与调任之后创建的 `[[Prototype]]` 例不同的对象——修改的一个人的 `[[Prototype]]` 不再修改。
- 除非你手动重置 `constructor` 属性，否则构造函数函数就再也无法从 `instance.constructor` 中追踪到，这可能会打破用户的预期。  一些内置操作也会读出 `constructor` 属性，如果不设定，它们可能不会如预期的那样工作。

`Constructor.prototype` 只在构建实例时有用。它与 `Constructor.[[Prototype]]` 无关，是构造函数函数的_own_原型，即 `Function.prototype`——即 `Object.getPrototypeOf(Constructor) === Function.prototype`。

### 字面量的隐式构造函数

JavaScript 中的一些字面量语法创建了默认设置 `[[Prototype]]` 的例。  例如：

```js
// Object literals (without the `__proto__` key) automatically
// have `Object.prototype` as their `[[Prototype]]`
const object = { a: 1 };
Object.getPrototypeOf(object) === Object.prototype; // true

// Array literals automatically have `Array.prototype` as their `[[Prototype]]`
const array = [1, 2, 3];
Object.getPrototypeOf(array) === Array.prototype; // true

// RegExp literals automatically have `RegExp.prototype` as their `[[Prototype]]`
const regexp = /abc/;
Object.getPrototypeOf(regexp) === RegExp.prototype; // true
```

> 代码注释译文　对象字面量(没有 `__proto__` 键) 自动 ｜ 以 `Object.prototype` 作为其 `[[Prototype]]`。 ｜ 数组字面量自动将 `Array.prototype` 作为他们的 `[[Prototype]]` ｜ RegExp 字面量自动将 `RegExp.prototype` 作为他们的 `[[Prototype]]`

我们可以用构造函数的"脱糖"来表示

```js
const array = new Array(1, 2, 3);
const regexp = new RegExp("abc");
```

例如，像 [`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) 那样的 " 数组方法 " 仅仅是 `Array.prototype` 上的方法定义，这就是为什么在所有数组实例中它们都自动可用的原因。

> [！WARNING ]
> 有一种不适之处曾经很盛行——扩展 `Object.prototype` 或另一种内置原型。  这种不切实际的例子是，定义 `Array.prototype.myMethod = function () {...}`，然后在所有数组实例中使用 `myMethod`。
>
> 此错位称为_monkey 补丁_。做猴子补丁会冒着向前兼容的风险，因为如果语言在未来添加这个方法，但签名不同，你的代码会断掉。导致发生类似 [烟雾盖特](https://developer.chrome.com/blog/smooshgate/)，并且可以是一个很大的烦恼语言进步，因为 JavaScript 试图"不打破网络"。
>
> 仅**** 延伸内置原型机的好理由就是背传 JavaScript 新型发动机的特性，如 `Array.prototype.forEach`。

值得注意的是，由于历史原因，一些内置的构造函数 ' `prototype` 属性本身就是实例。例如，`Number.prototype` 是包装数字 0 的 `Number` 对象，`Array.prototype` 是空的数组。

```js
Number.prototype + 1; // 1
Array.prototype.map((x) => x + 1); // []
String.prototype + "a"; // "a"
Boolean.prototype.valueOf(); // false
Function.prototype(); // Function.prototype is a no-op function by itself
```

> 代码注释译文　函数。 prototype 本身是一个无操作函数

然而，用户定义的构造函数，现代构造函数，如 `Map`，则并非如此。

```js
Map.prototype.get(1);
// Uncaught TypeError: get method called on incompatible Map.prototype
```

> 代码注释译文　未抓取类型 Error：获取方法调用不兼容的 Map. prototype

### 构建更长的继承链

`Constructor.prototype` 属性将变成构造函数的 `[[Prototype]]` 例，作为——包括 `Constructor.prototype` 自己的 `[[Prototype]]`. 默认情况下，`Constructor.prototype` 是一个_plain object_——即 `Object.getPrototypeOf(Constructor.prototype) === Object.prototype`. 唯一的例外是 `Object.prototype` 本身，其 `[[Prototype]]` 是 `null`——即 `Object.getPrototypeOf(Object.prototype) === null`.  因此，典型的构造函数将构建以下原型链：。

```js
function Constructor() {}

const obj = new Constructor();
// obj ---> Constructor.prototype ---> Object.prototype ---> null
```

> 代码注释译文　obj -- > 构造函数.prototive -- > 对象.protive -- > 无效

为了构建更长的原型链，我们可以通过 [`Object.setPrototypeOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf) 函数设置 `Constructor.prototype` 的 `[[Prototype]]`。

```js
function Base() {}
function Derived() {}
// Set the `[[Prototype]]` of `Derived.prototype`
// to `Base.prototype`
Object.setPrototypeOf(Derived.prototype, Base.prototype);

const obj = new Derived();
// obj ---> Derived.prototype ---> Base.prototype ---> Object.prototype ---> null
```

> 代码注释译文　设置 `Derived.prototype` 的 `[[Prototype]]` ｜ 改为 `Base.prototype` ｜ obj -- > 衍生物。原型 -- > 基底。原型 -- > 对象。原型 -- > 无效

在类术语中，这相当于使用 [`extends`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends) 语法。

```js
class Base {}
class Derived extends Base {}

const obj = new Derived();
// obj ---> Derived.prototype ---> Base.prototype ---> Object.prototype ---> null
```

> 代码注释译文　obj -- > 衍生物。原型 -- > 基底。原型 -- > 对象。原型 -- > 无效

你可能也看到一些使用 `Object.create()` 来构建继承链的遗产代码。  然而，由于这重新指派了 `prototype` 属性，并移除了 [`constructor`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor) 属性，因此它可能更容易出错，而如果构造函数还没有创建任何实例，则性能的增益可能并不明显。

```js example-bad
function Base() {}
function Derived() {}
// Re-assigns `Derived.prototype` to a new object
// with `Base.prototype` as its `[[Prototype]]`
// DON'T DO THIS — use Object.setPrototypeOf to mutate it instead
Derived.prototype = Object.create(Base.prototype);
```

> 代码注释译文　将 `Derived.prototype` 重新指定为新对象 ｜ 以 `Base.prototype` 作为其 `[[Prototype]]` ｜ DON'T DO THIS — 使用对象。  setPrototypeOf 修改它代替

## 检查原型：更深入的研究

让我们更详细地看看幕后发生的事情。

如上文所述，函数在 JavaScript 中可以拥有属性。所有函数都有一种特殊的属性，命名为 `prototype`。请注意，下面的代码是独立的(可以安全地假设除了下面的代码之外，网页上没有其他的 JavaScript)。对于最好的学习经验，强烈建议你打开一个控制台，导航到下面的 JavaScript 代码中的"控制台"标签，复制和粘贴，并通过按 Enter/Return 键来运行。 (控制台包含在大多数网页浏览器的开发者工具中)。有关 [Firefox 开发工具](https://firefox-source-docs.mozilla.org/devtools-user/index.html)、[色调 DevTools](https://developer.chrome.com/docs/devtools/) 和 [边缘 DevTools 工具](https://learn.microsoft.com/en-us/archive/microsoft-edge/legacy/developer/) 的更多信息。)

```js
function doSomething() {}
console.log(doSomething.prototype);
// It does not matter how you declare the function; a
// function in JavaScript will always have a default
// prototype property — with one exception: an arrow
// function doesn't have a default prototype property:
const doSomethingFromArrowFunction = () => {};
console.log(doSomethingFromArrowFunction.prototype);
```

> 代码注释译文　如何声明函数无关紧要;a ｜ JavaScript 中的函数将总是默认值 ｜ 属性原型——除一个例外：箭头 ｜ 函数没有默认原型属性：

如上所示，`doSomething()` 有一个默认的 `prototype` 属性，如控制台所显示。 运行此代码后，控制台应该显示一个看起来与此相似的对象。

```plain
{
  constructor: ƒ doSomething(),
  [[Prototype]]: {
    constructor: ƒ Object(),
    hasOwnProperty: ƒ hasOwnProperty(),
    isPrototypeOf: ƒ isPrototypeOf(),
    propertyIsEnumerable: ƒ propertyIsEnumerable(),
    toLocaleString: ƒ toLocaleString(),
    toString: ƒ toString(),
    valueOf: ƒ valueOf()
  }
}
```

> [！NOTE ]
> Chrome 控制台使用 `[[Prototype]]` 表示对象的原型，遵循 spec's 的术语;Firefox 使用 `<prototype>`.  为了保持一致，我们将使用 `[[Prototype]]`。

我们可以在 `doSomething()` 的原型上加上属性，如下所示。

```js
function doSomething() {}
doSomething.prototype.foo = "bar";
console.log(doSomething.prototype);
```

其结果是：

```plain
{
  foo: "bar",
  constructor: ƒ doSomething(),
  [[Prototype]]: {
    constructor: ƒ Object(),
    hasOwnProperty: ƒ hasOwnProperty(),
    isPrototypeOf: ƒ isPrototypeOf(),
    propertyIsEnumerable: ƒ propertyIsEnumerable(),
    toLocaleString: ƒ toLocaleString(),
    toString: ƒ toString(),
    valueOf: ƒ valueOf()
  }
}
```

我们现在可以使用 `new` 运算符，根据这个原型创建 `doSomething()` 的实例。  要使用新运算符，通常请使用函数，但前缀为 `new` 除外。 使用 `new` 运算符调用函数返回函数实例的对象。然后可以将属性添加到此对象上。

尝试以下代码：

```js
function doSomething() {}
doSomething.prototype.foo = "bar"; // add a property onto the prototype
const doSomeInstancing = new doSomething();
doSomeInstancing.prop = "some value"; // add a property onto the object
console.log(doSomeInstancing);
```

> 代码注释译文　在原型上添加一个属性 ｜ 在对象上添加一个属性

由此得出了类似于以下产出：

```plain
{
  prop: "some value",
  [[Prototype]]: {
    foo: "bar",
    constructor: ƒ doSomething(),
    [[Prototype]]: {
      constructor: ƒ Object(),
      hasOwnProperty: ƒ hasOwnProperty(),
      isPrototypeOf: ƒ isPrototypeOf(),
      propertyIsEnumerable: ƒ propertyIsEnumerable(),
      toLocaleString: ƒ toLocaleString(),
      toString: ƒ toString(),
      valueOf: ƒ valueOf()
    }
  }
}
```

如上所示，`doSomeInstancing` 中的 `[[Prototype]]` 为 `doSomething.prototype`.  但是，这有什么用？当你访问 `doSomeInstancing` 的属性时，运行时将首先查看 `doSomeInstancing` 是否拥有属性。

如果 `doSomeInstancing` 没有属性，那么运行时在 `doSomeInstancing.[[Prototype]]` 中寻找属性(a.k.a. `doSomething.prototype` )。  如果 `doSomeInstancing.[[Prototype]]` 有属性被寻找，那么 `doSomeInstancing.[[Prototype]]` 上的属性就被使用。

否则，如果 `doSomeInstancing.[[Prototype]]` 没有属性，则 `doSomeInstancing.[[Prototype]].[[Prototype]]` 会被检查为属性。 默认情况下，任意函数的 `prototype` 属性中的 `[[Prototype]]` 是 `Object.prototype`. 故，`doSomeInstancing.[[Prototype]].[[Prototype]]`(a.k.a. `doSomething.prototype.[[Prototype]]` (a.k.a. 之后，`Object.prototype`)会被通过搜索来查找正在搜索的属性。

如果属性在 `doSomeInstancing.[[Prototype]].[[Prototype]]` 中找不到，则 `doSomeInstancing.[[Prototype]].[[Prototype]].[[Prototype]]` 会被通过查看。  然而，有一个问题：`doSomeInstancing.[[Prototype]].[[Prototype]].[[Prototype]]` 不存在，因为 `Object.prototype.[[Prototype]]` 是 `null`.  然后，而且只有在 `[[Prototype]]`'s 的整个原型链被检查完之后，运行时才断言属性不存在，并得出结论，属性的值是 `undefined`。

让我们尝试输入一些更多的代码在控制台：

```js
function doSomething() {}
doSomething.prototype.foo = "bar";
const doSomeInstancing = new doSomething();
doSomeInstancing.prop = "some value";
console.log("doSomeInstancing.prop:     ", doSomeInstancing.prop);
console.log("doSomeInstancing.foo:      ", doSomeInstancing.foo);
console.log("doSomething.prop:          ", doSomething.prop);
console.log("doSomething.foo:           ", doSomething.foo);
console.log("doSomething.prototype.prop:", doSomething.prototype.prop);
console.log("doSomething.prototype.foo: ", doSomething.prototype.foo);
```

其结果如下：

```plain
doSomeInstancing.prop:      some value
doSomeInstancing.foo:       bar
doSomething.prop:           undefined
doSomething.foo:            undefined
doSomething.prototype.prop: undefined
doSomething.prototype.foo:  bar
```

## 使用不同的方法来创建对象和改变原型链

我们遇到许多方法来创造对象和改变它们的原型链。  我们将系统地总结不同的方式，比较每种方法的利弊。

### 使用语法结构创建对象

```js
const o = { a: 1 };
// The newly created object o has Object.prototype as its [[Prototype]]
// Object.prototype has null as its [[Prototype]].
// o ---> Object.prototype ---> null

const b = ["yo", "sup", "?"];
// Arrays inherit from Array.prototype
// (which has methods indexOf, forEach, etc.)
// The prototype chain looks like:
// b ---> Array.prototype ---> Object.prototype ---> null

function f() {
  return 2;
}
// Functions inherit from Function.prototype
// (which has methods call, bind, etc.)
// f ---> Function.prototype ---> Object.prototype ---> null

const p = { b: 2, __proto__: o };
// It is possible to point the newly created object's [[Prototype]] to
// another object via the __proto__ literal property. (Not to be confused
// with Object.prototype.__proto__ accessors)
// p ---> o ---> Object.prototype ---> null
```

> 代码注释译文　新创建的对象 o 有对象。 prototype 作为其 [[原型]] ｜ 对象。原型已无效，因为它的[原型]]。 ｜ o -- > 对象。原型 -- > 无效 ｜ 数组从数组原型继承 ｜ 原型链条外观为： ｜ b -- > 数组.prototype -- > 对象.prototype -- > 无效 ｜ 函数从函数原型继承 ｜ f -- > 函数.prototype -- > 对象.prototype -- > 无效 ｜ 可以将新创建对象的[[原型]]指向 ｜ 另一对象通过 __proto_ 字面量属性。(不混淆) ｜ 与对象。原型。。 proto_ 连接器)。 ｜ p -- > o -- > 对象。原型 -- > 无效

在 [对象初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer) 中使用 `__proto__` 键时，将 `__proto__` 键指向非对象的事物时，只会默不作声的失败，而不丢出例外。与 [`Object.prototype.__proto__`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto) 设定器相反，对象字面量初始器中的 `__proto__` 是标准化和优化的，甚至可以比 `Object.create` 更具有性能。在创建时在对象上声明额外的自有属性比 `Object.create` 更能产生人机学。

### 使用构造函数

```js
function Graph() {
  this.vertices = [];
  this.edges = [];
}

Graph.prototype.addVertex = function (v) {
  this.vertices.push(v);
};

const g = new Graph();
// g is an object with own properties 'vertices' and 'edges'.
// g.[[Prototype]] is the value of Graph.prototype when new Graph() is executed.
```

> 代码注释译文　g 是具有自己的属性个“ verties” 和“ edges ” 的对象。 ｜ g. [[原型]]是新图形执行时的 Graph.prototype 值。

构造函数函数从很早的 JavaScript 就已经可以使用。因此，它速度非常快，标准非常高，而且非常 JIT - 理想。然而，"做得正确"也很难，因为方法添加了这种方式默认可以被假定，这与类语法或内置的方法行为方式不一致。如前所述，延长继承链也容易出错。

### 使用 Object.create()

调用 `Object.create()` 创建新对象。此天体的 `[[Prototype]]` 是函数的第一个实参：

```js
const a = { a: 1 };
// a ---> Object.prototype ---> null

const b = Object.create(a);
// b ---> a ---> Object.prototype ---> null
console.log(b.a); // 1 (inherited)

const c = Object.create(b);
// c ---> b ---> a ---> Object.prototype ---> null

const d = Object.create(null);
// d ---> null (d is an object that has null directly as its prototype)
console.log(d.hasOwnProperty);
// undefined, because d doesn't inherit from Object.prototype
```

> 代码注释译文　a -- > 对象。原型 -- > 无效 ｜ b -- > a -- > 对象。原型 -- > 无效 ｜ c -- > b -- > a -- > 对象。原型 -- > 无效 ｜ d -- > 无效(d)是一个直接作为原型的对象无效) ｜ 未定义，因为 d 不继承对象。prototype

与对象初始化器中的 `__proto__` 键类似，`Object.create()` 允许在创建时间直接设置对象的原型，这允许运行时进一步优化对象。它还允许使用 `Object.create(null)` 来创建带有 `null` 原型的对象。`Object.create()` 的第二个参数允许你精确指定新对象中每个属性的属性，这可以是双刃剑：

- 它允许你在对象创建过程中创建不可假设的属性等，这与对象字面量是不可能实现的。
- 它比对象字面量更易产生动词和错误。
- 它可能比对象字面量慢，特别是在创建许多属性时。

### 使用类

```js
class Rectangle {
  constructor(height, width) {
    this.name = "Rectangle";
    this.height = height;
    this.width = width;
  }
}

class FilledRectangle extends Rectangle {
  constructor(height, width, color) {
    super(height, width);
    this.name = "Filled rectangle";
    this.color = color;
  }
}

const filledRectangle = new FilledRectangle(5, 10, "blue");
// filledRectangle ---> FilledRectangle.prototype ---> Rectangle.prototype ---> Object.prototype ---> null
```

> 代码注释译文　filledRectangle -- > 填充矩形。 prototype -- > 矩形。 prototype -- > 对象。 prototype -- > 无效

类在定义复杂的继承结构时，提供了最高的可读性和可维护性。  [私人要素](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) 是一个在原始遗产中没有小的替代特征。  然而，类比传统的构造函数函数更不优化，在较老的环境中也不支持。

### 使用 Object.setPrototypeOf()

虽然以上所有方法都会在对象创建时间设置原型链，但 [`Object.setPrototypeOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf) 允许修改一个现有对象的 `[[Prototype]]` 内部属性。  它甚至可以强迫一个原型机在用 `Object.create(null)` 创建的无原型对象上，或者通过设定到 `null` 来移除一个对象的原型。

```js
const obj = { a: 1 };
const anotherObj = { b: 2 };
Object.setPrototypeOf(obj, anotherObj);
// obj ---> anotherObj ---> Object.prototype ---> null
```

> 代码注释译文　obj -- > anotherObj -- > 对象。原型 -- > 无效

然而，如果可能的话，你应该在创建过程中设置原型，因为设置原型会动态地破坏引擎对原型链所做的所有优化。 可能让一些引擎重新编译你的代码，用于非优化，使其按照规格运行。

### 使用 \_\_proto\_\_ 访问器

所有对象都继承 [`Object.prototype.__proto__`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto) 设置器，它可用于设置一个已有对象的 `[[Prototype]]`(如果该对象上没有覆盖 `__proto__` 键)。

> [！WARNING ]
> `Object.prototype.__proto__` 接入器为**非标准** 并贬值。你几乎应该总是使用 `Object.setPrototypeOf` 代替。

```js
const obj = {};
// DON'T USE THIS: for example only.
obj.__proto__ = { barProp: "bar val" };
obj.__proto__.__proto__ = { fooProp: "foo val" };
console.log(obj.fooProp);
console.log(obj.barProp);
```

> 代码注释译文　DON 'T USE THIS：例如仅限。

与 `Object.setPrototypeOf` 相比，将 `__proto__` 设置为非对象的不设例外的默不表示失败的对象。  它也有稍好一些的浏览器支持。  然而，它不是标准化的，而且已经贬值。你几乎应该总是使用 `Object.setPrototypeOf` 代替。

## 性能

高架在原型链上的属性的搜索时间可能对性能产生消极影响，这在性能至关重要的代码中可能意义重大。  此外，试图访问不存在的属性将永远穿越整个原型链。

另外，当在对象的属性上游动时，**所有**可假设的属性在原型链上会被列出。要检查一个对象是否在_itself_上定义了属性，而不是在其原型链的某个地方，必须使用 [`hasOwnProperty`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty) 或 [`Object.hasOwn`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn) 方法。除 `null` 作为 `[[Prototype]]` 的对象外，所有对象都从 `Object.prototype` 继承 [`hasOwnProperty`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty)——除非它已被进一步俯冲到原型链下方。举个具体的例子，让我们来说明一下上面的图表示例代码：

```js
function Graph() {
  this.vertices = [];
  this.edges = [];
}

Graph.prototype.addVertex = function (v) {
  this.vertices.push(v);
};

const g = new Graph();
// g ---> Graph.prototype ---> Object.prototype ---> null

g.hasOwnProperty("vertices"); // true
Object.hasOwn(g, "vertices"); // true

g.hasOwnProperty("nope"); // false
Object.hasOwn(g, "nope"); // false

g.hasOwnProperty("addVertex"); // false
Object.hasOwn(g, "addVertex"); // false

Object.getPrototypeOf(g).hasOwnProperty("addVertex"); // true
```

> 代码注释译文　g -- > 图表。原型 -- > 对象。原型 -- > 无效

注：** 不足以检查属性是否为 [`undefined`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)。属性可能非常存在，但其值恰好被设定为 `undefined`。

## 总结

JavaScript 对于来自 Java 或 C++的开发者来说可能有点混乱，因为它都是动态的，都是运行时的，而且根本没有静态的类型。万物要么是对象(intance)，要么是函数(构造函数)，甚至函数本身都是 `Function` 构造函数的例。即使是作为语法构造的 " 类 "，在运行时中也只是构造函数函数。

JavaScript 中所有构造函数函数都有一种特殊的属性，称为 `prototype`，它与 `new` 运算符合作。原型对象的引用被复制到新实例的内部 `[[Prototype]]` 属性。例如，当你做 `const a1 = new A()` 时，JavaScript(在内存中创建对象，并在使用 `this` 定义运行函数 `A()` 之前)设置 `a1.[[Prototype]] = A.prototype`。当你访问实例的属性时，JavaScript 将首先检查它们是否直接存在于该对象上，如果没有，则会查看 `[[Prototype]]` 中。`[[Prototype]]` 被看成_ recursive_，即 `a1.doSomething`，`Object.getPrototypeOf(a1).doSomething`，`Object.getPrototypeOf(Object.getPrototypeOf(a1)).doSomething` 等，直到找到或 `Object.getPrototypeOf` 返回 `null`。这意味着所有实例都有效共享了 `prototype` 上定义的所有属性，甚至可以在以后更改 `prototype` 的部分，并且让这些更改出现在所有现存实例中。

如果在以上例子中，你做 `const a1 = new A(); const a2 = new A();`，那么 `a1.doSomething` 实际上会指 `Object.getPrototypeOf(a1).doSomething`——这与你定义的 `A.prototype.doSomething` 相同，即 `Object.getPrototypeOf(a1).doSomething === Object.getPrototypeOf(a2).doSomething === A.prototype.doSomething`。

在写出利用它复杂的法典之前，必须先了解原型继承模式。另外，要注意你代码中原型链的长度，必要时要将其断开以避免可能出现的性能问题。此外，除非为了与较新的 JavaScript 特性兼容，否则原型号**永远不要**被延长。
