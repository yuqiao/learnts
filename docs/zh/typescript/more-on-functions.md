# 深入理解函数

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/more-on-functions.md) · [译文目录](../README.md)

函数是任何应用程序的基本构件，无论是本地的函数，还是从另一个模块进口的，还是类上的方法。  它们也是价值，与其他价值一样，TypeScript 有许多方法来描述函数如何被称作。  让我们来学习如何写描述函数的类型。

## 函数类型表达式

描述函数的最简单方式是使用 _函数类型表达式_。  这些类型在战术上与箭头函数相似：

```ts twoslash
function greeter(fn: (a: string) => void) {
  fn("Hello, World");
}

function printToConsole(s: string) {
  console.log(s);
}

greeter(printToConsole);
```

语法 `(a: string) => void` 表示"一个函数带有一个参数，命名为 `a`，属于类型 `string`，没有返回值"。  就像函数声明一样，如果一个参数类型没有被指定，它就隐含着 `any`。

> 注意参数名称为**需要**。  函数类型 `(string) => void` 表示"一个函数，有一个参数命名为类型 `any` 的 `string`"！

当然，我们可以使用类型别名来命名函数类型：

```ts twoslash
type GreetFunction = (a: string) => void;
function greeter(fn: GreetFunction) {
  // ...
}
```

## 调用签名

在 JavaScript 中，函数除了可调用外，还可以有属性。  然而，函数类型表达式语法不允许声明属性。  如果我们想描述用属性调用的东西，我们可以在对象类型中写一个_ call signation_：

```ts twoslash
type DescribableFunction = {
  description: string;
  (someArg: number): boolean;
};
function doSomething(fn: DescribableFunction) {
  console.log(fn.description + " returned " + fn(6));
}

function myFunc(someArg: number) {
  return someArg > 3;
}
myFunc.description = "default description";

doSomething(myFunc);
```

注意语法与函数类型表达法相比略有不同——在参数列表和返回类型之间使用 `:`，而不是 `=>`。

## 构造签名

JavaScript 函数也可以与 `new` 运算符一起被引用。  TypeScript 将这些称为_构造者_，因为它们通常会创建新对象。  你可以在调用签名前添加 `new` 关键词，从而写出_builtctic signation_：

```ts twoslash
type SomeObject = any;
// ---cut---
type SomeConstructor = {
  new (s: string): SomeObject;
};
function fn(ctor: SomeConstructor) {
  return new ctor("hello");
}
```

一些对象，如 JavaScript 的 `Date` 对象，可以使用或不用 `new` 来称呼。 在同一类型中，你可以任意合并调用和构建签名：

```ts twoslash
interface CallOrConstruct {
  (n?: number): string;
  new (s: string): Date;
}

function fn(ctor: CallOrConstruct) {
  // Passing an argument of type `number` to `ctor` matches it against
  // the first definition in the `CallOrConstruct` interface.
  console.log(ctor(10));
              // ^?

  // Similarly, passing an argument of type `string` to `ctor` matches it
  // against the second definition in the `CallOrConstruct` interface.
  console.log(new ctor("10"));
                  // ^?
}

fn(Date);
```

> 代码注释译文　将类型 `number` 的实参传递到 `ctor`，匹配它 ｜ ，在 `CallOrConstruct` 接口中的第一个定义。 ｜ 同样，通过类型 `string` 的实参到 `ctor` 也符合它 ｜ 与 `CallOrConstruct` 接口中的第二个定义相对应。

## 泛型函数

常见的写一个函数，输入的类型与输出的类型相关，或者两种输入的类型在某种程度上相关。  让我们考虑一下返回数组的第一个元素的函数：

```ts twoslash
function firstElement(arr: any[]) {
  return arr[0];
}
```

这函数是它的工作但不幸的是它有返回类型 `any`  函数返回数组元素的类型会更好。

TypeScript 中，当我们要描述两个值之间的对应时，使用_generics_。  我们这样做的方法是在函数签名中声明一个 _ type 参数_：

```ts twoslash
function firstElement<Type>(arr: Type[]): Type | undefined {
  return arr[0];
}
```

通过在此函数上添加一个类型参数 `Type`，并在两个位置使用，我们建立了函数 (数组) 输入和输出(返回值)之间的联系。  现在，当我们叫它，一个更具体的类型：

```ts twoslash
declare function firstElement<Type>(arr: Type[]): Type | undefined;
// ---cut---
// s is of type 'string'
const s = firstElement(["a", "b", "c"]);
// n is of type 'number'
const n = firstElement([1, 2, 3]);
// u is of type undefined
const u = firstElement([]);
```

> 代码注释译文　s 为类型 ' 字符串 '。 ｜ n 是类型的“ 数 ” ｜ u 是类型未定义

### 类型推断

注意我们不需要在这样本中指定 `Type`.  类型是由 TypeScript 自动选择的 _ inferred_ -。

也可以使用多个类型参数。  例如，一个单独的 `map` 版本会看起来是这样：

```ts twoslash
// prettier-ignore
function map<Input, Output>(arr: Input[], func: (arg: Input) => Output): Output[] {
  return arr.map(func);
}

// Parameter 'n' is of type 'string'
// 'parsed' is of type 'number[]'
const parsed = map(["1", "2", "3"], (n) => parseInt(n));
```

> 代码注释译文　参数'n'是类型'字符串'的缩写

注意，在此例子中，TypeScript 既可以推断 `Input` 类型参数的类型(从给定的 `string` 数组)，也可以推断基于函数表达式的返回值(`number`)的 `Output` 类型参数。

### 约束

我们写了一些泛型函数，可以工作在_任何_某种值上。  有时我们想要将两个值联系起来，但只能运行在某个子集的值上。  在这种情况下，我们可以使用_约束_来限制类型参数可以接受的类型的类型。

让我们写一个函数，它返回两个值的更长。  要做到这一点，我们需要一个 `length` 属性，这是一个数字。我们通过写 `extends` 条款来约束类型参数到类型：

```ts twoslash
// @errors: 2345 2322
function longest<Type extends { length: number }>(a: Type, b: Type) {
  if (a.length >= b.length) {
    return a;
  } else {
    return b;
  }
}

// longerArray is of type 'number[]'
const longerArray = longest([1, 2], [1, 2, 3]);
// longerString is of type 'alice' | 'bob'
const longerString = longest("alice", "bob");
// Error! Numbers don't have a 'length' property
const notOK = longest(10, 100);
```

> 代码注释译文　longerArray 属于类型的“ 数 ” ｜ longerString 是类型 'alice' 的“ bob ”。 ｜ 错误！数字没有“ 长度 ” 属性

举例来说，有一些有趣的事情需要注意。我们允许 TypeScript_fer_`longest` 的返回类型。  返回类型推论也用于泛型函数。

因为我们限制 `Type` 到 `{ length: number }`，我们获准进入 `a` 和 `b` 参数的 `.length` 属性。  没有类型的制约，我们就无法访问这些属性，因为值可能是一些其他的类型，没有长度属性。

`longerArray` 和 `longerString` 的类型是根据实参推断出来的。 记住，泛型是两个或两个以上值和类型是相同的

最后，正如我们所希望的那样，给 `longest(10, 100)` 的电话被拒绝，因为 `number` 类型没有 `.length` 属性。

### 使用受限值

以下是在使用泛型限制时常见的错误：

```ts twoslash
// @errors: 2322
function minimumLength<Type extends { length: number }>(
  obj: Type,
  minimum: number
): Type {
  if (obj.length >= minimum) {
    return obj;
  } else {
    return { length: minimum };
  }
}
```

它可能看起来像这个函数是 OK - `Type` 受 `{ length: number }` 的限制，函数要么返回 `Type`，要么是一个匹配这个限制的值。问题是函数 Promise 返回所传递的_same_类型对象，而不仅仅是符合约束的_some_对象。如果这个代码是合法的，你可以写出绝对行不通的代码：

```ts twoslash
declare function minimumLength<Type extends { length: number }>(
  obj: Type,
  minimum: number
): Type;
// ---cut---
// 'arr' gets value { length: 6 }
const arr = minimumLength([1, 2, 3], 6);
// and crashes here because arrays have
// a 'slice' method, but not the returned object!
console.log(arr.slice(0));
```

> 代码注释译文　并在此坠毁，因为数组已经 ｜ a 'slice' 方法，但返回对象不是！

### 指定类型参数

TypeScript 通常可以在泛型呼叫中推断出预期的类型实参，但并不总是如此。  比如说，你写了个函数，将两个数组结合起来：

```ts twoslash
function combine<Type>(arr1: Type[], arr2: Type[]): Type[] {
  return arr1.concat(arr2);
}
```

通常使用不匹配的数组来称呼函数是个错误：

```ts twoslash
// @errors: 2322
declare function combine<Type>(arr1: Type[], arr2: Type[]): Type[];
// ---cut---
const arr = combine([1, 2, 3], ["hello"]);
```

但是，如果你打算这样做，你可以手动指定 `Type`：

```ts twoslash
declare function combine<Type>(arr1: Type[], arr2: Type[]): Type[];
// ---cut---
const arr = combine<string | number>([1, 2, 3], ["hello"]);
```

### 编写良好的泛型函数的指南

写泛型函数很有趣，很容易被类型参数冲走。 太多类型参数或者用限制不需要它们可能让推论不太成功令人沮丧的呼唤者你的函数。

#### 将类型参数往下推

这里有两种方法来写一个功能看起来相似：

```ts twoslash
function firstElement1<Type>(arr: Type[]) {
  return arr[0];
}

function firstElement2<Type extends any[]>(arr: Type) {
  return arr[0];
}

// a: number (good)
const a = firstElement1([1, 2, 3]);
// b: any (bad)
const b = firstElement2([1, 2, 3]);
```

> 代码注释译文　a：数目(良好) ｜ b：任何(差)

这些看起来一看就完全一样，但 `firstElement1` 是写这个函数的更好的方法。  它的推导返回类型是 `Type`，但 `firstElement2` 的推导返回类型是 `any`，因为 TypeScript 必须使用约束类型来解决 `arr[0]` 表达，而不是在呼叫时"等待"来解决元素。

> ** 规则**：在可能的情况下，使用类型参数本身而不是加以限制

#### 使用较少的类型参数

这里还有一对相似的函数：

```ts twoslash
function filter1<Type>(arr: Type[], func: (arg: Type) => boolean): Type[] {
  return arr.filter(func);
}

function filter2<Type, Func extends (arg: Type) => boolean>(
  arr: Type[],
  func: Func
): Type[] {
  return arr.filter(func);
}
```

我们创建了类型参数 `Func`，它不能将两个值联系起来_。  这总是一面红旗，因为它意味着想要指定类型实参的呼叫者无缘无故地需要手动指定一个额外的类型实参。  `Func` 什么也不做，只是让函数更难看，更有理由！

> ** 规则**：尽量少使用类型参数

#### 类型参数应该出现两次

有时我们忘记函数可能不需要是泛型：

```ts twoslash
function greet<Str extends string>(s: Str) {
  console.log("Hello, " + s);
}

greet("world");
```

我们同样可以轻松地写出一个简单的版本：

```ts twoslash
function greet(s: string) {
  console.log("Hello, " + s);
}
```

记住，类型参数用于_ relative the 类型 of multive value_。如果类型参数只在函数签名中使用一次，则它与任何事物无关。这包括推断的返回类型;例如，如果 `Str` 是推断的 `greet` 的返回类型的一部分，它就会与实参和返回类型有关，所以，尽管书面代码中只出现过一次，但还是会使用_两次_。

> ** 规则**：如果类型参数只出现在一个地点，如果实际需要，请重新考虑

## 可选参数

JavaScript 中的函数常取变量编号实参。  例如，`number` 的 `toFixed` 方法会采用可选的位数计数：

```ts twoslash
function f(n: number) {
  console.log(n.toFixed()); // 0 arguments
  console.log(n.toFixed(3)); // 1 argument
}
```

我们可以在 TypeScript 中将此标注为参数的_可选_与 `?`：

```ts twoslash
function f(x?: number) {
  // ...
}
f(); // OK
f(10); // OK
```

虽然参数被指定为类型 `number`，但 `x` 参数实际上会拥有类型 `number | undefined`，因为 JavaScript 中未指明的参数得到 `undefined` 的值。

你也可以提供参数_默认_：

```ts twoslash
function f(x = 10) {
  // ...
}
```

现在在 `f` 的正体中，`x` 将拥有类型 `number`，因为任何 `undefined` 实参都会被 `10` 所取代。 注意，当参数是可选的，呼叫者总是可以通过 `undefined`，因为这只是模拟一个"缺失"的实参：

```ts twoslash
declare function f(x?: number): void;
// ---cut---
// All OK
f();
f(10);
f(undefined);
```

> 代码注释译文　全部 OK 数据

### 回调函数中的可选参数

一旦你了解到可选的参数和函数类型表达方式，在写出引用回调函数的函数时很容易犯以下错误：：

```ts twoslash
function myForEach(arr: any[], callback: (arg: any, index?: number) => void) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i);
  }
}
```

人们通常在将 `index?` 写成可选的参数时的意图是，他们希望这两个呼叫都是合法的：

```ts twoslash
// @errors: 2532 18048
declare function myForEach(
  arr: any[],
  callback: (arg: any, index?: number) => void
): void;
// ---cut---
myForEach([1, 2, 3], (a) => console.log(a));
myForEach([1, 2, 3], (a, i) => console.log(a, i));
```

这实际上意味着，`callback` 可能会被一个参数引用_。 换言之，函数定义说，执行可能是这样：

```ts twoslash
// @errors: 2532 18048
function myForEach(arr: any[], callback: (arg: any, index?: number) => void) {
  for (let i = 0; i < arr.length; i++) {
    // I don't feel like providing the index today
    callback(arr[i]);
  }
}
```

> 代码注释译文　今天我不想提供索引

TypeScript 会执行这个含义，并发出一些不可能的错误：

```ts twoslash
// @errors: 2532 18048
declare function myForEach(
  arr: any[],
  callback: (arg: any, index?: number) => void
): void;
// ---cut---
myForEach([1, 2, 3], (a, i) => {
  console.log(i.toFixed());
});
```

JavaScript 中，如果调用一个函数，且其实参比参数多，则额外实参会被简单地忽略。  TypeScript 的表现也一样。  函数少参数(同为类型) 总是可以代替函数，更是参数。

> ** Rules**：为回调函数写函数类型时，_绝不_ 写一个可选的参数，除非你打算_拨打_ 函数而不通过该实参。

## 函数重载

一些 JavaScript 函数可以在各种实参计数和类型中调用。  例如，你可能写一个函数来生成一个 `Date`，它需要一个时间戳(一个实参 ) 或一个月/天/年的规格(三个实参 )。

在 TypeScript 中，我们可以指定一个函数，通过写入_overload signations_，可以不同方式调用。  要做到这一点，请写一些函数签名(通常为两个或两个以上)，然后写函数的正文：

```ts twoslash
// @errors: 2575
function makeDate(timestamp: number): Date;
function makeDate(m: number, d: number, y: number): Date;
function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrTimestamp, d);
  } else {
    return new Date(mOrTimestamp);
  }
}
const d1 = makeDate(12345678);
const d2 = makeDate(5, 5, 5);
const d3 = makeDate(1, 3);
```

在这个例子中，我们写了两个重载：一个接受一个实参，另一个接受三个实参。  这前两个签名被称为_overload 签名_。

然后，我们写了函数执行，并有兼容的签名。  函数有一个_执行_签名，但这个签名不能直接调用。  虽然我们写了一个功能，在要求的参数之后有两个可选参数，但是不能用两个参数来称呼它！

### 重载签名和具体实现签名

这也是引起混乱的一个常见原因。人们常常会这样写代码，却不明白为什么有错误：

```ts twoslash
// @errors: 2554
function fn(x: string): void;
function fn() {
  // ...
}
// Expected to be able to call with zero arguments
fn();
```

> 代码注释译文　以 0 实参调用

再说一遍，用于写函数体的签名不能从外部"看到"。

> _执行_的签名从外部看不见。
> 写入超载的函数时，应当始终拥有函数执行之上的_2_以上签名。

执行签名也必须是_符合_重载签名。  例如，这些函数有错误，因为执行签名与重载不正确匹配：

```ts twoslash
// @errors: 2394
function fn(x: boolean): void;
// Argument type isn't right
function fn(x: string): void;
function fn(x: boolean) {}
```

> 代码注释译文　实参类型不对

```ts twoslash
// @errors: 2394
function fn(x: string): string;
// Return type isn't right
function fn(x: number): boolean;
function fn(x: string | number) {
  return "oops";
}
```

> 代码注释译文　返回类型不对

### 编写良好的重载函数

和泛型一样，在使用函数重载时，有一些你应该遵循的指引。遵循这些原则将使你的函数更方便呼叫，更方便理解，更方便执行。

让我们考虑一个函数，它返回一个字符串或一个数组的长度：

```ts twoslash
function len(s: string): number;
function len(arr: any[]): number;
function len(x: any) {
  return x.length;
}
```

这个函数是好的;我们可以用字符串或数组来引用它。  然而，我们不能用一个字符串_或_个数组来引用它，因为 TypeScript 只能解决函数调用到单个超载：

```ts twoslash
// @errors: 2769
declare function len(s: string): number;
declare function len(arr: any[]): number;
// ---cut---
len(""); // OK
len([0]); // OK
len(Math.random() > 0.5 ? "hello" : [0]);
```

因为重载两个都有相同的实参计数和相同的返回类型，所以我们可以转而写一个没有超载的函数版本：

```ts twoslash
function len(x: any[] | string) {
  return x.length;
}
```

好多了，这样好多了！呼叫者可以引用任何一种价值，作为附加奖金，我们不需要找出正确的执行签名。

> 尽可能地倾向于使用联合类型的参数而不是重载

## 在函数中声明 `this`

TypeScript 会通过代码流分析推断 `this` 在函数中应该是什么，例如：：。

```ts twoslash
const user = {
  id: 123,

  admin: false,
  becomeAdmin: function () {
    this.admin = true;
  },
};
```

TypeScript 理解函数 `user.becomeAdmin` 具有相应的 `this`，即外对象 `user`。`this`，_heh_，可以满足很多案例，但很多案例需要更多控制 `this` 所代表的对象。JavaScript 规格表示不能有一个名为 `this` 的参数，因此 TypeScript 使用该语法空间，允许你在函数正文中声明类型为 `this`。

```ts twoslash
interface User {
  id: number;
  admin: boolean;
}
declare const getDB: () => DB;
// ---cut---
interface DB {
  filterUsers(filter: (this: User) => boolean): User[];
}

const db = getDB();
const admins = db.filterUsers(function (this: User) {
  return this.admin;
});
```

这个模式与回调函数 – 风格 APIs 常见，其中另一个对象通常在调用你的函数时控制。 注意你需要使用 `function` 而不是箭头函数来获取此行为：

```ts twoslash
// @errors: 7041 7017
interface User {
  id: number;
  admin: boolean;
}
declare const getDB: () => DB;
// ---cut---
interface DB {
  filterUsers(filter: (this: User) => boolean): User[];
}

const db = getDB();
const admins = db.filterUsers(() => this.admin);
```

## 其他需要了解的类型

还有一些其他类型，你想要识别，这些类型经常在与函数类型合作时出现。 和所有类型一样，你可以到处使用，但这些在函数背景下特别相关。

### `void`

`void` 代表函数不返回一个值的返回值。 任何函数没有 `return` 语句，或者没有从这些回话中返回任何明确值时，都是推断的类型：

```ts twoslash
// The inferred return type is void
function noop() {
  return;
}
```

> 代码注释译文　推断的返回类型是无效的

在 JavaScript 中，一个不返回任何值的函数将默认返回值 `undefined`。然而，`void` 和 `undefined` 在 TypeScript 中并不一样。 本章结尾处还有进一步的细节。

> `void` 与 `undefined` 不同。

### `object`

特殊类型 `object` 是指任何不是基本类型(`string`，`number`，`bigint`，`boolean`，`symbol`，`null`，或 `undefined`)的值。  这与_空天体类型_`{ }` 不同，也与全局类型 `Object` 不同。  你很可能永远不会使用 `Object`

> `object` 不是 `Object`，** 总是**使用 `object`！

注意在 JavaScript 中，函数值是对象：它们有属性，在原型链中有 `Object.prototype`，是 `instanceof Object`，你可以在它们上呼叫 `Object.keys`，等等。  因此，函数类型被认为是 TypeScript 中的 `object` s。

### `unknown`

`unknown` 类型代表 _any_ 值。这与 `any` 类型类似，但更安全，因为做任何有 `unknown` 值的事情都是非法的：

```ts twoslash
// @errors: 2571 18046
function f1(a: any) {
  a.b(); // OK
}
function f2(a: unknown) {
  a.b();
}
```

在描述函数类型时，此功能是有用的，因为你可以描述接受任何值而不需要在函数体中拥有 `any` 值的函数。

相反，你可以描述一个返回未知值类型的函数：

```ts twoslash
declare const someRandomString: string;
// ---cut---
function safeParse(s: string): unknown {
  return JSON.parse(s);
}

// Need to be careful with 'obj'!
const obj = safeParse(someRandomString);
```

> 代码注释译文　需要小心对"obj"！

### `never`

某些函数_ 永远不返回一个值：

```ts twoslash
function fail(msg: string): never {
  throw new Error(msg);
}
```

`never` 类型代表了从未观测到的值_。在返回类型中，这意味着函数会抛出一个例外或终止程序的执行。

`never` 也出现在 TypeScript 确定联合类型中无一物存在时。

```ts twoslash
function fn(x: string | number) {
  if (typeof x === "string") {
    // do something
  } else if (typeof x === "number") {
    // do something else
  } else {
    x; // has type 'never'!
  }
}
```

> 代码注释译文　做点什么吧 ｜ 做别的事 ｜ 拥有类型的 '永远'！

### `Function`

全球类型 `Function` 描述像 `bind`，`call`，`apply` 等属性，以及其它在 JavaScript 中所有函数值上显示的属性。  它也有特殊的属性，即类型 `Function` 的值总可以调用;这些调用返回 `any`：

```ts twoslash
function doSomething(f: Function) {
  return f(1, 2, 3);
}
```

这是一个_未打过的函数呼叫_，一般由于不安全的 `any` 返回类型而避免得最好。

如果你需要接受任意的函数，但不打算称呼它，类型 `() => void` 一般比较安全。

## 剩余参数和剩余实参

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters'> 剩余参数 </a> <br/> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax'> 散语法 </a> <br/>
   </p>
</blockquote>

### 剩余参数

除了使用可选的参数或重载来制作能够接受各种固定实参计数的函数，我们还可以使用_rest 参数_定义使用_rest 参数的实参的函数的位数。

剩余参数出现在所有其他参数之后，并使用 `...` 语法：

```ts twoslash
function multiply(n: number, ...m: number[]) {
  return m.map((x) => n * x);
}
// 'a' gets value [10, 20, 30, 40]
const a = multiply(10, 1, 2, 3, 4);
```

TypeScript 中，这些参数上的类型标注是暗含的 `any[]` 而不是 `any`，任何给定的类型标注必须是 `Array<T>` 或 `T[]` 的形式，或者一个元组类型(我们以后会了解)。

### 剩余实参

反之，我们可以_提供_变量的实参数字，来自一个可移动对象(例如数组)，使用分布式语法。  例如，数组的 `push` 方法取任意编号的实参：

```ts twoslash
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
arr1.push(...arr2);
```

注意，TypeScript 一般不假设数组是不可变。  这会导致一些令人惊讶的行为：

```ts twoslash
// @errors: 2556
// Inferred type is number[] -- "an array with zero or more numbers",
// not specifically two numbers
const args = [8, 5];
const angle = Math.atan2(...args);
```

> 代码注释译文　推导类型是数字[]——"一个零或更多数字的数组"， ｜ 不具体为两个数字

解决这种情况的最佳办法取决于你的代码，但一般来说，`const` 上下文是最直接的解决办法：

```ts twoslash
// Inferred as 2-length tuple
const args = [8, 5] as const;
// OK
const angle = Math.atan2(...args);
```

> 代码注释译文　推导为 2 长元组

使用休息实参，在瞄准较老运行时时可能需要打开 [`downlevelIteration`](https://www.typescriptlang.org/tsconfig#downlevelIteration)。

## 参数解构

<blockquote class='bg-reading'>
<p> 背景读：<br /> <a href='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment'> 解构任务 </a> <br/> 校对：Soup
   </p>
</blockquote>

你可以使用参数解构来方便地将实参提供的对象拆解成函数体中的一个或多个本地变量。在 JavaScript 中，看起来是这样的：

```js
function sum({ a, b, c }) {
  console.log(a + b + c);
}
sum({ a: 10, b: 3, c: 9 });
```

对象的类型标注与解构语法相继：

```ts twoslash
function sum({ a, b, c }: { a: number; b: number; c: number }) {
  console.log(a + b + c);
}
```

这看起来有点动词，但你也可以在这里使用一个命名为类型的：

```ts twoslash
// Same as prior example
type ABC = { a: number; b: number; c: number };
function sum({ a, b, c }: ABC) {
  console.log(a + b + c);
}
```

> 代码注释译文　与先前的例子相同

## 函数的可赋值性

### 返回类型为 `void`

函数的 `void` 返回类型可以产生一些不寻常但预期的行为。

使用 `void` 的返回类型的上下文打字，并不** 强迫函数至 ** 不** 返回某物。另一种说法是带有 `void` 返回类型(`type voidFunc = () => void`)的上下文函数类型，执行时可以返回_任何_其他值，但会被忽略。

因此，类型 `() => void` 的下列执行是有效的：

```ts twoslash
type voidFunc = () => void;

const f1: voidFunc = () => {
  return true;
};

const f2: voidFunc = () => true;

const f3: voidFunc = function () {
  return true;
};
```

当其中之一的函数的返回值被分配给另一个变量时，它会保留 `void` 的类型：

```ts twoslash
type voidFunc = () => void;

const f1: voidFunc = () => {
  return true;
};

const f2: voidFunc = () => true;

const f3: voidFunc = function () {
  return true;
};
// ---cut---
const v1 = f1();

const v2 = f2();

const v3 = f3();
```

这种行为存在，所以即使 `Array.prototype.push` 返回一个数字，`Array.prototype.forEach` 方法也期望一个函数带有 `void` 的返回类型，以下代码仍然有效。

```ts twoslash
const src = [1, 2, 3];
const dst = [0];

src.forEach((el) => dst.push(el));
```

还有一种特殊的情况需要注意，当字面量函数定义有 `void` 返回类型时，函数必须**不**返回任何东西。

```ts twoslash
function f2(): void {
  // @ts-expect-error
  return true;
}

const f3 = function (): void {
  // @ts-expect-error
  return true;
};
```

`void` 的更多内容请参考其他文件条目：

- [FAQ - "为什么函数返回无保证的指定给函数返回的空位？"。](https://github.com/Microsoft/TypeScript/wiki/FAQ#why-are-functions-returning-non-void-assignable-to-function-returning-void)
