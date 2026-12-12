# 基础知识

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/basics.md) · [译文目录](../README.md)

JavaScript 中的每个值都有一组行为，从运行不同的操作中可以观察到。  这听起来很抽象，但作为一个简单的例子，考虑一些行动，我们可能运行在一个变量命名 `message`。

```js
// Accessing the property 'toLowerCase'
// on 'message' and then calling it
message.toLowerCase();

// Calling 'message'
message();
```

> 代码注释译文　访问属性 ' toLowerCase ' ｜ 信息，然后调用它 ｜ 呼叫“ 消息 ”

如果我们打破这个，第一个可运行的代码线访问一个叫 `toLowerCase` 的属性，然后叫它。  第二张是直接给 `message` 打电话

但是假设我们不知道 `message` 的价值，这很常见，我们无法可靠地说出我们尝试运行任何这个代码会得到什么结果。  每次行动的行为完全取决于我们最初的价值。

- `message` 能调用吗？
- 上面有属性叫 `toLowerCase` 吗？
- 如果确实如此，`toLowerCase` 甚至可以调用吗？
- 如果这两个值都是可调用的，它们又会返回什么？

这些问题的答案通常是我们写 JavaScript 时所记的事物，我们必须希望我们掌握了所有细节。

假设 `message` 的定义如下。

```js
const message = "Hello World!";
```

可能你猜到，如果我们尝试运行 `message.toLowerCase()`，我们只得到小写中的字符串。

那第二行代码呢？如果你熟悉 JavaScript，你就会知道这个失败，但有一个例外：

```txt
TypeError: message is not a function
```

如果我们能避免这样的错误，那会很棒的。

当我们运行我们的代码时，我们的 JavaScript 运行时选择怎么做的方式是找出值的_类型_它有什么样的行为和能力。  `TypeError` 的暗示就是这个意思，就是说字符串 `"Hello World!"` 不能称为函数。

对于一些值，如基本类型 `string` 和 `number`，我们可以使用 `typeof` 运算符在运行时识别他们的类型。  但是对于其他诸如函数之类的事物，没有相应的运行时机制来识别它们的类型。  例如，考虑这个函数：

```js
function fn(x) {
  return x.flip();
}
```

我们可以通过读取代码_观察_，这个函数只有在给一个有可调用 `flip` 属性的对象时才会工作，但 JavaScript 不会以可以在代码运行时检查的方式浮出这些信息。纯 JavaScript 中唯一能说明 `fn` 用特定值做什么的方法就是调用它，看看会发生什么。这种行为使得很难预测代码运行前会做什么，这意味着在写作时很难知道你的代码会做什么。

这样看，一个_type_是描述哪些值可以传递到 `fn`，哪些会崩溃的概念。  JavaScript 只提供_动态_打字 - 运行代码以查看会发生什么。

替代方法是使用_static_类型系统，对代码预期要做什么进行预测_在_运行前。

## 静态类型检查

回想一下我们早些时候从试图叫 `string` 作为函数的 `TypeError`，_大多数人_在运行他们的代码时不喜欢遇到任何错误——这些被认为是 bug！当我们写出新的代码时，我们尽量避免引入新的错误。

如果我们只添加一点代码，保存我们的文件，重新运行代码，并立即看到错误，我们也许能够迅速隔离问题;但情况并非总是如此。我们可能没有彻底测试这个特征，所以我们可能永远不会真正遇到一个可能发生的错误！或者如果我们幸运地目睹了这个错误，我们最终可能做了大修补，并加入了许多不同的代码，我们被迫挖掘通过。

理想的情况是，我们可以有一个工具帮助我们找到这些 bugs_ 在我们的代码运行前。TypeScript 这样的静态类型 - 检查器就是这样做的。 _ Static 类型 systems_ 描述我们运行程序时的值会是什么形状和行为。类型 - TypeScript 这样的检查员使用这些信息，并告诉我们什么时候事情可能失控。

```ts twoslash
// @errors: 2349
const message = "hello!";

message();
```

用 TypeScript 运行最后一个样本，将给我们一个错误消息，然后再运行代码。

## 非异常失败

至今为止我们一直在讨论一些事情比如运行时错误—— 案件，JavaScript 运行时告诉我们，它认为有些事情是非感性。出现这些情况是因为 [ECMAScript 规格](https://tc39.github.io/ecma262/) 有明确的指示，说明语言遇到意外时应该如何行为。

例如，规格中说，试图调用不可调用的东西应该会投出一个错误。也许这听起来像"明显的行为"，但你可以想象，访问一个不存在在对象上的属性，也会抛出错误。相反，JavaScript 给出了不同的行为，并返回值 `undefined`：

```js
const user = {
  name: "Daniel",
  age: 26,
};

user.location; // returns undefined
```

> 代码注释译文　返回未定义

最终，一个静态的类型系统必须就它系统中应该标出什么样的代码作为错误来调用，即使它"有效"的 JavaScript 不会立即抛出错误。  TypeScript 中，以下代码会产生关于 `location` 未定义的错误：

```ts twoslash
// @errors: 2339
const user = {
  name: "Daniel",
  age: 26,
};

user.location;
```

虽然有时这意味着在表达内容上有所权衡，但意图是抓住我们节目中的合法错误。  TypeScript 捕获到很多合法错误

例如：字型，

```ts twoslash
// @noErrors
const announcement = "Hello World!";

// How quickly can you spot the typos?
announcement.toLocaleLowercase();
announcement.toLocalLowerCase();

// We probably meant to write this...
announcement.toLocaleLowerCase();
```

> 代码注释译文　你有多快就能发现字迹？ ｜ 我们可能打算写这个..。

所谓函数，

```ts twoslash
// @noUnusedLocals
// @errors: 2365
function flipCoin() {
  // Meant to be Math.random()
  return Math.random < 0.5;
}
```

> 代码注释译文　意为 Math.random ()

或基本逻辑错误。

```ts twoslash
// @errors: 2367
const value = Math.random() < 0.5 ? "a" : "b";
if (value !== "a") {
  // ...
} else if (value === "b") {
  // Oops, unreachable
}
```

## 类型工具

TypeScript 在代码中犯错误时可以捕捉到虫子。 不错，但是 TypeScript 可以阻止我们犯这些错误

类型 - 检查者有信息可以检查我们是否访问变量和其他属性上的右属性等。  一旦它有了这些信息，它也可以开始_建议_你可能想要使用的属性。

这意味着 TypeScript 也可以被杠杆用于编辑代码，核心类型 - 检查器可以提供错误消息和代码完成，就像编辑器中的你类型一样。 这也是人们在谈论 TypeScript 工具时经常提到的部分。

```ts twoslash
// @noErrors
// @esModuleInterop
import express from "express";
const app = express();

app.get("/", function (req, res) {
  res.sen
//       ^|
});

app.listen(3000);
```

TypeScript 对工具化很认真，这超越了完成和错误，就像你类型一样。支持 TypeScript 的编辑器可以提供"快速修正"来自动修正错误，重构代码以方便重组织代码，以及用于跳跃到变量定义上的有用的导航特性，或者找到所有对给定的变量的引用。所有这些都是在类型 - 检查器上方构建的，并且是完全跨平台的，所以很可能是 [你最喜欢的编辑器有可用的 TypeScript 支持](https://github.com/Microsoft/TypeScript/wiki/TypeScript-Editor-Support)。

## TypeScript 编译器——`tsc`

我们一直在谈论类型——检查，但我们还没有使用我们的类型——_检查器_。  我们来认识一下我们的新朋友 `tsc`，TypeScript 编译器首先我们得通过 npm 来抓它

```sh
npm install -g typescript
```

> 这全局安装了 TypeScript 编译器 `tsc`。
> 如果你更愿意从本地的 `node_modules` 包中运行 `tsc`，可以使用 `npx` 或类似的工具。

现在让我们移动到一个空文件夹，尝试写入我们的第一个 TypeScript 程序：`hello.ts`：

```ts twoslash
// Greets the world.
console.log("Hello world!");
```

> 代码注释译文　向全世界致敬。

注意这里没有软纸条，这个“你好世界”程序看起来与你为 JavaScript 中的“你好世界”程序所写的相同。现在我们来类型 - 运行 `typescript` 软件包为我们安装的 `tsc` 指令来检查它。

```sh
tsc hello.ts
```

塔达！

等等，"tada"，什么，确切的说？我们跑 `tsc`，但什么也没发生！没有类型错误，所以我们没有任何输出在我们的控制台上，因为没有报告。

但再检查一遍 - 我们有一些_ file_ 输出。如果我们在目前的目录中查看，我们将看到一个 `hello.ts` 旁边的 `hello.js` 文件。  这是在 `tsc` _编译_或_转换_后我们 `hello.ts` 文件的输出，输入到一个平面 JavaScript 文件。  如果我们检查内容，我们就会看到 TypeScript 在处理一个 `.ts` 文件后会吐出什么：

```js
// Greets the world.
console.log("Hello world!");
```

> 代码注释译文　向全世界致敬。

在这种情况下，TypeScript 的变形很少，所以看起来和我们写的一样。编译器试图释放出一个看起来像一个人会写的东西的清洁可读代码。虽然这并不总是那么容易，TypeScript 缩进一致，注意当我们的代码跨过不同的代码线，并试图保持评论周围。

如果我们引入类型 - 检查错误，那怎么办？让我们重写 `hello.ts`：

```ts twoslash
// @noErrors
// This is an industrial-grade general-purpose greeter function:
function greet(person, date) {
  console.log(`Hello ${person}, today is ${date}!`);
}

greet("Brendan");
```

> 代码注释译文　这是工业级通用问候器函数：

如果我们再次运行 `tsc hello.ts`，请注意我们得到一个错误在命令行！

```txt
Expected 2 arguments, but got 1.
```

TypeScript 告诉我们我们忘了把实参传给 `greet` 函数，这是正确的。目前我们只写了标准 JavaScript，然而类型——检查仍然能够发现我们的代码存在问题。  谢谢 TypeScript！

## 报错时仍产出文件

最后一个例子你可能没注意到的一件事就是我们的 `hello.js` 文件又变了如果我们打开文件，我们就会看到内容仍然基本上看起来与我们的输入文件相同。这也许有点令人惊讶，因为 `tsc` 报告了我们代码的错误，但这是基于 TypeScript 的核心值之一：大部分时间，_你_会比 TypeScript 更了解。

从早些时候的重复，类型 - 检查代码限制了你可以运行的程序类型，因此对于类型 - 检查者认为可以接受的什么类型有权衡。大部分时候都没关系但有些情况是那些检查会妨碍到的例如，想象自己将 JavaScript 代码移到 TypeScript，并引入类型 - 检查错误。最终你就能为类型检查器清理东西了但 JavaScript 的原码已经起作用了为什么要把它转换成 TypeScript 阻止你运行它？

所以 TypeScript 不会妨碍你的当然，随着时间的推移，你也许想对错误采取一些更严格的防御，让 TypeScript 的行为更加严格。  在这种情况下，你可以使用 [`noEmitOnError`](https://www.typescriptlang.org/tsconfig#noEmitOnError) 编译器选项。 尝试更改你的 `hello.ts` 文件并使用此旗帜运行 `tsc`：

```sh
tsc --noEmitOnError hello.ts
```

你会发现 `hello.js` 从未更新过

## 显式类型

至今为止，我们还没有告诉 TypeScript 什么是 `person` 或 `date`.  让我们编辑代码，告诉 TypeScript，`person` 是 `string`，`date` 应该是 `Date` 对象。  我们还会使用 `date` 上的 `toDateString()` 方法。

```ts twoslash
function greet(person: string, date: Date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}
```

我们所做的是在 `person` 和 `date` 上添加_type 说明_，以描述 `greet` 值的类型可以被调用什么。  你可以将这一签名读作 " `greet` 取类型 `string` 的 `person` 和类型 `Date` 的 `date` "。

有了这个，TypeScript 可以告诉我们其他可能被错误地称为 `greet` 的案件。  比如说..。

```ts twoslash
// @errors: 2345
function greet(person: string, date: Date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}

greet("Maddison", Date());
```

摆  TypeScript 报告我们第二架实参有误，但为什么？

也许令人惊讶的是，在 JavaScript 中呼叫 `Date()` 返回一个 `string`.  另一方面，用 `new Date()` 构建一个 `Date`，实际上给了我们我们所期望的。

总之，我们可以迅速修复错误：

```ts twoslash {4}
function greet(person: string, date: Date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}

greet("Maddison", new Date());
```

记住，我们并不总是需要写明类型标注。在许多情况下，TypeScript 甚至可以仅仅指：_fer_(或"figure out")，即使我们省略了它们，我们也可以指的类型。

```ts twoslash
let msg = "hello there!";
//  ^?
```

虽然我们没有告诉 TypeScript，`msg` 有类型 `string`，但它还是能够想明白的。  这是一个特征，最好不要加入标注，因为类型系统最终无论如何会推断出相同的类型。

> 注意：上一个代码样本中的信息泡是你编辑器在字面上悬停时会显示的内容。

## 擦除类型

让我们来看看当我们用 `tsc` 编译上面的函数 `greet` 来输出 JavaScript 时会发生什么：

```ts twoslash
// @showEmit
// @target: es5
function greet(person: string, date: Date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}

greet("Maddison", new Date());
```

注意两件事：

1. 我们的 `person` 和 `date` 参数不再有类型标注了。
2. 我们的"Template 字符串"——即使用回转(`` ` `` 字符)的字符串被改装成平原字符串，并带有调制。

稍后再谈第二点，但现在我们集中谈第一点。类型标注不是 JavaScript 的一部分(或 ECMAScript 是踏板)，所以真的没有浏览器或其他运行时可以只运行 TypeScript 未修改。这就是为什么 TypeScript 首先需要编译器——它需要某种方法来剥离或转换任何 TypeScript——特定代码，以便你运行。大部分 TypeScript - 特定的代码被删除，同样，在这里，我们的类型标注被完全删除。

> ** 记住**：类型标注永远不改变你程序中的运行时行为。

## 降级

与上述另一个不同之处是，我们的模板字符串是从

```js
`Hello ${person}, today is ${date.toDateString()}!`;
```

改为：

```js
"Hello ".concat(person, ", today is ").concat(date.toDateString(), "!");
```

为什么会发生这种事？

Template 字符串是 ECMAScript 版本的一个特征，名为 ECMAScript 2015(a.k.a。ECMAScript 6，ES2015，ES6 等 - _不问_。TypeScript 具有将代码从 ECMAScript 的较新版本重写到较旧版本如 ECMAScript 3 或 ECMAScript 5(a.k.a)的能力。ES5 )。这种从 ECMAScript 的更新版或"更高"版向下移动的过程，有时被称为_下级_。

默认 TypeScript 目标 ES5，ECMAScript 的极旧版本。  我们可以选择一些更近一些的，通过使用 [`target`](https://www.typescriptlang.org/tsconfig#target) 选项。运行与 `--target es2015` 更改 TypeScript 以目标 ECMAScript 2015，意为代码应该能够运行到支持 ECMAScript 2015 的任何地方。  因此运行 `tsc --target es2015 hello.ts` 给我们以下输出：

```js
function greet(person, date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}
greet("Maddison", new Date());
```

> 虽然默认目标为 ES5，但绝大多数当前浏览器支持 ES2015。
> 因此，大多数开发者可以安全地将 ES2015 或以上指定为目标，除非与某些古代浏览器的兼容性很重要。

## 严格性

不同的用户来到 TypeScript，在类型 - 检查器中寻找不同的东西。有些人正在寻找一种比较松散的选入体验，这只能帮助验证他们程序的某些部分，并且仍然有体面的工具。这是 TypeScript 的默认体验，其中类型是可选的，推论取最宽大的类型，没有检查潜在的 `null` / `undefined` 值。和 `tsc` 在错误面前的释放方式一样，这些默认设置被设置在位，以免你出错。如果你正在迁移现有的 JavaScript，那可能是可取的第一步。

相比之下，很多用户更喜欢让 TypeScript 进行尽可能多的验证，可以直接进行，这也是语言也提供严格性设置的原因。这些严格性设置将静态类型 - 从开关检查( 是否检查你的代码) 变成更接近拨号的选项。你越开这个电话 TypeScript 就会检查你这可能需要做一点额外工作，但一般说来，从长远来看，这需要自己支付费用，并能够进行更彻底的检查和更准确的工具制作。如果可能，新的代码库应始终开启这些严格性检查。

TypeScript 有多个类型 - 检查可打开或关闭的严格度标记，除非另有说明，所有实例都将被启用。CLI 的 [`strict`](https://www.typescriptlang.org/tsconfig#strict) 旗，或 [`tsconfig.json`](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html) 的 `"strict": true` 旗同时切换它们，但我们可以单独选择退出。你该知道的两件最大的是 [`noImplicitAny`](https://www.typescriptlang.org/tsconfig#noImplicitAny) 和 [`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks)

## `noImplicitAny`

记得在有些地方，TypeScript 并不试图推断类型对我们来说是"反之，却又回到最宽大的类型：`any`"。 毕竟，回到 `any` 只是普通 JavaScript 体验而已。

然而，使用 `any` 往往会首先挫败使用 TypeScript 的目的。 越是输入程序，就越是验证和工具化，意味着你将遇到的 bug 越少，因为你用代码来编码。 打开 [`noImplicitAny`](https://www.typescriptlang.org/tsconfig#noImplicitAny) 旗会给任何变量发出一个错误，其中类型被暗示为 `any`。

## `strictNullChecks`

默认情况下，像 `null` 和 `undefined` 这样的值可以被指定给其他任何类型。这可以使写一些代码更容易，但忘记处理 `null` 和 `undefined` 是世界上无数 bug 的原因——有人认为这是 [10 亿美元的错误](https://www.youtube.com/watch?v=ybrQvs4x0Ps)！[`strictNullChecks`](https://www.typescriptlang.org/tsconfig#strictNullChecks) 旗使得处理 `null` 和 `undefined` 更加明确，并且_spares_我们不担心我们是否_忘记_来处理 `null` 和 `undefined`。
