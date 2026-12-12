# 写给 JavaScript 程序员

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/ts-for-js-programmers.md) · [译文目录](../README.md)

TypeScript 与 JavaScript 的关系异常。  TypeScript 提供了所有 JavaScript 的特性，并在这些特性之上增加了一层：TypeScript 的类型系统。

例如，JavaScript 提供了 `string` 和 `number` 等语言基本类型，但它没有检查你是否一贯地分配这些语言。  TypeScript 是的，我记得

这意味着你现有的工作 JavaScript 代码也是 TypeScript 代码。  TypeScript 的主要好处是它可以突出你代码中出乎意料的行为，降低 bug 的机率。

这个教程提供了 TypeScript 的简要概述，侧重于它的类型系统。

## 类型推论

TypeScript 会知道 JavaScript 语言，并且会为你生成很多情况下的类型。  例如，在创建一个变量并将其分配到特定值时，TypeScript 会使用该值作为其类型。

```ts twoslash
let helloWorld = "Hello World";
//  ^?
```

通过理解 JavaScript 的操作方式，TypeScript 可以构建一个接受 JavaScript 代码但具有类型的类型 - 系统。  这提供了类型 - 系统，不需要添加额外字符，就可以在你的代码中明确类型。TypeScript 就是这样知道 `helloWorld` 是以上例子中的 `string`。

你可能已经写了 Visual Studio Code 的 JavaScript，而且有编辑器自动补全。Visual Studio Code 在罩下使用 TypeScript，以方便与 JavaScript 合作。

## 定义类型

在 JavaScript 中可以使用多种设计模式。然而，一些设计模式使得类型难以自动推断(例如使用动态编程的模式)。为了覆盖这些案件，TypeScript 支持 JavaScript 语言的扩展，为你提供了向 TypeScript 告知类型应该是什么的位子。

例如，要创建一个包含 `name: string` 和 `id: number` 的推断类型的对象，可以写：

```ts twoslash
const user = {
  name: "Hayes",
  id: 0,
};
```

你可以使用 `interface` 声明来明确描述此对象的形状：

```ts twoslash
interface User {
  name: string;
  id: number;
}
```

然后，你可以声明 JavaScript 对象符合你新 `interface` 的形状，在变量声明后使用类似 `: TypeName` 的语法：

```ts twoslash
interface User {
  name: string;
  id: number;
}
// ---cut---
const user: User = {
  name: "Hayes",
  id: 0,
};
```

如果你提供的对象与你提供的接口不匹配，TypeScript 会警告你：

```ts twoslash
// @errors: 2322
interface User {
  name: string;
  id: number;
}

const user: User = {
  username: "Hayes",
  id: 0,
};
```

由于 JavaScript 支持类和面向对象的编程，TypeScript 也支持。  你可以使用类的接口声明：

```ts twoslash
interface User {
  name: string;
  id: number;
}

class UserAccount {
  name: string;
  id: number;

  constructor(name: string, id: number) {
    this.name = name;
    this.id = id;
  }
}

const user: User = new UserAccount("Murphy", 1);
```

你可以使用接口来注释参数，并将值返回函数：

```ts twoslash
// @noErrors
interface User {
  name: string;
  id: number;
}
// ---cut---
function deleteUser(user: User) {
  // ...
}

function getAdminUser(): User {
  //...
}
```

JavaScript 中已经存在一个小的基本类型组：`boolean`，`bigint`，`null`，`number`，`string`，`symbol`，和 `undefined`，可以用于一个接口。TypeScript 将这个列表再扩展几条，如 `any`(允许任何东西)，[`unknown`](https://www.typescriptlang.org/play#example/unknown-and-never)(确保使用这个类型的人声明类型是什么)，[`never`](https://www.typescriptlang.org/play#example/unknown-and-never)(不可能发生这个类型)，以及 `void`(一个函数，它返回 `undefined` 或者没有返回值)。

你会看到，构建类型有两个语法：[接口和类型](https://www.typescriptlang.org/play/?e=83#example/types-vs-interfaces).  你应该更喜欢 `interface` 需要特定特性时使用 `type`。

## 组合类型

与 TypeScript 组合，可以通过组合简单的类型创建复合体。 流行的方法有两种：联合类型和泛型。

### 联合类型

使用联合类型，可以声明类型可以是许多类型中的一种。  例如，你可以描述一个 `boolean` 类型，表示它是 `true` 或 `false`：

```ts twoslash
type MyBool = true | false;
```

_注：_如果在以上 `MyBool` 上空悬停，则会发现它被归类为 `boolean`.  那是结构类型系统的属性。 更多关于这一点，下面。

联合类型的流行使用大小写是描述一个值允许的 `string` 或 `number` [字面量](everyday-types.md) 的集合：

```ts twoslash
type WindowStates = "open" | "closed" | "minimized";
type LockStates = "locked" | "unlocked";
type PositiveOddNumbersUnderTen = 1 | 3 | 5 | 7 | 9;
```

联合类型也提供了处理不同类型的方法。  例如，你可能有一个函数，它需要一个 `array` 或一个 `string`：

```ts twoslash
function getLength(obj: string | string[]) {
  return obj.length;
}
```

要学习变量的类型，请使用 `typeof`：

 | 类型 | 预告 | 
| --------- | ---------------------------------- |
 | 字符串 | `typeof s === "string"` | 
 | 编号 | `typeof n === "number"` | 
 | 布尔值 | `typeof b === "boolean"` | 
 | 未定义 | `typeof undefined === "undefined"` | 
 | 函数 | `typeof f === "function"` | 
 | 数组 | `Array.isArray(a)` | 

例如，你可以根据字符串或数组的传递情况，使函数返回不同的值：

```ts twoslash
function wrapInArray(obj: string | string[]) {
  if (typeof obj === "string") {
    return [obj];
//          ^?
  }
  return obj;
}
```

### 泛型

Generics 向类型提供变量。  一个常见的例子就是数组。 不含泛型的数组可以包含任何内容。 带有泛型的数组可以描述数组包含的值。

```ts
type StringArray = Array<string>;
type NumberArray = Array<number>;
type ObjectWithNameArray = Array<{ name: string }>;
```

你可以声明使用泛型的自己的类型：

```ts twoslash
// @errors: 2345
interface Backpack<Type> {
  add: (obj: Type) => void;
  get: () => Type;
}

// This line is a shortcut to tell TypeScript there is a
// constant called `backpack`, and to not worry about where it came from.
declare const backpack: Backpack<string>;

// object is a string, because we declared it above as the variable part of Backpack.
const object = backpack.get();

// Since the backpack variable is a string, you can't pass a number to the add function.
backpack.add(23);
```

> 代码注释译文　此行是告诉 TypeScript 有一条 ｜ 常称 `backpack`，不用担心它来自哪里。 ｜ 对象是一个字符串，因为我们在上面声明它是 Backpack 的变量部分。 ｜ 由于背包变量是字符串，所以不能通过一个数字来表示添加函数。

## 结构类型系统

TypeScript 的核心原理之一是类型检查注重值的_shape_有。  这有时被称为"打字"或"结构化类型"。

在结构类型系统中，如果两个对象的形状相同，则它们被认为是同一类型。

```ts twoslash
interface Point {
  x: number;
  y: number;
}

function logPoint(p: Point) {
  console.log(`${p.x}, ${p.y}`);
}

// logs "12, 26"
const point = { x: 12, y: 26 };
logPoint(point);
```

> 代码注释译文　日志“ 12，26 ”

`point` 变量从未被声明为 `Point` 类型。  然而，TypeScript 将 `point` 的形状与类型 -check 中的 `Point` 的形状进行比较。 它们的形状是一样的，所以代码通过。

形状匹配只需要对象的子集即可匹配。

```ts twoslash
// @errors: 2345
interface Point {
  x: number;
  y: number;
}

function logPoint(p: Point) {
  console.log(`${p.x}, ${p.y}`);
}
// ---cut---
const point3 = { x: 12, y: 26, z: 89 };
logPoint(point3); // logs "12, 26"

const rect = { x: 33, y: 3, width: 30, height: 80 };
logPoint(rect); // logs "33, 3"

const color = { hex: "#187ABF" };
logPoint(color);
```

> 代码注释译文　日志“ 12，26 ” ｜ 日志“ 33，3 ”

类和对象如何与形状一致没有区别：

```ts twoslash
// @errors: 2345
interface Point {
  x: number;
  y: number;
}

function logPoint(p: Point) {
  console.log(`${p.x}, ${p.y}`);
}
// ---cut---
class VirtualPoint {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

const newVPoint = new VirtualPoint(13, 56);
logPoint(newVPoint); // logs "13, 56"
```

> 代码注释译文　日志“ 13，56”

如果对象或类拥有所有需要的属性，TypeScript 会说它们匹配，无论执行细节如何。

## 下一步

这是对日常 TypeScript 使用的语法和工具的简要概述。  从这里，你可以：

- 读取完整的手册 [从开始到完成](the-handbook.md)
- 探索 [播放场景示例](https://www.typescriptlang.org/play#show-examples) 系统
