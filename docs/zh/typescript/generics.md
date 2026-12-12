# 泛型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/generics.md) · [译文目录](../README.md)

软件工程的一大部分是构建不仅有定义明确且一致的 APIs，而且可以再使用的部分。 能够研究今天的数据和明天的数据的组件，将给予你们建立大型软件系统的最灵活能力。

在 C#和 Java 等语言中，工具箱中创建可重复使用的组件的主要工具之一是_generics_，即能够创建一个可以在各类型上工作而不是单个的组件。 这使得用户可以消费这些组件，并使用自己的类型。

## 第一个泛型函数

开始，让我们来做泛型的"你好世界"：身份函数。 身份函数是函数，它会返回任何被传递到的。 可以用类似 `echo` 命令的方式来思考这个。

没有泛型，我们要么必须给函数身份一个特定的类型：

```ts twoslash
function identity(arg: number): number {
  return arg;
}
```

或者，我们可以使用 `any` 类型来描述函数的身份：

```ts twoslash
function identity(arg: any): any {
  return arg;
}
```

虽然使用 `any` 肯定就是泛型，因为它会导致函数接受 `arg` 的类型的任何和所有类型，但我们实际上正在失去函数返回时类型是什么的信息。  如果我们通过一个数字，我们唯一的信息是，任何类型都可以被退回。

相反，我们需要一种方法，以能够同时用来表示所返回的东西的方式捕获实参中的类型。  在这里，我们将使用_type 变量_，一种特殊的变量类型，它工作在类型而不是值上。

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}
```

现在身份功能中增加了一个类型变量 `Type`。这个 `Type` 让我们能够捕捉用户提供的类型(例如。`number`  因此，我们可以稍后使用这一信息。在这里，我们再次使用 `Type` 作为返回类型。在检查时，我们可以看到实参和返回类型的类型是相同的。这使得我们得以在函数的一侧传输类型信息，并输出另一侧信息。

我们说，这个版本的 `identity` 函数是泛型，因为它在类型的范围工作。 与使用 `any` 不同，它也和使用实参和返回类型数字的第一个 `identity` 函数一样精确(即不丢失任何信息)。

写泛型身份函数后，可以使用两种方式之一称呼。 首先是将包括类型实参在内的所有实参，传递给函数：

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}
// ---cut---
let output = identity<string>("myString");
//       ^?
```

我们在这里明确设定 `Type` 为 `string`，作为实参到函数呼叫的其中之一，表示使用实参周围的 `<>` 而不是 `()`。

第二种方式也许也是最常见的。在此使用_type 实参推断_——即我们希望编译器根据我们通过中的实参的类型自动为我们设定 `Type` 的值：

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}
// ---cut---
let output = identity("myString");
//       ^?
```

注意我们不必明确通过角括号中的类型(`<>`);编译器只是查看了 `"myString"` 的值，将 `Type` 设定为它的类型。虽然类型实参推论可以作为一个有用的工具，使代码保持更短，更可读，但你可能需要像我们在前一个例子中所做的那样，在类型实参中明确通过，当编译器未能推断类型时，可能发生于更复杂的例子中。

## 使用泛型类型变量

当开始使用泛型时，你会注意到，当像 `identity` 一样创建泛型函数时，编译器会强制你在函数的正文中正确使用任何通用的打字参数。 也就是说，你实际上对待这些参数可能就是任何，所有类型。

让我们从早些时候的 `identity` 函数上取：

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}
```

如果我们想用每一次通话记录实参 `arg` 的长度，怎么办？我们可能想写这个：

```ts twoslash
// @errors: 2339
function loggingIdentity<Type>(arg: Type): Type {
  console.log(arg.length);
  return arg;
}
```

等我们成功了，编译器会给我们一个错误，我们使用 `arg` 的 `.length` 成员，但我们从未说过 `arg` 有这个成员。 记住，我们早些时候说过，这些类型的变量代表任何类型，所以使用这种功能的人可能已经通过在一个 `number` 而不是，没有 `.length` 成员。

假设我们实际上打算用这个函数来做 `Type` 的数组，而不是直接用 `Type` 来做。  既然我们和数组合作，`.length` 成员应该可以使用。  我们可以像创造其他类型的数组那样描述：

```ts twoslash {1}
function loggingIdentity<Type>(arg: Type[]): Type[] {
  console.log(arg.length);
  return arg;
}
```

你可以将 `loggingIdentity` 的类型读作" 泛型函数 `loggingIdentity` 取一个类型参数 `Type`，和实参 `arg` 取一个 `Type` s 的数组，并返回一个 `Type` s 的数组"。 如果我们用数组的数字通过，我们会得到一个数组的数字返回，因为 `Type` 将绑定在 `number` 上。这使得我们得以使用我们的泛型类型变量 `Type`，作为我们合作的类型的一部分，而不是整个类型的一部分，给我们更大的灵活性。

我们可以用这种方式来写样本：

```ts twoslash {1}
function loggingIdentity<Type>(arg: Array<Type>): Array<Type> {
  console.log(arg.length); // Array has a .length, so no more error
  return arg;
}
```

> 代码注释译文　数组具有。 长度，所以不再出错

你可能已经熟悉了来自其他语言的类型风格。下一节，我们将介绍你如何像 `Array<Type>` 一样创建自己的泛型类型。

## 泛型类型

在前几节，我们创建了泛型身份函数，在类型范围上工作。  本节将探索函数本身的类型以及如何创建泛型接口。

泛型函数的类型与非泛型函数的一样，其中类型参数首先列出，类似于函数的申报：

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}

let myIdentity: <Type>(arg: Type) => Type = identity;
```

我们还可以使用类型中的泛型类型参数的别名，只要类型变量的编号和类型变量的用法排成一行。

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}

let myIdentity: <Input>(arg: Input) => Input = identity;
```

我们还可将泛型类型写成对象字面量类型的呼号：

```ts twoslash
function identity<Type>(arg: Type): Type {
  return arg;
}

let myIdentity: { <Type>(arg: Type): Type } = identity;
```

由此我们开始写我们的第一个泛型接口让我们从前面的例子中取下对象字面量，然后移动到接口：

```ts twoslash
interface GenericIdentityFn {
  <Type>(arg: Type): Type;
}

function identity<Type>(arg: Type): Type {
  return arg;
}

let myIdentity: GenericIdentityFn = identity;
```

在一个类似的例子中，我们可能想要移动泛型参数，成为整个接口中的参数。  这让我们看看类型(s)我们是什么泛型结束了(例如。 )，"("`Dictionary<string>`"，而非仅仅"`Dictionary`")。 这使得类型参数可以被接口的所有其他成员所看到。

```ts twoslash
interface GenericIdentityFn<Type> {
  (arg: Type): Type;
}

function identity<Type>(arg: Type): Type {
  return arg;
}

let myIdentity: GenericIdentityFn<number> = identity;
```

注意我们的例子已经改变有点不同而不是描述一个泛型函数，我们现在有一个非泛型函数的签名，它是泛型类型的一部分。当我们使用 `GenericIdentityFn` 时，我们现在还需要指定相应的类型实参(这里：`number`)，有效锁定基础调用签名将使用的内容。了解何时将类型参数直接放在呼叫签名上，何时将其放在接口上本身，将有助于描述类型的哪些方面是泛型。

除了泛型接口之外，我们也可以创建泛型类。 注意：无法创建泛型 enums 和命名空间。

## 泛型类

泛型类的形状与泛型接口类似。  Generic 类在类名称之后，在角括号(`<>`)中有一个泛型类型参数列表。

```ts twoslash
// @strict: false
class GenericNumber<NumType> {
  zeroValue: NumType;
  add: (x: NumType, y: NumType) => NumType;
}

let myGenericNumber = new GenericNumber<number>();
myGenericNumber.zeroValue = 0;
myGenericNumber.add = function (x, y) {
  return x + y;
};
```

这是 `GenericNumber` 类的字面量的相当使用，但你可能注意到，没有什么限制它只使用 `number` 类型。  我们本来可以使用 `string`，甚至更复杂的对象。

```ts twoslash
// @strict: false
class GenericNumber<NumType> {
  zeroValue: NumType;
  add: (x: NumType, y: NumType) => NumType;
}
// ---cut---
let stringNumeric = new GenericNumber<string>();
stringNumeric.zeroValue = "";
stringNumeric.add = function (x, y) {
  return x + y;
};

console.log(stringNumeric.add(stringNumeric.zeroValue, "test"));
```

和接口一样，把类型参数放在类上，让我们确定类的所有属性都和同名类型一起工作。

当我们在 [我们关于类的章节](classes.md) 中覆盖时，类的类型有两个侧面：静态侧面和实例侧面。  Generic 类仅是泛型在它们的实例侧面之上，而不是静态侧面，因此在与类合作时，静态成员不能使用类的类型参数。

## 泛型约束

如果你记得一个早期的例子，你有时可能想要写一个泛型函数，它工作在一组类型上，在那里你对类型的集合将具有什么样的能力有_some_知识。在我们的 `loggingIdentity` 例子中，我们想能够访问 `arg` 的 `.length` 属性，但编译器无法证明每个类型都有 `.length` 属性，因此它警告我们我们不能作出这个假设。

```ts twoslash
// @errors: 2339
function loggingIdentity<Type>(arg: Type): Type {
  console.log(arg.length);
  return arg;
}
```

我们不想和任何类型合作，而是想限制这种功能，与拥有 `.length` 财产的任何类型合作。只要类型有这个成员，我们就会允许，但至少需要这个成员。为此，我们必须列出我们的要求，作为限制 `Type` 可能是什么。

为此，我们将创建一个接口，描述我们的制约。  在这里，我们将创建一个接口，它有一个单 `.length` 属性，然后我们使用这个接口和 `extends` 关键词来表示我们的制约：

```ts twoslash
interface Lengthwise {
  length: number;
}

function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {
  console.log(arg.length); // Now we know it has a .length property, so no more error
  return arg;
}
```

> 代码注释译文　现在我们知道它有一个属性长度，所以没有更多的错误

因为泛型函数现在已经受限，它将不再为任何和所有类型工作：

```ts twoslash
// @errors: 2345
interface Lengthwise {
  length: number;
}

function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {
  console.log(arg.length);
  return arg;
}
// ---cut---
loggingIdentity(3);
```

相反，我们需要通过类型具有所有要求的属性的值：

```ts twoslash
interface Lengthwise {
  length: number;
}

function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {
  console.log(arg.length);
  return arg;
}
// ---cut---
loggingIdentity({ length: 10, value: 3 });
```

## 在泛型约束中使用类型参数

你可以声明一个受另一个类型参数限制的类型参数。例如，我们想从一个对象获得一个属性，它的名字。我们想确保我们不会意外地抓住一个不存在在 `obj` 上的属性，所以我们将在两个类型之间设置一个约束：

```ts twoslash
// @errors: 2345
function getProperty<Type, Key extends keyof Type>(obj: Type, key: Key) {
  return obj[key];
}

let x = { a: 1, b: 2, c: 3, d: 4 };

getProperty(x, "a");
getProperty(x, "m");
```

## 在泛型中使用类类型

在 TypeScript 中使用泛型创建工厂时，需要用构造函数函数来指代类类型。  例如，

```ts twoslash
function create<Type>(c: { new (): Type }): Type {
  return new c();
}
```

一个更先进的例子使用属性原型来推断和制约构造函数函数和类类型的例方之间的关系。

```ts twoslash
// @strict: false
class BeeKeeper {
  hasMask: boolean = true;
}

class ZooKeeper {
  nametag: string = "Mikle";
}

class Animal {
  numLegs: number = 4;
}

class Bee extends Animal {
  numLegs = 6;
  keeper: BeeKeeper = new BeeKeeper();
}

class Lion extends Animal {
  keeper: ZooKeeper = new ZooKeeper();
}

function createInstance<A extends Animal>(c: new () => A): A {
  return new c();
}

createInstance(Lion).keeper.nametag;
createInstance(Bee).keeper.hasMask;
```

这种模式用于为 [混音器](https://www.typescriptlang.org/docs/handbook/mixins.html) 设计模式提供动力。

## 泛型参数默认值

通过声明泛型类型参数的默认值，你可以选择指定相应的类型实参。例如，一个函数，它创建了一个新的 `HTMLElement`。调用没有实参的函数生成一个 `HTMLDivElement`;调用有元素的函数作为第一个实参生成一个实参的类型的元素。你可以选择通过一个孩子名单。先前你必须定义函数：

```ts twoslash
type Container<T, U> = {
  element: T;
  children: U;
};

// ---cut---
declare function create(): Container<HTMLDivElement, HTMLDivElement[]>;
declare function create<T extends HTMLElement>(element: T): Container<T, T[]>;
declare function create<T extends HTMLElement, U extends HTMLElement>(
  element: T,
  children: U[]
): Container<T, U[]>;
```

使用泛型参数默认值，我们可以将其缩小为：

```ts twoslash
type Container<T, U> = {
  element: T;
  children: U;
};

// ---cut---
declare function create<T extends HTMLElement = HTMLDivElement, U extends HTMLElement[] = T[]>(
  element?: T,
  children?: U
): Container<T, U>;

const div = create();
//    ^?

const p = create(new HTMLParagraphElement());
//    ^?
```

泛型参数默认遵循以下规则：

- 类型参数如果有默认值，则视为可选。
- 必需的类型参数不得遵循可选的类型参数。
- 类型参数的默认类型必须在存在时满足类型参数的制约。
- 在指定类型参数时，只需要指定所需类型参数的类型参数。未指定的类型参数将解析他们的默认类型。
- 如果指定了默认类型，且推论不能选择一个候选者，则推断出默认类型。
- 与现有的类或接口声明合并的类或接口声明，可能为现有的类型参数引入默认。
- 与现有的类或接口声明合并的类或接口声明，只要指定默认，就可以引入新的类型参数。

## 型变标注

> 这是解决一个非常特殊问题的先进特点，应该只在你已经确定使用的原因的情况下使用。

[相互矛盾和对立](https://en.wikipedia.org/wiki/Covariance_and_contravariance_(computer_science))是描述两个泛型类型之间的关系的类型理论术语。 接下来是概念的简要入门。

例如，如果一个接口代表一个可以 `make` 表示一个特定类型的对象：
```ts
interface Producer<T> {
  make(): T;
}
```
我们可以使用 `Producer<Cat>`，其中 `Producer<Animal>` 是期望的，因为 `Cat` 是 `Animal`.  这个关系叫做*covarance*：从 `Producer<T>` 到 `Producer<U>` 的关系与从 `T` 到 `U` 的关系相同。

反之，如果你有接口，则 `consume` 可以使用一定的类型：
```ts
interface Consumer<T> {
  consume: (arg: T) => void;
}
```
然后我们可以使用 `Consumer<Animal>`，其中 `Consumer<Cat>` 是期望的，因为任何能够接受 `Animal` 的函数也必须能够接受 `Cat`。这种关系被称为*互变*：从 `Consumer<T>` 到 `Consumer<U>` 的关系与从 `U` 到 `T` 的关系相同。注意方向倒转与共变相比！这就是为什么反变"脱离"，但共变却不然。

在像 TypeScript's 这样的结构类型系统中，共变和对变是自然而然地从类型的定义中出现的行为。  即使没有泛型，我们也会看到共性(和相反性)关系：
```ts
interface AnimalProducer {
  make(): Animal;
}

// A CatProducer can be used anywhere an
// Animal producer is expected
interface CatProducer {
  make(): Cat;
}
```

> 代码注释译文　任何地点都可以使用一种生产产品 ｜ 动物生产商

TypeScript 有一个结构类型系统，因此在比较两个类型时，例如，在期望 `Producer<Animal>` 时，看是否可以使用一个 `Producer<Cat>`，通常的算法会在结构上扩展这两个定义，比较它们的结构。然而，差异允许一个极其有用的优化：如果 `Producer<T>` 在 `T` 上具有共性，那么我们就可以简单地检查 `Cat` 和 `Animal`，因为我们知道它们和 `Producer<Cat>` 和 `Producer<Animal>` 的关系是一样的。

注意，这个逻辑只有在我们审查同类型的两个即时性时才能使用。  如果我们有一个 `Producer<T>` 和一个 `FastProducer<U>`，那么不能保证 `T` 和 `U` 必然指这些类型中的相同位置，所以这个检查总是在结构上进行。

由于差异是结构类型的自然出现的属性，TypeScript 自动的*fers*每泛型类型的差异。 **在极罕见的情况下**涉及某些类型的环类型，这种测量可能不准确。如果发生这种情况，你可以在类型参数中添加一个差异标注以强制特定差异：
```ts
// Contravariant annotation
interface Consumer<in T> {
  consume: (arg: T) => void;
}

// Covariant annotation
interface Producer<out T> {
  make(): T;
}

// Invariant annotation
interface ProducerConsumer<in out T> {
  consume: (arg: T) => void;
  make(): T;
}
```

> 代码注释译文　相悖标注函数 ｜ 共变标注 ｜ 修改标注
只有在你写入与 * 结构上相同的差异时才会这样做。

> 永远不要写一个与结构差异不符的变量标注！

关键是要强化标注差异只在即时比较时才生效。  在结构比较期间，它们没有效果。例如，不能使用差异标注来"强制"一个类型来实际修改：
```ts
// DON'T DO THIS - variance annotation
// does not match structural behavior
interface Producer<in out T> {
  make(): T;
}

// Not a type error -- this is a structural
// comparison, so variance annotations are
// not in effect
const p: Producer<string | number> = {
    make(): number {
        return 42;
    }
}
```

> 代码注释译文　DON 'T DO THIS - 差异标注 ｜ 结构行为不匹配 ｜ 不是类型错误，这是结构 ｜ 比较，因此，差异标注是 ｜ 未生效
这里，对象字面量的 `make` 函数返回 `number`，我们可能期望它会出错，因为 `number` 不是 `string | number`。然而，这不是一个即时比较，因为对象字面量是匿名类型，而不是 `Producer<string | number>`。

> 标注差异不会改变结构行为，只在特定情况下才被咨询

只有在完全知道为什么这样做时，他们的限制是什么，以及当它们没有生效时，才写出差异标注是非常重要的。TypeScript 是否使用即时比较或结构比较并不是指定的行为，可能因为正确性或性能原因从版本改为版本，所以只有当差异类型的结构行为匹配时，你才应该写标注。不要使用差异标注来尝试"强制"某个特定的差异;这将导致你代码中无法预测的行为。

> 写入 NOT 差异标注，除非它们符合类型的结构行为

记住 TypeScript 可以自动推断出你的泛型类型的修改几乎从不需要写一个变化标注，你只应该在你已经确定一个特定需要时写。标注*不*改变一个类型的结构行为，根据情况，你可能会看到在期望一个即时比较时所做的结构比较。差异标注不能用于修改类型在这些结构上下文中的行为方式，除非标注与结构定义相同，否则不应写入。由于这很难得到正确，而且 TypeScript 可以在绝大多数情况下正确推断差异，因此你不应该发现自己在正常代码中写出差异标注。

> 不要试图使用差异标注来改变类型检查行为; 这不是它们的目的

你 * may* 在“ 类型调试” 情况下，发现临时差异标注有用，因为差异标注已被检查。TypeScript 如果注释差异明显错误，则会发出错误：
```ts
// Error, this interface is definitely contravariant on T
interface Foo<out T> {
  consume: (arg: T) => void;
}
```

> 代码注释译文　错误，这个接口绝对是 T 的反式
然而，允许更严格地说明差异(例如，第 1 段)。`in out` 如果实际差异为共变，则有效)。 完成调试后请确定删除你的差异标注。

最后，如果你试图最大化的类型检查性能，*和 *运行了一个剖面仪，*和 * 识别了一个特定的类型慢，*和 * 识别了差异推论特别慢，* 并且* 仔细验证了你想要写入的变量标注，你* 可能看到一个小的性能效益，异常的复合类型，通过添加差异标注。

> 不要试图使用差异标注来改变类型检查行为; 这不是它们的目的
