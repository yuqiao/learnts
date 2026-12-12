# 第 4 章　基础类型与标注

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](03-typescript-in-the-development-pipeline.md) · [下一章](05-unions-literals-and-narrowing.md) · [英文原文](../../original/book/04-essential-types-and-annotations.md) · [译文目录](../README.md)

前面讨论了为什么使用 TypeScript。现在开始动手，学习类型标注、类型推断，以及如何编写类型安全的函数。

构建坚实的基础非常重要，因为以后你将学到的内容都建立在本章所学的内容之上。

## 基本类型标注

作为 TypeScript 开发者，你最常需要做的之一就是注释你的代码。注释告诉 TypeScript 某个东西应该是什么类型。

注释通常使用一个 `:`，这用于告诉 TypeScript 一个变量或函数参数的类型。

### 函数参数类型标注

函数参数的类型标注是最常用、也最重要的标注之一。

例如，这里是一个名为 `logAlbumInfo` 的函数，它接受一个 `title` 字符串、一个 `trackCount` 数字以及一个 `isReleased` 布尔值：

```ts twoslash
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
) => {
  // implementation
};
```

每个参数的类型标注使 TypeScript 能够检查传入函数的参数是否为正确类型。如果类型不匹配，TypeScript 会在错误参数下方显示一条红色的波浪线。

```ts twoslash
// @errors: 2345
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
) => {
  // implementation
};

// ---cut---
logAlbumInfo("Black Gold", false, 15);
```

在上述例子中，`false` 会引发错误，因为布尔类型不能赋值给数字类型。

```ts twoslash
// @errors: 2345
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
) => {
  // implementation
};

// ---cut---
logAlbumInfo("Black Gold", 20, 15);
```

修复之后，在`15`处将出现错误，因为数字不能赋值给布尔类型。

### 变量类型标注

除了函数参数之外，你还可以注释变量。

这里是一个变量，与其关联的类型示例。

```ts twoslash
let albumTitle: string = "Midnights";
let isReleased: boolean = true;
let trackCount: number = 13;
```

请注意，每个变量名后跟着一个 `:`，在值被设置之前是其基本类型。

变量注解用于明确告诉 TypeScript 我们期望变量的类型是什么。

一旦一个变量被声明为特定类型的注解，TypeScript 将确保该变量始终与你指定的类型保持兼容。

例如，这一重新赋值就起作用：

```ts twoslash
let albumTitle: string = "Midnights";

albumTitle = "1989";
```

但这一项会显示错误：

```ts twoslash
// @errors: 2322
let isReleased: boolean = true;

isReleased = "yes";
```

TypeScript 的静态类型检查能够在你编写代码时就发现错误。

在上述 `isReleased` 示例中，错误信息读作：

```txt
Type 'string' is not assignable to type 'boolean'.
```

换句话说，TypeScript 正在告诉我们，它期望 `isReleased` 是一个布尔值，但实际收到的是一个 `string`。

把它们在我们运行代码之前就警告我们，是很不错的。

### 基本类型

TypeScript 有许多基本类型，你可以用来注释你的代码。这里是一些最常见的类型：

```ts twoslash
let example1: string = "Hello World!";
let example2: number = 42;
let example3: boolean = true;
let example4: symbol = Symbol();
let example5: bigint = 123n;
let example6: null = null;
let example7: undefined = undefined;
```

这些类型用于告诉 TypeScript 一个变量或函数参数应该是什么类型。

你可以在 TypeScript 中表达更为复杂的类型：数组，对象，函数和更多。 以后的章节中我们会讨论这些

### 类型推断

TypeScript 允许你为代码中的几乎任何值、变量或函数进行注释。你可能会想“等一下，我需要注释每一个东西吗？这会有很多额外的代码。”

正如实际情况所示，TypeScript 可以从你代码运行的上下文推断出很多内容。

#### 何时可以省略变量标注

让我们再来看一下我们的变量注释例子，但去掉注释：

```ts twoslash
let albumTitle = "Midnights";
let isReleased = true;
let trackCount = 13;
```

我们没有添加注解，但 TypeScript 并不抱怨。发生了什么？

尝试在每个变量上悬停您的光标。

```ts twoslash
// hovering over each variable name

let albumTitle: string;
let isReleased: boolean;
let trackCount: number;
```

> 代码注释译文　悬停在每个变量名称上

尽管没有进行类型标注，TypeScript 仍然会收集他们各自应具有的类型。这是 TypeScript 根据使用情况推断变量类型的。

它行为如同我们为其注释过一样，如果尝试将它赋值为与最初赋值不同的类型，会发出警告：

```ts twoslash
// @errors: 2322

let isReleased = true;

isReleased = "yes";
```

也提供了变量的自动补全功能：

```ts
albumTitle.toUpper; // shows `toUpperCase` in autocomplete
```

> 代码注释译文　显示自动补全中的 `toUpperCase`

这是 TypeScript 中一个极其强大的特性。这意味着你可以大多数时候不注释变量，但IDE仍能知道这些变量的类型。

#### 函数形参的标注要求

但类型推断无法在所有地方使用。让我们看看如果从 `logAlbumInfo` 函数参数中删除类型标注会发生什么情况：

```ts twoslash
// @errors: 7006
const logAlbumInfo = (
  title,

  trackCount,

  isReleased,
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

单独来看，TypeScript 无法推断参数的类型，因此在每个参数名称下都会显示错误。

这是因为函数和变量非常不同。TypeScript 可以看到赋值给哪个变量的值，因此可以做出良好的类型猜测。

但 TypeScript 无法从一个函数参数本身就判断它应该是什么类型。当你没有注解它时，它会默认类型为 `any` - 一个令人害怕且不安全的类型。

它也无法从使用情况中检测出来。如果有一个名为 'add' 的函数，接受两个参数，TypeScript 就无法确定它们应该被当作数字处理：

```ts twoslash
// @errors: 7006
function add(a, b) {
  return a + b;
}
```

`a` 和 `b` 可以是字符串、布尔值或任何其他类型。TypeScript 无法从函数体中知道它们应该是什么类型。

所以，当你在声明一个命名函数时，TypeScript 中的参数总是需要注释。

### `any` 类型

在“函数参数始终需要注释”部分出现的错误相当令人害怕：

```
Parameter 'title' implicitly has an 'any' type.
```

当 TypeScript 不知道某物的类型时，它会将其分配为 `any` 类型。

这种类型打破了 TypeScript 的类型系统。它关闭了赋值对象的类型安全性。

这表示任何东西都可以赋值给它，任何属性都可以被访问或赋值，而且它还可以像函数一样被调用。

```ts twoslash
let anyVariable: any = "This can be anything!";

anyVariable(); // no error

anyVariable.deep.property.access; // no error
```

> 代码注释译文　无错误

上述代码在运行时会出错，但 TypeScript 并没有给我们警告！

因此，使用 `any` 可以用来关闭 TypeScript 中的错误。  当类型过于复杂而无法描述时，它可以成为有用的逃生舱门。

但过度使用 `any` 会抵消使用 TypeScript 的目的，因此最好尽可能避免使用它——无论是隐式还是显式地。

### 练习

#### 练习 1 · 函数参数的基本类型

让我们从一个名为 `add` 的函数开始，该函数接受两个布尔参数 `a` 和 `b`，并返回 `a + b`：

```ts twoslash
// @errors: 2365
export const add = (a: boolean, b: boolean) => {
  return a + b;
};
```

一个 `result` 变量通过调用 `add` 函数创建。然后该 `result` 变量被检查是否等于一个 `number`：

```ts twoslash
// @errors: 2365 2345 2344
import { Expect, Equal } from "@total-typescript/helpers";

export const add = (a: boolean, b: boolean) => {
  return a + b;
};

// ---cut---
const result = add(1, 2);

type test = Expect<Equal<typeof result, number>>;
```

目前代码中有一些错误，用红色波浪线标记。

第一是在`add`函数的`return`行，我们有`a + b`：

```
Operator '+' cannot be applied to types 'boolean' and 'boolean'
```

下面 `add` 函数调用中的 `1` 参数处也有错误：

```
Argument of type 'number' is not assignable to parameter of type 'boolean'
```

最后，我们看到我们的 `test` 结果有错误，因为 `result` 当前被类型为 `any`，这不等于 `number`。

你的任务是考虑如何更改类型，使错误消失，并确保 `result` 是一个 `number`。你可以悬停在 `result` 上以检查它。

<Exercise title="练习 1: 基本类型与函数参数" filePath="/src/015-essential-types-and-annotations/020-basic-types-with-function-parameters.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAd9N"></Exercise>

#### 练习 2 · 为缺少标注的形参添加类型

这里有一个名为 `concatTwoStrings` 的函数，其结构类似于 `add` 函数。它接受两个参数 `a` 和 `b`，并返回一个字符串。

```ts twoslash
// @errors: 7006
const concatTwoStrings = (a, b) => {
  return [a, b].join(" ");
};
```

目前参数 `a` 和 `b` 上存在错误，未进行类型标注。

用 `"Hello"` 和 `"World"` 调用 `concatTwoStrings` 后，检查返回值 `result` 的类型是否为 `string`，没有出现错误。

```ts twoslash
// @errors: 7006
import { Expect, Equal } from "@total-typescript/helpers";

const concatTwoStrings = (a, b) => {
  return [a, b].join(" ");
};

// ---cut---
const result = concatTwoStrings("Hello", "World");

type test = Expect<Equal<typeof result, string>>;
```

你的任务是为 `concatTwoStrings` 函数添加一些函数参数注释，使错误得以消除。

<练习题 title="练习题 2: 标注空参数" filePath="/src/015-essential-types-and-annotations/021-annotating-empty-parameters.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAdKe"></练习题>

#### 练习 3 · 基本类型

如我们所见，TypeScript 在类型不匹配时会显示错误。

这一组示例展示了 TypeScript 提供的基本类型，用于描述 JavaScript：

```ts twoslash
// @errors: 2322
export let example1: string = "Hello World!";
export let example2: string = 42;
export let example3: string = true;
export let example4: string = Symbol();
export let example5: string = 123n;
```

注意，冒号 `:` 用于注释每个变量的类型，就像为函数参数类型标注一样。

你还会注意到有几个错误。

悬停将显示每条下划线变量上的任何相关错误信息。

例如，悬停在 `example2` 上将显示：

```
Type 'number' is not assignable to type 'string'.
```

`example3` 的类型错误告诉我们：

```
Type 'boolean' is not assignable to type 'string'.
```

将每个变量上的注解类型进行更改，使错误得以消除。

<Exercise title="练习 3: 基本类型" filePath="/src/015-essential-types-and-annotations/022-all-types.problem.ts" resourceId="NMpTvrI4rUCyVa4GVzY1iN"></Exercise>

#### 练习 4 · `any` 类型

这里有一个名为 `handleFormData` 的函数，它接受一个类型为 `any` 的 `e`。该函数防止表单提交的默认行为，然后从表单数据中创建一个对象并返回它：

```ts
const handleFormData = (e: any) => {
  e.preventDefault();

  const data = new FormData(e.terget);

  const value = Object.fromEntries(data.entries());

  return value;
};
```

这里是一个测试，用于验证创建表单、将 `innerHTML` 设置为添加输入框，然后手动提交表单的功能。当它提交时，我们期望值等于我们在表单中植入的值：

```ts
it("Should handle a form submit", () => {
  const form = document.createElement("form");

  form.innerHTML = `
<input name="name" value="John Doe"></Exercise>
`;

  form.onsubmit = (e) => {
    const value = handleFormData(e);

    expect(value).toEqual({ name: "John Doe" });
  };

  form.requestSubmit();

  expect.assertions(1);
});
```

注意，这并不是你通常用来测试表单的方式，但提供了对示例 `handleFormData` 函数进行更全面测试的方法。

在当前代码的状态下，没有红色的波浪线。

然而，当使用 Vitest 运行测试时，我们得到一个类似以下的错误：

```
This error originated in "any.problem.ts" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.

The latest test that might've caused the error is "Should handle a form submit". It might mean one of the following:

- The error was thrown, while Vitest was running this test.

- This was the last recorded test before the error was thrown, if error originated after test finished its execution.
```

为什么这个错误会发生？为什么 TypeScript 在这里没有给我们错误提示？

我会给你一个提示。我在其中隐藏了一个可怕的拼写错误。你能修复它吗？

<练习题 标题="Exercise 4: The `any` Type" 文件路径="/src/015-essential-types-and-annotations/032.5-any.problem.ts" 资源ID="1fZdJK1AI9JNeRElmqAeU3"></练习题>

#### 解答 1 · 函数参数的基本类型

常识告诉我们，在`add`函数中的`boolean`应该被替换为某种`number`类型。

如果你来自其他语言，可能会想使用 `int` 或 `float`，但 TypeScript 只有 `number` 类型：

```ts twoslash
function add(a: number, b: number) {
  return a + b;
}
```

做出这个更改解决了错误，同时也带来了其他一些好处。

如果尝试用字符串而不是数字调用`add`函数，将得到类型`string`不能赋值给类型`number`的错误：

```ts twoslash
// @errors: 2345
function add(a: number, b: number) {
  return a + b;
}

// ---cut---
add("something", 2);
```

不仅如此，我们的函数结果现在就被推断出来了：

```ts twoslash
function add(a: number, b: number) {
  return a + b;
}

// ---cut---
const result = add(1, 2);
//    ^?
```

所以 TypeScript 不仅能推断变量，还能推断函数的返回类型。

#### 解答 2 · 为缺少标注的形参添加类型

如我们所知，TypeScript 中函数参数总是需要注释的。

所以，让我们更新函数声明参数，使 `a` 和 `b` 都指定为 `string`：

```ts twoslash
const concatTwoStrings = (a: string, b: string) => {
  return [a, b].join(" ");
};
```

这一更改修复了错误。

对于加分项，返回类型将被推断为哪种类型？

```ts twoslash
const concatTwoStrings = (a: string, b: string) => {
  return [a, b].join(" ");
};

// ---cut---
const result = concatTwoStrings("Hello", "World");
//    ^?
```

#### 解答 3 · 更新基本类型

每个示例都代表 TypeScript 的基本类型，如下所示：

```ts twoslash
let example1: string = "Hello World!";
let example2: number = 42;
let example3: boolean = true;
let example4: symbol = Symbol();
let example5: bigint = 123n;
```

我们已经看到 `string`，`number`，和 `boolean` 了。  `symbol` 类型用于 `Symbol` s，用于确保属性密钥是独一无二的。  `bigint` 类型用于 `number` 类型的数值太大。

然而，在实践中，你很少会像这样注解变量。如果移除了显式的类型标注，就不会有任何错误：

```ts twoslash
let example1 = "Hello World!";
let example2 = 42;
let example3 = true;
let example4 = Symbol();
let example5 = 123n;
```

这些基本类型非常有用，即使你不需要它们在变量声明中使用也是如此。

#### 解答 4 · `any` 类型

在这种情况下，使用 `any` 并没有帮助。事实上，`any` 的注解似乎实际上会关闭类型检查！

使用 `any` 类型时，我们可以随意对变量进行任何操作，TypeScript 将不会阻止它。

使用 `any` 也禁用了诸如自动补全这样的有用功能，这些功能可以帮助你避免拼写错误。

没错-- 上述代码中的错误是由于在创建 `FormData` 时误写为 `e.terget` 而不是 `e.target`！

```ts
const handleFormData = (e: any) => {
  e.preventDefault();

  const data = new FormData(e.terget); // e.terget! Whoops!

  const value = Object.fromEntries(data.entries());

  return value;
};
```

如果 `e` 被正确地类型化，TypeScript 就会在此时立即捕获这个错误。我们将来再回到这个例子，来看看正确的类型化。

使用 `any` 似乎是一个快速的解决办法，当你在确定如何正确类型某物时，但后来它可能会给你带来麻烦。

## 对象字面量类型

现在，我们已经完成了基本类型的探索，接下来让我们转到对象类型。

对象类型用于描述对象的形状。每个对象的属性都可以有自己的类型标注。

当定义一个对象类型时，我们使用花括号来包含属性及其类型：

```ts twoslash
const talkToAnimal = (animal: { name: string; type: string; age: number }) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

这道括号语法称为对象字面量类型。

### 对象的可选属性

我们可以使用 `?` 运算符来标记 `age` 属性为可选：

```ts twoslash
const talkToAnimal = (animal: { name: string; type: string; age?: number }) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

类型标注和对象字面量的一件很酷的事就是，它们为属性名称提供了自动补全，同时你打字。

例如，当调用 `talkToAnimal` 时，将提供一个自动补全的下拉菜单，显示 `name`、`type` 和 `age` 属性的建议。

此功能可以节省你大量的时间，也帮助你在多个属性名称相似的情况下避免拼写错误。

### 练习

#### 练习 1 · 对象字面量类型

这里有一个名为 `concatName` 的函数，它接受一个包含 `first` 和 `last` 键的 `user` 对象：

```ts twoslash
// @errors: 7006
const concatName = (user) => {
  return `${user.first} ${user.last}`;
};
```

测试期望返回完整的姓名，它正在通过：

```ts
it("should return the full name", () => {
  const result = concatName({
    first: "John",
    last: "Doe",
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Doe");
});
```

然而，在`concatName`函数中的`user`参数上存在一个熟悉的错误：

```
Parameter 'user' implicitly has an 'any' type.
```

我们可以从 `concatName` 函数体中看出，它期望 `user.first` 和 `user.last` 是字符串。

我们如何类型 `user` 参数，确保它具有这些属性，并且它们的类型是正确的？

<Exercise title="练习 1: 对象字面量类型" filePath="/src/015-essential-types-and-annotations/025-object-literal-types.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAdzz"></Exercise>

#### 练习 2 · 可选属性的类型

这里是一个更新后的 `concatName` 函数版本，如果未提供姓氏，将仅返回第一个名字：

```ts twoslash
const concatName = (user: { first: string; last: string }) => {
  if (!user.last) {
    return user.first;
  }

  return `${user.first} ${user.last}`;
};
```

和以前一样，TypeScript 在测试函数在未提供姓氏通行证时只返回首名时给我们一个错误：

```ts twoslash
// @errors: 2345
const concatName = (user: { first: string; last: string }) => {
  if (!user.last) {
    return user.first;
  }

  return `${user.first} ${user.last}`;
};

// ---cut---
const result = concatName({
  first: "John",
});
```

错误告诉我们我们缺少一个属性，但这个错误是不正确的。我们_确实_想要支持只包含`first`属性的对象。换句话说，`last`需要是可选的。

你如何更新这个函数以修复错误？

<练习题 标题="Exercise 2: 联合类型（Union）类型" 文件路径="/src/015-essential-types-and-annotations/026-optional-property-types.problem.ts" 资源ID="1fZdJK1AI9JNeRElmqAeIm"></练习题>

#### 解答 1 · 对象字面量类型

为了将 `user` 参数标注为对象，可以使用大括号语法 `{}`。

让我们将 `user` 参数注释为一个空对象：

```ts twoslash
// @errors: 2339
const concatName = (user: {}) => {
  return `${user.first} ${user.last}`;
};
```

错误发生了变化。这是进展，一种类型。现在错误出现在函数返回的 `.first` 和 `.last` 下。

为了修复这些错误，我们需要在类型标注中添加 `first` 和 `last` 属性。

```ts twoslash
const concatName = (user: { first: string; last: string }) => {
  return `${user.first} ${user.last}`;
};
```

现在 TypeScript 知道 `user` 的 `first` 和 `last` 属性都是字符串，测试通过。

#### 解答 2 · 可选属性的类型

类似当我们把函数参数设为可选时，我们可以用 `?` 来指定对象的属性是可选的。

如前所见，我们可以给函数参数添加问号，使其变为可选参数：

```ts twoslash
function concatName(user: { first: string; last?: string }) {
  // implementation
}
```

添加 `?:` 表示 TypeScript 这个属性不需要存在。

如果在函数体中拖动过`last`属性，我们会看到`last`属性是`string | undefined`：

```
// hovering over `user.last`

(property) last?: string | undefined
```

> 代码注释译文　悬停超过 `user.last`

这表示它是一个 `string` 或 `undefined`。这是 TypeScript 提供的一个有用特性，我们以后会看到更多这样的情况。

## 类型别名

到目前为止，我们都是将所有的类型都内联声明。这对于这些简单的例子来说是足够好的，但在一个真实的应用程序中，我们将会遇到需要重复出现在整个应用中的类型。

这些可能是用户、产品或其他领域特定类型的。我们不想在每一个需要它的文件中都重复相同的类型定义。

这是`type`关键字发挥作用的地方。它允许我们定义一次类型，然后在多个地方使用。

```ts twoslash
type Animal = {
  name: string;
  type: string;
  age?: number;
};
```

这是所谓的类型别名。它是一种给类型命名的方法，之后可以在需要该类型的任何地方使用这个名称。

要创建一个具有 `Animal` 类型的新变量，我们在变量名后添加类型标注：

```ts twoslash
type Animal = {
  name: string;
  type: string;
  age?: number;
};

// ---cut---
let pet: Animal = {
  name: "Karma",
  type: "cat",
};
```

我们也可以在函数中用 `Animal` 类型别名代替对象类型标注：

```ts twoslash
type Animal = {
  name: string;
  type: string;
  age?: number;
};

// ---cut---
const getAnimalDescription = (animal: Animal) => {
  // implementation
};
```

并用我们的 `pet` 变量调用该函数：

```ts
const desc = getAnimalDescription(pet);
```

类型别名可以是对象，但也可以使用基本类型：

```ts
type Id = string | number;
```

我们稍后再看这个语法，但基本上可以说 `Id` 可以是 `string`，也可以是 `number`。

使用类型别名是一种确保类型定义有单一来源的方式，这使得未来更容易进行修改。

### 跨模块共享类型

类型别名可以创建在自己的 `.ts` 文件中，并导入到需要它们的文件中。这在共享多个地方使用类型或类型定义过大的情况下特别有用。

```ts
// In shared-types.ts

export type Animal = {
  width: number;
  height: number;
};

// In index.ts

import { Animal } from "./shared-types";
```

> 代码注释译文　共享的类型个。 ts ｜ 指数

作为惯例，你甚至可以创建自己的 `.types.ts` 文件。这有助于将类型定义与其它代码分开。

### 练习

#### 练习 1 · `type` 关键字

这里有一些代码，它在多个地方使用相同的类型：

```ts twoslash
const getRectangleArea = (rectangle: { width: number; height: number }) => {
  return rectangle.width * rectangle.height;
};

const getRectanglePerimeter = (rectangle: {
  width: number;
  height: number;
}) => {
  return 2 * (rectangle.width + rectangle.height);
};
```

`getRectangleArea` 和 `getRectanglePerimeter` 函数都接受一个包含 `width` 和 `height` 属性的 `rectangle` 对象。

所有函数的测试都通过了：

```ts
it("should return the area of a rectangle", () => {
  const result = getRectangleArea({
    width: 10,
    height: 20,
  });

  type test = Expect<Equal<typeof result, number>>;

  expect(result).toEqual(200);
});

it("should return the perimeter of a rectangle", () => {
  const result = getRectanglePerimeter({
    width: 10,
    height: 20,
  });

  type test = Expect<Equal<typeof result, number>>;

  expect(result).toEqual(60);
});
```

尽管一切运作正常，但仍有优化的空间，可以进行重构以使系统更整洁。

你如何使用 `type` 关键字使这段代码更易读？

<Exercise title="练习 1: `type` 关键字" filePath="/src/015-essential-types-and-annotations/027-type-keyword.problem.ts" resourceId="jUJqrXCHRph0Z4Fs6Ll3za"></Exercise>

#### 解答 1 · `type` 关键字

你可以使用 `type` 关键字创建一个 `Rectangle` 类型，包含 `width` 和 `height` 属性：

```ts twoslash
type Rectangle = {
  width: number;
  height: number;
};
```

创建类型别名后，我们可以更新 `getRectangleArea` 和 `getRectanglePerimeter` 函数，使用 `Rectangle` 类型：

```ts twoslash
type Rectangle = {
  width: number;
  height: number;
};

// ---cut---
const getRectangleArea = (rectangle: Rectangle) => {
  return rectangle.width * rectangle.height;
};

const getRectanglePerimeter = (rectangle: Rectangle) => {
  return 2 * (rectangle.width + rectangle.height);
};
```

这使得代码更加简洁，并为我们提供了一个 `Rectangle` 类型的单一源代码。

## 数组与元组

### 数组

你也可以在 TypeScript 中描述数组的类型。有两种不同的语法来实现这一点。

第一种选择是方括号语法。这种语法与我们之前所做的类型标注类似，但末尾加上两个方括号来表示一个数组。

```ts twoslash
let albums: string[] = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];

let dates: number[] = [1965, 1966, 1967];
```

第二种选择是显式地使用带有数据类型类型的 `Array` 类型：

```ts twoslash
let albums: Array<string> = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];
```

这两种语法是等价的，但使用方括号语法在创建数组时会显得更为简洁。它也是 TypeScript 呈现错误信息的方式。尽管如此，仍要记住角括号语法——稍后我们会看到更多关于它的例子。

#### 对象数组

当指定一个数组的类型时，可以使用任何内置类型、内联类型或类型别名：

```ts twoslash
type Album = {
  artist: string;
  title: string;
  year: number;
};

let selectedDiscography: Album[] = [
  {
    artist: "The Beatles",
    title: "Rubber Soul",
    year: 1965,
  },
  {
    artist: "The Beatles",
    title: "Revolver",
    year: 1966,
  },
];
```

如果尝试更新数组中与类型不匹配的项，TypeScript 会给你一个错误：

```ts twoslash
// @errors: 2353
type Album = {
  artist: string;
  title: string;
  year: number;
};

let selectedDiscography: Album[] = [
  {
    artist: "The Beatles",
    title: "Rubber Soul",
    year: 1965,
  },
  {
    artist: "The Beatles",
    title: "Revolver",
    year: 1966,
  },
];

// ---cut---
selectedDiscography.push({ name: "Karma", type: "cat" });
```

### 元组

元组让您可以指定一个固定数量的元素的数组，每个元素都有自己的类型。

创建元组类似于使用方括号语法的数组 - 除了方括号中包含类型而不是变量名：

```ts twoslash
// Tuple
let album: [string, number] = ["Rubber Soul", 1965];

// Array
let albums: string[] = [
  "Rubber Soul",
  "Revolver",
  "Sgt. Pepper's Lonely Hearts Club Band",
];
```

元组用于将相关的信息组合在一起，而无需创建新的类型。

例如，如果我们想将一张专辑与其播放次数进行组合作，我们可以这样做：

```ts twoslash
type Album = {
  artist: string;
  title: string;
  year: number;
};

// ---cut---
let albumWithPlayCount: [Album, number] = [
  {
    artist: "The Beatles",
    title: "Revolver",
    year: 1965,
  },
  10000,
];
```

#### 具名元组

为了增加对元组的更清晰说明，可以在方括号内添加每个类型的名称：

```ts twoslash
type Album = {
  artist: string;
  title: string;
  year: number;
};

// ---cut---
type MyTuple = [album: Album, playCount: number];
```

这在你有大量元素的元组或希望使代码更易读时会很有帮助。

### 练习

#### 练习 1 · 数组类型

考虑以下购物车代码：

```ts twoslash
// @errors: 2353
type ShoppingCart = {
  userId: string;
};

const processCart = (cart: ShoppingCart) => {
  // Do something with the cart in here
};

processCart({
  userId: "user123",
  items: ["item1", "item2", "item3"],
});
```

> 代码注释译文　帮我把车开过来

我们为 `ShoppingCart` 定义了一个类型别名，该类型当前包含一个 `userId` 属性，其类型为 `string`。

`processCart` 函数接受一个 `cart` 参数，其类型为 `ShoppingCart`。当前实现方式并不重要。

重要的是，当我们叫 `processCart`  我们正用一个对象经过 `userId` 和一个 `items` 属性，是字符串的数组。

在 `items`` 下有错误信息：

```
Argument of type '{ userId: string; items: string[]; }' is not assignable to parameter of type 'ShoppingCart'.

Object literal may only specify known properties, and 'items' does not exist in type 'ShoppingCart'.
```

如错误信息所指出的，`ShoppingCart` 类型上目前没有名为 `items` 的属性。

如何修复这个错误？

<Exercise title="练习 1: 数组类型" filePath="/src/015-essential-types-and-annotations/028-arrays.problem.ts" resourceId="jUJqrXCHRph0Z4Fs6Ll3za"></Exercise>

#### 练习 2 · 对象数组

考虑这个 `processRecipe` 函数，它接受一个 `Recipe` 类型：

```ts twoslash
// @errors: 2353
type Recipe = {
  title: string;
  instructions: string;
};

const processRecipe = (recipe: Recipe) => {
  // Do something with the recipe in here
};

processRecipe({
  title: "Chocolate Chip Cookies",
  ingredients: [
    { name: "Flour", quantity: "2 cups" },
    { name: "Sugar", quantity: "1 cup" },
  ],
  instructions: "...",
});
```

> 代码注释译文　做点什么，在这里的食谱

函数被调用时传入一个包含 `title`、`instructions` 和 `ingredients` 属性的对象，但目前 `Recipe` 类型并没有 `ingredients` 属性：

```
Argument of type '{title: string; ingredients: { name: string; quantity: string; }[]; instructions: string; }' is not assignable to parameter of type 'Recipe'.

Object literal may only specify known properties, and 'ingredients' does not exist in type 'Recipe'.
```

通过结合你所看到的内容、对对象属性的类型化以及处理数组，你如何指定 `Recipe` 类型的原料？

<Exercise title="练习 2: 对象数组" filePath="/src/015-essential-types-and-annotations/029-arrays-of-objects.problem.ts" resourceId="YgFRxBViy44CfW0H2dToDx"></Exercise>

#### 练习 3 · 元组

这里有一个名为 `setRange` 的函数，它接受一个数组 of 数字：

```ts twoslash
// @errors: 2344
import { Expect, Equal } from "@total-typescript/helpers";

// @noUncheckedIndexedAccess: true

// ---cut---
const setRange = (range: Array<number>) => {
  const x = range[0];
  const y = range[1];

  // Do something with x and y in here
  // x and y should both be numbers!

  type tests = [
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
  ];
};
```

> 代码注释译文　做一些与 x 和 y 在这里 ｜ 两者都应该是数字！

函数内部，我们获取数组的第一个元素并将其赋值给 `x`，同时获取数组的第二个元素并将其赋值给 `y`。

在`setRange`函数内部有两个当前失败的测试。

使用 `// @ts-expect-error` 直接指令，我们发现还有几个需要修复的错误。回想一下，这个指令告诉 TypeScript 我们知道下一行将出现错误，因此请忽略它。然而，如果我们声明期望有错误但实际没有，那么在 `//@ts-expect-error` 这一行上就会出现红色的波浪线。

```ts twoslash
// @errors: 2578
import { Expect, Equal } from "@total-typescript/helpers";

// @noUncheckedIndexedAccess: true

// ---cut---
const setRange = (range: Array<number>) => {
  const x = range[0];
  const y = range[1];
};

// ---cut---
// @ts-expect-error too few arguments
setRange([0]);

// @ts-expect-error too many arguments
setRange([0, 10, 20]);
```

`setRange`函数的代码需要一个更新的类型标注，以指定它只接受一个包含两个数字的元组。

<Exercise title="练习 3: 元组" filePath="/src/015-essential-types-and-annotations/031-tuples.problem.ts" resourceId="YgFRxBViy44CfW0H2dTomV"></Exercise>

#### 练习 4 · 元组的可选成员

这个 `goToLocation` 函数接受一个坐标数组。每个坐标都有一个 `latitude` 和 `longitude`，两者都是数字，以及一个可选的 `elevation`，也是数字：

```ts twoslash
// @errors: 2344
import { Expect, Equal } from "@total-typescript/helpers";

// ---cut---
const goToLocation = (coordinates: Array<number>) => {
  const latitude = coordinates[0];
  const longitude = coordinates[1];
  const elevation = coordinates[2];

  // Do something with latitude, longitude, and elevation in here

  type tests = [
    Expect<Equal<typeof latitude, number>>,
    Expect<Equal<typeof longitude, number>>,
    Expect<Equal<typeof elevation, number | undefined>>,
  ];
};
```

> 代码注释译文　做点什么，有纬度，经度，高地在这里

你的任务是更新 `coordinates` 参数的类型标注，使其指定为三个数字的元组，其中第三个数字是可选的。

<Exercise title="练习 4: 元组的可选成员" filePath="/src/015-essential-types-and-annotations/032-optional-members-of-tuples.problem.ts" resourceId="jUJqrXCHRph0Z4Fs6Ll7aP"></Exercise>

#### 解答 1 · 数组类型

对于 `ShoppingCart` 示例，使用方括号语法定义一个 `item` 字符串的数组看起来像这样：

```ts twoslash
type ShoppingCart = {
  userId: string;
  items: string[];
};
```

有了这一规定，我们必须将 `items` 作为数组传入。单个字符串或其他类型会导致类型错误。

另一种语法是显式地写出 `Array`，并在尖括号内传递一个类型：

```ts twoslash
type ShoppingCart = {
  userId: string;
  items: Array<string>;
};
```

#### 解答 2 · 对象数组

有几种不同的方式可以表达一组对象。

一种方法是创建一个新的 `Ingredient` 类型，我们用来表示数组中的对象：

```ts twoslash
type Ingredient = {
  name: string;
  quantity: string;
};
```

然后 `Recipe` 类型可以更新，包含类型 `Ingredient[]` 中的 `ingredients` 属性：

```ts twoslash
type Ingredient = {
  name: string;
  quantity: string;
};

// ---cut---
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Ingredient[];
};
```

这个解决方案读起来很顺口，修复了错误，并帮助我们建立对领域模型的 mental map。

如前所见，使用 `Array<Ingredient>` 的语法也起作用：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Array<Ingredient>;
};
```

也有可能在 `Recipe` 类型上用方括号指定 `ingredients` 属性作为内联对象字面量。

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: {
    name: string;
    quantity: string;
  }[];
};
```

或使用 `Array<>`：

```ts
type Recipe = {
  title: string;
  instructions: string;
  ingredients: Array<{
    name: string;
    quantity: string;
  }>;
};
```

行内方法很有用，但我更喜欢将它们提取到一个新的类型中。这样，如果应用的其他部分需要使用 `Ingredient` 类型，就可以直接使用。

#### 解答 3 · 元组

在这种情况下，我们更新 `setRange` 函数，使用元组语法而不是数组语法：

```ts
const setRange = (range: [number, number]) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

如果你想为元组中的每个类型添加名称，可以为每个类型添加名称：

```ts
const setRange = (range: [x: number, y: number]) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

#### 解答 4 · 元组的可选成员

一个好的开端是将 `coordinates` 参数改为 `[number, number, number | undefined]` 的元组：

```tsx
const goToLocation = (coordinates: [number, number, number | undefined]) => {};
```

这里的问题是，虽然元组的第三个成员可以是数字或`undefined`，但函数仍然需要传入某种值。手动传入`undefined`不是一个好办法。

使用带有可选操作符 `?` 的命名元组是一种更好的解决方案：

```tsx
const goToLocation = (
  coordinates: [latitude: number, longitude: number, elevation?: number],
) => {};
```

值很清楚，使用 `?` 操作符指定 `elevation` 是一个可选的数字。它几乎像一个对象，但仍然是一个元组。

另外，如果你不想使用命名元组，可以在定义后使用 `?` 运算符：

```tsx
const goToLocation = (coordinates: [number, number, number?]) => {};
```

## 向函数传递类型

让我们快速回顾一下我们之前看到的 `Array` 类型。

```ts
Array<string>;
```

这种类型描述一个字符串数组。为实现这一点，我们是在另一个类型 (`Array`) 中传递一个类型 (`string`)。

有多种其他类型可以接收类型，例如 `Promise<string>`、`Record<string, string>`，以及其他类型。在每种情况下，我们都使用角括号来传递类型给另一个类型。

但我们也可以用这种语法来传递类型给函数。

### 向 `Set` 传入类型

一个 `Set` 是 JavaScript 中用来表示唯一值的集合。

要创建一个 `Set`，使用 `new` 关键字并调用 `Set`：

```ts twoslash
const formats = new Set();
//    ^?
```

如果在`formats`变量上悬停，我们可以看到它被类型为`Set<unknown>`。

这是因为 `Set` 不知道它应该是什么类型！我们没有传递任何值给它，所以它默认是 `unknown` 类型。

一种方式是通过传递一些初始值，让 TypeScript 知道`Set`要持有什么类型的数据：

```ts twoslash
const formats = new Set(["CD", "DVD"]);
//    ^?
```

在这种情况下，因为我们在创建 `Set` 时指定了两个字符串，TypeScript 知道 `formats` 是字符串的 `Set`。

但并不总是知道在创建 `Set` 时到底要传递哪些值。我们或许想创建一个空的 `Set`，之后才知道它将用来存储字符串。

为此，我们可以使用尖括号语法将类型传递给 `Set`：

```ts
const formats = new Set<string>();
```

现在，`formats` 理解它是一个字符串集合，添加其他类型的内容将失败：

```ts twoslash
// @errors: 2345
const formats = new Set<string>();

// ---cut---
formats.add("Digital");

formats.add(8);
```

这在 TypeScript 中是非常重要的理解点。你可以将类型，以及值，传递给函数。

### 哪些函数可以接受类型实参

TypeScript 中大多数函数**不能**接收类型。

例如，让我们看一下来自 DOM 类型的 `document.getElementById`。

一个常见的例子是当你需要传递一个类型时，比如调用 `document.getElementById`。这里我们试图获取一个音频元素：

```ts twoslash
const audioElement = document.getElementById("player");
```

我们知道 `audioElement` 将会是一个 `HTMLAudioElement`，所以看起来我们应当可以将其传递给 `document.getElementById`：

```ts twoslash
// @errors: 2558
const audioElement = document.getElementById<HTMLAudioElement>("player");
```

但不幸的是，我们无法做到。我们得到一个错误，说 `.getElementById` 需要零类型参数。

我们可以通过悬停在函数上来查看一个函数是否可以接收类型参数。让我们尝试悬停在 `.getElementById` 上。

```ts
// hovering over .getElementById shows:
(method) Document.getElementById(elementId: string): HTMLElement | null
```

> 代码注释译文　悬停完毕。  getElementById 显示：

注意，`.getElementById` 在悬停时没有使用角括号 (`<>`)，因此无法将其作为类型传递。

让我们对比一个可以接收类型参数的函数，比如 `document.querySelector`。

```ts
const audioElement = document.querySelector("#player");

// hovering over .querySelector shows:
(method) ParentNode.querySelector<Element>(selectors: string): Element | null
```

> 代码注释译文　悬停完毕。  querySelector 显示：

这种类型定义表明，`.querySelector` 有一些尖括号在括号前面。尖括号内部是默认值，这里的情况是 `Element`。

所以，为了修复上面的代码，我们可以将 `.getElementById` 替换为 `.querySelector`，并使用 `#player` 选择器来找到音频元素：

```ts
const audioElement = document.querySelector<HTMLAudioElement>("#player");
```

所有事情都正常工作。

所以，要判断一个函数是否可以接受类型参数，可以悬停在它上面，看是否含有任何方括号。

### 练习

#### 练习 1 · 向 Map 传入类型

我们正在创建一个 `Map`，这是一个 JavaScript 中用来表示字典的特性。

在这种情况下，我们希望传入一个数字作为键，一个对象作为值：

```ts twoslash
// @errors: 2578
const userMap = new Map();

userMap.set(1, { name: "Max", age: 30 });

userMap.set(2, { name: "Manuel", age: 31 });

// @ts-expect-error
userMap.set("3", { name: "Anna", age: 29 });

// @ts-expect-error
userMap.set(3, "123");
```

在 `@ts-expect-error` 直接量上有一条红色的线，因为目前允许任何类型的键和值在 `Map` 中。

```ts
// hovering over Map shows:
var Map: MapConstructor

new () => Map<any, any> (+3 overloads)
```

> 代码注释译文　悬停显示地图：

如何将 `userMap` 类型化，使得键必须是数字，值是一个包含 `name` 和 `age` 属性的对象？

<Exercise title="练习 1: 将类型传递给 Map" filePath="/src/015-essential-types-and-annotations/036-pass-types-to-map.problem.ts" resourceId="YgFRxBViy44CfW0H2dTq1H"></Exercise>

#### 练习 2 · `JSON.parse()` 不接受类型实参

考虑以下代码，它使用 `JSON.parse` 来解析一些 JSON：

```ts twoslash
// @errors: 2558
const parsedData = JSON.parse<{
  name: string;
  age: number;
}>('{"name": "Alice", "age": 30}');
```

当前 `JSON.parse` 的类型参数存在错误。

一个检查 `parsedData` 类型的测试正在失败，因为当前它被类型为 `any`，而不是预期的类型：

```ts twoslash
// @errors: 2344
import { Expect, Equal } from "@total-typescript/helpers";

declare const parsedData: any;

// ---cut---
type test = Expect<
  Equal<
    typeof parsedData,
    {
      name: string;
      age: number;
    }
  >
>;
```

我们尝试将一个类型参数传递给 `JSON.parse` 函数，但在这个情况下似乎不起作用。

测试错误告诉我们 `parsed` 的类型不是我们期望的。`name` 和 `age` 的属性没有被识别。

为什么会发生这种情况？有什么不同的方式可以修正这些类型错误？

<Exercise title="练习 2: `JSON.parse()` 不能接收类型参数" filePath="/src/015-essential-types-and-annotations/037-json-parse-cant-receive-type-arguments.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAfD9"></Exercise>

#### 解答 1 · 向 Map 传入类型

有几种不同的方法可以解决这个问题，但我们先从最直接的方法开始。

第一步要做的是创建一个 `User` 类型：

```ts
type User = {
  name: string;
  age: number;
};
```

按照我们之前看到的模式，我们可以将 `number` 和 `User` 作为 `Map` 的类型：

```ts
const userMap = new Map<number, User>();
```

没错 - 某些函数可以接收多个类型参数。在这种情况下，`Map` 构造函数可以接收两个类型：一个用于键，一个用于值。

通过这一更改，错误消失了，我们不能再将不正确的类型传递到 `userMap.set` 函数中。

你也可以在代码中直接表达 `User` 类型：

```ts
const userMap = new Map<number, { name: string; age: number }>();
```

#### 解答 2 · `JSON.parse()` 不接受类型实参

让我们仔细看一下当向 `JSON.parse` 传递类型参数时得到的错误信息：

```
Expected 0 type arguments, but got 1.
```

这则消息表示在调用 `JSON.parse` 时，TypeScript 不期望在方括号中有任何内容。为了解决这个错误，我们可以删除方括号。

```ts
const parsedData = JSON.parse('{"name": "Alice", "age": 30}');
```

现在 `.parse` 接收了正确的类型参数，TypeScript 就很开心。

然而，我们希望解析后的数据具有正确的类型。悬停在 `JSON.parse` 上，我们可以看到它的类型定义：

```ts
JSON.parse(text: string, reviver?: ((this: any, key: string, value: any) => any)  undefined): any
```

它总是返回 `any`，这有点问题。

为了解决这个问题，我们可以给 `parsedData` 添加一个带有 `name: string` 和 `age: number` 的变量类型标注：

```ts
const parsedData: {
  name: string;
  age: number;
} = JSON.parse('{"name": "Alice", "age": 30}');
```

现在我们将 `parsedData` 类型化为我们想要的样子。

这种做法起作用的原因是 `any` 禁用了类型检查。因此，我们可以将它赋任何类型。我们也可以赋一个不合理的类型，比如 `number`，TypeScript 也不会抱怨：

```ts
const parsedData: number = JSON.parse('{"name": "Alice", "age": 30}');
```

所以，这更像“类型信仰”而不是“类型安全”。我们希望 `parsedData` 是我们期望的类型。这依赖于我们保持类型标注与实际数据保持同步。

## 为函数标注类型

### 可选参数

对于函数参数是可选的，可以在 `:` 之前添加 `?` 运算符。

如果我们想要在 `logAlbumInfo` 函数中添加一个可选的 `releaseDate` 参数，可以这样做：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  releaseDate?: string,
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

现在我们可以调用 `logAlbumInfo` 并包含一个发布日期的字符串，或者省略它：

```ts
logAlbumInfo("Midnights", 13, true, "2022-10-21");

logAlbumInfo("American Beauty", 10, true);
```

在 VS Code 中，可选的 `releaseDate` 参数上悬停，我们将看到它现在被类型为 `string | undefined`。

我们将 later 更多讨论 `|` 符号，但这意味着该参数可以是 `string` 或 `undefined`。可以将 `undefined` 作为第二个参数直接传递，或者可以省略这个参数。

### 默认参数

除了将参数标记为可选之外，还可以使用 `=` 运算符为参数设置默认值。

例如，我们可以将 `format` 设置为默认值 `"CD"`，如果未提供格式：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  format: string = "CD",
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

`: string` 的注释也可以省略：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
  format = "CD",
) => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

由于可以从提供的值中推断出 `format` 参数的类型。这又是类型推断的一个很好的例子。

### 函数返回类型

除了设置参数类型外，我们还可以设置函数的返回类型。

函数的返回类型可以通过在参数列表闭合括号后放置 `:` 和类型来注释。对于 `logAlbumInfo` 函数，我们可以指定该函数将返回一个字符串：

```ts
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
): string => {
  // rest of function body
};
```

> 代码注释译文　函数机体的其余部分

如果从函数返回的值与指定的类型不匹配，TypeScript 会显示错误。

```ts twoslash
// @errors: 2322
const logAlbumInfo = (
  title: string,
  trackCount: number,
  isReleased: boolean,
): string => {
  return 123;
};
```

返回类型在你希望确保一个函数返回特定类型值的时候很有用。

### 剩余参数

就像 JavaScript 一样，TypeScript 通过使用`...`语法来支持剩余参数，这允许你将任意数量的参数传递给一个函数。

例如，这个 `printAlbumFormats` 是设置接受一个 `album` 和任意数量的 `formats`：

```ts
function getAlbumFormats(album: Album, ...formats: string[]) {
  return `${album.title} is available in the following formats: ${formats.join(
    ", ",
  )}`;
}
```

使用 `...formats` 语法结合一个字符串数组，让我们可以传递任意数量的字符串到函数中：

```ts
getAlbumFormats(
  { artist: "Radiohead", title: "OK Computer", year: 1997 },
  "CD",
  "LP",
  "Cassette",
);
```

甚至通过一个字符串数组来扩展：

```ts
const albumFormats = ["CD", "LP", "Cassette"];

getAlbumFormats(
  { artist: "Radiohead", title: "OK Computer", year: 1997 },
  ...albumFormats,
);
```

作为替代方案，我们可以使用 `Array<>` 的语法。

```ts
function getAlbumFormats(album: Album, ...formats: Array<string>) {
  // function body
}
```

> 代码注释译文　函数车体

### 函数类型

我们已使用类型标注来指定函数参数的类型，但我们也可以使用 TypeScript 来描述函数本身的类型。

我们可以用这种语法来实现：

```ts
type Mapper = (item: string) => number;
```

这是对一个接受 `string` 且返回 `number` 的函数的类型别名。

我们可以用这个来描述传给另一个函数的回调函数：

```ts
const mapOverItems = (items: string[], map: Mapper) => {
  return items.map(map);
};
```

或者，直接在其中声明：

```ts
const mapOverItems = (items: string[], map: (item: string) => number) => {
  return items.map(map);
};
```

这让我们可以传递一个函数给 `mapOverItems`，该函数会改变数组中项的值。

```ts
const arrayOfNumbers = mapOverItems(["1", "2", "3"], (item) => {
  return parseInt(item) * 100;
});
```

函数类型与函数定义一样灵活。你可以声明多个参数、剩余参数和可选参数。

```ts
// Optional parameters
type WithOptional = (index?: number) => number;

// Rest parameters
type WithRest = (...rest: string[]) => number;

// Multiple parameters
type WithMultiple = (first: string, second: string) => number;
```

> 代码注释译文　备选参数 ｜ 剩余参数 ｜ 多个参数

### `void` 类型

一些函数不返回任何东西。它们执行某种操作，但不产生一个值。

一个很好的例子是 `console.log`：

```ts
const logResult = console.log("Hello!");
```

你期望 `logResult` 是什么类型？在 JavaScript 中，值是 `undefined`。如果我们要 `console.log(logResult)`，在控制台中会看到什么。

但 TypeScript 有一种特殊类型用于这些情况——当函数的返回值应被故意忽略。这种类型称为 `void`。

如果在 `console.log` 中悬停于 `.log`，我们将看到它返回 `void`：

```
(method) Console.log(...data: any[]): void
```

所以，`logResult` 也是 `void`。

这是 TypeScript 中“忽略此函数调用结果”的方式。

### 异步函数的类型

我们已经探讨了如何通过返回类型来强类型一个函数的返回值：

```ts
const getUser = (id: string): User => {
  // function body
};
```

> 代码注释译文　函数车体

但当函数是异步时，情况会怎样呢？

```ts twoslash
// @errors: 1064 2355
type User = {
  id: string;
  name: string;
};
// ---cut---
const getUser = async (id: string): User => {
  // function body
};
```

> 代码注释译文　函数车体

幸运的是，TypeScript 的错误信息在这里是有帮助的。它告诉我们，异步函数的返回类型必须是 `Promise`。

所以，我们可以将 `User` 传递给 `Promise`：

```ts
const getUser = async (id: string): Promise<User> => {
  const user = await db.users.get(id);

  return user;
};
```

现在，我们的函数必须返回一个 `Promise`，它解决到 `User`。

### 练习

#### 练习 1 · 可选函数参数

这里有一个 `concatName` 函数，其实现接受两个 `string` 参数 `first` 和 `last`。

如果传入的没有`last`名，返回的就是`first`名。否则，返回`first`名与`last`名连接的结果。

```ts
const concatName = (first: string, last: string) => {
  if (!last) {
    return first;
  }

  return `${first} ${last}`;
};
```

当调用 `concatName` 函数时，传入首名和末名，函数按预期工作，没有错误：

```ts
const result = concatName("John", "Doe");
```

然而，当调用 `concatName` 仅传入一个姓氏时，会得到一个错误：

```ts twoslash
// @errors: 2554
const concatName = (first: string, last: string) => {
  if (!last) {
    return first;
  }

  return `${first} ${last}`;
};
// ---cut---
const result2 = concatName("John");
```

尝试使用可选参数注解来修复错误。

<Exercise title="练习 1: 可选函数参数" filePath="/src/015-essential-types-and-annotations/023-optional-function-parameters.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAdVv"></Exercise>

#### 练习 2 · 默认函数参数

这里我们有和之前一样的 `concatName` 函数，其中 `last` 名字是可选的：

```ts twoslash
const concatName = (first: string, last?: string) => {
  if (!last) {
    return first;
  }

  return `${first} ${last}`;
};
```

我们还有几个测试。这个测试检查当传入首名和末名时，函数返回完整的姓名：

```ts
it("should return the full name", () => {
  const result = concatName("John", "Doe");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Doe");
});
```

然而，第二个测试期望当 `concatName` 被调用时，仅提供一个首字母时，该函数应使用 `Pocock` 作为默认的姓氏。

```ts
it("should return the first name", () => {
  const result = concatName("John");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Pocock");
});
```

此测试当前失败，来自 `vitest` 的输出显示错误发生在 `expect` 行：

```
AssertionError: expected 'John' to deeply equal 'John Pocock'

- Expected

+ Received

— John Pocock

+ John

expect(result).toEqual("John Pocock");
```

更新 `concatName` 函数，如果未提供最后一个名字，则使用 `Pocock`。

<Exercise title="练习 2: 默认函数参数" filePath="/src/015-essential-types-and-annotations/024-default-function-parameters.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAdoi"></Exercise>

#### 练习 3 · 剩余参数

这里有一个名为 `concatenate` 的函数，它接受一组变量数量的字符串：

```ts twoslash
// @errors: 7019
export function concatenate(...strings) {
  return strings.join("");
}
```

测试通过，但 `...strings` 剩余参数上有一个错误。

你如何更新 rest 参数，使其指定为字符串数组？

<Exercise title="练习 3: 剩余参数" filePath="/src/015-essential-types-and-annotations/030-rest-parameters.problem.ts" resourceId="jUJqrXCHRph0Z4Fs6Ll6T5"></Exercise>

#### 练习 4 · 函数类型

这里有一个名为 `modifyUser` 的函数，它接受一个 `users` 数组、要更改的用户 `id`，以及一个 `makeChange` 函数，该函数负责完成更改：

```ts twoslash
// @errors: 7006
type User = {
  id: string;
  name: string;
};

const modifyUser = (user: User[], id: string, makeChange) => {
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }

    return u;
  });
};
```

目前在 `makeChange` 下存在错误。

这里就是一个这样的函数调用示例：

```ts twoslash
// @errors: 7006
type User = {
  id: string;
  name: string;
};

const modifyUser = (user: User[], id: string, makeChange) => {
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }

    return u;
  });
};

// ---cut---
const users: User[] = [
  { id: "1", name: "John" },
  { id: "2", name: "Jane" },
];

modifyUser(users, "1", (user) => {
  return { ...user, name: "Waqas" };
});
```

在上述示例中，错误函数的 `user` 参数也具有“隐式的 `any`”错误。

`makeChange` 函数的 `modifyUser` 类型标注将更新。  它应该返回一个修改过的用户。例如，我们不应该返回 `123` 的 `name`，因为在 `User` 类型中，`name` 是 `string`：

```ts
modifyUser(
  users,
  "1",
  // @ts-expect-error
  (user) => {
    return { ...user, name: 123 };
  },
);
```

你如何将 `makeChange` 类型为一个函数，该函数接受一个 `User` 并返回一个 `User`？

<Exercise title="练习 4: 函数类型" filePath="/src/015-essential-types-and-annotations/033-function-types.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAeqb"></Exercise>

#### 练习 5 · 返回 `void` 的函数

这里我们探讨一个经典的网页开发示例。

我们有一个名为 `addClickEventListener` 的函数，它接受一个监听器函数，并将其添加到文档中：

```ts twoslash
// @errors: 7006
const addClickEventListener = (listener) => {
  document.addEventListener("click", listener);
};

addClickEventListener(() => {
  console.log("Clicked!");
});
```

目前在 `listener` 下存在错误，因为它没有类型签名。

我们也不在传递错误值到 `addClickEventListener` 时得到错误。

```ts twoslash
// @errors: 7006 2578
const addClickEventListener = (listener) => {
  document.addEventListener("click", listener);
};

// ---cut---
addClickEventListener(
  // @ts-expect-error
  "abc",
);
```

这触发了我们的 `@ts-expect-error` 指令。

如何定义 `addClickEventListener`，以便每个错误都能被解决？

<Exercise title="Exercise 5: Functions Returning `void`" filePath="/src/015-essential-types-and-annotations/034-functions-returning-void.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAf1s"> </Exercise>

#### 练习 6 · `void` 与 `undefined`

我们有一个接受回调函数的函数，该函数调用它。回调函数不返回任何内容，所以我们将其类型定义为 `() => undefined`。

```ts
const acceptsCallback = (callback: () => undefined) => {
  callback();
};
```

但我们在尝试通过 `returnString` 时会发现一个错误，这个函数_ does_ return something：

```ts twoslash
// @errors: 2345
const acceptsCallback = (callback: () => undefined) => {
  callback();
};

// ---cut---
const returnString = () => {
  return "Hello!";
};

acceptsCallback(returnString);
```

为什么会发生这种情况？我们可以更改 `acceptsCallback` 的类型来修复这个错误吗？

<Exercise title="Exercise 6: `void` vs `undefined`" filePath="/src/015-essential-types-and-annotations/034.5-void-vs-undefined.problem.ts"> </Exercise>

#### 练习 7 · 异步函数的类型

这个 `fetchData` 函数等待调用 `fetch` 的 `response`，然后通过调用 `response.json()` 获取 `data`：

```ts
async function fetchData() {
  const response = await fetch("https://api.example.com/data");

  const data = await response.json();

  return data;
}
```

这里有几个需要注意的地方。

在 `response` 上方悬停，我们可以看到它具有 `Response` 类型，这是一个全局可用的类型：

```ts
// hovering over response
const response: Response;
```

> 代码注释译文　悬停超过响应

当在 `response.json()` 上悬停时，我们可以看到它返回一个 `Promise<any>`：

```ts
// hovering over response.json()

const response.json(): Promise<any>
```

> 代码注释译文　悬停超过响应。 json ()

如果从调用 `fetch` 的语句中删除 `await` 关键字，返回类型也将变为 `Promise<any>`：

```ts
const response = fetch("https://api.example.com/data");

// hovering over response shows

const response: Promise<any>;
```

> 代码注释译文　悬停超过响应显示

考虑这个 `example` 和其测试：

```ts twoslash
// @errors: 2344
import { Expect, Equal } from "@total-typescript/helpers";

async function fetchData() {
  const response = await fetch("https://api.example.com/data");

  const data = await response.json();

  return data;
}

// ---cut---
const example = async () => {
  const data = await fetchData();

  type test = Expect<Equal<typeof data, number>>;
};
```

测试当前失败，因为 `data` 被类型为 `any` 而不是 `number`。

如何将 `data` 作为数字类型处理，而不改变对 `fetch` 或 `response.json()` 的调用？

这里有两种可能的解决方案。

<Exercise title="练习 7: 异步函数的类型" filePath="/src/015-essential-types-and-annotations/038-type-async-functions.problem.ts" resourceId="1fZdJK1AI9JNeRElmqAfhD"></Exercise>

#### 解答 1 · 可选函数参数

将参数末尾加上问号 `?`，表示该参数为可选：

```ts
function concatName(first: string, last?: string) {
  // ...implementation
}
```

#### 解答 2 · 默认函数参数

要向 TypeScript 添加一个默认参数，我们使用与 JavaScript 相同的 `=` 运算符。

在这种情况下，我们将 `last` 默认设为 "Pocock"，如果未提供值：

```ts twoslash
// @errors: 1015
export const concatName = (first: string, last?: string = "Pocock") => {
  return `${first} ${last}`;
};
```

虽然通过了我们的运行时测试，但它在 TypeScript 中实际会失败。

这是因为 TypeScript 不允许我们同时拥有可选参数和默认值。可选性已经由默认值隐含表示。

为了解决错误，我们可以从 `last` 参数中删除问号：

```ts
export const concatName = (first: string, last = "Pocock") => {
  return `${first} ${last}`;
};
```

#### 解答 3 · 剩余参数

当使用剩余参数时，函数中所有传入的参数都将被收集到一个数组中。这意味着 `strings` 参数可以被类型为字符串数组：

```ts
export function concatenate(...strings: string[]) {
  return strings.join("");
}
```

或者，当然，使用 `Array<>` 语法：

```ts
export function concatenate(...strings: Array<string>) {
  return strings.join("");
}
```

#### 解答 4 · 函数类型

让我们先给 `makeChange` 参数添加类型标注。目前，我们指定它返回 `any`：

```ts twoslash
// @errors: 2554
type User = {
  id: string;
  name: string;
};

// ---cut---
const modifyUser = (user: User[], id: string, makeChange: () => any) => {
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }

    return u;
  });
};
```

有了这个第一次的更改，我们在 `u` 下在呼叫 `makeChange` 时会遇到一个错误，因为我们说 `makeChange` 没有参加任何争论。

这告诉我们我们需要在 `makeChange` 函数类型中添加一个参数。

在这种情况下，我们将 `user` 指定为 `User` 类型。

```ts
const modifyUser = (
  user: User[],
  id: string,
  makeChange: (user: User) => any,
) => {
  // function body
};
```

> 代码注释译文　函数车体

这很不错的，但我们还需要确保我们的 `makeChange` 函数返回一个 `User`：

```ts
const modifyUser = (
  user: User[],
  id: string,
  makeChange: (user: User) => User,
) => {
  // function body
};
```

> 代码注释译文　函数车体

现在错误已解决，当我们编写 `makeChange` 函数时，`User` 的属性将获得自动完成。

可选地，我们可以通过为 `makeChange` 函数类型创建一个类型别名来清理代码：

```ts
type MakeChangeFunc = (user: User) => User;

const modifyUser = (user: User[], id: string, makeChange: MakeChangeFunc) => {
  // function body
};
```

> 代码注释译文　函数车体

这两种技术行为相同，但如果需要重用 `makeChange` 函数类型，应使用类型别名。

#### 解答 5 · 返回 `void` 的函数

让我们为 `listener` 参数添加类型标注。目前，我们指定它返回一个字符串：

```ts
const addClickEventListener = (listener: () => string) => {
  document.addEventListener("click", listener);
};
```

问题在于当我们调用返回无值的函数 `addClickEventListener` 时会出现错误。

```ts twoslash
// @errors: 2345
const addClickEventListener = (listener: () => string) => {
  document.addEventListener("click", listener);
};

// ---cut---
addClickEventListener(() => {
  console.log("Clicked!");
});
```

错误消息告诉我们，`listener` 函数正在返回 `void`，无法指定给 `string`。

这表明，我们不应将 `listener` 参数输入为返回字符串的函数，而应把类型输入为返回 `void` 的函数：

```ts
const addClickEventListener = (listener: () => void) => {
  document.addEventListener("click", listener);
};
```

这是告诉 TypeScript 我们不关心 `listener` 函数返回值的一个很好方式。

#### 解答 6 · `void` 与 `undefined`

解决方案是将 `callback` 的类型改为 `() => void`:

```ts
const acceptsCallback = (callback: () => void) => {
  callback();
};
```

现在我们可以无任何问题地传递 `returnString`。这是因为 `returnString` 返回一个 `string`，而 `void` 让 TypeScript 在比较时忽略返回值。

如果真的不关心函数的结果，你应该将它类型为 `() => void`。

#### 解答 7 · 异步函数的类型

你可能会想通过传递类型参数来调用 `fetch`，类似 `Map` 或 `Set` 的方式。

然而，悬停在 `fetch` 上，我们能看到它不接受类型参数：

```ts
// @noErrors
const response = fetch<number>("https://api.example.com/data");
//               ^?
```

我们也不能为 `response.json()` 添加类型标注，因为该函数也不接受类型参数。

```ts twoslash
// @errors: 2558
const response = await fetch("https://api.example.com/data");

// ---cut---
const data: number = await response.json<number>();
```

一个可行的做法是指定 `data` 是一个 `number`：

```ts
const response = await fetch("https://api.example.com/data");

// ---cut---
const data: number = await response.json();
```

这之所以有效，是因为 `data` 在之前是 `any`，`await response.json()` 返回的是 `any`。现在我们将 `any` 放入一个需要 `number` 的位置。

然而，解决这个问题的最佳方式是给函数添加返回类型。在这种情况下，它应该是一个 `number`：

```ts twoslash
// @errors: 1064
async function fetchData(): number {
  // function body

  return 123;
}
```

> 代码注释译文　函数车体

现在 `data` 被类型为 `number`，但我们在返回类型标注处遇到了错误。

所以，我们应该将返回类型改为 `Promise<number>`：

```ts twoslash
async function fetchData(): Promise<number> {
  const response = await fetch("https://api.example.com/data");

  const data = await response.json();

  return data;
}
```

通过将 `number` 包在 `Promise<>` 中，我们确保在确定类型之前等待 `data`。
