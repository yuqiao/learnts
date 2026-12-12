# 类型收窄

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/narrowing.md) · [译文目录](../README.md)

想象一下我们有一个函数叫 `padLeft`。

```ts twoslash
function padLeft(padding: number | string, input: string): string {
  throw new Error("Not implemented yet!");
}
```

如果 `padding` 是 `number`，它会把它当作我们要预留到 `input` 的空格数。如果 `padding` 是 `string`，它应该只是将 `padding` 预先插入 `input`。让我们尝试执行 `padLeft` 通过 `number` 时 `padding` 的逻辑。

```ts twoslash
// @errors: 2345
function padLeft(padding: number | string, input: string): string {
  return " ".repeat(padding) + input;
}
```

发现 `padding` 有误  TypeScript 警告我们，我们正与类型 `number | string` 传递一个值到 `repeat` 函数，它只接受一个 `number`，这是对的。 也就是说，我们还没有明确检查 `padding` 是否是 `number` 先发，也没有处理是 `string` 的个案，所以我们确切地做这个。

```ts twoslash
function padLeft(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}
```

如果这看起来大多是无趣的 JavaScript 代码，那就是重点了。  除了我们设置的标注外，这个 TypeScript 代码看起来像 JavaScript. 其理念是 TypeScript 的类型系统旨在尽可能容易地写出典型的 JavaScript 代码，而不会向后弯曲以获得类型安全。

虽然看起来可能不太像，但实际上这里的封面下有许多事情发生。 和 TypeScript 如何使用静态类型分析运行时值一样，它将类型分析叠加在 JavaScript 的运行时控制流构造上，如 `if/else`，有条件的三角体，环，真值判断检查等，这些都可能影响这些类型。

在我们的 `if` 检查中，TypeScript 看到 `typeof padding === "number"`，并理解这作为一种特殊的代码形式，叫做_typeguard_。TypeScript 遵循我们的程序可以采取的可能的执行路径，分析特定位置值中最具体的类型。它考察这些特殊检查(称为_类型守备_)和任务，将类型精炼到比声明的更具体的类型的过程称为_narrowing_。在许多编辑中，我们可以观察这些类型随着变化而变化，我们甚至会用我们的例子来观察。

```ts twoslash
function padLeft(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
    //                ^?
  }
  return padding + input;
  //     ^?
}
```

TypeScript 有几种不同的构型，可以理解类型收窄。

## `typeof` 类型守卫

正如我们所看到的 JavaScript 支持一个 `typeof` 操作符，它可以提供非常基本的信息关于我们在运行时的值的类型。TypeScript 预计此值会返回一定的字符串组：

- `"string"`
- `"number"`
- `"bigint"`
- `"boolean"`
- `"symbol"`
- `"undefined"`
- `"object"`
- `"function"`

就像我们用 `padLeft` 看到的那样，这个运算符经常出现在一些 JavaScript 库中，TypeScript 可以理解它以缩小类型在不同分支中。

TypeScript 中，对照 `typeof` 返回的值检查为类型守卫。  因为 TypeScript 编码了 `typeof` 如何在不同值上运行，所以它知道在 JavaScript 中它的一些怪事。  例如，注意在以上列表中，`typeof` 不返回字符串 `null`. 检查以下例子：

```ts twoslash
// @errors: 2531 18047
function printAll(strs: string | string[] | null) {
  if (typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  } else {
    // do nothing
  }
}
```

> 代码注释译文　什么都不做，你别乱来

在 `printAll` 函数中，我们尝试检查 `strs` 是否是对象，以查看它是否是数组类型(现在可能是加强数组在 JavaScript 中是对象类型的好时机)。  但事实证明，在 JavaScript 中，`typeof null` 其实是 `"object"`！这是历史中不幸的事故之一。

经验丰富的用户也许并不感到惊讶，但并非每个人都在 JavaScript 中碰到过这个;幸运的是，TypeScript 让我们知道 `strs` 只是缩小到 `string[] | null`，而不只是 `string[]`。

这也许是我们称之为 " 真值判断 " 的检查中的一个很好的分类。

## 真值收窄

真值判断可能不是字典里你会找到的词，但是在 JavaScript 中你将会听到很多关于这个词。

在 JavaScript 中，我们可以使用条件语，`&&` s，`||` s，`if` 语句，布尔值否定语(`!`)等任意表达语。  例如，`if` 语句并不期望其状态总是拥有类型 `boolean`。

```ts twoslash
function getUsersOnlineMessage(numUsersOnline: number) {
  if (numUsersOnline) {
    return `There are ${numUsersOnline} online now!`;
  }
  return "Nobody's here. :(";
}
```

在 JavaScript 中，像 `if` 这样的构造先是"硬"到 `boolean` s 的条件来解释它们，然后根据结果是 `true` 还是 `false` 来选择它们的分支。 数值如

- `0`
- `NaN`
- `""`(空的字符串 )
- `0n`(0 的 `bigint` 版本)
- `null`
- `undefined`

全部强制 `false`，其他价值则被强制 `true`.  你可以通过 `Boolean` 函数运行这些值，或通过使用较短的双布尔值否定来强制值到 `boolean` s。(后者的优点是 TypeScript 推断出一个窄的字面量布尔值类型 `true`，而推断第一个值为类型 `boolean` )

```ts twoslash
// both of these result in 'true'
Boolean("hello"); // type: boolean, value: true
!!"world"; // type: true,    value: true
```

> 代码注释译文　两者都得出了"真实"

利用这种行为是相当受欢迎的，特别是为了防范 `null` 或 `undefined` 等价值。举个例子，让我们试试用它来做我们的 `printAll` 函数。

```ts twoslash
function printAll(strs: string | string[] | null) {
  if (strs && typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  }
}
```

你会注意到，我们已经消除了上面的错误通过检查 `strs` 是否是真值。这至少可以防止我们运行代码时出现可怕的错误，比如：

```txt
TypeError: null is not iterable
```

记住，尽管真值判断检查基本类型往往容易出错。例如，考虑用不同的尝试来写 `printAll`

```ts twoslash {class: "do-not-do-this"}
function printAll(strs: string | string[] | null) {
  // !!!!!!!!!!!!!!!!
  //  DON'T DO THIS!
  //   KEEP READING
  // !!!!!!!!!!!!!!!!
  if (strs) {
    if (typeof strs === "object") {
      for (const s of strs) {
        console.log(s);
      }
    } else if (typeof strs === "string") {
      console.log(strs);
    }
  }
}
```

> 代码注释译文　DON 'T DO THIS！ ｜ KEEP READING

我们把函数的整个身体包裹在真值检查中，但这有一个微妙的缺点：我们可能不再正确处理空的字符串案件。

TypeScript 在这里完全没有伤害我们，但是如果对 JavaScript 不太熟悉，这个行为值得注意。TypeScript 可以经常帮助你早期捕捉到 bug，但是如果你选择用一个值来做_无_，那么它就只有这么多，可以做到而不过于规范。如果你愿意你可以用插孔来保证你处理这种情况

类型收窄上最后一个字由真值判断表示，布尔值通过 `!` 过滤退出了否定分支。

```ts twoslash
function multiplyAll(
  values: number[] | undefined,
  factor: number
): number[] | undefined {
  if (!values) {
    return values;
  } else {
    return values.map((x) => x * factor);
  }
}
```

## 相等性收窄

TypeScript 还使用 `switch` 声明和平等检查，如 `===`，`!==`，`==`，`!=` 等缩小类型。  例如：

```ts twoslash
function example(x: string | number, y: string | boolean) {
  if (x === y) {
    // We can now call any 'string' method on 'x' or 'y'.
    x.toUpperCase();
    // ^?
    y.toLowerCase();
    // ^?
  } else {
    console.log(x);
    //          ^?
    console.log(y);
    //          ^?
  }
}
```

> 代码注释译文　我们现在可以把“ 字符串” 方法称为“ x” 或“ y ”。

当我们检查 `x` 和 `y` 在上述例子中都是相等的时，TypeScript 知道他们的类型也必须是相等的。  由于 `string` 是 `x` 和 `y` 两者唯一可以承担的常见类型，TypeScript 知道 `x` 和 `y` 必须是 `string` s 在第一分支中。

对照特定的字面量值(相对于变量)进行检查也起作用。在我们关于真值判断类型收窄的一节中，我们写了 `printAll` 函数，它容易出错，因为它不小心没有正确处理空字符串。相反，我们本来可以做一个特定的检查来阻挡 `null` s，TypeScript 仍然正确地将 `null` 从 `strs` 的类型中移除。

```ts twoslash
function printAll(strs: string | string[] | null) {
  if (strs !== null) {
    if (typeof strs === "object") {
      for (const s of strs) {
        //            ^?
        console.log(s);
      }
    } else if (typeof strs === "string") {
      console.log(strs);
      //          ^?
    }
  }
}
```

JavaScript 的松散的与 `==` 和 `!=` 的平等检查也得到正确的缩小。  如果你不熟悉，检查一下有没有什么 `== null` 不仅检查是否是具体值 `null` - 也检查它是否有可能 `undefined`。  `== undefined` 也是如此：它检查一个值是 `null` 还是 `undefined`。

```ts twoslash
interface Container {
  value: number | null | undefined;
}

function multiplyValue(container: Container, factor: number) {
  // Remove both 'null' and 'undefined' from the type.
  if (container.value != null) {
    console.log(container.value);
    //                    ^?

    // Now we can safely multiply 'container.value'.
    container.value *= factor;
  }
}
```

> 代码注释译文　从类型中删除“ null” 和“ 未定义”。 ｜ 现在我们可以安全地乘以"容器。价值"。

## `in` 运算符收窄

JavaScript 有一个运算符，用于确定一个对象或其原型链是否有一个名称的属性：`in` 运算符。  TypeScript 将这一点作为缩小类型潜力的一种途径。

例如，用代码：`"value" in x`，其中 `"value"` 为字符串字面量，`x` 为联合类型。 "真"分支缩小 `x` 的类型，它要么具有可选性，要么要求属性 `value`，"假"分支缩小到类型，它具有可选性或缺失的属性 `value`。

```ts twoslash
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  }

  return animal.fly();
}
```

再说一遍，可选属性在两边将存在类型收窄。  例如，人类既可以游泳，也可以飞行(配备合适的设备)，因此应该在 `in` 检查的两侧出现：。

```ts twoslash
type Fish = { swim: () => void };
type Bird = { fly: () => void };
type Human = { swim?: () => void; fly?: () => void };

function move(animal: Fish | Bird | Human) {
  if ("swim" in animal) {
    animal;
//  ^?
  } else {
    animal;
//  ^?
  }
}
```

## `instanceof` 收窄

JavaScript 有一个运算符，用于检查一个值是否是另一个值的"内置"。更具体地说，在 JavaScript `x instanceof Foo` 中检查 `x` 的_原型链_是否包含 `Foo.prototype`。虽然我们不会潜水深处，而当你进入类时，你会看到更多的这些，但它们仍然可以用来构建大多数用 `new` 的值。正如你可能猜到的，`instanceof` 也是类型守卫，TypeScript 在 `instanceof` s 守护的分支中窄。

```ts twoslash
function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toUTCString());
    //          ^?
  } else {
    console.log(x.toUpperCase());
    //          ^?
  }
}
```

## 赋值

正如我们早些时候提到的那样，当我们分配到任何变量时，TypeScript 会看任务右边，并适当缩小左边。

```ts twoslash
let x = Math.random() < 0.5 ? 10 : "hello world!";
//  ^?
x = 1;

console.log(x);
//          ^?
x = "goodbye!";

console.log(x);
//          ^?
```

通知其中每一项转让都是有效的。尽管在 `x` 的观测到的类型在第一次任务后改为 `number`，但我们仍然能够将 `string` 分配到 `x`. 这是因为 `x` 的_dated type__ - `x` 开始的型号是 `string | number`，而且可转让性总是对照已申报的型号检查。

如果我们把 `boolean` 分配给 `x`，我们会看到一个错误，因为那不是申报的类型的一部分。

```ts twoslash
// @errors: 2322
let x = Math.random() < 0.5 ? 10 : "hello world!";
//  ^?
x = 1;

console.log(x);
//          ^?
x = true;

console.log(x);
//          ^?
```

## 控制流分析

直到现在，我们已经通过一些基本的例子，说明 TypeScript 是如何在特定的分支中缩小的。  但比起从每变量上走，寻找 `if` s，`while` s 中的类型守卫，条件等，还有一点更进一步。 举例来说

```ts twoslash
function padLeft(padding: number | string, input: string) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}
```

`padLeft` 从它的第一个 `if` 区块内返回。  TypeScript 能够分析这个代码，看到身体的其余部分(`return padding + input;`)在 `padding` 是 `number` 的情况下是_不可接触的_。  因此，它得以将 `padding` 的类型(类型收窄从 `string | number` 到 `string`)中 `number` 从函数的其余部分中移除。

基于可达性对代码的这种分析称为_控制流分析_，TypeScript 在遇到类型守卫和任务时，使用这种流分析来缩小类型。当分析一个变量时，控制流可以分裂，反复重现，并且可以观察到变量在每个点上都有不同的类型。

```ts twoslash
function example() {
  let x: string | number | boolean;

  x = Math.random() < 0.5;

  console.log(x);
  //          ^?

  if (Math.random() < 0.5) {
    x = "hello";
    console.log(x);
    //          ^?
  } else {
    x = 100;
    console.log(x);
    //          ^?
  }

  return x;
  //     ^?
}
```

## 使用类型谓词

我们一直与现有的 JavaScript 构造一起工作处理类型收窄，但是有时你想要更直接的控制类型如何改变你的代码。

要定义用户定义的类型守卫，我们只需要定义一个函数，其返回类型是 _ 类型的上游_：

```ts twoslash
type Fish = { swim: () => void };
type Bird = { fly: () => void };
declare function getSmallPet(): Fish | Bird;
// ---cut---
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
```

`pet is Fish` 就是我们的类型谓词，就在这个例子中。 上游为 `parameterName is Type` 形式，其中 `parameterName` 必须是当前函数签名中的参数的名称。

`isFish` 随时与一些变量调用，TypeScript 会_缩小_如果原来的类型兼容，变量会与该特定的类型调用。

```ts twoslash
type Fish = { swim: () => void };
type Bird = { fly: () => void };
declare function getSmallPet(): Fish | Bird;
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
// ---cut---
// Both calls to 'swim' and 'fly' are now okay.
let pet = getSmallPet();

if (isFish(pet)) {
  pet.swim();
} else {
  pet.fly();
}
```

> 代码注释译文　两次呼叫"闪"和"飞"都已经好了。

注意 TypeScript 不仅知道 `pet` 是 `if` 分支中的 `Fish`;它也知道在 `else` 分支中，你_不_有 `Fish`，所以你必须有一个 `Bird`。

你可以使用类型守卫 `isFish` 过滤 `Fish | Bird` 的数组，并获取 `Fish` 的数组：

```ts twoslash
type Fish = { swim: () => void; name: string };
type Bird = { fly: () => void; name: string };
declare function getSmallPet(): Fish | Bird;
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
// ---cut---
const zoo: (Fish | Bird)[] = [getSmallPet(), getSmallPet(), getSmallPet()];
const underWater1: Fish[] = zoo.filter(isFish);
// or, equivalently
const underWater2: Fish[] = zoo.filter(isFish) as Fish[];

// The predicate may need repeating for more complex examples
const underWater3: Fish[] = zoo.filter((pet): pet is Fish => {
  if (pet.name === "sharkey") return false;
  return isFish(pet);
});
```

> 代码注释译文　上游可能需要重复更复杂的实例

此外，类还可以 [使用 `this is Type` 键](classes.md) 来缩小它们的类型。

## 断言函数

类型也可以使用 [断言函数](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#assertion-functions) 收窄。

## 可辨识联合类型

目前为止我们所研究的大多数例子都集中在类型收窄单变量上，有简单的类型像 `string`，`boolean`，和 `number`.  虽然这很常见，但大多数时候在 JavaScript 中我们将处理一些略较复杂的结构。

为了某种动机，让我们想象一下我们试图编码形状，如圆形和方形。 圆形保持其半径的跟踪，方形保持其侧长度的跟踪。 使用一个叫做 `kind` 的字段来说明我们处理的形状。  这是第一次尝试定义 `Shape`

```ts twoslash
interface Shape {
  kind: "circle" | "square";
  radius?: number;
  sideLength?: number;
}
```

注意我们使用字符串字面量类型的联合类型：`"circle"` 和 `"square"` 来告诉我们，我们是否应该分别把形状当作圆形或方形。  通过使用 `"circle" | "square"` 而不是 `string`，我们可以避免错写问题。

```ts twoslash
// @errors: 2367
interface Shape {
  kind: "circle" | "square";
  radius?: number;
  sideLength?: number;
}

// ---cut---
function handleShape(shape: Shape) {
  // oops!
  if (shape.kind === "rect") {
    // ...
  }
}
```

我们可以写一个 `getArea` 函数，它应用正确的逻辑，如果它处理的是圆形或方形。  我们先尝试处理圈子

```ts twoslash
// @errors: 2532 18048
interface Shape {
  kind: "circle" | "square";
  radius?: number;
  sideLength?: number;
}

// ---cut---
function getArea(shape: Shape) {
  return Math.PI * shape.radius ** 2;
}
```

在给与我们的 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 下一个错误——这是适当的，因为 `radius` 可能没有定义。  但是如果我们对 `kind` 属性进行适当的检查呢？

```ts twoslash
// @errors: 2532 18048
interface Shape {
  kind: "circle" | "square";
  radius?: number;
  sideLength?: number;
}

// ---cut---
function getArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius ** 2;
  }
}
```

TypeScript 还是不知道该怎么处理我们到了一个点，我们比类型检查器更了解我们的价值观。  我们可以尝试使用非核断言(`shape.radius` 后为 `!`)来表示 `radius` 绝对存在。

```ts twoslash
interface Shape {
  kind: "circle" | "square";
  radius?: number;
  sideLength?: number;
}

// ---cut---
function getArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius! ** 2;
  }
}
```

但这种感觉并不理想。我们不得不用这些非核断言(`!`)的检查器在类型上喊了一点，以说服它 `shape.radius` 是定义的，但是如果我们开始移动代码，这些断言容易出错。此外，除了 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 之外，我们还可以意外地进入其中任何一个领域(因为可选属性只是假设在读这些字段时总是在场)。我们绝对可以做得更好。

`Shape` 的这个编码问题在于类型 - 检查器没有任何方法可以知道 `radius` 或 `sideLength` 是否基于 `kind` 属性存在。  我们需要向类型检查器通报我们知道的信息。记住这一点，让我们再摇摆一下定义 `Shape`..。

```ts twoslash
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;
```

在这里，我们把 `Shape` 正确分离为两个类型，对 `kind` 属性有不同的值，但 `radius` 和 `sideLength` 在各自的类型中按照要求被声明为属性。

让我们看看我们试图进入 `Shape` 的 `radius` 时会发生什么

```ts twoslash
// @errors: 2339
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;

// ---cut---
function getArea(shape: Shape) {
  return Math.PI * shape.radius ** 2;
}
```

和我们第一个 `Shape` 的定义一样，这仍然是一个错误。`radius` 是可选的时，我们遇到了一个错误(启用了 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks))，因为 TypeScript 无法判断属性是否在场。现在 `Shape` 是联合类型，TypeScript 告诉我们 `shape` 可能是 `Square`，`Square`s 没有定义在他们身上的 `radius`！两种解释都是正确的，但无论 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 的配置如何，只有 `Shape` 的联合类型编码才会造成错误。

但是如果我们再检查 `kind` 属性怎么办？

```ts twoslash
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;

// ---cut---
function getArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius ** 2;
    //               ^?
  }
}
```

已经把错误消除了！当联合类型中的每个类型包含一个与字面量类型的常见属性时，TypeScript 认为这属于_可辨识的结合_，并且可以缩小联合类型的成员范围。

本案中，`kind` 是常见的属性(即 `Shape` 中的属性中被认为是"可辨识者")。 检查 `kind` 属性是否为 `"circle"`，`Shape` 中每有一个 `kind` 属性没有与类型 `"circle"` 的类型就被清除了。 将 `shape` 缩小到类型 `Circle`

同样的检查也与 `switch` 的报表有关。现在我们可以尝试写完完整的 `getArea`，没有任何 pesky `!` 的非 null 断言。

```ts twoslash
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;

// ---cut---
function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    //                 ^?
    case "square":
      return shape.sideLength ** 2;
    //       ^?
  }
}
```

这里最重要的就是 `Shape` 的编码向 TypeScript 传达正确的信息 -- -- `Circle` 和 `Square` 实际上是两个单独的类型，并有特定的 `kind` 字段 -- -- 是至关重要的。这样做，让我们写类型安全的 TypeScript 代码，看起来和我们本来会写的 JavaScript 没有区别。从那里，类型系统能够做"右"字的事情，并且在我们 `switch` 语句的每个分支中都算出类型。

> 边用上例来玩，并删除一些返回关键字。
> 你会看到类型 - 检查可以帮助避免在 `switch` 语句中意外通过不同条款掉入时出现错误。

可辨识联合类型不仅对谈论圆圈和方块有用。  他们能代表任何一种信息计划 JavaScript，比如在网络上发送消息(客户端/服务器通信)，或者在状态管理框架内编码突变。

## `never` 类型

类型收窄时，可以将联合类型的选项减少到你已经消除了所有可能性，并且已经一无所有的程度。 在这些情况下，TypeScript 会使用 `never` 类型来代表一个不该存在的状态。

## 穷尽性检查

`never` 类型可被分配到每类型;然而，没有类型可分配到 `never`(`never` 本身除外)。  这意味着你可以使用类型收窄并依靠 `never` 转机在 `switch` 语句中进行详尽的检查。

例如，在我们 `getArea` 函数中添加一个 `default`，它试图将形状指定为 `never`，不会在每一个可能的案件都处理完毕时引起错误。

```ts twoslash
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}
// ---cut---
type Shape = Circle | Square;

function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}
```

添加新成员到 `Shape` 联合类型时，将造成 TypeScript 错误：

```ts twoslash
// @errors: 2322
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}
// ---cut---
interface Triangle {
  kind: "triangle";
  sideLength: number;
}

type Shape = Circle | Square | Triangle;

function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}
```
