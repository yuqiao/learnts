# 类

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/classes.md) · [译文目录](../README.md)

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes'> 类(MDN) </a> </p>
</blockquote>

TypeScript 对 ES2015 中引入的 `class` 关键词表示全力支持。

与其他 JavaScript 语言特征一样，TypeScript 增加了类型标注和其他语法，以允许你表达类与其他类型的关系。

## 类成员

这是最基本的类 - 一个空的：

```ts twoslash
class Point {}
```

这个类还不是很有用，所以我们开始增加一些成员。

### 字段

字段声明创建一个在类上的可公开写入的属性：

```ts twoslash
// @strictPropertyInitialization: false
class Point {
  x: number;
  y: number;
}

const pt = new Point();
pt.x = 0;
pt.y = 0;
```

和其他位置一样，类型标注是可选的，但如果不指定，则会是隐含的 `any`。

字段也可以有 _ 初始化器_; 当类被即时时这些会自动运行：

```ts twoslash
class Point {
  x = 0;
  y = 0;
}

const pt = new Point();
// Prints 0, 0
console.log(`${pt.x}, ${pt.y}`);
```

> 代码注释译文　打印 0，0 个

就像 `const`，`let`，和 `var` 一样，类属性的初始化器将被用来推断它的类型：

```ts twoslash
// @errors: 2322
class Point {
  x = 0;
  y = 0;
}
// ---cut---
const pt = new Point();
pt.x = "0";
```

#### `--strictPropertyInitialization`

[`strictPropertyInitialization`](https://www.typescriptlang.org/tsconfig#strictPropertyInitialization) 设置控制类字段是否需要在构造函数中初始化。

```ts twoslash
// @errors: 2564
class BadGreeter {
  name: string;
}
```

```ts twoslash
class GoodGreeter {
  name: string;

  constructor() {
    this.name = "hello";
  }
}
```

注意字段需要初始化_在构造函数本身_。  TypeScript 不分析方法，你从构造函数中引用来检测初始化，因为一个衍生的类可能会超越这些方法，无法初始化成员。

如果你打算通过构造函数以外的手段( 例如，外部库可能正在为你填写你的类部分内容) 绝对初始化一个字段，你可以使用 _ deminite 指派断言运算符_，`!`：

```ts twoslash
class OKGreeter {
  // Not initialized, but no error
  name!: string;
}
```

> 代码注释译文　未初始化，但没有错误

### `readonly`

字段可能与 `readonly` 修改符的前缀。  这阻止了构造函数以外的任务到外地。

```ts twoslash
// @errors: 2540 2540
class Greeter {
  readonly name: string = "world";

  constructor(otherName?: string) {
    if (otherName !== undefined) {
      this.name = otherName;
    }
  }

  err() {
    this.name = "not ok";
  }
}
const g = new Greeter();
g.name = "also not ok";
```

### 构造函数

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor'> 构造函数(MDN) </a> <br/>
   </p>
</blockquote>

类构造函数与函数非常相似。  你可以添加类型标注的参数，默认值，以及重载：

```ts twoslash
class Point {
  x: number;
  y: number;

  // Normal signature with defaults
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
}
```

> 代码注释译文　默认的普通签名

```ts twoslash
class Point {
  x: number = 0;
  y: number = 0;

  // Constructor overloads
  constructor(x: number, y: number);
  constructor(xy: string);
  constructor(x: string | number, y: number = 0) {
    // Code logic here
  }
}
```

> 代码注释译文　构造函数重载 ｜ 这里的代码逻辑

类构造函数签名和函数签名签名之间只有几处差异：

- 构造函数不能有类型参数 - 这些属于外类的申报，我们以后会知道。
- 构造函数不能有返回类型标注 - 类例类型总是返回的东西

#### 调用父类构造函数

和 JavaScript 一样，如果你有一个底座类，你需要先在构造函数体中呼叫 `super();`，然后使用任何 `this.` 成员：

```ts twoslash
// @errors: 17009
class Base {
  k = 4;
}

class Derived extends Base {
  constructor() {
    // Prints a wrong value in ES5; throws exception in ES6
    console.log(this.k);
    super();
  }
}
```

> 代码注释译文　打印错误的 ES5 值; 丢弃例外值 ES6

忘记给 `super` 打电话是 JavaScript 中容易犯的错误，但 TypeScript 会在必要的时候告诉你。

### 方法

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions'> 方法定义 </a> <br/>
   </p>
</blockquote>

类上的函数属性称为_方法_。  方法可以使用所有与函数和构造函数相同的类型标注：

```ts twoslash
class Point {
  x = 10;
  y = 10;

  scale(n: number): void {
    this.x *= n;
    this.y *= n;
  }
}
```

除了标准类型标注，TypeScript 没有在方法中添加其他新内容。

请注意，在方法体内，仍然必须通过 `this.` 进入球场和其他方法。  方法体中不合格的名字将永远指所附作用域中的一些内容：

```ts twoslash
// @errors: 2322
let x: number = 0;

class C {
  x: string = "hello";

  m() {
    // This is trying to modify 'x' from line 1, not the class property
    x = "world";
  }
}
```

> 代码注释译文　这是试图从 1 号线修改“ x ”，而不是类属性

### Getter / Setter

类也可以有 _ 存取器_：

```ts twoslash
class C {
  _length = 0;
  get length() {
    return this._length;
  }
  set length(value) {
    this._length = value;
  }
}
```

> 注意，一个字段后置的无额外逻辑的获取/设置对在 JavaScript 中非常少用。
> 公域曝光在获取/设定操作中不需要添加逻辑，则可以。

TypeScript 对接入者有一些特殊的推论规则：

- 如果 `get` 存在但无 `set`，属性自动为 `readonly`
- 如果设置器参数的类型不指定，则从获取器的返回类型推断

自 [TypeScript 4.3](https://devblogs.microsoft.com/typescript/announcing-typescript-4-3/) 起，可以拥有不同类型的接入器进行获取和设置。

```ts twoslash
class Thing {
  _size = 0;

  get size(): number {
    return this._size;
  }

  set size(value: string | number | boolean) {
    let num = Number(value);

    // Don't allow NaN, Infinity, etc

    if (!Number.isFinite(num)) {
      this._size = 0;
      return;
    }

    this._size = num;
  }
}
```

> 代码注释译文　不许纳恩，无限等

### 索引签名

类可以声明索引签名;这些工作与 [其他对象类型的索引签名](object-types.md) 相同：

```ts twoslash
class MyClass {
  [s: string]: boolean | ((s: string) => boolean);

  check(s: string) {
    return this[s] as boolean;
  }
}
```

由于索引签名类型也需要捕获方法的类型，因此使用这些类型并不容易。 一般来说，最好把索引数据存储在另一个地方，而不是在类实例本身上。

## 类继承

与其他具有面向对象特征的语言一样，JavaScript 中的类可以从基数类继承。

### `implements` 子句

你可以使用 `implements` 条来检查类是否满足了特定的 `interface`。如果类无法正确执行，则会发出错误：

```ts twoslash
// @errors: 2420
interface Pingable {
  ping(): void;
}

class Sonar implements Pingable {
  ping() {
    console.log("ping!");
  }
}

class Ball implements Pingable {
  pong() {
    console.log("pong!");
  }
}
```

类也可能执行多个接口，例如。 `class C implements A, B {`。

#### 注意事项

需要理解的是，`implements` 条款只是检查类可以被作为接口类型处理。  它不会改变类的类型或者它的方法_at all_。  一个常见的错误来源是假设 `implements` 条款会改变类类型 - 它不会！

```ts twoslash
// @errors: 7006
interface Checkable {
  check(name: string): boolean;
}

class NameChecker implements Checkable {
  check(s) {
    // Notice no error here
    return s.toLowerCase() === "ok";
    //         ^?
  }
}
```

> 代码注释译文　注意这里没有错误

在这个例子中，我们也许期望 `s` 的类型会受到 `check` 的 `name: string` 参数的影响。  这不是 - `implements` 条款不会改变类体的检查方式或推断它的类型。

同样，执行带有可选属性的接口不会产生属性：

```ts twoslash
// @errors: 2339
interface A {
  x: number;
  y?: number;
}
class C implements A {
  x = 0;
}
const c = new C();
c.y = 10;
```

### `extends` 子句

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends'> 扩展关键词 (MDN) </a> <br/>
   </p>
</blockquote>

类可以从一个底座类中得到 `extend`. 衍生的类拥有其基础类的所有属性和方法，也可以定义额外的成员。

```ts twoslash
class Animal {
  move() {
    console.log("Moving along!");
  }
}

class Dog extends Animal {
  woof(times: number) {
    for (let i = 0; i < times; i++) {
      console.log("woof!");
    }
  }
}

const d = new Dog();
// Base class method
d.move();
// Derived class method
d.woof(3);
```

> 代码注释译文　基数类方法 ｜ 衍生类方法

#### 覆写方法

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super'> 超级关键词 (MDN) </a> <br/>
   </p>
</blockquote>

衍生的类也可以覆盖一个基数类字段或属性。  你可以使用 `super.` 语法访问基数类方法。 注意，由于 JavaScript 类是一个简单的查找对象，所以不存在"超级字段"的概念。

TypeScript 强制说，一个衍生的类总是其基数类的子类型。

例如，这里有一个法律方法可以推翻一个方法：

```ts twoslash
class Base {
  greet() {
    console.log("Hello, world!");
  }
}

class Derived extends Base {
  greet(name?: string) {
    if (name === undefined) {
      super.greet();
    } else {
      console.log(`Hello, ${name.toUpperCase()}`);
    }
  }
}

const d = new Derived();
d.greet();
d.greet("reader");
```

衍生的类必须遵循其基础类合同。 记住，通过一个底类的参考，来指代一个衍生出来的类实例是非常常见的(而且总是合法的！)。

```ts twoslash
class Base {
  greet() {
    console.log("Hello, world!");
  }
}
class Derived extends Base {}
const d = new Derived();
// ---cut---
// Alias the derived instance through a base class reference
const b: Base = d;
// No problem
b.greet();
```

> 代码注释译文　通过一个底底类引用来替代衍生实例 ｜ 没问题

如果 `Derived` 没有遵守 `Base` 的合同呢？

```ts twoslash
// @errors: 2416
class Base {
  greet() {
    console.log("Hello, world!");
  }
}

class Derived extends Base {
  // Make this parameter required
  greet(name: string) {
    console.log(`Hello, ${name.toUpperCase()}`);
  }
}
```

> 代码注释译文　使此参数成为必需

如果尽管有错误，我们还是会编译这个代码，这个样本会崩溃：

```ts twoslash
declare class Base {
  greet(): void;
}
declare class Derived extends Base {}
// ---cut---
const b: Base = new Derived();
// Crashes because "name" will be undefined
b.greet();
```

> 代码注释译文　崩溃，因为“ 姓名” 将不明

#### 仅类型字段声明

当 `target >= ES2022` 或 [`useDefineForClassFields`](https://www.typescriptlang.org/tsconfig#useDefineForClassFields) 是 `true` 时，类字段在母类构造函数完成后初始化，覆盖父类设定的任何值。这可能是个问题，因为你只想为继承的字段重新声明一个更准确的类型。要处理这些案例，可以写 `declare`，向 TypeScript 表示本字段声明不应有运行时效果。

```ts twoslash
interface Animal {
  dateOfBirth: any;
}

interface Dog extends Animal {
  breed: any;
}

class AnimalHouse {
  resident: Animal;
  constructor(animal: Animal) {
    this.resident = animal;
  }
}

class DogHouse extends AnimalHouse {
  // Does not emit JavaScript code,
  // only ensures the types are correct
  declare resident: Dog;
  constructor(dog: Dog) {
    super(dog);
  }
}
```

> 代码注释译文　不发出 JavaScript 代码， ｜ 只确保类型正确

#### 初始化顺序

JavaScript 类初始化的顺序在某些情况下可能令人惊讶。  让我们来考虑这个代码：

```ts twoslash
class Base {
  name = "base";
  constructor() {
    console.log("My name is " + this.name);
  }
}

class Derived extends Base {
  name = "derived";
}

// Prints "base", not "derived"
const d = new Derived();
```

> 代码注释译文　打印“ 碱”，而不是“ 衍生”

这里发生了什么？

JavaScript 定义的类初始化顺序为：

- 基础类字段已初始化
- 基数类构造函数运行
- 衍生的类字段已初始化
- 衍生的类构造函数运行

这意味着基座类构造函数在自己的构造函数期间看到了自己的 `name` 值，因为衍生出来的类场初始化还没有运行。

#### 继承内置类型

> 注：如果你不打算继承内置的类型，如 `Array`，`Error`，`Map` 等，或者你的编译目标被明确设定为 `ES6` / `ES2015` 或以上，你可以跳过本节。

在 ES2015 中，构造函数中，返回一个对象的默认值为 `this`，以替代 `super(...)` 中的任何调用者。 生成的构造函数代码必须捕获任何 `super(...)` 的潜在返回值，并替换为 `this`。

因此，子类 `Error`，`Array` 等可能不再如预期的那样工作。这是因为 `Error`，`Array` 的构造函数函数，类似者使用 ECMAScript 6 的 `new.target` 来调整原型链;然而，在 ECMAScript 5.中引用构造函数时，无法保证 `new.target` 的值。其他下层编译器一般默认有相同的限制。

如下类：

```ts twoslash
class MsgError extends Error {
  constructor(m: string) {
    super(m);
  }
  sayHello() {
    return "hello " + this.message;
  }
}
```

可能发现：

- 方法可能就是 `undefined` 在通过构建这些子类而返回的对象上，所以调用 `sayHello` 会导致错误。
- `instanceof` 会被子类的例和它们的例间打破，因此 `(new MsgError()) instanceof MsgError` 会返回 `false`。

作为建议，你可以在任何 `super(...)` 呼叫后立即手动调整原型。

```ts twoslash
class MsgError extends Error {
  constructor(m: string) {
    super(m);

    // Set the prototype explicitly.
    Object.setPrototypeOf(this, MsgError.prototype);
  }

  sayHello() {
    return "hello " + this.message;
  }
}
```

> 代码注释译文　明确设定原型。

然而，`MsgError` 的任何子类也都必须手动设置原型。  对于不支持 [`Object.setPrototypeOf`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf) 的运行时，你可能可以使用 [`__proto__`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)。

很遗憾 [这些变通办法不会在互联网探索者 10 和之前工作](<https://msdn.microsoft.com/en-us/library/s4esdbwz(v=vs.94) .aspx>) (中文(简体) )。  一个可以手动将方法从原型复制到实例本身(即。  `MsgError.prototype` 上 `this`)，但原型链本身无法固定。

## 成员可见性

你可以使用 TypeScript 来控制方法或属性是否可见于类以外的代码。

### `public`

类成员的默认可见度为 `public`.  `public` 成员可以在下列任何地方访问：

```ts twoslash
class Greeter {
  public greet() {
    console.log("hi!");
  }
}
const g = new Greeter();
g.greet();
```

由于 `public` 已经是默认的能见度修饰器，所以你从来就不需要_需要_将其写在类成员上，但可能出于风格/可读性的原因选择这样做。

### `protected`

`protected` 成员只可见于他们被声明加入的类的子类。

```ts twoslash
// @errors: 2445
class Greeter {
  public greet() {
    console.log("Hello, " + this.getName());
  }
  protected getName() {
    return "hi";
  }
}

class SpecialGreeter extends Greeter {
  public howdy() {
    // OK to access protected member here
    console.log("Howdy, " + this.getName());
    //                          ^^^^^^^^^^^^^^
  }
}
const g = new SpecialGreeter();
g.greet(); // OK
g.getName();
```

> 代码注释译文　OK 访问这里受保护的成员

#### 暴露 `protected` 成员

衍生出来的类需要遵循他们的底部类合同，但可能选择暴露一个具有更多能力的底部类的子类型。 包括使 `protected` 成员 `public`：

```ts twoslash
class Base {
  protected m = 10;
}
class Derived extends Base {
  // No modifier, so default is 'public'
  m = 15;
}
const d = new Derived();
console.log(d.m); // OK
```

> 代码注释译文　没有修改符，所以默认为“ public”

注意 `Derived` 已经可以自由读写 `m`，因此这并不能有意义地改变这种局面的"安全"。  这里需要注意的是，在衍生的类中，我们需要小心地重复 `protected` 修饰剂，如果这种暴露不是故意的。

#### 跨层级的 `protected` 访问

TypeScript 不允许访问类等级中兄弟类的 `protected` 成员：

```ts twoslash
// @errors: 2446
class Base {
  protected x: number = 1;
}
class Derived1 extends Base {
  protected x: number = 5;
}
class Derived2 extends Base {
  f1(other: Derived2) {
    other.x = 10;
  }
  f2(other: Derived1) {
    other.x = 10;
  }
}
```

这是因为 `Derived2` 中的 `x` 访问应该只从 `Derived2` 的子类中合法，`Derived1` 不是其中一个。  此外，如果访问 `x` 以电子邮件方式发送 `Derived1` 使用基准类参考，

另见 [为什么我不能从一个衍生类中获取一个受保护成员？](https://blogs.msdn.microsoft.com/ericlippert/2005/11/09/why-cant-i-access-a-protected-member-from-a-derived-class/)，它更解释了 C#关于同一主题的推理。

### `private`

`private` 类似 `protected`，但甚至不允许从子类进入成员：

```ts twoslash
// @errors: 2341
class Base {
  private x = 0;
}
const b = new Base();
// Can't access from outside the class
console.log(b.x);
```

> 代码注释译文　无法从类外部进入

```ts twoslash
// @errors: 2341
class Base {
  private x = 0;
}
// ---cut---
class Derived extends Base {
  showX() {
    // Can't access in subclasses
    console.log(this.x);
  }
}
```

> 代码注释译文　无法进入子类

由于 `private` 成员无法在衍生类中可见，衍生类无法增加其能见度：

```ts twoslash
// @errors: 2415
class Base {
  private x = 0;
}
class Derived extends Base {
  x = 1;
}
```

#### 跨实例的 `private` 访问

不同的 OOP 语言对于同一类的不同实例能否访问对方的 `private` 成员有分歧。  虽然 Java，C#，C++，Swift，和 PHP 等语言允许这样，但 Ruby 却不允许。

TypeScript 确实允许交叉连接 `private` 访问：

```ts twoslash
class A {
  private x = 10;

  public sameAs(other: A) {
    // No error
    return other.x === this.x;
  }
}
```

> 代码注释译文　无错误

#### 注意事项

和 TypeScript 的类型系统的其他方面一样，`private` 和 `protected` [仅在类型检查期间执行](https://www.typescriptlang.org/play?removeComments=true&target=99&ts=4.3.4#code/PTAEGMBsEMGddAEQPYHNQBMCmVoCcsEAHPASwDdoAXLUAM1K0gwQFdZSA7dAKWkoDK4MkSoByBAGJQJLAwAeAWABQIUH0HDSoiTLKUaoUggAW+DHorUsAOlABJcQlhUy4KpACeoLJzrI8cCwMGxU1ABVPIiwhESpMZEJQTmR4lxFQaQxWMm4IZABbIlIYKlJkTlDlXHgkNFAAbxVQTIAjfABrAEEC5FZOeIBeUAAGAG5mmSw8WAroSFIqb2GAIjMiIk8VieVJ8Ar01ncAgAoASkaAXxVr3dUwGoQAYWpMHBgCYn1rekZmNg4eUi0Vi2icoBWJCsNBWoA6WE8AHcAiEwmBgTEtDovtDaMZQLM6PEoQZbA5wSk0q5SO4vD4-AEghZoJwLGYEIRwNBoqAzFRwCZCFUIlFMXECdSiAhId8YZgclx0PsiiVqOVOAAaUAFLAsxWgKiC35MFigfC0FKgSAVVDTSyk+W5dB4fplHVVR6gF7xJrKFotEk-HXIRE9PoDUDDcaTAPTWaceaLZYQlmoPBbHYx-KcQ7HPDnK43FQqfY5+IMDDISPJLCIuqoc47UsuUCofAME3Vzi1r3URvF5QV5A2STtPDdXqunZDgDaYlHnTDrrEAF0dm28B3mDZg6HJwN1+2-hg57ulwNV2NQGoZbjYfNrYiENBwEFaojFiZQK08C-4fFKTVCozWfTgfFgLkeT5AUqiAA)。

这意味着 JavaScript 运行时构造像 `in` 或简单的属性检索功能仍然可以访问 `private` 或 `protected` 成员：

```ts twoslash
class MySafe {
  private secretKey = 12345;
}
```

```js
// In a JavaScript file...
const s = new MySafe();
// Will print 12345
console.log(s.secretKey);
```

> 代码注释译文　在 JavaScript 文件中..。 ｜ 将打印 12345

`private` 也允许在类型检查期间使用括号表示的调用。 这使得 `private` - 已声明的字段有可能更容易进入单位测试等东西，缺点是这些字段是_soft private_，不严格强制隐私。

```ts twoslash
// @errors: 2341
class MySafe {
  private secretKey = 12345;
}

const s = new MySafe();

// Not allowed during type checking
console.log(s.secretKey);

// OK
console.log(s["secretKey"]);
```

> 代码注释译文　类型检查期间不允许

与 TypeScripts 的 `private` 不同，JavaScript 的 [私人领域](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_class_fields)(`#`)在编译后保持私密，不提供前述的逃生舱门，如括号注解访问，使其成为_硬私密_。

```ts twoslash
class Dog {
  #barkAmount = 0;
  personality = "happy";

  constructor() {}
}
```

```ts twoslash
// @target: esnext
// @showEmit
class Dog {
  #barkAmount = 0;
  personality = "happy";

  constructor() {}
}
```

在编译到 ES2021 或更少时，TypeScript 会使用弱马普斯来代替 `#`。

```ts twoslash
// @target: es2015
// @showEmit
class Dog {
  #barkAmount = 0;
  personality = "happy";

  constructor() {}
}
```

如果你需要保护类中的值免受恶意角色的伤害，你应该使用提供硬运行时隐私的机制，如关闭，弱磁盘，或私有字段。 注意这些在运行时期间添加的隐私检查可能会影响性能。

## 静态成员

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static'> 静态成员(MDN) </a> <br/>
   </p>
</blockquote>

类可能拥有 `static` 成员。  这些成员与类的某个特定例子无关。 可以通过类构造函数对象本身访问：

```ts twoslash
class MyClass {
  static x = 0;
  static printX() {
    console.log(MyClass.x);
  }
}
console.log(MyClass.x);
MyClass.printX();
```

静态成员还可以使用相同的 `public`，`protected`，和 `private` 的能见度修饰：

```ts twoslash
// @errors: 2341
class MyClass {
  private static x = 0;
}
console.log(MyClass.x);
```

静态成员也继承：

```ts twoslash
class Base {
  static getGreeting() {
    return "Hello world";
  }
}
class Derived extends Base {
  myGreeting = Derived.getGreeting();
}
```

### 特殊的静态名称

通常不安全/无法从 `Function` 原型中覆盖属性。  由于类本身是函数，可以和 `new` 一起引用，所以某些 `static` 名称不能使用。  函数属性类似 `name`，`length`，`call` 等，不能定义为 `static` 成员：

```ts twoslash
// @errors: 2699
class S {
  static name = "S!";
}
```

### 为什么没有静态类？

TypeScript(和 JavaScript)的构造不具有与 C#等同的叫 `static class` 的构造。

这些构造_只_存在是因为这些语言迫使所有数据和函数都存在于类中;因为 TypeScript 中不存在这种限制，所以不需要它们。 只有一个实例的类通常只是作为普通的_object_在 JavaScript / TypeScript 中表示。

例如，我们不需要 TypeScript 中的"静态类"语法，因为一个普通对象(甚至顶级函数)也会同样完成这个任务：

```ts twoslash
// Unnecessary "static" class
class MyStaticClass {
  static doSomething() {}
}

// Preferred (alternative 1)
function doSomething() {}

// Preferred (alternative 2)
const MyHelperObject = {
  dosomething() {},
};
```

> 代码注释译文　不必要的“ static” 类 ｜ 首选(备选案文 1) ｜ 首选(备选案文 2)

## 类中的 `static` 块

静态块允许你用自己的作用域来写一个语句序列，可以访问包含类的私有字段。  这意味着我们可以写出初始化代码，具备所有写声明的能力，不泄露变量，并完全进入我们的类内部。

```ts twoslash
declare function loadLastInstances(): any[]
// ---cut---
class Foo {
    static #count = 0;

    get count() {
        return Foo.#count;
    }

    static {
        try {
            const lastInstances = loadLastInstances();
            Foo.#count += lastInstances.length;
        }
        catch {}
    }
}
```

## 泛型类

类，与接口差不多，可以是泛型。  当泛型类与 `new` 被即时化时，其类型参数被推断出与函数呼叫中相同的方式：

```ts twoslash
class Box<Type> {
  contents: Type;
  constructor(value: Type) {
    this.contents = value;
  }
}

const b = new Box("hello!");
//    ^?
```

类可以使用泛型约束，默认方式与接口相同。

### 静态成员中的类型参数

这部法典不合法，可能也不清楚为什么：

```ts twoslash
// @errors: 2302
class Box<Type> {
  static defaultValue: Type;
}
```

记住类型总是被完全抹去！运行时时，只有_1_`Box.defaultValue` 属性位。  这意味着设置 `Box<string>.defaultValue`(如果可能的话)将_也__更改 `Box<number>.defaultValue` - 情况不妙。  泛型类的 `static` 成员永远不能指：类的类型参数。

## 类的运行时 `this`

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this'> 此关键词 (MDN) </a> <br/>
   </p>
</blockquote>

必须记住 TypeScript 并没有改变 JavaScript 的运行时行为，JavaScript 也因为有一些奇特的运行时行为而有些出名。

JavaScript 对 `this` 的处理的确不寻常：

```ts twoslash
class MyClass {
  name = "MyClass";
  getName() {
    return this.name;
  }
}
const c = new MyClass();
const obj = {
  name: "obj",
  getName: c.getName,
};

// Prints "obj", not "MyClass"
console.log(obj.getName());
```

> 代码注释译文　打印"Obj"，而不是"MyClass"

长篇短篇，默认情况下，函数内部的 `this` 值取决于函数是如何被称作_。  在这个例子中，由于函数是通过 `obj` 的引用调用，因此其 `this` 的值是 `obj` 而不是类的例。

这种事你很少想发生！TypeScript 提供了一些减轻或防止这种错误的方法。

### 箭头函数

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions'> 箭函数(MDN) </a> <br/>
   </p>
</blockquote>

如果有一个函数，它常常会以失去其 `this` 上下文的方式被调用，那么使用箭头函数属性而不是方法定义是有意义的：

```ts twoslash
class MyClass {
  name = "MyClass";
  getName = () => {
    return this.name;
  };
}
const c = new MyClass();
const g = c.getName;
// Prints "MyClass" instead of crashing
console.log(g());
```

> 代码注释译文　打印“ MyClass” 而不是崩溃

这一点有某些权衡：

- `this` 值在运行时时保证正确，即使代码没有与 TypeScript 检查
- 这将使用更多的内存，因为每个类实例都会有自己的函数副本用这种方式定义。
- 无法在衍生的类中使用 `super.getName`，因为原型链中没有条目可以获取底部类方法。

### `this` 参数

在方法或函数定义中，一个命名为 `this` 的初始参数在 TypeScript 中具有特殊意义。  这些参数在编译过程中被擦除：

```ts twoslash
type SomeType = any;
// ---cut---
// TypeScript input with 'this' parameter
function fn(this: SomeType, x: number) {
  /* ... */
}
```

> 代码注释译文　TypeScript 输入“ this” 参数

```js
// JavaScript output
function fn(x) {
  /* ... */
}
```

> 代码注释译文　JavaScript 输出

TypeScript 检查，调用带有 `this` 参数的函数时，要正确上下文。 与其使用箭头函数，我们可以在方法定义中添加一个 `this` 参数，静态执行，方法被叫正确：。

```ts twoslash
// @errors: 2684
class MyClass {
  name = "MyClass";
  getName(this: MyClass) {
    return this.name;
  }
}
const c = new MyClass();
// OK
c.getName();

// Error, would crash
const g = c.getName;
console.log(g());
```

> 代码注释译文　错误，会崩溃

这个方法使箭头函数方法的反折中：

- JavaScript 呼叫者可能仍然不正确使用类方法，但没有意识到
- 每类定义只分配一个函数，而不是每类个实例一个
- 碱性方法定义仍然可以通过 `super` 调用。

## `this` 类型

在类中，一个称为 `this` 的特殊类型指_动力学_指当前类的类型。  让我们看看这有什么用：

```ts twoslash
class Box {
  contents: string = "";
  set(value: string) {
//  ^?
    this.contents = value;
    return this;
  }
}
```

这里，TypeScript 推断 `set` 中的返回类型是 `this`，而不是 `Box`.  现在让我们做一个 `Box` 的子类：

```ts twoslash
class Box {
  contents: string = "";
  set(value: string) {
    this.contents = value;
    return this;
  }
}
// ---cut---
class ClearableBox extends Box {
  clear() {
    this.contents = "";
  }
}

const a = new ClearableBox();
const b = a.set("hello");
//    ^?
```

你也可以在参数类型标注中使用 `this`：

```ts twoslash
class Box {
  content: string = "";
  sameAs(other: this) {
    return other.content === this.content;
  }
}
```

这与写入 `other: Box` 不同 -- -- 如果你有衍生的类，它的 `sameAs` 方法现在只接受同样衍生的类的其他实例：

```ts twoslash
// @errors: 2345
class Box {
  content: string = "";
  sameAs(other: this) {
    return other.content === this.content;
  }
}

class DerivedBox extends Box {
  otherContent: string = "?";
}

const base = new Box();
const derived = new DerivedBox();
derived.sameAs(base);
```

### 基于 `this` 的类型护卫

你可以在类和接口的方法返回位置使用 `this is Type`.  当与类型收窄混合时(例如：`if` 语句)，目标对象的类型将缩小到指定的 `Type`。

```ts twoslash
// @strictPropertyInitialization: false
class FileSystemObject {
  isFile(): this is FileRep {
    return this instanceof FileRep;
  }
  isDirectory(): this is Directory {
    return this instanceof Directory;
  }
  isNetworked(): this is Networked & this {
    return this.networked;
  }
  constructor(public path: string, private networked: boolean) {}
}

class FileRep extends FileSystemObject {
  constructor(path: string, public content: string) {
    super(path, false);
  }
}

class Directory extends FileSystemObject {
  children: FileSystemObject[];
}

interface Networked {
  host: string;
}

const fso: FileSystemObject = new FileRep("foo/bar.txt", "foo");

if (fso.isFile()) {
  fso.content;
// ^?
} else if (fso.isDirectory()) {
  fso.children;
// ^?
} else if (fso.isNetworked()) {
  fso.host;
// ^?
}
```

这个基于类型守卫的常用例是允许懒惰地验证某个特定字段。  例如，当 `hasValue` 被校验为真实时，此例会从框内所持有的值中删除一个 `undefined`：

```ts twoslash
class Box<T> {
  value?: T;

  hasValue(): this is { value: T } {
    return this.value !== undefined;
  }
}

const box = new Box<string>();
box.value = "Gameboy";

box.value;
//  ^?

if (box.hasValue()) {
  box.value;
  //  ^?
}
```

## 参数属性

TypeScript 为将一个构造函数参数转换成一个同名和值的类属性提供了特殊的语法。  这些被称为_参数属性_，通过前缀一个构造器参数，其中之一的显式修饰符为 `public`，`private`，`protected`，或 `readonly` 创建。 生成的字段获得这些修改符：

```ts twoslash
// @errors: 2341
class Params {
  constructor(
    public readonly x: number,
    protected y: number,
    private z: number
  ) {
    // No body necessary
  }
}
const a = new Params(1, 2, 3);
console.log(a.x);
//            ^?
console.log(a.z);
```

> 代码注释译文　不需要任何机构

## 类表达式

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/class'> 类表达式 (MDN) </a> <br/>
   </p>
</blockquote>

类表达式与类声明非常相似。 唯一真正的区别是类表达式不需要名字，虽然我们可以通过它们最终会结为的任意识别符来称呼它们：

```ts twoslash
const someClass = class<Type> {
  content: Type;
  constructor(value: Type) {
    this.content = value;
  }
};

const m = new someClass("Hello, world");
//    ^?
```

## 构造函数签名

JavaScript 类与 `new` 运算符同为即时。  鉴于类本身的类型，[实例类型](https://www.typescriptlang.org/docs/handbook/utility-types.html#instancetypetype) 工具类型机车就是这种操作的模型。

```ts twoslash
class Point {
  createdAt: number;
  x: number;
  y: number
  constructor(x: number, y: number) {
    this.createdAt = Date.now()
    this.x = x;
    this.y = y;
  }
}
type PointInstance = InstanceType<typeof Point>

function moveRight(point: PointInstance) {
  point.x += 5;
}

const point = new Point(3, 4);
moveRight(point);
point.x; // => 8
```

## `abstract` 类和成员

类，方法，和 TypeScript 中的字段可能是_abstract_。

_抽象方法_或_抽象字段_是尚未提供执行的。  这些成员必须存在于_抽象类中，不能直接被即时化。

抽象类的作用是作为子类的类基础，这些子类确实执行所有抽象成员。  当一个类没有任何抽象成员时，据说是_concrete_。

让我们看看一个例子：

```ts twoslash
// @errors: 2511
abstract class Base {
  abstract getName(): string;

  printName() {
    console.log("Hello, " + this.getName());
  }
}

const b = new Base();
```

我们不能用 `new` 来即时化 `Base`，因为它是抽象的。  相反，我们需要制定一个衍生的类，并执行抽象成员：

```ts twoslash
abstract class Base {
  abstract getName(): string;
  printName() {}
}
// ---cut---
class Derived extends Base {
  getName() {
    return "world";
  }
}

const d = new Derived();
d.printName();
```

注意，如果我们忘记执行底座类的抽象成员，就会有错误：

```ts twoslash
// @errors: 2515
abstract class Base {
  abstract getName(): string;
  printName() {}
}
// ---cut---
class Derived extends Base {
  // forgot to do anything
}
```

> 代码注释译文　忘记做任何事

### 抽象构造函数签名

有时，你想要接受一些类构造函数函数，生成一个类的实例，它来自一些抽象类。

例如，你可能想要写这个代码：

```ts twoslash
// @errors: 2511
abstract class Base {
  abstract getName(): string;
  printName() {}
}
class Derived extends Base {
  getName() {
    return "";
  }
}
// ---cut---
function greet(ctor: typeof Base) {
  const instance = new ctor();
  instance.printName();
}
```

TypeScript 正正确告诉你，你试图即时化解一个抽象的类。 毕竟，鉴于 `greet` 的定义，写这个代码是完全合法的，最终会构建一个抽象的类：

```ts twoslash
declare const greet: any, Base: any;
// ---cut---
// Bad!
greet(Base);
```

你想要写一个函数，接受一个构造签名的事物：

```ts twoslash
// @errors: 2345
abstract class Base {
  abstract getName(): string;
  printName() {}
}
class Derived extends Base {
  getName() {
    return "";
  }
}
// ---cut---
function greet(ctor: new () => Base) {
  const instance = new ctor();
  instance.printName();
}
greet(Derived);
greet(Base);
```

现在 TypeScript 正确告诉你哪些类构造函数函数可以被引用——`Derived` 可以因为是混凝土，但是 `Base` 不能。

## 类之间的关系

在大多数情况下，TypeScript 中的类被结构比较，与其他类型相同。

例如，这两个类可以用来代替对方，因为两者是相同的：

```ts twoslash
class Point1 {
  x = 0;
  y = 0;
}

class Point2 {
  x = 0;
  y = 0;
}

// OK
const p: Point1 = new Point2();
```

同样，类之间的子类型关系即使没有明确的继承也存在：

```ts twoslash
// @strict: false
class Person {
  name: string;
  age: number;
}

class Employee {
  name: string;
  age: number;
  salary: number;
}

// OK
const p: Person = new Employee();
```

这听起来很直接，但有一些案件似乎比其他案件更陌生。

空类没有成员。  在结构的类型系统中，一个没有成员的类型一般是其他任何东西的超型。  所以，如果写一个空的类(不要！)，任何东西都可以用来代替它：

```ts twoslash
class Empty {}

function fn(x: Empty) {
  // can't do anything with 'x', so I won't
}

// All OK!
fn(window);
fn({});
fn(fn);
```

> 代码注释译文　没办法用"x"做任何事，所以我不会 ｜ 全部 OK 号！
