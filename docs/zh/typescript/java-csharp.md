# 写给 Java 和 C# 程序员

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/java-csharp.md) · [译文目录](../README.md)

TypeScript 是习惯于其他语言的程式员的一种流行选择，如 C#和 Java。

TypeScript 的类型系统提供了许多相同的好处，例如更好的代码完成，早期发现错误，以及程序的各个部分之间更清晰的沟通。虽然 TypeScript 为这些开发者提供了许多熟悉的功能，但值得退一步看看 JavaScript(因此 TypeScript)与传统 OOP 语言有何不同。理解这些差异会帮助你写出更好的 JavaScript 代码，并避免从 C#/Java 直通到 TypeScript 的程序员可能陷入的常见陷阱。

## 同时学习 JavaScript

如果你已经熟悉 JavaScript，但主要是 Java 或 C#程序员，这个介绍页可以帮助解释一些你可能容易受到的常见误解和陷阱。TypeScript 模型类型的一些方式与 Java 或 C#有很大的不同，在学习 TypeScript 时必须记住这些。

如果你是 Java 或 C#程序员，一般来讲是新到 JavaScript，我们建议先学习一下 JavaScript_没有_类型的一点，才能了解 JavaScript 的运行时行为。  因为 TypeScript 不会改变你的代码_runs_，所以你仍然需要学习 JavaScript 如何工作才能写出真正能做点什么的代码！

记住 TypeScript 使用与 JavaScript 相同的_runtime_，因此任何关于如何完成特定运行时行为(将字符串转换成数字，显示提醒，将文件写入磁盘等)的资源都会同样很好地应用于 TypeScript 程序。  别把自己限制在 TypeScript 上特定资源！

## 重新认识类

C#和 Java 是我们可以称为_强制 OOP_语言。在这些语言中，_类_是代码组织的基本单位，同时也是所有数据_和_行为在运行时中的基本容器。强制使用所有在类中持有的功能和数据，可以成为一些问题的好域模型，但并不是每个域_需要_用这种方式来表示。

### 独立函数与数据

在 JavaScript 中，函数可以生活在任何地方，数据可以自由传递，而无需在预先定义的 `class` 或 `struct` 内。这种灵活性极其强大。 "Free" 函数(那些与类无关)在数据上工作，没有隐含的 OOP 等级，往往成为 JavaScript 中写程序的首选模式。

### 静态类

此外，C#和 Java 的某些构型，如单子和静态类，在 TypeScript 中是不必要的。

## TypeScript 中的面向对象编程

这么说，如果你喜欢，你还可以使用类！一些问题非常适合通过传统的 OOP 等级来解决，TypeScript 对 JavaScript 类的支持将使这些模型更加强大。  TypeScript 支持许多常见的模式，如执行接口，继承，和静态方法。

稍后在本指南中覆盖类。

## 重新认识类型

TypeScript 对一个_type_的理解实际上与 C#或 Java's 有很大不同。 探索一些差别。

### 运行时保留类型信息的名义类型系统

在 C#或 Java 中，任何给定值或对象都有一个精确的类型 - 要么 `null`，一个基本类型，或者一个已知的类类型。我们可以调用 `value.GetType()` 或 `value.getClass()` 等方法，以查询运行时的准确类型。这个类型的定义将居住在一个有某种名称的类中，我们不能使用两个形状相似的类来代替对方，除非有明确的继承关系或共同执行的接口。

这些方面描述了_重新化，名义上的_类型系统。  我们在代码中写的类型在运行时中存在，类型通过他们的宣告而不是结构来进行关联。

### 把类型看作集合

在 C#或 Java 中，考虑运行时类型与他们的编译时间声明之间的一对一对应关系，是有意义的。

在 TypeScript 中，最好将类型视为一个"共通"的值_集。  由于类型只是设定，一个特定的值可以同时归属于_many_set。

一旦你开始把类型当作套装，某些操作变得非常自然。  例如，在 C#中，传递一个值是__`string` 或 `int` 的值是尴尬的，因为没有代表这种值的类型单位。

在 TypeScript 中，一旦你意识到每个类型只是一组，这个就变得非常自然。  你如何描述属于 `string` 集或 `number` 集的值？它只是属于这些组合的：`string | number`。

TypeScript 提供了一些机制，可以以设定理论的方式与类型合作，如果把类型当作设定，你会发现它们更直观。

### 可擦除的结构类型

在 TypeScript 中，对象为_not_某个精确类型的。  例如，如果我们构建一个满足接口的对象，我们就可以使用该对象，即使两者之间没有声明关系。

```ts twoslash
interface Pointlike {
  x: number;
  y: number;
}
interface Named {
  name: string;
}

function logPoint(point: Pointlike) {
  console.log("x = " + point.x + ", y = " + point.y);
}

function logName(x: Named) {
  console.log("Hello, " + x.name);
}

const obj = {
  x: 0,
  y: 0,
  name: "Origin",
};

logPoint(obj);
logName(obj);
```

TypeScript 的类型系统是_结构_，不是名义上的：我们可以使用 `obj` 作为 `Pointlike`，因为它有 `x` 和 `y` 属性两个数字都是。  类型之间的关系由它们包含的属性决定，而不是它们是否被声明与某些特定的关系。

TypeScript 的类型系统也是_不重塑_：运行时没有东西会告诉我们 `obj` 是 `Pointlike`.  事实上，`Pointlike` 类型在运行时上并没有以任何形式出现。

回想到作为 sets_的_类型的想法，我们可以认为 `obj` 既是 `Pointlike` 组值的成员，也是 `Named` 组值的成员。

### 结构类型的影响

OOP 程序员经常对结构化类型的两个特定方面感到惊讶。

#### 空类型

首先是_空类型_似乎无法满足期望：

```ts twoslash
class Empty {}

function fn(arg: Empty) {
  // do something?
}

// No error, but this isn't an 'Empty' ?
fn({ k: 10 });
```

> 代码注释译文　做点什么？ ｜ 没有错误，但这不是"Empty"？

TypeScript 通过查看所提供的实参是否为有效的 `Empty`，确定此处给 `fn` 的调用是否有效。  它通过检查 `{ k: 10 }` 和 `class Empty { }` 的_结构来进行这项工作。我们看到 `{ k: 10 }` 拥有 `Empty` 所拥有的属性的全部，因为 `Empty` 没有属性。  因此，这是一个有效的电话！

这似乎令人惊讶，但最终与名义上用 OOP 语言强制的关系非常相似。一个子类不能_remove_一个其底座类的属性，因为这样做会破坏衍生出来的类与其底座之间的自然子类型关系。结构类型系统只是通过用具有兼容类型的属性来描述子类型来暗示地识别这种关系。

#### 结构相同的类型

另一经常出现的惊喜来源是相同的类型：

```ts
class Car {
  drive() {
    // hit the gas
  }
}
class Golfer {
  drive() {
    // hit the ball far
  }
}

// No error?
let w: Car = new Golfer();
```

> 代码注释译文　击打毒气 ｜ 球打得远 ｜ 没有错误吗？

再说一遍，这不是一个错误，因为这些类的 _ 结构_ 是一样的。  虽然这似乎可能是引起混淆的潜在根源，但实际上，不应该有关系的同型类并不常见。

更可知类在类章中如何互相关联。

### 反射

OOP 程序员习惯于查询任何值的类型，甚至泛型 one：

```csharp
// C#
static void LogType<T>() {
    Console.WriteLine(typeof(T).Name);
}
```

由于 TypeScript 的类型系统被完全抹去，所以运行时无法获取泛型类型参数即时化等信息。

JavaScript 确实有一些像 `typeof` 和 `instanceof` 这样的有限的基本类型，但是记住这些运算符仍然在研究在类型−已消除输出代码中存在的值。  例如，`typeof (new Car())` 将是 `"object"`，而不是 `Car` 或 `"Car"`。

## 下一步

这是对日常 TypeScript 使用的语法和工具的简要概述。  从这里，你可以：

- 读取完整的手册 [从开始到完成](the-handbook.md)
- 探索 [播放场景示例](https://www.typescriptlang.org/play#show-examples) 系统
