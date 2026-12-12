# 条件类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/conditional-types.md) · [译文目录](../README.md)

作为最有用的方案的核心，我们必须根据投入作出决定。JavaScript 程序并无不同，但考虑到数值很容易被内测，这些决定也基于输入的类型。 _Contental types_帮助描述输入的类型和输出之间的关系。

```ts twoslash
interface Animal {
  live(): void;
}
interface Dog extends Animal {
  woof(): void;
}

type Example1 = Dog extends Animal ? number : string;
//   ^?

type Example2 = RegExp extends Animal ? number : string;
//   ^?
```

条件类型的形式看起来有点像 JavaScript 中的有条件表达式(`condition ? trueExpression : falseExpression`)：

```ts twoslash
type SomeType = any;
type OtherType = any;
type TrueType = any;
type FalseType = any;
type Stuff =
  // ---cut---
  SomeType extends OtherType ? TrueType : FalseType;
```

当 `extends` 左侧的类型可以分配给右侧的，然后在第一分支("真"分支)中获得类型;否则在后分支("假"分支)中获得类型。

从上面的例子来看，条件类型可能并不立即看起来有用——我们可以告诉自己是 `Dog extends Animal` 还是选 `number` 还是 `string`！但是条件类型的功率来自于用它们与泛型。

例如，让我们采取以下 `createLabel` 函数：

```ts twoslash
interface IdLabel {
  id: number /* some fields */;
}
interface NameLabel {
  name: string /* other fields */;
}

function createLabel(id: number): IdLabel;
function createLabel(name: string): NameLabel;
function createLabel(nameOrId: string | number): IdLabel | NameLabel;
function createLabel(nameOrId: string | number): IdLabel | NameLabel {
  throw "unimplemented";
}
```

这些重载为 createLabel 描述一个单 JavaScript 函数，根据其输入的类型作出选择。 注意一些事情：说到做到，

1. 如果库必须在整个 API 中做出同样的选择，这就变得麻烦了。
2. 我们必须创造三个超载：一个是当我们类型中的_sure_时每个案例(一个是 `string`，一个是 `number`)，一个是最普通的案例(取一个 `string | number`)。  对于每个新的类型 `createLabel` 可以处理，重载的数量会成指数增长。

相反，我们可以在条件类型中编码这个逻辑：

```ts twoslash
interface IdLabel {
  id: number /* some fields */;
}
interface NameLabel {
  name: string /* other fields */;
}
// ---cut---
type NameOrId<T extends number | string> = T extends number
  ? IdLabel
  : NameLabel;
```

然后我们就可以使用条件类型来简化我们的重载降低到一个没有重载的函数。

```ts twoslash
interface IdLabel {
  id: number /* some fields */;
}
interface NameLabel {
  name: string /* other fields */;
}
type NameOrId<T extends number | string> = T extends number
  ? IdLabel
  : NameLabel;
// ---cut---
function createLabel<T extends number | string>(idOrName: T): NameOrId<T> {
  throw "unimplemented";
}

let a = createLabel("typescript");
//  ^?

let b = createLabel(2.8);
//  ^?

let c = createLabel(Math.random() ? "hello" : 42);
//  ^?
```

## 条件类型制约因素

条件类型的支票通常会给我们一些新信息。就像类型收窄和类型守卫可以给我们一个更具体的类型一样，条件类型的真正分支会进一步通过我们检查的类型来约束泛型。

例如，让我们采取以下行动：

```ts twoslash
// @errors: 2536
type MessageOf<T> = T["message"];
```

在这个例子中，TypeScript 错误，因为 `T` 不知道有一个属性叫 `message`.  我们可以限制 `T`，TypeScript 不再抱怨：

```ts twoslash
type MessageOf<T extends { message: unknown }> = T["message"];

interface Email {
  message: string;
}

type EmailMessageContents = MessageOf<Email>;
//   ^?
```

但是，如果我们想要 `MessageOf` 服用任何类型，如果 `message` 属性没有，默认为 `never`？我们可以通过将限制移出并引入条件类型来做到这一点：

```ts twoslash
type MessageOf<T> = T extends { message: unknown } ? T["message"] : never;

interface Email {
  message: string;
}

interface Dog {
  bark(): void;
}

type EmailMessageContents = MessageOf<Email>;
//   ^?

type DogMessageContents = MessageOf<Dog>;
//   ^?
```

在真分支内，TypeScript 知道 `T`_wall_有 `message` 属性。

作为另一个例子，我们也可以写一个名为 `Flatten` 的类型，将数组类型平整到它们的元素类型，但别让他们在别的地方单独呆着：

```ts twoslash
type Flatten<T> = T extends any[] ? T[number] : T;

// Extracts out the element type.
type Str = Flatten<string[]>;
//   ^?

// Leaves the type alone.
type Num = Flatten<number>;
//   ^?
```

> 代码注释译文　提取元素类型。 ｜ 保持原有类型不变

`Flatten` 被赋予数组类型时，它使用一个带有 `number` 的索引访问器来获取 `string[]` 的元素类型。  否则，它只是返回它得到的类型。

## 推断条件类型内部

我们刚刚发现我们用条件类型来施加限制然后提取类型这最终成为了条件类型的如此共同的操作，使得操作变得更容易。

条件类型为我们提供了一种方法，从类型中推断出我们使用 `infer` 关键词与真分支中比较。  例如，我们可以推断 `Flatten` 中的类型元素，而不是用索引访问类型"手动"取出：

```ts twoslash
type Flatten<Type> = Type extends Array<infer Item> ? Item : Type;
```

在这里，我们用 `infer` 关键词来宣示性地引入一个新的泛型类型变量，命名为 `Item`，而不是指定如何在真分支内检索 `Type` 的元素类型。  这使我们不必再想如何挖掘并探索我们感兴趣的类型的结构了

我们可以使用 `infer` 关键词来写一些有用的帮助类型别名。例如，对于简单的案例，我们可以从函数类型中提取返回类型：

```ts twoslash
type GetReturnType<Type> = Type extends (...args: never[]) => infer Return
  ? Return
  : never;

type Num = GetReturnType<() => number>;
//   ^?

type Str = GetReturnType<(x: string) => string>;
//   ^?

type Bools = GetReturnType<(a: boolean, b: boolean) => boolean[]>;
//   ^?
```

当从一个具有多个呼号的类型(如超载函数的类型)推断时，推断出来自_last_sign(大概这是最宽松的包罗万象的例)。 无法根据实参类型列表执行重载分辨率。

```ts twoslash
declare function stringOrNum(x: string): number;
declare function stringOrNum(x: number): string;
declare function stringOrNum(x: string | number): string | number;

type T1 = ReturnType<typeof stringOrNum>;
//   ^?
```

## 分配的条件类型

条件类型在泛型类型上行为时，当给定联合类型时，它们成为_分配_。  例如，采取以下措施：

```ts twoslash
type ToArray<Type> = Type extends any ? Type[] : never;
```

如果我们把一个联合类型插入 `ToArray`，那么条件类型将应用到联合类型的每个成员身上。

```ts twoslash
type ToArray<Type> = Type extends any ? Type[] : never;

type StrArrOrNumArr = ToArray<string | number>;
//   ^?
```

发生的情况是 `ToArray` 在：

```ts twoslash
type StrArrOrNumArr =
  // ---cut---
  string | number;
```

并在联合类型的每个成员类型上绘制有效内容的地图：

```ts twoslash
type ToArray<Type> = Type extends any ? Type[] : never;
type StrArrOrNumArr =
  // ---cut---
  ToArray<string> | ToArray<number>;
```

由此我们有了：

```ts twoslash
type StrArrOrNumArr =
  // ---cut---
  string[] | number[];
```

通常，分配是人们所期望的行为。为了避免这种行为，你可以用方括号包围 `extends` 关键字的两侧。

```ts twoslash
type ToArrayNonDist<Type> = [Type] extends [any] ? Type[] : never;

// 'ArrOfStrOrNum' is no longer a union.
type ArrOfStrOrNum = ToArrayNonDist<string | number>;
//   ^?
```
