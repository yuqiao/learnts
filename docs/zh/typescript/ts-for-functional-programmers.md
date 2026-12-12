# 写给函数式程序员

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/ts-for-functional-programmers.md) · [译文目录](../README.md)

TypeScript 开始其生命，是为了试图将传统的面向对象的类型带到 JavaScript，这样微软的程序员就可以将传统的面向对象的程序带入网络。随着它的开发，TypeScript 的类型系统已经演化为由本地 JavaScripters 编写的模型代码。由此形成的系统是强大的，有趣和混乱的。

这个介绍是为工作 Haskell 或 ML 程序员设计，他们想学习 TypeScript.  它描述了 TypeScript 的类型系统与哈斯凯尔的类型系统有何不同。  它还描述了 TypeScript 的类型系统因其 JavaScript 代码的建模而产生的独特特征。

此介绍不包含面向对象的编程。 在实践中，TypeScript 中面向对象的程序与具有 OO 特征的其他流行语言类似。

## 先决条件

在此导言中，我想你知道以下几点：

- 如何在 JavaScript 中编程，好部分。
- 一个 C-desced 语言的类型语法。

需要学习 JavaScript 的好部分的，读 [JavaScript：优秀部件](https://shop.oreilly.com/product/9780596517748.do).  如果你知道如何用按值逐字描述的语言写出大量可变性，而不是太多的程序，你也许可以跳过本书。[R<sup>4</sup>RS Scheme](https://people.csail.mit.edu/jaffer/r4rs.pdf) 是一个很好的例子。

[C++ 编程语言](http://www.stroustrup.com/4th.html) 是一个学习 C 型类型语法的好地方。 与 C++不同，TypeScript 使用后缀类型，类似：`x: string` 代替 `string x`。

## 哈斯凯尔语中不包含的概念

### 类型内建

JavaScript 定义了 8 内置类型：

 | 类型 | 解释 | 
| ----------- | ------------------------------------------- |
 | `Number` | 双精度 IEEE 754 浮点。 | 
 | `String` | i 用于计算“不可变”UTF - 16 字符串。 | 
 | `BigInt` | 任意精度格式的整数。 | 
 | `Boolean` | `true` 和 `false`。 | 
 | `Symbol` | 用于键的一种特殊值。 | 
 | `Null` | 等于单位类型。 | 
 | `Undefined` | 也相当于单位类型。 | 
 | `Object` | 和记录类似。 | 

[详见 MDN 页](https://developer.mozilla.org/docs/Web/JavaScript/Data_structures)。

TypeScript 对内置的类型具有相应的基本类型：

- `number`
- `string`
- `bigint`
- `boolean`
- `symbol`
- `null`
- `undefined`
- `object`

#### 其他重要的 TypeScript 类型

 | 类型 | 解释 | 
| -------------- | ------------------------------------------------------------------------------- |
 | `unknown` | 顶部类型。 | 
 | `never` | 底部为类型。 | 
 | 对象字面量 | e.g. `{ property: Type }` | 
 | `void` | 函数无文件返回值 | 
 | `T[]` | 可变数组，也写作 `Array<T>` | 
 | `[T, T]` | 元组，固定长度但可变 | 
 | `(t: T) => U` | 函数 | 

注：说明

1. 函数语法包括参数名称。  这很难习惯！

   ```ts
   let fst: (a: any, b: any) => any = (a, b) => a;

   // or more precisely:

   let fst: <T, U>(a: T, b: U) => T = (a, b) => a;
   ```

> 代码注释译文　更确切地说：

2. 对象字面量类型语法紧密地镜像对象字面量值语法：

   ```ts
   let o: { n: number; xs: object[] } = { n: 1, xs: [] };
   ```

3. `[T, T]` 是 `T[]` 的子类型。  这与哈斯凯尔不同，因为在那里元组与列表无关。

#### 框装类型

JavaScript 有框式等值的基本类型，包含程序员与这些类型关联的方法。  TypeScript 以基本类型 `number` 与框式类型 `Number` 的差价来反映这一点。 框式的类型很少需要，因为其方法返回基本类型。

```ts
(1).toExponential();
// equivalent to
Number.prototype.toExponential.call(1);
```

> 代码注释译文　等于

注意在数字字面量上调用一个方法，需要用括号中来帮助解析器。

### 渐进类型

TypeScript 在无法分辨一个表达式的类型应该是什么时使用类型 `any`. 与 `Dynamic` 相比，调用 `any` a 类型是一种多报。  它只要把类型检查器关了，不管它出现在哪里。例如，可以将任何值推入 `any[]` 而不以任何方式标记值：

```ts twoslash
// with "noImplicitAny": false in tsconfig.json, anys: any[]
const anys = [];
anys.push(1);
anys.push("oh no");
anys.push({ anything: "goes" });
```

> 代码注释译文　使用 " noImplicitAny "：在 tsconfig.json 中作假，任意：任意[ ]

并且可以在任何地方使用类型 `any` 的表达式：

```ts
anys.map(anys[1]); // oh no, "oh no" is not a function
```

> 代码注释译文　哦，不，"哦，不"不是函数，你应该知道，

`any` 具有传染性，太 & mdash; 如果你初始化了一个变量，表示为类型 `any`，变量也有类型 `any`。

```ts
let sepsis = anys[0] + anys[1]; // this could mean anything
```

> 代码注释译文　这可能意味着什么

要获得 TypeScript 生成一个 `any` 时的错误，请使用 `"noImplicitAny": true`，或 `tsconfig.json` 中的 `"strict": true`。

### 结构化类型

结构化类型是大多数功能程序员熟悉的概念，尽管 Haskell 和大多数 ML 没有结构上打字。 其基本形式很简单：

```ts
// @strict: false
let o = { x: "hi", extra: 1 }; // ok
let o2: { x: string } = o; // ok
```

这里，对象字面量 `{ x: "hi", extra: 1 }` 有一个匹配的字面量类型 `{ x: string, extra: number }`.  类型可以转让给 `{ x: string }`，因为它拥有所有所需的属性，而那些属性拥有可转让的类型。 额外的属性并不妨碍任务分配，它只是使它成为 `{ x: string }` 的子类型。

命名为类型只是给一个类型一个名字;为了可分配性的目的，下面的类型别名 `One` 和接口类型 `Two` 没有区别。 两者都有一个属性 `p: string`。 (类型别名在递归定义上的表现与接口不同，但类型参数则不同。 )

```ts twoslash
// @errors: 2322
type One = { p: string };
interface Two {
  p: string;
}
class Three {
  p = "Hello";
}

let x: One = { p: "hi" };
let two: Two = x;
two = new Three();
```

### 联合类型

TypeScript 中，联合类型未加标记。 换句话说，它们不像哈斯凯尔的 `data` 那样可辨识联合类型。  不过，你通常可以使用内置标签或其他属性在联合类型中区别对待类型。

```ts twoslash
function start(
  arg: string | string[] | (() => string) | { s: string }
): string {
  // this is super common in JavaScript
  if (typeof arg === "string") {
    return commonCase(arg);
  } else if (Array.isArray(arg)) {
    return arg.map(commonCase).join(",");
  } else if (typeof arg === "function") {
    return commonCase(arg());
  } else {
    return commonCase(arg.s);
  }

  function commonCase(s: string): string {
    // finally, just convert a string to another string
    return s;
  }
}
```

> 代码注释译文　这在 JavaScript 中是超常见的 ｜ 最后，只要把一个字符串转换成另一个字符串

`string`，`Array` 和 `Function` 已内置类型谓词，方便地离开对象类型为 `else` 分支。  然而，有可能生成在运行时中难以区分的联合类型。  对于新代码，最好只构建可辨识联合类型。

下列类型有内置的上游：

 | 类型 | 预告 | 
| --------- | ---------------------------------- |
 | 字符串 | `typeof s === "string"` | 
 | 编号 | `typeof n === "number"` | 
 | 比方画 | `typeof m === "bigint"` | 
 | 布尔值 | `typeof b === "boolean"` | 
 | 符号 | `typeof g === "symbol"` | 
 | 未定义 | `typeof undefined === "undefined"` | 
 | 函数 | `typeof f === "function"` | 
 | 数组 | `Array.isArray(a)` | 
 | 对象 | `typeof o === "object"` | 

注意函数和数组是运行时的天体，但有各自的上游。

#### 交叉类型

联合类型之外，TypeScript 还拥有交叉类型：

```ts twoslash
type Combined = { a: number } & { b: string };
type Conflicting = { a: number } & { a: string };
```

`Combined` 有两款属性，`a` 和 `b`，就像它们被写成一个对象字面量类型一样。  交叉类型和联合类型在冲突情况下是递归性的，所以 `Conflicting.a: number & string`。

### 单位类型

单元类型是基本类型的子类型，它完全包含一个基本类型值。  例如，字符串 `"foo"` 有类型 `"foo"`。  由于 JavaScript 没有内置的 enum，所以常用的是一组著名的字符串代替。  字符串字面量类型中的联合类型允许 TypeScript 到类型此模式：

```ts twoslash
declare function pad(s: string, n: number, direction: "left" | "right"): string;
pad("hi", 10, "left");
```

需要时，编译器_宽度_ & mdash; 转换为超型 & mdash; 单位类型到基本类型，如 `"foo"` 到 `string`。 使用可变性时发生这种情况，它会妨碍可变变量的某些用途：

```ts twoslash
// @errors: 2345
declare function pad(s: string, n: number, direction: "left" | "right"): string;
// ---cut---
let s = "right";
pad("hi", 10, s); // error: 'string' is not assignable to '"left" | "right"'
```

> 代码注释译文　错误：'字符串' 无法指定为 '左' QQ '右'。

错误发生的方式如下：

- `"right": "right"`
- `s: string`，因为 `"right"` 在分配到可变变量时，会扩展为 `string`。
- `string` 无法指定为 `"left" | "right"`

你可以用类型标注来工作 `s`，但这样可以阻止变量中的 `s` 的类型 `"left" | "right"` 任务。

```ts twoslash
declare function pad(s: string, n: number, direction: "left" | "right"): string;
// ---cut---
let s: "left" | "right" = "right";
pad("hi", 10, s);
```

## 类似哈斯凯尔的概念

### 上下文类型

TypeScript 有一些可以推断类型的明显位置，比如变量声明：

```ts twoslash
let s = "I'm a string!";
```

但这也推断了类型在其他几个地方，如果你曾与其他 C 语法语言合作过，你可能无法预料：

```ts twoslash
declare function map<T, U>(f: (t: T) => U, ts: T[]): U[];
let sns = map((n) => n.toString(), [1, 2, 3]);
```

这里，这个例子中的 `n: number` 也存在，尽管在呼叫前 `T` 和 `U` 还没有被推断出来。  事实上，`[1,2,3]` 用于推导 `T=number` 后，`n => n.toString()` 的返回类型用于推导 `U=string`，导致 `sns` 拥有类型 `string[]`。

注意推断会按任何顺序工作，但 intelisense 只会左对右工作，因此 TypeScript 更喜欢先用数组声明 `map`：

```ts twoslash
declare function map<T, U>(ts: T[], f: (t: T) => U): U[];
```

上下文打字也通过对象字面量进行递归，在单位类型上进行，否则会推断为 `string` 或 `number`.  从上下文中可以推断返回类型：

```ts twoslash
declare function run<T>(thunk: (t: T) => void): T;
let i: { inference: string } = run((o) => {
  o.inference = "INSERT STATE HERE";
});
```

`o` 的类型被确定为 `{ inference: string }`，因为

1. 声明初始化器按背景类型按
声明的类型：`{ inference: string }`。
2. 呼叫的返回类型使用上下文类型进行推断，
所以编译器推断出 `T={ inference: string }`
3. 箭头函数使用上下文类型到类型它们的参数，
所以编译器给出 `o: { inference: string }`。

它在你打字时就这样做了，这样在打入 `o.` 之后，你就能完成属性 `inference`，以及你在真实程序中拥有的任何其他属性。总的来说，这个特性可以使 TypeScript 的推论看起来有点像一个统一的类型推断引擎，但并非如此。

### 类型别名

类型别名只是别名，就像哈斯凯尔的 `type` 一样。  编译器会试图在源代码中曾经使用过的地方使用别名，但并不总是成功的。

```ts twoslash
type Size = [number, number];
let x: Size = [101.1, 999.9];
```

与 `newtype` 最近的等量是 _ 标记的交叉点_：

```ts
type FString = string & { __compileTimeOnly: any };
```

`FString` 就像普通的字符串一样，只是编译器认为它有一个名为 `__compileTimeOnly` 的属性，实际上并不存在。  这意味着 `FString` 仍然可以被分配到 `string`，但不能相反。

### 可辨识联合类型

与 `data` 最接近的对应是具有可辨识的财产的各类联合类型，通常称为 TypeScript 中的可辨识联合类型：

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };
```

与哈斯凯尔不同的是，标记，或判别字段，只是每个对象类型中的属性。  每个变体有一个相同的属性，一个不同的单位类型。  这仍然是普通的联合类型;领先的 `|` 是联合类型语法的可选部分。  你可以使用普通的 JavaScript 代码对联合类型的成员进行区分：

```ts twoslash
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };

function area(s: Shape) {
  if (s.kind === "circle") {
    return Math.PI * s.radius * s.radius;
  } else if (s.kind === "square") {
    return s.x * s.x;
  } else {
    return (s.x * s.y) / 2;
  }
}
```

注意 `area` 的返回类型被推断为 `number`，因为 TypeScript 知道函数是总计。  如果某些变体没有覆盖，则 `area` 的返回类型将改为 `number | undefined`。

与哈斯凯尔不同的是，常见的属性出现在任意的联合类型中，因此可以有益地区分联合类型的多个成员：

```ts twoslash
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };
// ---cut---
function height(s: Shape) {
  if (s.kind === "circle") {
    return 2 * s.radius;
  } else {
    // s.kind: "square" | "triangle"
    return s.x;
  }
}
```

### 类型参数

与大多数 C-desced 语言一样，TypeScript 需要声明类型参数：

```ts
function liftArray<T>(t: T): Array<T> {
  return [t];
}
```

没有大小写要求，但类型参数是传统上的单大写字母。  类型参数也可以被限制在类型上，它的表现有点像类型类的制约：

```ts
function firstish<T extends { length: number }>(t1: T, t2: T): T {
  return t1.length > t2.length ? t1 : t2;
}
```

TypeScript 通常可以从基于实参的类型的调用中推断类型实参，因此类型实参通常不需要。

由于 TypeScript 是结构的，因此不需要类型参数和名义上的系统一样多。 具体来说，它们不需要做函数多态。  类型参数只应用于_propagate_类型信息，例如限制参数为同名类型：

```ts
function length<T extends ArrayLike<unknown>>(t: T): number {}

function length(t: ArrayLike<unknown>): number {}
```

在第一个 `length` 中，T 是不必要的;通知它只被引用一次，所以它不是用来限制返回值的类型或其他参数。

#### 高级型类型

TypeScript 没有更高分型的类型，因此以下不合法：。

```ts
function length<T extends ArrayLike<unknown>, U>(m: T<U>) {}
```

#### 无点编程

点解编程 & mdash; 大量使用 currying 和函数组成 & mdash; 在 JavaScript 中是可能的，但可以是动词。在 TypeScript 中，类型推断经常为无点程序失败，因此最终你会指定类型参数而不是值参数。结果的动词非常的好，通常更能避免点空编程。

### 模块系统

JavaScript 的现代模块语法有点像哈斯凯尔语，只是任何带有 `import` 或 `export` 的文件都隐含着模块：

```ts
import { value, Type } from "npm-package";
import { other, Types } from "./local-package";
import * as prefix from "../lib/third-package";
```

你也可以使用节点.js 的模块系统写导入 cluejs 模块 & mdash; 模块：

```ts
import f = require("single-function-package");
```

你可以使用导出列表来获取导出：

```ts
export { f };

function f() {
  return g();
}
function g() {} // g is not exported
```

> 代码注释译文　g 不导出

或通过对每个导出进行单独标记：

```ts
export function f() { return g() }
function g() { }
```

后一种风格比较常见，但两者都允许，甚至在同一文件中。

### `readonly` 和 `const`

在 JavaScript 中，可变性是默认的，虽然它允许变量与 `const` 声明_参考_是不可变。 引用仍然可变：

```js
const a = [1, 2, 3];
a.push(102); // ):
a[0] = 101; // D:
```

TypeScript 另外还拥有属性的 `readonly` 修改器。

```ts
interface Rx {
  readonly x: number;
}
let rx: Rx = { x: 1 };
rx.x = 12; // error
```

其舰只还装有映射类型 `Readonly<T>`，使所有属性 `readonly`：

```ts
interface X {
  x: number;
}
let rx: Readonly<X> = { x: 1 };
rx.x = 12; // error
```

并且它有一个特定的 `ReadonlyArray<T>` 类型，可以去除侧式影响方法，并阻止写入数组的索引，以及这个类型的特殊语法：

```ts
let a: ReadonlyArray<number> = [1, 2, 3];
let b: readonly number[] = [1, 2, 3];
a.push(102); // error
b[0] = 101; // error
```

你也可以使用一个 Cont-断言，它运行于数组和对象字面量上：

```ts
let a = [1, 2, 3] as const;
a.push(102); // error
a[0] = 101; // error
```

然而，这些选项都不是默认的，因此在 TypeScript 代码中并没有一致使用。

### 下一步

这个医生是你在日常代码中所使用的语法和类型的高水平的概括。  从这里你应该：

- 读取完整的手册 [从开始到完成](the-handbook.md)
- 探索 [播放场景示例](https://www.typescriptlang.org/play#show-examples) 系统
