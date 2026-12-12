# 常用类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/everyday-types.md) · [译文目录](../README.md)

在本章中，我们将涵盖一些在 JavaScript 代码中你会发现的最常见的类型值，并解释相应的描述 TypeScript 中这些类型的方法。 未来章节将描述更多命名及使用其他类型的方法。

类型也可以出现在很多的_places_中，而不仅仅是类型标注。  当我们了解类型本身时，我们也了解可以指代这些类型来形成新构造的地方。

我们首先审查你写 JavaScript 或 TypeScript 代码时可能遇到的最基本和最常见的类型。  这些将随后构成更复杂的类型的核心构件。

## 基本类型 `string`、`number` 和 `boolean`

JavaScript 有三个非常常用的 [基本类型](https://developer.mozilla.org/en-US/docs/Glossary/Primitive)：`string`，`number`，和 `boolean`. 每一个在 TypeScript 中都有相应的类型。  正如你可能预期的，这些名字与你使用 JavaScript `typeof` 运算符时使用类型的值时会看到：

- `string` 代表 `"Hello, world"` 等字符串值
- `number` 是像 `42` 这样的数字。  JavaScript 对整数没有特殊的运行时值，所以没有等价 `int` 或 `float` - 任何东西都只是 `number`
- `boolean` 是两个值的 `true` 和 `false`

> 类型名称 `String`，`Number`，和 `Boolean`(从大写字母开始)是合法的，但指的是一些非常罕见的在你的代码中出现的特殊的内置类型。 _永远_使用 `string`，`number`，或 `boolean` 表示类型。

## 数组

要指定像 `[1, 2, 3]` 这样的数组的类型，可以使用语法 `number[]`;这个语法对任何类型(例如)都有效。  `string[]` 是字符串的数组，等等)。  你也可以将这个写成 `Array<number>`，意思是相同。登上_泛型_时，会更多地了解语法 `T<U>`。

> 注意 `[number]` 是不同的事物;参见关于 [元组](object-types.md) 的一节。

## `any`

TypeScript 还有一个特殊的类型，`any`，只要不想要特定值，就可以使用它来引起类型检查错误。

当值为类型 `any` 时，你可以访问其中任意的属性(反过来是类型 `any` )，将其称为函数，指定为(或从)任意类型的值，或几乎所有其他的，在战术上是合法的：

```ts twoslash
let obj: any = { x: 0 };
// None of the following lines of code will throw compiler errors.
// Using `any` disables all further type checking, and it is assumed
// you know the environment better than TypeScript.
obj.foo();
obj();
obj.bar = 100;
obj = "hello";
const n: number = obj;
```

> 代码注释译文　以下代码行中，没有一条会丢出编译器错误。 ｜ 使用 `any` 将所有进一步类型检查禁用，并假设 ｜ 你比 TypeScript 更了解环境。

`any` 类型在你不想写出长类型时有用，只是为了让 TypeScript 相信某一行代码是好的。

### `noImplicitAny`

当你不指定类型，TypeScript 无法从上下文推断时，编译器通常默认为 `any`。

你通常想避免，虽然，因为 `any` 不是类型 - 检查。使用编译器旗 [`noImplicitAny`](https://www.typescriptlang.org/tsconfig#noImplicitAny) 标记任何隐含的 `any` 是一个错误。

## 变量的类型标注

当使用 `const`，`var` 或 `let` 声明变量时，可以可选择添加类型标注，以明确指定变量的类型：

```ts twoslash
let myName: string = "Alice";
//        ^^^^^^^^ Type annotation
```

> TypeScript 不使用"左侧类型"式的表态，如 `int x = 0;`
> 类型标注将总是去_after_ 被键入的东西。

但在大多数情况下，这并不需要。只要有可能，TypeScript 将尝试自动在你的代码中引用_ infer_ the 类型。例如，变量的类型根据它的初始化器的类型推断：

```ts twoslash
// No type annotation needed -- 'myName' inferred as type 'string'
let myName = "Alice";
```

> 代码注释译文　不需要类型标注 -- -- " myName " 推断为类型 " 字符串 "

大部分情况下你不需要明确学习推断规则。  如果你开始的时候，尝试使用比想象的更少的类型标注——你可能会惊讶 TypeScript 需要多少人才能充分理解发生了什么。

## 函数

函数是 JavaScript 中数据绕行的主要途径。  TypeScript 允许你指定函数输入值和输出值的类型。

### 参数类型标注

当声明一个函数时，可以在每参数之后添加类型标注，以声明函数接受的参数中的类型。  参数类型标注追逐参数名称：

```ts twoslash
// Parameter type annotation
function greet(name: string) {
  //                 ^^^^^^^^
  console.log("Hello, " + name.toUpperCase() + "!!");
}
```

> 代码注释译文　参数类型标注

当参数有类型标注时，实参到函数将被检查：

```ts twoslash
// @errors: 2345
declare function greet(name: string): void;
// ---cut---
// Would be a runtime error if executed!
greet(42);
```

> 代码注释译文　如果执行，运行时将会是一个错误！

> 即使你参数上没有类型标注，TypeScript 也会检查你是否通过了实参的正确数字。

### 返回类型标注

也可以添加返回类型标注。返回类型标注出现在参数列表之后：

```ts twoslash
function getFavoriteNumber(): number {
  //                        ^^^^^^^^
  return 26;
}
```

和变量类型标注一样，你通常不需要返回类型标注，因为 TypeScript 会根据其 `return` 的语句推断函数的返回类型。以上例中的类型标注并不改变任何东西。一些代码库会为文档目的，为防止意外变化，或只是为了个人偏好，明确指定一个返回类型。

#### 返回 Promise 的函数

如果你想要对返回 Promise 的函数的返回类型进行注释，请使用 `Promise` 类型：

```ts twoslash
async function getFavoriteNumber(): Promise<number> {
  return 26;
}
```

### 匿名函数

匿名函数与函数声明略有不同。  当一个函数出现在一个 TypeScript 可以确定如何称呼的地方时，该函数中的参数会自动给出类型。

举个例子：

```ts twoslash
// @errors: 2551
const names = ["Alice", "Bob", "Eve"];

// Contextual typing for function - parameter s inferred to have type string
names.forEach(function (s) {
  console.log(s.toUpperCase());
});

// Contextual typing also applies to arrow functions
names.forEach((s) => {
  console.log(s.toUpperCase());
});
```

> 代码注释译文　函数 - 参数 s 的上下文打字推断为类型字符串 ｜ 上下文打字也适用于箭头函数

尽管参数 `s` 没有类型标注，TypeScript 还是用 `forEach` 函数的类型，加上数组的推断类型，来决定类型 `s` 将拥有的。

这个过程被称为_contextulaction 键入_因为函数发生在其中的_context_通知它应该有的类型。

与推论规则类似，你不需要明确学习如何发生，但理解它发生_does_可以帮助你发现当不需要类型标注时。 稍后，我们将看到更多例子说明一个值发生的背景如何影响它的类型。

## 对象类型

除了基本类型，你将会遇到的最常见的类型是_object 类型_。  这指的是任何带有属性的 JavaScript 值，这几乎都是！为了定义对象类型，我们只列出它的属性和它们的类型。

例如，这里的函数会取一个类似点的对象：

```ts twoslash
// The parameter's type annotation is an object type
function printCoord(pt: { x: number; y: number }) {
  //                      ^^^^^^^^^^^^^^^^^^^^^^^^
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}
printCoord({ x: 3, y: 7 });
```

> 代码注释译文　参数的类型标注是对象类型的单曲

在这里，我们用一个类型标注参数，其中两个属性 - `x` 和 `y` 都是类型 `number` 的。  你可以使用 `,` 或 `;` 来分隔属性，最后一个分隔符是任意选择的。

每个属性的类型部分也是可选的。  如果你不指定类型，则假设为 `any`。

### 可选属性

对象类型也可以指定其属性的部分或全部是_可选_。  要做到这一点，请在属性名称后添加一个 `?`：

```ts twoslash
function printName(obj: { first: string; last?: string }) {
  // ...
}
// Both OK
printName({ first: "Bob" });
printName({ first: "Alice", last: "Alisson" });
```

> 代码注释译文　两者均为 OK

在 JavaScript 中，如果访问不存在的属性，则会得到 `undefined` 的值而不是运行时错误。  因为这样，当你从可选属性读到_，你必须检查 `undefined` 使用前，请先使用

```ts twoslash
// @errors: 18048
function printName(obj: { first: string; last?: string }) {
  // Error - might crash if 'obj.last' wasn't provided!
  console.log(obj.last.toUpperCase());
  if (obj.last !== undefined) {
    // OK
    console.log(obj.last.toUpperCase());
  }

  // A safe alternative using modern JavaScript syntax:
  console.log(obj.last?.toUpperCase());
}
```

> 代码注释译文　错误 - 如果不提供“ obj. last”，可能会崩溃！ ｜ 使用现代 JavaScript 语法的安全替代：

## 联合类型

TypeScript 的类型系统允许你使用大量多种运算符从现有的类型中构建新的类型。  现在知道怎么写几个类型了，是时候开始_以有趣的方式来融合_它们。

### 定义联合类型

结合类型的第一方法可能是_union_类型。  联合类型是另外两个或两个以上类型形成的类型，代表的值可能是类型中的任何一个_。  我们把每个类型称为联合类型的成员_。

让我们写一个可以操作在字符串或数字上的函数：

```ts twoslash
// @errors: 2345
function printId(id: number | string) {
  console.log("Your ID is: " + id);
}
// OK
printId(101);
// OK
printId("202");
// Error
printId({ myID: 22342 });
```

> 联合类型成员在第一个元素之前允许分隔符，所以你也可以写这个：
> ```ts twoslash
> function printTextOrNumberOrBool(
>   textOrNumberOrBool:
>     | string
>     | number
>     | boolean
> ) {
>   console.log(textOrNumberOrBool);
> }
> ```

### 使用联合类型

很容易_ 提供_ 匹配联合类型的值 - 简单地提供匹配联合类型任何成员的类型。如果你 _ 拥有_ 值为联合类型，你如何使用它？

TypeScript 只允许对联合类型的每个成员有效操作。例如，如果你有联合类型 `string | number`，则不能使用 `string` 上只能使用的方法：

```ts twoslash
// @errors: 2339
function printId(id: number | string) {
  console.log(id.toUpperCase());
}
```

解决方案是将“编码”缩到“结合”中，与“JavaScript”中不包含类型说明的“结合”中相同。“缩小”是指 TypeScript 可以根据代码结构推断出一个更具体类型的数值时。

例如，TypeScript 知道只有 `string` 值才会有 `typeof` 值 `"string"`：

```ts twoslash
function printId(id: number | string) {
  if (typeof id === "string") {
    // In this branch, id is of type 'string'
    console.log(id.toUpperCase());
  } else {
    // Here, id is of type 'number'
    console.log(id);
  }
}
```

> 代码注释译文　在这个分支中，id 表示类型 ' 字符串 ' ｜ 这里，id 是类型的“ 数字 ”

另一个例子是使用像 `Array.isArray` 那样的函数：

```ts twoslash
function welcomePeople(x: string[] | string) {
  if (Array.isArray(x)) {
    // Here: 'x' is 'string[]'
    console.log("Hello, " + x.join(" and "));
  } else {
    // Here: 'x' is 'string'
    console.log("Welcome lone traveler " + x);
  }
}
```

> 代码注释译文　这里：'x' 是 '字符串 []' ｜ 这里：“ x” 是“ 字符串 ”

注意在 `else` 分支中，我们不需要做任何特殊的事情——如果 `x` 不是 `string[]`，那么它一定是 `string`。

有时你会有一个联合类型，所有的成员都有共同之处。  例如，数组和字符串都有一个 `slice` 方法。  如果联合类型中的每个成员都有属性的共通点，则可以使用该属性而不使用类型收窄：

```ts twoslash
// Return type is inferred as number[] | string
function getFirstThree(x: number[] | string) {
  return x.slice(0, 3);
}
```

> 代码注释译文　返回类型被推断为数字[] 字符串

> 似乎类型的_union_有类型 ' 属性的_intersection_，这可能会令人困惑。
> 这不是意外 - 名称_union_来源于类型理论。
> `number | string` 的构成方式是，从每个类型中取出联合类型 _。
> 通知说，两套关于每套的相应事实，只有这些事实的_交叉部分_适用于每套事实本身的_联合。
> 例如，如果我们有一个高个子的人戴帽子，另一个讲西班牙语的人在把那些房间合并后戴帽子，我们所知道的唯一情况就是他们必须戴帽子。

## 类型别名

我们一直使用对象类型和联合类型，直接用类型标注写出来。  这虽然方便，但常见的多想使用相同的类型，并用单名来称呼。

_类型别名_就是这个——任何_类型_的_名称_。  类型别名的语法是：

```ts twoslash
type Point = {
  x: number;
  y: number;
};

// Exactly the same as the earlier example
function printCoord(pt: Point) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

printCoord({ x: 100, y: 100 });
```

> 代码注释译文　和前一个例子完全一样

实际可以使用类型别名来给任何类型一个名字，而不只是对象类型。  例如，一个类型别名可以命名一个联合类型：

```ts twoslash
type ID = number | string;
```

注意别名是_只_别名 - 你不能使用类型别名来创建不同的/ 歧义的相同类型的"版本"。当使用化名时，它就如同你写过化名类型一样。换句话说，这个代码可能_ look_非法，但是根据 TypeScript 是 OK，因为两个类型都是同名类型的别名：

```ts twoslash
declare function getInput(): string;
declare function sanitize(str: string): string;
// ---cut---
type UserInputSanitizedString = string;

function sanitizeInput(str: string): UserInputSanitizedString {
  return sanitize(str);
}

// Create a sanitized input
let userInput = sanitizeInput(getInput());

// Can still be re-assigned with a string though
userInput = "new input";
```

> 代码注释译文　创建静态输入 ｜ 仍可重新指派字符串。

## 接口

_interface 声明_是命名对象类型的另一种方式：

```ts twoslash
interface Point {
  x: number;
  y: number;
}

function printCoord(pt: Point) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

printCoord({ x: 100, y: 100 });
```

就像我们用上面的类型别名一样，这个例子就像我们用过一个匿名的对象类型一样有效。TypeScript 只关心我们传递到 `printCoord` 的值的_结构_--它只关心它拥有预期的属性。仅仅关心类型的结构和能力，就是为什么我们称 TypeScript 为_结构打字的_类型系统。

### 类型别名与接口的区别

类型别名和接口非常相似，在许多情况下，你可以在它们之间自由选择。  `interface` 几乎所有的特性在 `type` 中都可以使用，关键区别在于不能重开一个类型来添加新的属性与总是可以扩展的接口。

<div class='table-container'>
<table class='full-width-table'>
  <tbody>
    <tr>
<th> <code> 接口 </code> </th> <th> <code> 类型 </code> </th>
    </tr>
    <tr>
      <td>
<p> 扩展一个接口 </p> <code> <pre> 接口动物{
名称：字符串; } <br/> 接口熊延伸动物{
蜂蜜：布尔值; } <br/> 孔熊 = getBear(); 熊。 名; 熊。 honey; 熊。
</pre> </code>
      </td>
      <td>
<p> 通过交叉类型 </p><code><pre> 类型动物扩展一个类型 = {
名称：字符串; } <br/> 类型熊 = 动物 & {
蜂蜜：布尔值; } <br/> 孔熊 = getBear(); 熊。 名; 熊。 honey; 熊。
</pre> </code>
      </td>
    </tr>
    <tr>
      <td>
<p> 将新字段添加到现有的接口 </p> <code> <pre> 接口窗口 {
标题：字符串; } <br/> 接口窗口 {
ts：TypeScriptAPI; } <br/> const src="cost a="Hello World"; window.ts. 存档副本。 transpileModule (弧，);
</pre> </code>
      </td>
      <td>
<p> A 类型创建后无法更改 </p> <code> <pre> 类型窗口 = {
标题：字符串; } <br/> 类型窗口={
ts：TypeScriptAPI; } <br/> <span style="color: #A31515"> / 错误：复制标识符“ Window”。</span> <br/>
</pre> </code>
      </td>
    </tr>
    </tbody>
</table>
</div>

以后的章节中你会更多地了解这些概念，所以如果你现在不理解这些概念，就不用担心了。

- 在 TypeScript 版本 4.2，类型别名名称 [可能_ 在错误消息中出现(_M)](https://www.typescriptlang.org/play?#code/PTAEGEHsFsAcEsA2BTATqNrLusgzngIYDm+oA7koqIYuYQJ56gCueyoAUCKAC4AWHAHaFcoSADMaQ0PCG80EwgGNkALk6c5C1EtWgAsqOi1QAb06groEbjWg8vVHOKcAvpokshy3vEgyyMr8kEbQJogAFND2YREAlOaW1soBeJAoAHSIkMTRmbbI8e6aPMiZxJmgACqCGKhY6ABGyDnkFFQ0dIzMbBwCwqIccabcYLyQoKjIEmh8kwN8DLAc5PzwwbLMyAAeK77IACYaQSEjUWZWhfYAjABMAMwALA+gbsVjoADqgjKESytQPxCHghAByXigYgBfr8LAsYj8aQMUASbDQcRSExCeCwFiIQh+AKfAYyBiQFgOPyIaikSGLQo0Zj-aazaY+dSaXjLDgAGXgAC9CKhDqAALxJaw2Ib2RzOISuDycLw+ImBYKQflCkWRRD2LXCw6JCxS1JCdJZHJ5RAFIbFJU8ADKC3WzEcnVZaGYE1ABpFnFOmsFhsil2uoHuzwArO9SmAAEIsSFrZB-GgAjjA5gtVN8VCEc1o1C4Q4AGlR2AwO1EsBQoAAbvB-gJ4HhPgB5aDwem-Ph1TCV3AEEirTp4ELtRbTPD4vwKjOfAuioSQHuDXBcnmgACC+eCONFEs73YAPGGZVT5cRyyhiHh7AAON7lsG3vBggB8XGV3l8-nVISOgghxoLq9i7io-AHsayRWGaFrlFauq2rg9qaIGQHwCBqChtKdgRo8TxRjeyB3o+7xAA) 之前，有时会取代等同的匿名类型(这或许或可能不可取)。  接口将总是在错误消息中命名。
- 类型别名不得参加 [合并中，但接口可以](https://www.typescriptlang.org/play?#code/PTAEEEDtQS0gXApgJwGYEMDGjSfdAIx2UQFoB7AB0UkQBMAoEUfO0Wgd1ADd0AbAK6IAzizp16ALgYM4SNFhwBZdAFtV-UAG8GoPaADmNAcMmhh8ZHAMMAvjLkoM2UCvWad+0ARL0A-GYWVpA29gyY5JAWLJAwGnxmbvGgALzauvpGkCZmAEQAjABMAMwALLkANBl6zABi6DB8okR4Jjg+iPSgABboovDk3jjo5pbW1d6+dGb5djLwAJ7UoABKiJTwjThpnpnGpqPBoTLMAJrkArj4kOTwYmycPOhW6AR8IrDQ8N04wmo4HHQCwYi2Waw2W1S6S8HX8gTGITsQA)。
- 接口只能用于 [声明对象的形状，不重命名基本类型](https://www.typescriptlang.org/play?#code/PTAEAkFMCdIcgM6gC4HcD2pIA8CGBbABwBtIl0AzUAKBFAFcEBLAOwHMUBPQs0XFgCahWyGBVwBjMrTDJMAshOhMARpD4tQ6FQCtIE5DWoixk9QEEWAeV37kARlABvaqDegAbrmL1IALlAEZGV2agBfampkbgtrWwMAJlAAXmdXdy8ff0Dg1jZwyLoAVWZ2Lh5QVHUJflAlSFxROsY5fFAWAmk6CnRoLGwmILzQQmV8JmQmDzI-SOiKgGV+CaYAL0gBBdyy1KCQ-Pn1AFFplgA5enw1PtSWS+vCsAAVAAtB4QQWOEMKBuYVUiVCYvYQsUTQcRSBDGMGmKSgAAa-VEgiQe2GLgKQA)。
- 接口名称会在错误消息中表示 [_ 总是以原形式出现_。](https://www.typescriptlang.org/play?#code/PTAEGEHsFsAcEsA2BTATqNrLusgzngIYDm+oA7koqIYuYQJ56gCueyoAUCKAC4AWHAHaFcoSADMaQ0PCG80EwgGNkALk6c5C1EtWgAsqOi1QAb06groEbjWg8vVHOKcAvpokshy3vEgyyMr8kEbQJogAFND2YREAlOaW1soBeJAoAHSIkMTRmbbI8e6aPMiZxJmgACqCGKhY6ABGyDnkFFQ0dIzMbBwCwqIccabcYLyQoKjIEmh8kwN8DLAc5PzwwbLMyAAeK77IACYaQSEjUWY2Q-YAjABMAMwALA+gbsVjNXW8yxySoAADaAA0CCaZbPh1XYqXgOIY0ZgmcK0AA0nyaLFhhGY8F4AHJmEJILCWsgZId4NNfIgGFdcIcUTVfgBlZTOWC8T7kAJ42G4eT+GS42QyRaYbCgXAEEguTzeXyCjDBSAAQSE8Ai0Xsl0K9kcziExDeiQs1lAqSE6SyOTy0AKQ2KHk4p1V6s1OuuoHuzwArMagA)，但 _ 只当它们被使用时为名称。
- 使用接口与 `extends` [通常能为编译器发挥更大的作用](https://github.com/microsoft/TypeScript/wiki/Performance#preferring-interfaces-over-intersections) 相比使用类型别名与交叉类型相比

大部分情况下，你可以根据个人偏好来选择，TypeScript 会告诉你如果需要什么作为另一种声明。  如果你想要一个 heuristic，请使用 `interface` 直到需要使用 `type` 的特性。

## 类型断言

有时你会得到 TypeScript 无法得知的类型的信息。

例如，如果你使用 `document.getElementById`，TypeScript 只知道这个会返回_some_类型 `HTMLElement`，但你可能知道你的页面将永远有一个带有给定的 ID 的 `HTMLCanvasElement`。

在这种情况下，你可以使用 _type 断言_来指定一个更具体的类型：

```ts twoslash
const myCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;
```

和类型标注一样，类型断言被编译器移除，不会影响你代码的运行时行为。

你也可以使用角度- 括号语法( `.tsx` 文件的代码除外)，其等效性为：

```ts twoslash
const myCanvas = <HTMLCanvasElement>document.getElementById("main_canvas");
```

> 提醒：由于类型断言在编译时被移除，因此没有类型断言关联的运行时检查。
> 如果类型断言错误，就不会有例外或 `null` 生成。

TypeScript 只允许转换为类型版本的类型断言，其转换为_更具体的_或_小的 process_版本。 这条规则防止了"不可能"的胁迫，如：

```ts twoslash
// @errors: 2352
const x = "hello" as number;
```

有时，这一规则可能过于保守，将不允许可能有效的更复杂的胁迫。如果发生这种情况，你可以使用两个断言，先是 `any`(或 `unknown`，我们稍后将介绍)，然后是理想的类型：

```ts twoslash
declare const expr: any;
type T = { a: 1; b: 2; c: 3 };
// ---cut---
const a = expr as any as T;
```

## 字面量类型

除了一般的类型 `string` 和 `number` 之外，还可以指：_特写_字符串和类型位置的数字。

考虑 JavaScript 如何以不同的方式声明变量。`var` 和 `let` 都允许改变变量内部的持有，`const` 则不。  这体现在 TypeScript 如何为字面量创建类型。

```ts twoslash
let changingString = "Hello World";
changingString = "Olá Mundo";
// Because `changingString` can represent any possible string, that
// is how TypeScript describes it in the type system
changingString;
// ^?

const constantString = "Hello World";
// Because `constantString` can only represent 1 possible string, it
// has a literal type representation
constantString;
// ^?
```

> 代码注释译文　因为 `changingString` 可以代表任何可能的字符串，即： ｜ TypeScript 是类型系统中如何描述它的 ｜ 因为 `constantString` 只能代表一个可能的字符串，所以它 ｜ 拥有字面量类型代表

字面量类型本身并不十分宝贵：

```ts twoslash
// @errors: 2322
let x: "hello" = "hello";
// OK
x = "hello";
// ...
x = "howdy";
```

拥有一个变量，只有一个值，没有多大用处！

但是通过_combining_字面量加入联合类型，可以表达一个更有用的概念——例如，函数只接受一定的一组已知值：

```ts twoslash
// @errors: 2345
function printText(s: string, alignment: "left" | "right" | "center") {
  // ...
}
printText("Hello, world", "left");
printText("G'day, mate", "centre");
```

数字字面量类型工作方式相同：

```ts twoslash
function compare(a: string, b: string): -1 | 0 | 1 {
  return a === b ? 0 : a > b ? 1 : -1;
}
```

当然，你可以把这些和非字面量类型结合：

```ts twoslash
// @errors: 2345
interface Options {
  width: number;
}
function configure(x: Options | "auto") {
  // ...
}
configure({ width: 100 });
configure("auto");
configure("automatic");
```

还有一个字面量类型：布尔值字面量型。  只有两个布尔值字面量类型，你可能猜到，它们是类型 `true` 和 `false`。类型 `boolean` 本身实际上只是联合类型 `true | false` 的别名。

### 字面量推断

当你用对象初始化一个变量时，TypeScript 假设该对象的属性可能晚点改变值。  例如，如果你这样写代码：

```ts twoslash
declare const someCondition: boolean;
// ---cut---
const obj = { counter: 0 };
if (someCondition) {
  obj.counter = 1;
}
```

TypeScript 不假设 `1` 被分配到一个以前拥有 `0` 的字段是错误。 另一种说法是 `obj.counter` 必须拥有类型 `number`，而不是 `0`，因为类型既用于确定_读_，也用于确定_写_行为。

字符串也是如此：

```ts twoslash
// @errors: 2345
declare function handleRequest(url: string, method: "GET" | "POST"): void;

const req = { url: "https://example.com", method: "GET" };
handleRequest(req.url, req.method);
```

在上述例子中，`req.method` 被推断为 `string`，而不是 `"GET"`.  因为代码可以在 `req` 的创建和 `handleRequest` 的调用之间被评价，后者可以像 `"GUESS"` 一样指派一个新的字符串到 `req.method`，TypeScript 认为这个代码有错误。

围绕此有二法。

1. 在任一位置添加一个类型断言即可改变推论：

   ```ts twoslash
   declare function handleRequest(url: string, method: "GET" | "POST"): void;
   // ---cut---
   // Change 1:
   const req = { url: "https://example.com", method: "GET" as "GET" };
   // Change 2
   handleRequest(req.url, req.method as "GET");
   ```

> 代码注释译文　变化 1： ｜ 变动 2

更改 1 的意思是"我打算 `req.method` 永远拥有_升类型_`"GET"`"，防止 `"GUESS"` 在之后可能转让到该字段。 变化 2 意为"我出于其他原因知道 `req.method` 有 `"GET"` 的值"。

2. 你可以使用 `as const` 将整个对象转换为类型字面量：

   ```ts twoslash
   declare function handleRequest(url: string, method: "GET" | "POST"): void;
   // ---cut---
   const req = { url: "https://example.com", method: "GET" } as const;
   handleRequest(req.url, req.method);
   ```

`as const` 后缀的行为类似 `const`，但对于类型系统来说，确保所有属性被分配到字面量类型，而不是像 `string` 或 `number` 那样的更一般的版本。

## `null` 和 `undefined`

JavaScript 有两个基本类型值，用来表示缺席或未初始化的值：`null` 和 `undefined`。

TypeScript 有两种对应的_类型_由同名的。  这些类型的操作方式取决于你是否有 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 选项。

### 关闭 `strictNullChecks`

使用 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks)_off_，可能为 `null` 或 `undefined` 的值仍能正常访问，而值为 `null` 和 `undefined` 的值可以指定为任意类型的属性。这类似于语言没有无效检查(例如。C#，Java) 行为。缺乏对这些值的检查往往成为错误的主要来源;我们总是建议人们在代码库中这样做是否实际，就让 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 打开。

### 开启 `strictNullChecks`

使用 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) _ 上，当值为 `null` 或 `undefined` 时，你需要先测试这些值，然后再使用方法或属性。和在使用可选属性之前检查 `undefined` 一样，我们可以使用 _ 窄_ 来检查可能为 `null` 的值：

```ts twoslash
function doSomething(x: string | null) {
  if (x === null) {
    // do nothing
  } else {
    console.log("Hello, " + x.toUpperCase());
  }
}
```

> 代码注释译文　什么都不做，你别乱来

### 非空断言运算符（后缀 `!`）

TypeScript 还有一个特殊的语法，用于在不进行任何明确检查的情况下将 `null` 和 `undefined` 从类型中移除。 写 `!` 后，任何表达式实际上都是类型断言，表示值不是 `null` 或 `undefined`：

```ts twoslash
function liveDangerously(x?: number | null) {
  // No error
  console.log(x!.toFixed());
}
```

> 代码注释译文　无错误

和其他类型断言一样，这并不能改变你的代码的运行时行为，所以只有在知道值_不能_不能_为 `null` 或 `undefined` 时，才必须使用 `!`。

## 枚举

enums 是 TypeScript 在 JavaScript 中添加的特性，它允许描述一个可能是一组可能命名的常数之一的值。与大多数 TypeScript 特性不同，这是_ not_ a 类型层面添加到 JavaScript 中，但某种东西添加到语言和运行时中。因为这个，它是一个你应该知道存在的特点，但也许不要使用，除非你确定。你可以在 [Enum 参考页面](https://www.typescriptlang.org/docs/handbook/enums.html) 中读取更多有关 enums 的内容。

## 较少见的基本类型

值得一提的是 JavaScript 中其余的基本类型在类型系统中被代表。  虽然我们不会深入到这里。

### `bigint`

从 ES2020 开始，JavaScript 中有一个基本类型用于非常大的整数，`BigInt`：

```ts twoslash
// @target: es2020

// Creating a bigint via the BigInt function
const oneHundred: bigint = BigInt(100);

// Creating a BigInt via the literal syntax
const anotherHundred: bigint = 100n;
```

> 代码注释译文　通过 BigInt 函数创建比特 ｜ 通过字面量语法创建 BigInt

你可以在 [TypeScript 3.2 发布注释](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-2.html#bigint) 中更多地了解 BigInt。

### `symbol`

JavaScript 中有基本类型用于通过函数 `Symbol()` 创建全球独有的参考：

```ts twoslash
// @errors: 2367
const firstName = Symbol("name");
const secondName = Symbol("name");

if (firstName === secondName) {
  // Can't ever happen
}
```

> 代码注释译文　永远不可能

你可以在 [符号参考页](https://www.typescriptlang.org/docs/handbook/symbols.html) 中更多地了解他们。
