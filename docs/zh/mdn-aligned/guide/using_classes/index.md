# 使用类

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/using_classes/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/using_classes/index.md)

JavaScript 是一种基于原型的语言——一个对象的行为由自己的属性及其原型的属性指定。然而，随着 [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 的加入，对象的分级和属性及其价值的继承，与 Java 等其他面向对象的语言更加一致。在本节中，我们将演示如何从类创建对象。

在许多其他语言中，_class_，或构造函数，与_objects_，或例明显区分。在 JavaScript 中，类主要是对现存的原型继承机制的抽象——所有模式都可以被转换为原型继承。类本身也是普通的 JavaScript 值，并拥有自己的原型链。事实上，大多数平原 JavaScript 函数都可以作为构造函数——你使用带有构造函数函数的 `new` 操作符来创建一个新的对象。

我们将在这个教程中玩得精通的类模型，并讨论类的语义给出什么。 如果要潜入深层原型系统，可以读取 [继承和原型链](../inheritance_and_the_prototype_chain/index.md) 指南。

本章假设你已经对 JavaScript 有些熟悉，并且你使用了普通对象。

## 类的概述

如果你在 JavaScript 上有一些亲身体验，或者跟随了导师，你可能已经使用类，即使你没有创建过。  例如，这个 [可能你觉得很熟悉](../representing_dates_times/index.md)：

```js
const bigDay = new Date(2019, 6, 19);
console.log(bigDay.toLocaleDateString());
if (bigDay.getTime() < Date.now()) {
  console.log("Once upon a time...");
}
```

第一行，我们创建了类 [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) 的例，并称其为 `bigDay`.  在第二行，我们叫 `bigDay` 实例上的 [方法](https://developer.mozilla.org/en-US/docs/Glossary/Method) [`toLocaleDateString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString)，它返回一个字符串。  然后，我们比较了两个数字：一个从 [`getTime()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime) 方法返回，另一个从 `Date` 类_itself_直接调用，作为 [`Date.now()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)。

`Date` 是 JavaScript 的内置类。  从这个例子中，我们可以得到一些关于类做什么的基本想法：

- 类通过 [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 运算符创建对象。
- 每个对象都有类所添加的一些属性(数据或方法)。
- 类存储了一些属性(数据或方法)本身，通常用于与实例交互。

这些与类的三个关键特征相对应：

- 构造函数 ;
- 实例方法和实例字段;
- 静态方法和静态场。

## 声明一个类

类通常以_类声明_创建。

```js
class MyClass {
  // class body...
}
```

> 代码注释译文　阶级身体..。

在类体内，有一系列的特征。

```js
class MyClass {
  // Constructor
  constructor() {
    // Constructor body
  }
  // Instance field
  myField = "foo";
  // Instance method
  myMethod() {
    // myMethod body
  }
  // Static field
  static myStaticField = "bar";
  // Static method
  static myStaticMethod() {
    // myStaticMethod body
  }
  // Static block
  static {
    // Static initialization code
  }
  // Fields, methods, static fields, and static methods all have
  // "private" forms
  #myPrivateField = "bar";
}
```

> 代码注释译文　构造函数车体 ｜ 实例字段 ｜ 实例方法 ｜ myMethod 车体 ｜ 静态字段 ｜ 静态方法 ｜ myStaticMethod 车体 ｜ 静态块 ｜ 静态初始化代码 ｜ 字段、 方法 、 静态字段和静态方法都具有

如果你来自一个 ES6 前的世界，你可能更熟悉使用函数作为构造函数。 以上图案大致将函数构造函数转化为以下图案：

```js
function MyClass() {
  this.myField = "foo";
  // Constructor body
}
MyClass.myStaticField = "bar";
MyClass.myStaticMethod = function () {
  // myStaticMethod body
};
MyClass.prototype.myMethod = function () {
  // myMethod body
};

(function () {
  // Static initialization code
})();
```

> 代码注释译文　构造函数车体 ｜ myStaticMethod 车体 ｜ myMethod 车体 ｜ 静态初始化代码

> [！NOTE ]
> 私人领域和方法是类中的新特征，在函数构造函数中没有微不足道的等效。

### 构造一个类

类声明后，你可以使用 [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 运算符创建实例。

```js
const myInstance = new MyClass();
console.log(myInstance.myField); // 'foo'
myInstance.myMethod();
```

典型的函数构造函数既可以和 `new` 一起构造，也可以不使用 `new` 来调用。  然而，试图"调用"一个没有 `new` 的类，将会导致错误。

```js
const myInstance = MyClass(); // TypeError: Class constructor MyClass cannot be invoked without 'new'
```

> 代码注释译文　类型错误：类构造函数 MyClass 无法被引用，无需“ 新 ”

### 类声明提升

与函数声明不同，类声明不是 [竖起](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)(或在某些解释中，是提挂的，但带有时间性死区限制)，这意味着在宣布前不能使用类。

```js
new MyClass(); // ReferenceError: Cannot access 'MyClass' before initialization

class MyClass {}
```

> 代码注释译文　引用错误：初始化前无法访问“ MyClass ”

这种行为与 [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) 和 [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) 一起声明的变量类似。

### 类表达式

与函数类似，类声明也有对应的表达方式。

```js
const MyClass = class {
  // Class body...
};
```

> 代码注释译文　班级身体..。

类表达式也可以有名称。 表达式的名称仅可见于类的体。

```js
const MyClass = class MyClassLongerName {
  // Class body. Here MyClass and MyClassLongerName point to the same class.
};
new MyClassLongerName(); // ReferenceError: MyClassLongerName is not defined
```

> 代码注释译文　类车身。 MyClass 和 MyClass LongerName 指向相同的类。 ｜ 引用错误：MyClassLongerName 未定义

## 构造函数

也许类最重要的工作是充当对象的"构件"。例如，当我们使用 `Date` 构造函数时，我们期望它给出一个代表我们通过的日期数据的新对象——然后我们可以用其他方法来操纵实例暴露出来的数据。类中，例创建由 [构造函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor) 完成。

例如，我们将创建一个类，称为 `Color`，代表一种特定的颜色。 用户在 [RGB](https://developer.mozilla.org/en-US/docs/Glossary/RGB) 三进制中通过路过生成颜色。

```js
class Color {
  constructor(r, g, b) {
    // Assign the RGB values as a property of `this`.
    this.values = [r, g, b];
  }
}
```

> 代码注释译文　指定 RGB 值为 `this` 的属性。

打开浏览器的编程工具，将上面的代码粘贴到控制台上，然后创建实例：

```js
const red = new Color(255, 0, 0);
console.log(red);
```

你应该看到一些输出像这样：

```plain
Object { values: (3) […] }
  values: Array(3) [ 255, 0, 0 ]
```

你成功创建了 `Color` 实例，而该实例有一个 `values` 属性，这是你传递的 RGB 值的数组。这几乎相当于以下几点：

```js
function createColor(r, g, b) {
  return {
    values: [r, g, b],
  };
}
```

构造函数的语法与普通的函数完全相同——这意味着你可以使用其他语法，如 [剩余参数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)：

```js
class Color {
  constructor(...values) {
    this.values = values;
  }
}

const red = new Color(255, 0, 0);
// Creates an instance with the same shape as above.
```

> 代码注释译文　创建一个与上方形状相同的实例。

每次拨打 `new` 时，都会创建不同的实例。

```js
const red = new Color(255, 0, 0);
const anotherRed = new Color(255, 0, 0);
console.log(red === anotherRed); // false
```

在类构造函数内，`this` 的值指向新创建的实例。  你可以将属性指定为它，或者读取现有的属性(特别是方法——我们将涵盖下个)。

`this` 值会因 `new` 自动返回。  建议你不要从构造函数返回任何值—— 因为如果返回一个非基本类型值，它将成为 `new` 表达式的值，`this` 的值会被丢弃。(你可以读取更多关于 `new` 在 [其说明](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new#description) 中所做的内容。)

```js
class MyClass {
  constructor() {
    this.myField = "foo";
    return {};
  }
}

console.log(new MyClass().myField); // undefined
```

## 实例方法

如果类只有一个构造函数，那么它与仅仅创建平原对象的 `createX` 工厂函数没有什么区别。  然而，类的力量是它们可以用作"templates"，自动将方法分配给例。

例如，对于 `Date` 实例，可以使用方法的范围从单个日期值中获取不同的信息，如 [年份](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear)，[月份( O)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth)，[每周的一天时间](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay) 等。  你也可以通过 [`setFullYear`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setFullYear) 等 `setX` 对应程序设置这些值。

对于我们自己的 `Color` 类，我们可以添加一个名为 `getRed` 的方法，它返回颜色的红色值。

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
  }
  getRed() {
    return this.values[0];
  }
}

const red = new Color(255, 0, 0);
console.log(red.getRed()); // 255
```

不需要方法，你可能会在构造函数中尝试定义函数：

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
    this.getRed = function () {
      return this.values[0];
    };
  }
}
```

这同样可行。然而，一个问题就是，这在每一次创建一个 `Color` 实例时，都会产生一个新的函数，即使他们都做同样的事情！

```js
console.log(new Color().getRed === new Color().getRed); // false
```

相对地，如果使用方法，则它会在所有实例中共享。函数可以在所有实例之间共享，但在不同实例称它时，它的行为仍然不同，因为 `this` 的值不同。如果你好奇_ 此方法存储于何处—— 它的定义是在所有实例的原型上，或者 `Color.prototype`，[继承和原型链](../inheritance_and_the_prototype_chain/index.md) 中对此有更详细的解释。

同样，我们可以创建一个新的方法，称为 `setRed`，它设置了颜色的红色值。

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
  }
  getRed() {
    return this.values[0];
  }
  setRed(value) {
    this.values[0] = value;
  }
}

const red = new Color(255, 0, 0);
red.setRed(0);
console.log(red.getRed()); // 0; of course, it should be called "black" at this stage!
```

## 私有字段

你可能会想：我们为什么想去麻烦使用 `getRed` 和 `setRed` 方法，而我们可以直接通过例而访问 `values` 数组？

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
  }
}

const red = new Color(255, 0, 0);
red.values[0] = 0;
console.log(red.values[0]); // 0
```

面向对象的编程中有一种哲学，称为"封装"。  这意味着你不应该访问对象的基本执行，而是应该使用被很好地吸收的方法来与它进行交互。  例如，如果我们突然决定以 [HSL](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl) 来表示颜色：

```js
class Color {
  constructor(r, g, b) {
    // values is now an HSL array!
    this.values = rgbToHSL([r, g, b]);
  }
  getRed() {
    return hslToRGB(this.values)[0];
  }
  setRed(value) {
    const rgb = hslToRGB(this.values);
    rgb[0] = value;
    this.values = rgbToHSL(rgb);
  }
}

const red = new Color(255, 0, 0);
console.log(red.values[0]); // 0; It's not 255 anymore, because the H value for pure red is 0
```

> 代码注释译文　值现在是 HSL 数组！

用户假设 `values` 表示 RGB 值突然崩溃，这可能会使其逻辑破裂。因此，如果你是类的实现者，那么你就会想从用户那里隐藏你实例的内部数据结构，既要保持 API 的清洁，又要防止在做一些"无害的重构物"时用户的代码被打破。在类中，这是通过 [_ 私人田园_](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements) 完成的。

私字段是带有 `#`(散列符号)的前缀的标识符。散列是域名的组成部分，这意味着一个私有域永远不能与公域或方法冲突名称。为了指代类中任意一个私域，你必须在类体中声明(不能在苍蝇上创建私域)。除此之外，一个私人领域几乎相当于一个普通的属性。

```js
class Color {
  // Declare: every Color instance has a private field called #values.
  #values;
  constructor(r, g, b) {
    this.#values = [r, g, b];
  }
  getRed() {
    return this.#values[0];
  }
  setRed(value) {
    this.#values[0] = value;
  }
}

const red = new Color(255, 0, 0);
console.log(red.getRed()); // 255
```

> 代码注释译文　宣告：每个彩色实例都有一个私人字段，称为#值。

访问类以外的私域是早期的语法错误。 语言可以防范这一点，因为 `#privateField` 是一种特殊的语法，因此它可以做一些静态分析，并在甚至评价代码之前找到所有私人字段的用法。

```js-nolint example-bad
console.log(red.#values); // SyntaxError: Private field '#values' must be declared in an enclosing class
```

> 代码注释译文　语法错误：私有字段“ # 值” 必须在附件类中声明

> [！NOTE ]
> 在 Chrome 控制台运行的代码可以访问类以外的私有元素。这是对 JavaScript 语法限制的 DevTools 只放松。

JavaScript 中的私域是_硬私域_：如果类不执行暴露这些私域的方法，绝对没有机制从类之外取回。这意味着只要暴露的方法的行为保持不变，你就可以安全地对你的类的私人领域做任何重构。

将 `values` 场私自化后，可以在 `getRed` 和 `setRed` 方法中加入一些更多的逻辑，而不是让他们简单通过方法。  例如，我们可以在 `setRed` 中添加一个检查，以查看它是否是一个有效的 R 值：

```js
class Color {
  #values;
  constructor(r, g, b) {
    this.#values = [r, g, b];
  }
  getRed() {
    return this.#values[0];
  }
  setRed(value) {
    if (value < 0 || value > 255) {
      throw new RangeError("Invalid R value");
    }
    this.#values[0] = value;
  }
}

const red = new Color(255, 0, 0);
red.setRed(1000); // RangeError: Invalid R value
```

> 代码注释译文　范围错误：无效的 R 值

如果我们离开 `values` 属性的曝光，我们的用户可以直接指定到 `values[0]` 来轻松地绕过这个检查，并创建无效的颜色。  但是有了一个很好的 API，我们可以使我们的代码更强健，防止逻辑错误下游。

类方法可以读取其他实例的私域，只要它们属于同一个类。

```js
class Color {
  #values;
  constructor(r, g, b) {
    this.#values = [r, g, b];
  }
  redDifference(anotherColor) {
    // #values doesn't necessarily need to be accessed from this:
    // you can access private fields of other instances belonging
    // to the same class.
    return this.#values[0] - anotherColor.#values[0];
  }
}

const red = new Color(255, 0, 0);
const crimson = new Color(220, 20, 60);
red.redDifference(crimson); // 35
```

> 代码注释译文　，你可以访问属于其他情况的私有字段 ｜ 给同一类的

然而，如果 `anotherColor` 不是 Color 实例，`#values` 将不存在。(即使另一个类拥有一个相同名称的 `#values` 私有域，它也并非指同一件事，无法在此访问。) 访问一个不存在的私有元素会抛出一个错误，而不是像普通属性一样返回 `undefined`。如果你不知道某个对象上是否存在一个私密字段，并且希望不用 `try`/`catch` 来处理错误就可以访问，可以使用 [`in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in) 操作符。

```js
class Color {
  #values;
  constructor(r, g, b) {
    this.#values = [r, g, b];
  }
  redDifference(anotherColor) {
    if (!(#values in anotherColor)) {
      throw new TypeError("Color instance expected");
    }
    return this.#values[0] - anotherColor.#values[0];
  }
}
```

> [！NOTE ]
> 记住 `#` 是一个特殊的标识语法，不能像字符串一样使用字段名称。  `"#values" in anotherColor` 会寻找一个属性的名称，字面上叫做 `"#values"`，而不是一个私有的字段。

使用私元素有一些限制：同名词不能在单类中声明两次，也不能删除。 两者都导致早期语法错误。

```js-nolint example-bad
class BadIdeas {
  #firstName;
  #firstName; // syntax error occurs here
  #lastName;
  constructor() {
    delete this.#lastName; // also a syntax error
  }
}
```

> 代码注释译文　语法错误发生在这里 ｜ 语法错误

方法，[获取器和设置器](#访问器字段) 也可以是私家车。  当类内部需要做一些复杂的事情时，它们就有用了，但是不应该允许代码的其他部分拨打。

例如，想象创建 [HTML 自定义元素](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)，当点击/拖动/以其他方式启动时，它应该做一些复杂的事情。此外，单击该元素时发生的一些复杂情况应限于此类，因为 JavaScript 的其他部分将无法(或应当)访问。

```js
class Counter extends HTMLElement {
  #xValue = 0;
  constructor() {
    super();
    this.onclick = this.#clicked.bind(this);
  }
  get #x() {
    return this.#xValue;
  }
  set #x(value) {
    this.#xValue = value;
    window.requestAnimationFrame(this.#render.bind(this));
  }
  #clicked() {
    this.#x++;
  }
  #render() {
    this.textContent = this.#x.toString();
  }
  connectedCallback() {
    this.#render();
  }
}

customElements.define("num-counter", Counter);
```

几乎每个领域和方法都是类的私人因此，它向其余代码呈现一个接口，它本质上就像一个内置的 HTML 元素。 程序的其他部分都没有影响 `Counter` 内部的任何部分的能量。

## 访问器字段

`color.getRed()` 和 `color.setRed()` 允许我们读写到一个颜色的红色值。如果你来自 Java 这样的语言，你会非常熟悉这种模式。然而，使用方法来简单地访问属性在 JavaScript 中仍然有些不自然。 _Accessor fields_允许我们操纵一些东西，好像它是一个"实际属性"。

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
  }
  get red() {
    return this.values[0];
  }
  set red(value) {
    this.values[0] = value;
  }
}

const red = new Color(255, 0, 0);
red.red = 0;
console.log(red.red); // 0
```

它看起来像是对象有一个叫 `red` 的属性——但实际上，这个例子上不存在这样的属性！仅有两个方法，但前缀为 `get` 和 `set`，这使得它们被操纵，就像它们被属性。

如果一个字段只有获取器但没有设置器，那么它就会有效只读。

```js
class Color {
  constructor(r, g, b) {
    this.values = [r, g, b];
  }
  get red() {
    return this.values[0];
  }
}

const red = new Color(255, 0, 0);
red.red = 0;
console.log(red.red); // 255
```

[严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 中，`red.red = 0` 线将抛出类型错误："不能设置属性红 <Color>，只有得到的"。  在非限制性模式下，该指派被默默忽略。

## 公共字段

私人领域也有公共领域，允许每个案例都有属性。球场通常被设计为独立于构造函数的参数。

```js
class MyClass {
  luckyNumber = Math.random();
}
console.log(new MyClass().luckyNumber); // 0.5
console.log(new MyClass().luckyNumber); // 0.3
```

公共领域几乎相当于给 `this` 分配一个属性。  例如，上述例子也可以转换为：

```js
class MyClass {
  constructor() {
    this.luckyNumber = Math.random();
  }
}
```

## 静态属性

以 `Date` 例，我们也遇到了 [`Date.now()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now) 方法，它返回当前日期。这个方法不属于任何日期实例——它属于类本身。然而，它被放在 `Date` 类上，而不是作为全球 `DateNow()` 函数被曝光，因为在处理日期事件时它大多有用。

> [！NOTE ]
> 使用它们处理的功能方法的前缀称为"命名间隔"，被认为是一种良好做法。  例如，除了较老的，未加前缀的 [`parseInt()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt) 方法，JavaScript 后来也添加了前缀的 [`Number.parseInt()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt) 方法，以表示它用于处理数字。

[稳定属性(_S)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static) 是类本身上定义的类特性组，而不是类的个别实例。  这些特点包括：

- 静态方法
- 静态字段
- 静态获取器和设置器

万物都有私人同行。  例如，对于我们的 `Color` 类，我们可以创建静态的方法，检查给定的三重机是否是一个有效的 RGB 值：

```js
class Color {
  static isValid(r, g, b) {
    return r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255;
  }
}

Color.isValid(255, 0, 0); // true
Color.isValid(1000, 0, 0); // false
```

静态属性与它们的对应案例非常相似，但：

- 它们都用 `static` 的前缀，和
- 无法从实例中获取这些数据。

```js
console.log(new Color(0, 0, 0).isValid); // undefined
```

还有一个特殊的构造，称为 [_静态初始化块_](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Static_initialization_blocks)，是类首次加载时运行的块码。

```js
class MyClass {
  static {
    MyClass.myStaticProperty = "foo";
  }
}

console.log(MyClass.myStaticProperty); // 'foo'
```

静态初始化块几乎相当于在类声明后立即执行一些代码。 唯一的区别是他们能够接触静态的私人元素。

## 扩展与继承

类带来的一个关键特征(除了与私人领域一起封装的人工合成)是_继承_，这意味着一个对象可以"借"另一个对象的大部分行为，同时用自己的逻辑压倒或增强某些部分。

例如，假设我们的 `Color` 类现在需要支持透明度。我们可能想增加一个新的领域，表明其透明度：

```js
class Color {
  #values;
  constructor(r, g, b, a = 1) {
    this.#values = [r, g, b, a];
  }
  get alpha() {
    return this.#values[3];
  }
  set alpha(value) {
    if (value < 0 || value > 1) {
      throw new RangeError("Alpha value must be between 0 and 1");
    }
    this.#values[3] = value;
  }
}
```

然而，这意味着每一个实例——即使是绝大多数不透明(α值为 1)的，也都得有额外的α值，这并非非常优雅。  另外，如果特征不断增长，我们的 `Color` 类将变得非常膨胀，难以维护。

相反，在面向对象的编程中，我们将创建一个_衍生类_。 衍生的类可以访问母类的所有公属性。  JavaScript 中，衍生出来的类以 [`extends`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends) 条款声明，这表示它延伸的类。

```js
class ColorWithAlpha extends Color {
  #alpha;
  constructor(r, g, b, a) {
    super(r, g, b);
    this.#alpha = a;
  }
  get alpha() {
    return this.#alpha;
  }
  set alpha(value) {
    if (value < 0 || value > 1) {
      throw new RangeError("Alpha value must be between 0 and 1");
    }
    this.#alpha = value;
  }
}
```

有一些事情立即引起人们的注意。首先，在构造函数，我们呼叫 `super(r, g, b)`。在访问 `this` 之前拨打 [`super()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super) 是一个语言要求。`super()` 呼叫呼叫母类的构造函数初始化 `this`——这里大致相当于 `this = new Color(r, g, b)`。你可以在 `super()` 之前有代码，但在 `super()` 之前不能访问 `this`——语言阻止你访问未初始化的 `this`。

在母类完成修改 `this` 后，衍生出来的类就可以做自己的逻辑。  在这里我们增加了一个叫做 `#alpha` 的私人领域，并且还提供了一对获得者/被者来与它们互动。

衍生的类继承其父的方法全部。例如，考虑一下我们在 [访问器字段](#访问器字段) 节中加入的 `Color` 的 `get red()` 存取器——尽管我们还没有在 `ColorWithAlpha` 中声明一个，但我们仍然可以访问 `red`，因为这种行为是由母类指定的：

```js
const color = new ColorWithAlpha(255, 0, 0, 0.5);
console.log(color.red); // 255
```

衍生的类也可以从母体类中覆盖方法。  例如，所有类都暗中继承 [`Object`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object) 类，它定义了一些像 [`toString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString) 一样的基本方法。  然而，底座 `toString()` 方法却名声狼藉，因为它在大多数情况下会打印 `[object Object]`：

```js
console.log(red.toString()); // [object Object]
```

相反，我们的类可以覆盖它来打印颜色的 RGB 值：

```js
class Color {
  #values;
  // …
  toString() {
    return this.#values.join(", ");
  }
}

console.log(new Color(255, 0, 0).toString()); // '255, 0, 0'
```

在衍生类内，你可以通过使用 `super` 访问母类的方法。这使得你可以构建增强方法并避免代码重复。

```js
class ColorWithAlpha extends Color {
  #alpha;
  // …
  toString() {
    // Call the parent class's toString() and build on the return value
    return `${super.toString()}, ${this.#alpha}`;
  }
}

console.log(new ColorWithAlpha(255, 0, 0, 0.5).toString()); // '255, 0, 0, 0.5'
```

> 代码注释译文　调用父类的 toString( ) 并基于返回值

当使用 `extends` 时，静态方法也会从彼此中继承，这样也可以覆盖或增强它们。

```js
class ColorWithAlpha extends Color {
  // …
  static isValid(r, g, b, a) {
    // Call the parent class's isValid() and build on the return value
    return super.isValid(r, g, b) && a >= 0 && a <= 1;
  }
}

console.log(ColorWithAlpha.isValid(255, 0, 0, -1)); // false
```

> 代码注释译文　调用父类的 isValid( ) 并基于返回值

衍生的类没有进入母体类的私域——这是 JavaScript 私域成为"硬私域"的另一个关键方面。 私人领域被范围到类机构本身，不给予_任何_外部代码的访问权限。

```js-nolint example-bad
class ColorWithAlpha extends Color {
  log() {
    console.log(this.#values); // SyntaxError: Private field '#values' must be declared in an enclosing class
  }
}
```

> 代码注释译文　语法错误：私有字段“ # 值” 必须在附件类中声明

类只能从一个类延伸。 防止了像 [钻石问题](https://en.wikipedia.org/wiki/Multiple_inheritance#The_diamond_problem) 这样的多重继承中出现问题。  然而，由于 JavaScript 的动态性质，仍然有可能通过类组成和 [混音器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends#mix-ins) 实现多重继承的效果。

衍生类的例也是 [实例](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof)，即基数类。

```js
const color = new ColorWithAlpha(255, 0, 0, 0.5);
console.log(color instanceof Color); // true
console.log(color instanceof ColorWithAlpha); // true
```

## 为什么用类？

指南至今一直务实：我们正专注于_如何_类可以使用，但有一个问题没有得到回答：_为什么_人们会使用类？答案是：这取决于情况。

类引入 _paradigm_，或组织你的代码的方法。  类是面向对象编程的基础，它建立在 [继承](<https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)>，[多态性](<https://en.wikipedia.org/wiki/Polymorphism_(computer_science)>(特别是_子类型多态性_)等概念上。  然而，许多人在哲学上反对某些 OOP 做法，因此不使用类。

例如，使 `Date` 对象臭名昭著的一件事就是它们具有_可变_。

```js
function incrementDay(date) {
  return new Date(date.setDate(date.getDate() + 1));
}
const date = new Date(); // 2019-06-19
const newDay = incrementDay(date);
console.log(newDay); // 2019-06-20
// The old date is modified as well!?
console.log(date); // 2019-06-20
```

> 代码注释译文　旧日期也改了？

可变性和内态是面向对象编程的重要方面，但往往使代码难以与——因为任何看似无害的操作都可能具有意想不到的副作用，并改变程序其他部分的行为。

为了再利用代码，我们通常会诉诸类扩展，这可以产生继承模式的大等级。

![A typical OOP inheritance tree, with five classes and three levels](../../../../original/mdn/guide/using_classes/figure8.1.png)

然而，当一个类只能延伸另一个类时，通常很难对继承进行干净的描述。 通常，我们希望行为多类。在 Java 中，这可以通过接口实现;在 JavaScript 中，可以通过混音。  但最终，还是不太方便。

从更光明的方面来说，类是将我们的代码组织到更高层次的非常强大的方法。  例如，如果没有 `Color` 类，我们可能需要创建十几个通用函数：

```js
function isRed(color) {
  return color.red === 255;
}
function isValidColor(color) {
  return (
    color.red >= 0 &&
    color.red <= 255 &&
    color.green >= 0 &&
    color.green <= 255 &&
    color.blue >= 0 &&
    color.blue <= 255
  );
}
// …
```

但是，用类，我们可以把它们全部集合在 `Color` 命名空间下，这提高了可读性。  此外，引入私人字段，让我们可以隐藏下游用户的某些数据，从而创建了干净的 API。

一般来说，当想要创建存储自己内部数据并暴露大量行为的对象时，应当考虑使用类。 以内置 JavaScript 类为例：

- [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) 和 [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) 类存储了元素集，并允许你使用 `get()`，`set()`，`has()` 等键访问。
- [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) 类存储日期为 Unix 时间戳(一个数字)，并允许你格式化，更新，并读取单个日期组件。
- [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) 类存储了特定例外的信息，包括错误消息，堆栈跟踪，原因等。它是少数拥有丰富继承结构的类型机车之一：有多个内置的类型机车，如 [`TypeError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError) 型机车和 [`ReferenceError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError) 型机车，可延伸 `Error`。在错误的情况下，这种继承允许精炼错误的语义：每个错误类代表一个特定的类型错误，可以很容易地用 [`instanceof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof) 检查。

JavaScript 提供了以面向犬科对象的方式组织你的代码的机制，但是否以及如何使用它完全由程序员斟酌决定。
