# 对象类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/object-types.md) · [译文目录](../README.md)

JavaScript 中，我们分组和传递数据的根本方式是通过对象。  在 TypeScript 中，我们通过 _object 类型来表示这些类型。

我们看到，他们可以匿名：

```ts twoslash
function greet(person: { name: string; age: number }) {
  //                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  return "Hello " + person.name;
}
```

或可以用接口或：

```ts twoslash
interface Person {
  //      ^^^^^^
  name: string;
  age: number;
}

function greet(person: Person) {
  return "Hello " + person.name;
}
```

或类型别名键：

```ts twoslash
type Person = {
  // ^^^^^^
  name: string;
  age: number;
};

function greet(person: Person) {
  return "Hello " + person.name;
}
```

以上三个例子中，我们写了函数，取出包含属性 `name`(必须是 `string`)和 `age`(必须是 `number`)的对象。

## 快速参考

我们有两张 [`type` 和 `interface`](https://www.typescriptlang.org/cheatsheets) 的速查表如果你想一眼看每一天的重要语法

## 属性修饰符

对象类型中的每个属性可以指定几个方面：类型，属性是否是可选的，属性是否可以写给。

### 可选属性

大部分时间，我们会发现自己处理的对象_ might_有属性的设定。  在这种情况下，我们可以通过在名字的结尾加上一个问号(`?`)来标记这些属性为_可选_。

```ts twoslash
interface Shape {}
declare function getShape(): Shape;

// ---cut---
interface PaintOptions {
  shape: Shape;
  xPos?: number;
  //  ^
  yPos?: number;
  //  ^
}

function paintShape(opts: PaintOptions) {
  // ...
}

const shape = getShape();
paintShape({ shape });
paintShape({ shape, xPos: 100 });
paintShape({ shape, yPos: 100 });
paintShape({ shape, xPos: 100, yPos: 100 });
```

在这个例子中，`xPos` 和 `yPos` 都被认为是可选的。  我们可以选择提供其中之一，所以上面的每一个呼叫 `paintShape` 都是有效的。  所有可选性都说，如果属性 _is_设置，则最好有一个特定的类型。

也可以读属性，但当我们用 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 时，TypeScript 会告诉我们他们有可能是 `undefined`。

```ts twoslash
interface Shape {}
declare function getShape(): Shape;

interface PaintOptions {
  shape: Shape;
  xPos?: number;
  yPos?: number;
}

// ---cut---
function paintShape(opts: PaintOptions) {
  let xPos = opts.xPos;
  //              ^?
  let yPos = opts.yPos;
  //              ^?
  // ...
}
```

JavaScript 中，即使属性从未设定过，我们仍然可以访问它——它只是会给我们 `undefined` 的值。  我们只能通过检查来特别处理 `undefined`。

```ts twoslash
interface Shape {}
declare function getShape(): Shape;

interface PaintOptions {
  shape: Shape;
  xPos?: number;
  yPos?: number;
}

// ---cut---
function paintShape(opts: PaintOptions) {
  let xPos = opts.xPos === undefined ? 0 : opts.xPos;
  //  ^?
  let yPos = opts.yPos === undefined ? 0 : opts.yPos;
  //  ^?
  // ...
}
```

注意，这种设置未指定值的默认值的模式非常常见，以至于 JavaScript 有语法支持它。

```ts twoslash
interface Shape {}
declare function getShape(): Shape;

interface PaintOptions {
  shape: Shape;
  xPos?: number;
  yPos?: number;
}

// ---cut---
function paintShape({ shape, xPos = 0, yPos = 0 }: PaintOptions) {
  console.log("x coordinate at", xPos);
  //                             ^?
  console.log("y coordinate at", yPos);
  //                             ^?
  // ...
}
```

我们在这里用 [a 解构模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) 来表示 `paintShape` 的参数，并且提供了 `xPos` 和 `yPos` 的 [默认值](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#Default_values).  现在 `xPos` 和 `yPos` 都绝对存在于 `paintShape` 的体内，但任何呼叫者都可以选择 `paintShape`。

> 注意目前无法将类型标注置于解构模式中。
> 这是因为以下语法在 JavaScript 中已经表示不同的意思。
>
> ```ts twoslash
> // @noImplicitAny: false
> // @errors: 2552 2304
> interface Shape {}
> declare function render(x: unknown);
> // ---cut---
> function draw({ shape: Shape, xPos: number = 100 /*...*/ }) {
>   render(shape);
>   render(xPos);
> }
> ```
>
> 在解构的对象图案中，`shape: Shape` 的意思是"将属性 `shape` 涂抹，并在当地重新定义为名为 `Shape` 的变量"。
> 同样，`xPos: number` 创建了一个变量，命名为 `number`，其值基于参数的 `xPos`。

### 只读属性

属性也可以被标记为 `readonly` 表示 TypeScript.  虽然它不会改变运行时的任何行为，但标记为 `readonly` 的属性在类型 - 检查时无法写入。

```ts twoslash
// @errors: 2540
interface SomeType {
  readonly prop: string;
}

function doSomething(obj: SomeType) {
  // We can read from 'obj.prop'.
  console.log(`prop has the value '${obj.prop}'.`);

  // But we can't re-assign it.
  obj.prop = "hello";
}
```

> 代码注释译文　我们可以从"obj.prop"读到。 ｜ 但不能重调。

使用 `readonly` 修饰语并不一定意味着一个值完全是不可变——或者换句话说，其内部内容不能被改变。 意思是属性本身不能被重写到。

```ts twoslash
// @errors: 2540
interface Home {
  readonly resident: { name: string; age: number };
}

function visitForBirthday(home: Home) {
  // We can read and update properties from 'home.resident'.
  console.log(`Happy birthday ${home.resident.name}!`);
  home.resident.age++;
}

function evict(home: Home) {
  // But we can't write to the 'resident' property itself on a 'Home'.
  home.resident = {
    name: "Victor the Evictor",
    age: 42,
  };
}
```

> 代码注释译文　我们可以读和刷新属性从'home.munit'。 ｜ 但我们不能给"居民"属性自己写上"家"。

管理 `readonly` 含义的预期很重要。  在 TypeScript 开发期间，在如何使用对象上表示意向是有用的。  TypeScript 在检查这些类型是否兼容时，不考虑两个类型上的属性是否为 `readonly`，因此 `readonly` 属性也可以通过别名来改变。

```ts twoslash
interface Person {
  name: string;
  age: number;
}

interface ReadonlyPerson {
  readonly name: string;
  readonly age: number;
}

let writablePerson: Person = {
  name: "Person McPersonface",
  age: 42,
};

// works
let readonlyPerson: ReadonlyPerson = writablePerson;

console.log(readonlyPerson.age); // prints '42'
writablePerson.age++;
console.log(readonlyPerson.age); // prints '43'
```

> 代码注释译文　打印“ 42 ” ｜ 打印“ 43 ”

使用 [绘图修改器](mapped-types.md)，可以删除 `readonly` 属性。

### 索引签名

有时你并不事先知道类型的属性的所有名称，但你知道值的形状。

在这种情况下，你可以使用索引签名来描述可能的值的类型，例如：

```ts twoslash
declare function getStringArray(): StringArray;
// ---cut---
interface StringArray {
  [index: number]: string;
}

const myArray: StringArray = getStringArray();
const secondItem = myArray[1];
//     ^?
```

上面，我们有一个 `StringArray` 接口，它有一个索引签名。此索引签名表示，`StringArray` 与 `number` 索引时，它会返回 `string`。

只有部分类型被允许用于索引签名属性：`string`，`number`，`symbol`，模板字符串模式，以及联合类型只包含这些。

<details>
<summary> 支持多个索引器的类型是可能的..。</summary> <p> 支持多个索引器的类型是可能的。注意，在同时使用 `number` 和 `string` 索引器时，类型从数字索引器返回时，必须是类型从字符串索引器返回的子类型。这是因为在用 <code> 编号 </code> 进行索引时，JavaScript 会实际将它转换成 <code> 字符串 </code>，然后才索引成对象。这意味着与 <code> 100 </code> (a <code> number </code>)的索引是和与 <code>"100" </code> (a <code> 字符串 </code>)的索引一样的，所以两者需要保持一致。</p>

```ts twoslash
// @errors: 2413
// @strictPropertyInitialization: false
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

// Error: indexing with a numeric string might get you a completely separate type of Animal!
interface NotOkay {
  [x: number]: Animal;
  [x: string]: Dog;
}
```

> 代码注释译文　错误：用数字字符串索引可能会给你一个完全独立的类型动物！

</details>

虽然字符串索引签名是描述"词典"模式的有力方法，但他们也强制要求所有属性都符合他们的返回类型。这是因为一个字符串指数声明 `obj.property` 也可以作为 `obj["property"]` 使用。在以下例子中，`name` 的类型与字符串指数的类型不匹配，类型检查器给出了一个错误：。

```ts twoslash
// @errors: 2411
// @errors: 2411
interface NumberDictionary {
  [index: string]: number;

  length: number; // ok
  name: string;
}
```

然而，如果索引签名是属性类型中的联合类型，则不同的类型的属性是可以接受的：

```ts twoslash
interface NumberOrStringDictionary {
  [index: string]: number | string;
  length: number; // ok, length is a number
  name: string; // ok, name is a string
}
```

> 代码注释译文　好，长度是数字 ｜ 好，名字是字符串，你叫这个名字

最后，为了防止分配到他们的指数，你可以制作索引签名 `readonly`：

```ts twoslash
declare function getReadOnlyStringArray(): ReadonlyStringArray;
// ---cut---
// @errors: 2542
interface ReadonlyStringArray {
  readonly [index: number]: string;
}

let myArray: ReadonlyStringArray = getReadOnlyStringArray();
myArray[2] = "Mallory";
```

你不能设置 `myArray[2]`，因为索引签名是 `readonly`。

## 多余属性检查

对象在何地和如何被分配到类型，可以在类型系统中有所区别。  其中关键的例子之一是超量属性检查，它更彻底地验证了对象在创建时被创建并被分配到对象类型中。

```ts twoslash
// @errors: 2345 2739
interface SquareConfig {
  color?: string;
  width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
  return {
    color: config.color || "red",
    area: config.width ? config.width * config.width : 20,
  };
}

let mySquare = createSquare({ colour: "red", width: 100 });
```

注意给定的实参到 `createSquare` 的拼写是_`colour`_而不是 `color`.  在平原 JavaScript 中，这种事情沉默地失败了。

你可以论证这个程序打的正确，因为 `width` 属性是兼容的，没有 `color` 属性存在，额外的 `colour` 属性是微不足道的。

然而，TypeScript 采取的立场是，这个代码中可能存在错误。  对象字面量在分配给其他变量时，或以实参的形式通过时，会得到特殊待遇并接受_过量属性检查_。  如果对象字面量有"目标类型"没有的属性，则会出现错误：

```ts twoslash
// @errors: 2345 2739
interface SquareConfig {
  color?: string;
  width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
  return {
    color: config.color || "red",
    area: config.width ? config.width * config.width : 20,
  };
}
// ---cut---
let mySquare = createSquare({ colour: "red", width: 100 });
```

绕过这些检查其实很简单。最为简单的方法就是仅仅使用一个类型断言：

```ts twoslash
// @errors: 2345 2739
interface SquareConfig {
  color?: string;
  width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
  return {
    color: config.color || "red",
    area: config.width ? config.width * config.width : 20,
  };
}
// ---cut---
let mySquare = createSquare({ width: 100, opacity: 0.5 } as SquareConfig);
```

然而，更好的方法是，如果确定对象可以拥有一些以某种特殊方式使用的额外的属性，则可以添加一个字符串索引签名。  如果 `SquareConfig` 可以用上述类型拥有 `color` 和 `width` 属性，但也可以_也拥有其他属性的任何编号，那么我们可以这样定义它：

```ts twoslash
interface SquareConfig {
  color?: string;
  width?: number;
  [propName: string]: unknown;
}
```

我们在这里说，`SquareConfig` 可以拥有任意的属性数量，只要它们不是 `color` 或者 `width`，他们的类型就不重要了。

绕过这些检查的最后一种方式或许有点令人惊讶，就是将对象指定给另一个变量：由于指定 `squareOptions` 不会进行过多的属性检查，编译器不会给你一个错误：

```ts twoslash
interface SquareConfig {
  color?: string;
  width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
  return {
    color: config.color || "red",
    area: config.width ? config.width * config.width : 20,
  };
}
// ---cut---
let squareOptions = { colour: "red", width: 100 };
let mySquare = createSquare(squareOptions);
```

只要 `squareOptions` 和 `SquareConfig` 之间有通用的属性，上述工作就能够奏效。 举个例子，就是属性 `width`。但是，如果变量没有共同对象属性，则会失败。  例如：

```ts twoslash
// @errors: 2559
interface SquareConfig {
  color?: string;
  width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
  return {
    color: config.color || "red",
    area: config.width ? config.width * config.width : 20,
  };
}
// ---cut---
let squareOptions = { colour: "red" };
let mySquare = createSquare(squareOptions);
```

记住，对于简单的代码像上面，你可能不应该试图 "绕过"这些支票。对于拥有方法和持有状态的更复杂的对象字面量，你可能需要记住这些技术，但大多数多余的属性错误实际上是 bug。

这意味着如果你遇到超额属性检查问题，比如选项包，你可能需要修改一些类型声明。  在这种情况下，如果可以同时通过一个 `color` 或 `colour` 属性到 `createSquare` 的对象，你应该固定 `SquareConfig` 的定义以反映这一点。

## 拓展类型

拥有类型，可能是其他类型更具体的版本，这很常见。  例如，我们可能有一个 `BasicAddress` 类型，它描述了在美国发送信件和包裹所需的领域。

```ts twoslash
interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}
```

在某些情况下，足够了，但地址往往有一个单位编号，如果地址的建筑物有多个单位，则与地址相关。  然后我们可以描述一个 `AddressWithUnit`。

```ts twoslash
interface AddressWithUnit {
  name?: string;
  unit: string;
//^^^^^^^^^^^^^
  street: string;
  city: string;
  country: string;
  postalCode: string;
}
```

这可以做工作，但这里的缺点是，当我们的改变纯粹是添加剂时，我们不得不重复 `BasicAddress` 的其它所有领域。  相反，我们可以扩展原 `BasicAddress` 类型，并仅仅添加 `AddressWithUnit` 独有的新字段。

```ts twoslash
interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}

interface AddressWithUnit extends BasicAddress {
  unit: string;
}
```

`interface` 上的 `extends` 关键词使我们能够有效地复制其他命名为类型的成员，并添加我们想要的任何新成员。这可以有助于减少我们必须写的类型申报锅炉板的数量，以及表明可能与同属性的几种不同申报有关的意图。例如，`AddressWithUnit` 不需要重复 `street` 属性，由于 `street` 起源于 `BasicAddress`，一个读者会知道这两个类型在某种程度上是相关的。

`interface` s 也可以从多个类型延伸。

```ts twoslash
interface Colorful {
  color: string;
}

interface Circle {
  radius: number;
}

interface ColorfulCircle extends Colorful, Circle {}

const cc: ColorfulCircle = {
  color: "red",
  radius: 42,
};
```

## 交叉类型

`interface` s 允许我们通过扩展它们来从其他类型中积累新的类型。  TypeScript 提供了另一个构造，称为_intersection types_，主要用于结合现有的对象类型。

交叉类型是使用 `&` 运算符定义的。

```ts twoslash
interface Colorful {
  color: string;
}
interface Circle {
  radius: number;
}

type ColorfulCircle = Colorful & Circle;
```

在这里，我们交叉 `Colorful` 和 `Circle` 生成了一个新的类型，它拥有 `Colorful` 的所有成员_和_`Circle`。

```ts twoslash
// @errors: 2345
interface Colorful {
  color: string;
}
interface Circle {
  radius: number;
}
// ---cut---
function draw(circle: Colorful & Circle) {
  console.log(`Color was ${circle.color}`);
  console.log(`Radius was ${circle.radius}`);
}

// okay
draw({ color: "blue", radius: 42 });

// oops
draw({ color: "red", raidus: 42 });
```

## 接口 vs. 交叉类型

我们只是研究了两种方法，结合类型，它们相似，但实际上却有微小的不同。有了接口，我们可以使用 `extends` 条款从其他类型延伸，我们得以对交叉类型做类似的事情，并以类型别名命名结果。两者的主要区别在于如何处理冲突，这种区别一般是你们选择一个比另一个大的主要原因之一，在接口和交叉类型的类型别名之间。

如果接口被定义为同名，TypeScript 将尝试在属性兼容的情况下将其合并。  如果属性不兼容(即它们有相同的属性名称但不同的类型)，TypeScript 会引起错误。

交叉类型的属性与不同的类型自动合并。  当类型在后来使用时，TypeScript 会期望属性同时满足两个类型，这可能会产生意想不到的结果。

例如，以下代码会因属性不兼容而丢出一个错误：

```ts
interface Person {
  name: string;
}

interface Person {
  name: number;
}
```

相比之下，以下代码将编译，但结果为 `never` 类型：

```ts twoslash
interface Person1 {
  name: string;
}

interface Person2 {
  name: number;
}

type Staff = Person1 & Person2

declare const staffer: Staff;
staffer.name;
//       ^?
```
在这种情况下，工作人员要求属性的名称必须是字符串和数字，因此属性是类型 `never`。

## 泛型对象类型

让我们想象一个 `Box` 类型，它可以包含任何值——`string` s，`number` s，`Giraffe` s，随便什么。

```ts twoslash
interface Box {
  contents: any;
}
```

目前，`contents` 属性型机车被打成 `any` 型，这有效，但可导致下行事故。

我们可以使用 `unknown`，但这意味着，在我们已经知道 `contents` 的类型的情况下，我们需要进行防范性检查，或者使用容易出错的类型断言。

```ts twoslash
interface Box {
  contents: unknown;
}

let x: Box = {
  contents: "hello world",
};

// we could check 'x.contents'
if (typeof x.contents === "string") {
  console.log(x.contents.toLowerCase());
}

// or we could use a type assertion
console.log((x.contents as string).toLowerCase());
```

> 代码注释译文　我们可以检查一下 X. 内容 ｜ 或者我们可以用类型断言

一个类型安全的方法是，每 `contents` 的类型，就用不同的 `Box` 类型来代替脚手架。

```ts twoslash
// @errors: 2322
interface NumberBox {
  contents: number;
}

interface StringBox {
  contents: string;
}

interface BooleanBox {
  contents: boolean;
}
```

但是这意味着我们得创建不同的函数，或者函数的重载，才能在这些类型上操作。

```ts twoslash
interface NumberBox {
  contents: number;
}

interface StringBox {
  contents: string;
}

interface BooleanBox {
  contents: boolean;
}
// ---cut---
function setContents(box: StringBox, newContents: string): void;
function setContents(box: NumberBox, newContents: number): void;
function setContents(box: BooleanBox, newContents: boolean): void;
function setContents(box: { contents: any }, newContents: any) {
  box.contents = newContents;
}
```

即多用锅炉盘。  此外，我们以后可能需要引入新的类型和重载。这让人沮丧，因为我们的类型和重载箱都有效一样。

相反，我们可以制作一个 _generic_ `Box` 类型，它声明一个 _type 参数_。

```ts twoslash
interface Box<Type> {
  contents: Type;
}
```

你可以将这个读作“`Type` 中的 `Box` 是 `contents` 拥有类型 `Type` 的东西”。后来，当我们提到 `Box` 时，我们不得不给出_类型参数_代替 `Type`。

```ts twoslash
interface Box<Type> {
  contents: Type;
}
// ---cut---
let box: Box<string>;
```

将 `Box` 当作一个真实的类型的模板，其中 `Type` 是将被一些其他类型所取代的占位符。当 TypeScript 看到 `Box<string>` 时，它会将 `Box<Type>` 中每例 `Type` 的缩写替换为 `string`，最终会用类似 `{ contents: string }` 的作品工作。 换句话说，`Box<string>` 和我们早先的 `StringBox` 工作是相同的。

```ts twoslash
interface Box<Type> {
  contents: Type;
}
interface StringBox {
  contents: string;
}

let boxA: Box<string> = { contents: "hello" };
boxA.contents;
//   ^?

let boxB: StringBox = { contents: "world" };
boxB.contents;
//   ^?
```

`Box` 可以在 `Type` 中重用任意一个。这意味着当我们需要一个盒子换一个新的类型时，我们根本不需要声明一个新的 `Box` 类型(尽管我们如果愿意当然可以)。

```ts twoslash
interface Box<Type> {
  contents: Type;
}

interface Apple {
  // ....
}

// Same as '{ contents: Apple }'.
type AppleBox = Box<Apple>;
```

> 代码注释译文　与'{内容：Apple}}'相同。

这也意味着我们可以完全避免重载，而使用 [泛型函数](more-on-functions.md)。

```ts twoslash
interface Box<Type> {
  contents: Type;
}

// ---cut---
function setContents<Type>(box: Box<Type>, newContents: Type) {
  box.contents = newContents;
}
```

值得注意的是，类型别名也可以是泛型。  我们可以定义我们的新 `Box<Type>` 接口，即：

```ts twoslash
interface Box<Type> {
  contents: Type;
}
```

改为使用类型别名：

```ts twoslash
type Box<Type> = {
  contents: Type;
};
```

由于类型别名与接口不同，可以不止描述对象类型，我们也可以用它们来写其他类型的泛型帮助类型。

```ts twoslash
// @errors: 2575
type OrNull<Type> = Type | null;

type OneOrMany<Type> = Type | Type[];

type OneOrManyOrNull<Type> = OrNull<OneOrMany<Type>>;
//   ^?

type OneOrManyOrNullStrings = OneOrManyOrNull<string>;
//   ^?
```

我们再回类型别名转

### `Array` 类型

Generic 对象类型往往是某种独立于它们所含元素的类型而工作的容器类型。 数据结构理想的做法是这样工作，这样它们就可以在不同的数据类型之间重新使用。

发现我们一直和类型合作整个手册就是 `Array` 类型每当我们写类型就像 `number[]` 或 `string[]`，这其实只是 `Array<number>` 和 `Array<string>` 的简称。

```ts twoslash
function doSomething(value: Array<string>) {
  // ...
}

let myArray: string[] = ["hello", "world"];

// either of these work!
doSomething(myArray);
doSomething(new Array("hello", "world"));
```

> 代码注释译文　无论是这些工作！

和上面的 `Box` 类型一样，`Array` 本身是一个泛型类型。

```ts twoslash
// @noLib: true
interface Number {}
interface String {}
interface Boolean {}
interface Symbol {}
// ---cut---
interface Array<Type> {
  /**
   * Gets or sets the length of the array.
   */
  length: number;

  /**
   * Removes the last element from an array and returns it.
   */
  pop(): Type | undefined;

  /**
   * Appends new elements to an array, and returns the new length of the array.
   */
  push(...items: Type[]): number;

  // ...
}
```

现代 JavaScript 还提供了其他数据结构，它们分别是泛型，如 `Map<K, V>`，`Set<T>`，和 `Promise<T>`.  所有这一切真正意味着，由于 `Map`，`Set`，`Promise` 的表现方式，他们可以和任何一套类型一起工作。

### `ReadonlyArray` 类型

`ReadonlyArray` 是描述不应更改的数组的特殊类型。

```ts twoslash
// @errors: 2339
function doStuff(values: ReadonlyArray<string>) {
  // We can read from 'values'...
  const copy = values.slice();
  console.log(`The first value is ${values[0]}`);

  // ...but we can't mutate 'values'.
  values.push("hello!");
}
```

> 代码注释译文　我们可以从"价值"读取..。

和属性的 `readonly` 修改器一样，它主要是我们可用于意图的工具。当我们看到一个返回 `ReadonlyArray` s 的函数，它告诉我们我们根本不是要改变内容，当我们看到一个消耗 `ReadonlyArray` s 的函数，它告诉我们我们可以把任何数组传入那个函数，而不用担心它会改变内容。

与 `Array` 不同，没有可以使用的 `ReadonlyArray` 构造函数。

```ts twoslash
// @errors: 2693
new ReadonlyArray("red", "green", "blue");
```

相反，我们可以将常规 `Array` s 指定为 `ReadonlyArray` s。

```ts twoslash
const roArray: ReadonlyArray<string> = ["red", "green", "blue"];
```

正如 TypeScript 为 `Array<Type>` 提供了与 `Type[]` 的速记语法一样，它也为 `ReadonlyArray<Type>` 提供了与 `readonly Type[]` 的速记语法。

```ts twoslash
// @errors: 2339
function doStuff(values: readonly string[]) {
  //                     ^^^^^^^^^^^^^^^^^
  // We can read from 'values'...
  const copy = values.slice();
  console.log(`The first value is ${values[0]}`);

  // ...but we can't mutate 'values'.
  values.push("hello!");
}
```

> 代码注释译文　我们可以从"价值"读取..。

最后一点要注意的是，与 `readonly` 属性修饰器不同，可转让性不是在常规 `Array` s 和 `ReadonlyArray` s 之间双向的。

```ts twoslash
// @errors: 4104
let x: readonly string[] = [];
let y: string[] = [];

x = y;
y = x;
```

### 元组类型

_tull 类型_是 `Array` 类型的另一类型，它确切知道它包含多少元素，并且确切知道它在特定位置包含哪些类型。

```ts twoslash
type StringNumberPair = [string, number];
//                      ^^^^^^^^^^^^^^^^
```

这里，`StringNumberPair` 是 `string` 和 `number` 的元组类型。 与 `ReadonlyArray` 一样，它在运行时中没有代表，但对 TypeScript 来说是显著的。  对于类型系统，`StringNumberPair` 描述了数组，其 `0` 指数包含 `string`，其 `1` 指数包含 `number`。

```ts twoslash
function doSomething(pair: [string, number]) {
  const a = pair[0];
  //    ^?
  const b = pair[1];
  //    ^?
  // ...
}

doSomething(["hello", 42]);
```

如果我们试图通过元素数索引，就会发现一个错误。

```ts twoslash
// @errors: 2493
function doSomething(pair: [string, number]) {
  // ...

  const c = pair[2];
}
```

我们还可以使用 JavaScript 的数组解构来进行 [解构元组](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#Array_destructuring)。

```ts twoslash
function doSomething(stringHash: [string, number]) {
  const [inputString, hash] = stringHash;

  console.log(inputString);
  //          ^?

  console.log(hash);
  //          ^?
}
```

> 元组类型在重力的公约式 APIs 中有用，其中每个元素的含义是"显而易见的"。
> 这使我们在任何我们想要命名我们的变量时，在解构时都具有灵活性。
> 在上述例子中，我们能够将 `0` 和 `1` 元素命名为我们想要的。
>
> 然而，由于并不是每个用户对什么是显而易见的持同样的观点，也许值得重新考虑使用带有描述性属性名称的对象是否对你的 API 更好。

除了这些长度检查之外，简单的元组类型类似这些是类型，是 `Array` s 的版本，它为特定的索引声明属性，而用数字字面量类型声明 `length`。

```ts twoslash
interface StringNumberPair {
  // specialized properties
  length: 2;
  0: string;
  1: number;

  // Other 'Array<string | number>' members...
  slice(start?: number, end?: number): Array<string | number>;
}
```

> 代码注释译文　专业属性 ｜ 其他 ' 数组 <string | number> ' 成员。

你可能感兴趣的另一件事是元组可以通过写出一个问号(在元素的类型之后是 `?`)来拥有可选属性。  可选的元组元素只能出现在结尾，也会影响 `length` 的类型。

```ts twoslash
type Either2dOr3d = [number, number, number?];

function setCoordinate(coord: Either2dOr3d) {
  const [x, y, z] = coord;
  //           ^?

  console.log(`Provided coordinates had ${coord.length} dimensions`);
  //                                            ^?
}
```

元组也可以有休息元素，这些元素必须是数组/元组类型。

```ts twoslash
type StringNumberBooleans = [string, number, ...boolean[]];
type StringBooleansNumber = [string, ...boolean[], number];
type BooleansStringNumber = [...boolean[], string, number];
```

- `StringNumberBooleans` 描述了一个元组，其前两个元素分别为 `string` 和 `number`，但可能具有任何编号的 `boolean` s 跟随。
- `StringBooleansNumber` 描述一个元组，它的第一元素是 `string`，然后是任意的 `boolean` s，最后是 `number`。
- `BooleansStringNumber` 描述一个元组，其起始元素为任意编号的 `boolean` s，结尾为 `string`，然后为 `number`。

具有休息元素的元组没有设定"长度"——它只在不同位置上拥有一组众所周知的元素。

```ts twoslash
type StringNumberBooleans = [string, number, ...boolean[]];
// ---cut---
const a: StringNumberBooleans = ["hello", 1];
const b: StringNumberBooleans = ["beautiful", 2, true];
const c: StringNumberBooleans = ["world", 3, true, false, true, false, true];
```

为什么可选和休息要素会有用？它允许 TypeScript 与参数列表对应元组。  元组类型可以用于 [剩余参数和参数](more-on-functions.md)，因此可以使用以下几种：。

```ts twoslash
function readButtonInput(...args: [string, number, ...boolean[]]) {
  const [name, version, ...input] = args;
  // ...
}
```

基本上相当于：

```ts twoslash
function readButtonInput(name: string, version: number, ...input: boolean[]) {
  // ...
}
```

想要使用剩余参数的变量数字实参，需要最小的元素数，但你不想引入中间的变量，这样做是方便的。

<!--
编者注　是否需要保留这个例子？

例如，假设要编写一个函数，对传入的 `number` 类型的实参求和。

```ts twoslash
function sum(...args: number[]) {
    // ...
}
```

如果元素少于两个，求和的意义可能不大。因此我们希望要求调用者至少提供两个实参。第一次尝试可以写成下面这样。

```ts twoslash
function foo(a: number, b: number, ...args: number[]) {
    args.unshift(a, b);

    let result = 0;
    for (const value of args) {
        result += value;
    }
    return result;
}
```

-->

### `readonly` 元组类型

关于元组类型 - 元组类型的最后一个音符有 `readonly` 变体，可以通过在它们前面插入一个 `readonly` 的修饰符来指定——就像用数组的短手语法一样。

```ts twoslash
function doSomething(pair: readonly [string, number]) {
  //                       ^^^^^^^^^^^^^^^^^^^^^^^^^
  // ...
}
```

正如你所期望的，写给 `readonly` 元组中的任何属性不允许在 TypeScript 中写。

```ts twoslash
// @errors: 2540
function doSomething(pair: readonly [string, number]) {
  pair[0] = "hello!";
}
```

元组往往在大多数代码中被创建并留下未修改的字段，因此在可能时将类型作为 `readonly` 元组进行注释是好的默认。 这一点也很重要，因为 `readonly` 元组类型将推断数组字面量与 `const` 断言。

```ts twoslash
// @errors: 2345
let point = [3, 4] as const;

function distanceFromOrigin([x, y]: [number, number]) {
  return Math.sqrt(x ** 2 + y ** 2);
}

distanceFromOrigin(point);
```

这里，`distanceFromOrigin` 从未修改过它的元素，但期望有一个可变的元组。  由于 `point` 的类型被推断为 `readonly [3, 4]`，因此与 `[number, number]` 是无法兼容的，因为类型无法保证 `point` 的元素不会发生修改。

<!-- ## 其他种类的对象成员

对象类型中的大多数声明

### 方法语法

### 调用签名

### 构造签名

### 索引签名 -->
