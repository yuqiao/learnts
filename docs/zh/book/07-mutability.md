# 第 7 章　可变性

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](06-objects.md) · [下一章](08-classes.md) · [英文原文](../../original/book/07-mutability.md) · [译文目录](../README.md)

在联合类型与类型收窄一章中，我们看到了 TypeScript 如何根据代码的控制流推断类型。本章将讨论可变性，即值能否改变，以及它对类型推断的影响。

## 可变性与类型推断

### 变量声明与类型推断

在 TypeScript 中，变量的声明方式决定了能否重新给它赋值。

#### TypeScript 如何推断 `let`

当使用 `let` 关键字时，变量是可变的，可以重新赋值。

考虑这个 `AlbumGenre` 类型：一个表示专辑可能类型的一组字面量的联合类型：

```ts twoslash
type AlbumGenre = "rock" | "country" | "electronic";
```

使用 `let`，我们可以声明一个变量 `albumGenre`，并将其赋值为 `"rock"`。然后我们可以尝试将 `albumGenre` 传递给一个期望 `AlbumGenre` 类型的函数。

```ts twoslash
// @errors: 2345
type AlbumGenre = "rock" | "country" | "electronic";

// ---cut---
let albumGenre = "rock";

const handleGenre = (genre: AlbumGenre) => {
  // ...
};

handleGenre(albumGenre);
```

因为`let`用于声明变量，TypeScript 理解该值以后可以被更改。在此情况下，`albumGenre`被推断为`string`类型而不是具体的枚举类型`"rock"`。在我们的代码中，我们可以这样做：

```ts twoslash
let albumGenre = "rock";

// ---cut---
albumGenre = "country";
```

因此，它将推断一个更宽的类型，以适应被重新赋值的变量。

我们可以通过给 `let` 赋予特定类型来修复上面的错误。

```ts twoslash
// @errors: 2345
type AlbumGenre = "rock" | "country" | "electronic";

// ---cut---
let albumGenre: AlbumGenre = "rock";

const handleGenre = (genre: AlbumGenre) => {
  // ...
};

handleGenre(albumGenre); // no more error
```

> 代码注释译文　不再出错

现在，`albumGenre` 可以重新赋值，但只能赋值给 `AlbumGenre` 联合类型中的成员。因此，当将其传递给 `handleGenre` 时，将不再出现错误。

但还有另一种有趣的解决方案。

#### TypeScript 如何推断 `const`

当使用 `const` 时，变量是不可变的，不能被重新赋值。当我们把变量声明改为使用 `const` 时，TypeScript 会更窄地推断类型：

```ts twoslash
// @errors: 2345
type AlbumGenre = "rock" | "country" | "electronic";

// ---cut---
const albumGenre = "rock";

const handleGenre = (genre: AlbumGenre) => {
  // ...
};

handleGenre(albumGenre); // No error
```

> 代码注释译文　无错误

现在赋值中不再有错误，而在 `albumDetails` 对象中的 `albumGenre` 上方悬停，可以看出 TypeScript 已将其推断为枚举类型 `"rock"`。

如果在声明 `albumGenre` 为 `const` 后尝试更改其值，TypeScript 会显示错误：

```ts twoslash
// @errors: 2588
type AlbumGenre = "rock" | "country" | "electronic";

const albumGenre = "rock";

// ---cut---
albumGenre = "country";
```

TypeScript 是反射 JavaScript 对康斯特的处理，以防止可能运行时错误。  当你声明一个变量与 `const` 一起时，TypeScript 推断它为你指定的字面量类型。

所以，TypeScript 将 JavaScript 的工作机制加以利用。这往往会鼓励你使用 `const` 而不是 `let` 来声明变量，因为其更为严格。

### 对象属性的类型推断

带有 `const` 和 `let` 的图片在处理对象属性时会变得稍微复杂一些。

JavaScript 中的对象是可变的，意味着它们在创建之后可以被修改其属性。

对于这个例子，我们有一个 `AlbumAttributes` 类型，包括一个 `status` 属性，该属性使用联合类型表示可能的专辑状态：

```typescript
type AlbumAttributes = {
  status: "new-release" | "on-sale" | "staff-pick";
};
```

假设我们有一个名为 `updateStatus` 的函数，它接受一个 `AlbumAttributes` 对象：

```ts twoslash
// @errors: 2345
type AlbumAttributes = {
  status: "new-release" | "on-sale" | "staff-pick";
};
// ---cut---
const updateStatus = (attributes: AlbumAttributes) => {
  // ...
};

const albumAttributes = {
  status: "on-sale",
};

updateStatus(albumAttributes);
```

TypeScript 在 `updateStatus` 函数调用中于 `albumAttributes` 处给出了错误，错误信息与之前类似。

这发生在 TypeScript 将 `status` 属性推断为 `string` 类型，而不是具体的枚举值 `"on-sale"`。类似地，像 `let` 一样，TypeScript 理解该属性以后可能被重新赋值：

```typescript
albumAttributes.status = "new-release";
```

这即使在 `albumAttributes` 对象被声明为 `const` 的情况下也是真的。当我们调用 `updateStatus` 时出现错误，因为函数期望传入 `status: "new-release" | "on-sale" | "staff-pick"`，但实际传入了 `status: string`。TypeScript 正在试图保护我们免受潜在的运行时错误。

让我们来看几种解决这个问题的方法。

#### 使用内联对象

一种方法是在调用 `updateStatus` 函数时内联对象，而不是单独声明它：

```typescript
updateStatus({
  status: "on-sale",
}); // No error
```

> 代码注释译文　无错误

在内联对象时，TypeScript 知道 `status` 在传递到函数之前不可能被修改，因此将其推论得更狭窄。

#### 给对象添加类型

另一个选项是显式地将 `albumAttributes` 对象的类型声明为 `AlbumAttributes`：

```typescript
const albumAttributes: AlbumAttributes = {
  status: "on-sale",
};

updateStatus(albumAttributes); // No error
```

> 代码注释译文　无错误

这与使用 `let` 时类似。而 `albumAttributes.status` 仍可以被重新赋值，但只能赋值给有效的值：

```typescript
albumAttributes.status = "new-release"; // No error
```

> 代码注释译文　无错误

这种行为在所有类似对象的结构中都适用，包括数组和元组。我们将在练习中进一步探讨这些内容。

### 只读对象属性

在 JavaScript 中，我们已经看到，对象属性默认是可变的。但 TypeScript 让我们能够更具体地确定一个对象的属性是否可以被修改。

要使一个属性不可写，可以使用 `readonly` 模ifier：

考虑这个 `Album` 接口，其中 `title` 和 `artist` 被标记为 `readonly`：

```typescript
interface Album {
  readonly title: string;
  readonly artist: string;
  status?: "new-release" | "on-sale" | "staff-pick";
  genre?: string[];
}
```

一旦创建了一个 `Album` 对象，其 `title` 和 `artist` 属性就被锁定，无法更改。然而，可选的 `status` 和 `genre` 属性仍可以被修改。

注意，这一点仅在类型级别上发生。在运行时，属性仍然是可变的。TypeScript 只是帮助我们捕捉潜在的错误。

#### `Readonly` 工具类型

如果想指定一个对象的所有属性都为只读，TypeScript 提供了一个类型辅助符叫做 `Readonly`。

要使用它，你只需将对象类型用 `Readonly` 包裹。

这里展示了一个使用 `Readonly` 创建 `Album` 对象的例子：

```typescript
const readOnlyWhiteAlbum: Readonly<Album> = {
  title: "The Beatles (White Album)",
  artist: "The Beatles",
  status: "staff-pick",
};
```

因为 `readOnlyWhiteAlbum` 对象是使用 `Readonly` 类型助手创建的，所以 none of the properties can be modified:

```ts twoslash
// @errors: 2540
type Album = {
  title: string;
  artist: string;
  status?: "new-release" | "on-sale" | "staff-pick";
  genre?: string[];
};

const readOnlyWhiteAlbum: Readonly<Album> = {
  title: "The Beatles (White Album)",
  artist: "The Beatles",
  status: "staff-pick",
};
// ---cut---
readOnlyWhiteAlbum.genre = ["rock", "pop", "unclassifiable"];
```

注意，像 TypeScript 许多类型的辅助类型一样，`Readonly` 强制的不可变性仅作用于第一层，不会递归地使属性变为不可变。

### 只读数组

如同对象属性一样，数组和元组也可以通过使用 `readonly` 模ifier 来变为不可变。

这里是如何使用 `readonly` 模ifier 来创建一个不可变的歌单类型。一旦数组创建完成，其内容就不能被修改：

```typescript
const readOnlyGenres: readonly string[] = ["rock", "pop", "unclassifiable"];
```

类似 `Array` 的语法，TypeScript 还提供了一个 `ReadonlyArray` 类型辅助，功能相同：使用上述语法。

```typescript
const readOnlyGenres: ReadonlyArray<string> = ["rock", "pop", "unclassifiable"];
```

这两种方法在功能上是相同的。在 `readOnlyGenres` 变量上悬停，可以看到 TypeScript 已经将其推断为一个只读的数组：

```typescript
// hovering over `readOnlyGenres` shows:
const readOnlyGenres: readonly string[];
```

> 代码注释译文　悬停显示于 `readOnlyGenres`：

不可变数组禁止使用导致修改的数组方法，例如 `push` 和 `pop`：

```ts twoslash
// @errors: 2339
const readOnlyGenres: readonly string[] = ["rock", "pop", "unclassifiable"];

// ---cut---
readOnlyGenres.push("experimental");
```

然而，像`map`和`reduce`这样的方法仍会工作，因为它们会创建数组的副本，不会修改原始数组。

```ts twoslash
// @errors: 2339
const readOnlyGenres: readonly string[] = ["rock", "pop", "unclassifiable"];

// ---cut---
const uppercaseGenres = readOnlyGenres.map((genre) => genre.toUpperCase()); // No error

readOnlyGenres.push("experimental");
```

> 代码注释译文　无错误

注意，就像对象属性的 `readonly` 一样，这并不会影响数组的运行时行为。这只是帮助发现潜在错误的一种方式。

#### 只读数组与可变数组的兼容性

为了帮助巩固这个概念，让我们看看只读数组和可变数组是如何一起工作的。

这里有两个功能相同的 `printGenre` 函数，区别在于 `printGenresReadOnly` 接受一个读取只的 genre 数组作为参数，而 `printGenresMutable` 接受一个可变的 genre 数组：

```typescript
function printGenresReadOnly(genres: readonly string[]) {
  // ...
}

function printGenresMutable(genres: string[]) {
  // ...
}
```

当我们创建一个可变的歌单类型时，可以将其作为这两个函数的参数而不出现错误：

```typescript
const mutableGenres = ["rock", "pop", "unclassifiable"];

printGenresReadOnly(mutableGenres);
printGenresMutable(mutableGenres);
```

这之所以有效，是因为在 `printGenresReadOnly` 函数参数上指定 `readonly` 只保证它不会改变数组的内容。因此，如果我们传递一个可变的数组，不改变它，就不影响结果。

然而，这一反向并不成立。

如果声明了一个只读数组，我们只能将其传递给 `printGenresReadOnly`。尝试传递给 `printGenresMutable` 会引发错误：

```ts twoslash
// @errors: 2345
function printGenresReadOnly(genres: readonly string[]) {
  // ...
}

function printGenresMutable(genres: string[]) {
  // ...
}

// ---cut---
const readOnlyGenres: readonly string[] = ["rock", "pop", "unclassifiable"];

printGenresReadOnly(readOnlyGenres);
printGenresMutable(readOnlyGenres);
```

这是因为，如果我们在这个 `printGenresMutable` 函数内部修改了数组，如果传入的是不可变数组，就会导致问题。

本质上，只读的数组只能被分配到其他只读的类型。这可以在整个应用中病毒传播：如果一个函数在呼叫堆深处期望一个 `readonly` 数组，那么数组必须在整个过程中保持 `readonly`。但这样做会带来好处。它保证了数组在移动到堆积物下时不会以任何方式发生突变。很有用，你应该知道，

这里的关键点是，虽然你可以将可变数组赋值给只读数组，但反过来则不行。

### 练习

#### 练习 1 · 对象数组的类型推断

这里有一个名为 `modifyButtons` 的函数，它接受一个包含 `type` 属性的数组，该属性的值只能是 `"button"`、`"submit"` 或 `"reset"`。

当尝试使用一个看起来符合契约的数组来调用 `modifyButtons` 时，TypeScript 会给我们一个错误：

```ts twoslash
// @errors: 2345
type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const modifyButtons = (attributes: ButtonAttributes[]) => {};

const buttonsToChange = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
];

modifyButtons(buttonsToChange);
```

你的任务是确定这个错误出现的原因，然后加以解决。

<Exercise title="练习1：数组中对象属性的推断" filePath="/src/028-mutability/098-object-property-inference.problem.ts"></Exercise>

#### 练习 2 · 避免修改数组

这 `printNames` 函数接受一个 `name` 字符串的数组，并将其记录到控制台。然而，也有一些无效的 `@ts-expect-error` 注释，这些注释不应该允许名称被添加或更改：

```ts twoslash
// @errors: 2578
function printNames(names: string[]) {
  for (const name of names) {
    console.log(name);
  }

  // @ts-expect-error
  names.push("John");

  // @ts-expect-error
  names[0] = "Billy";
}
```

你的任务是更新 `names` 参数的类型，使得该数组不能被修改。有两种方式可以解决这个问题。

<Exercise title="练习 2: 避免数组变异" filePath="/src/028-mutability/103-readonly-arrays.problem.ts"></Exercise>

#### 练习 3 · 不安全的元组

这里有一个名为`dangerousFunction`的函数，它接受一个数字数组作为参数。

```typescript
const dangerousFunction = (arrayOfNumbers: number[]) => {
  arrayOfNumbers.pop();
  arrayOfNumbers.pop();
};
```

此外，我们定义了一个变量 `myHouse`，它是一个表示 `Coordinate` 的元组：

```typescript
type Coordinate = [number, number];
const myHouse: Coordinate = [0, 0];
```

我们的元组 `myHouse` 包含两个元素，`dangerousFunction` 的结构是从给定的数组中取出两个元素。

鉴于 `pop` 从数组中删除最后一个元素，调用 `dangerousFunction` 以 `myHouse` 作为参数将删除其内容。

目前，TypeScript 并不会提示我们这一潜在问题，如 `@ts-expect-error` 下的错误行所示。

```ts twoslash
// @errors: 2578
type Coordinate = [number, number];
const myHouse: Coordinate = [0, 0];

const dangerousFunction = (arrayOfNumbers: number[]) => {
  arrayOfNumbers.pop();
  arrayOfNumbers.pop();
};

// ---cut---
dangerousFunction(
  // @ts-expect-error
  myHouse,
);
```

你的任务是调整 `Coordinate` 类型，使得 TypeScript 在尝试将 `myHouse` 传递给 `dangerousFunction` 时触发错误。

注意，你只应修改 `Coordinate`，并保持函数不变。

<Exercise title="练习 3: 不安全元组" filePath="/src/028-mutability/104.5-fixing-unsafe-tuples.problem.ts"></Exercise>

#### 解答 1 · 对象数组的类型推断

悬停在 `buttonsToChange` 变量上显示，它被推断为数组，其 `type` 属性为类型 `string` 的对象：

```typescript
// hovering over buttonsToChange shows:
const buttonsToChange: {
  type: string;
}[];
```

> 代码注释译文　悬停显示于 buttonsToChange：

这种推断发生在我们的数组是可变的。我们或许可以将数组中第一个元素的类型改为不同的类型：

```typescript
buttonsToChange[0].type = "something strange";
```

这个较宽的类型与 `ButtonAttributes` 类型不兼容，`type` 属性是 `"button"`，`"submit"`，或 `"reset"` 的其中之一。

这里的修复方法是指定 `buttonsToChange` 是一个 `ButtonAttributes` 类型的数组。

```typescript
type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const modifyButton = (attributes: ButtonAttributes[]) => {};

const buttonsToChange: ButtonAttributes[] = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
];

modifyButtons(buttonsToChange); // No error
```

> 代码注释译文　无错误

或者，我们可以直接将数组传递给 `modifyButtons` 函数：

```typescript
modifyButtons([
  {
    type: "button",
  },
  {
    type: "submit",
  },
]); // No error
```

> 代码注释译文　无错误

通过这样做，TypeScript 将更窄地推断 `type` 属性，错误将消失。

#### 解答 2 · 避免修改数组

这里有几种解决这个问题的方法。

##### 方法 1 · 添加 `readonly` 关键字

第一个方法解决方案是在 `string[]` 数组之前添加 `readonly` 关键字。  它适用于整个 `string[]` 数组，将其转换为只读的数组：

```typescript
function printNames(names: readonly string[]) {
  ...
}
```

With this setup, TypeScript 不会允许你使用 `.push()` 方法或进行任何其他对数组的修改。

##### 方法 2 · 使用 `ReadonlyArray` 工具类型

或者，你可以使用 `ReadonlyArray` 类型帮助：

```typescript
function printNames(names: ReadonlyArray<string>) {
  ...
}
```

无论你使用哪种方法，TypeScript 在 `names` 参数上悬停时仍然会显示 `readonly string[]`：

```typescript
// hovering over `names` shows:
(parameter) names: readonly string[]
```

> 代码注释译文　悬停显示于 `names`：

两者在防止数组被修改方面效果相当。

#### 解答 3 · 不安全的元组

防止意外地修改 `Coordinate` 元组的最佳方式是将其设为 `readonly` 元组：

```typescript
type Coordinate = readonly [number, number];
```

现在，当我们尝试将 `myHouse` 传入 `dangerousFunction` 时，会引发一个 TypeScript 错误：

```ts twoslash
// @errors: 2345
type Coordinate = readonly [number, number];
const myHouse: Coordinate = [0, 0];

// ---cut---
const dangerousFunction = (arrayOfNumbers: number[]) => {
  arrayOfNumbers.pop();
  arrayOfNumbers.pop();
};

dangerousFunction(myHouse);
```

我们得到一个错误，因为函数的签名期望一个可修改的数字数组，但 `myHouse` 是一个只读元组。TypeScript 正在我们面前防止不必要的更改。

这是一种良好的实践，尽可能多地使用 `readonly` 元组来避免像本练习中出现的问题。

## 用 as const 实现深层只读

我们此前已经看到，JavaScript 中的对象和数组是可变的。这导致 TypeScript 其属性被广泛地推断。

我们可以通过给属性添加类型标注来解决这个问题。但依然无法推断出属性的字面类型。

```typescript
const albumAttributes: AlbumAttributes = {
  status: "on-sale",
};

// hovering over albumAttributes shows:
const albumAttributes: {
  status: "new-release" | "on-sale" | "staff-pick";
};
```

> 代码注释译文　悬停显示于 albumAttributes：

而不是 `albumAttributes.status` 被推断为 `"on-sale"`，它被推断为 `"new-release" | "on-sale" | "staff-pick"`。

一种我们或许可以令 TypeScript 正确推断的方式，是将整个对象及其所有属性标记为不可变。这样，TypeScript 就会知道对象及其属性不能被修改，因此可以自由地推断属性的字面类型。

这是 `as const` 施加的用途。我们可以用它来标记一个对象及其所有属性为常量，意味着一旦创建后它们就不能被更改。

```typescript
const albumAttributes = {
  status: "on-sale",
} as const;

// hovering over albumAttributes shows:
const albumAttributes: {
  readonly status: "on-sale";
};
```

> 代码注释译文　悬停显示于 albumAttributes：

`as const` 施加的整个对象都变为不可变的，包括其所有属性。这意味着 `albumAttributes.status` 现在被推断为定值类型 `"on-sale"`。

尝试修改 `status` 属性将导致错误：

```ts twoslash
// @errors: 2540
const albumAttributes = {
  status: "on-sale",
} as const;

// ---cut---
albumAttributes.status = "new-release";
```

这使得 `as const` 适合用于大型配置对象，这些对象你不预期会更改。

就像 `readonly` 模式一样，`as const` 只在类型级别起作用。在运行时，对象及其属性仍然是可变的。

### `as const` 与变量标注

你可能会想知道，如果我们把 `as const` 和变量注解结合起来会发生什么。它会怎样被推断出来？

```typescript
const albumAttributes: AlbumAttributes = {
  status: "on-sale",
} as const;
```

你可以将这段代码看作是两种力量之间的竞争：`as const` 对值的断言，以及对变量的类型标注。

当有这样的竞赛时，变量注解会胜利。变量_owns_值，忘记之前明确的值。

这意味，令人奇怪的是，`status`属性被推断为可变：

```typescript
albumAttributes.status = "new-release"; // No error
```

> 代码注释译文　无错误

使用 `as const` 的断言被变量注解覆盖了。不爽。

我们将在这章关于类型标注和断言时，进一步探讨变量与值之间的交互。

### 比较 `as const` 和 `Object.freeze`

在 JavaScript 中，`Object.freeze`方法是一种在运行时创建不可变对象的方式。`Object.freeze`和`as const`之间有一些显著的不同。

对于这个例子，我们将创建一个名为 `shelfLocations` 的对象，该对象使用 `Object.freeze`：

```typescript
const shelfLocations = Object.freeze({
  entrance: {
    status: "on-sale",
  },
  frontCounter: {
    status: "staff-pick",
  },
  endCap: {
    status: "new-release",
  },
});
```

悬停高于 `shelfLocations` 显示对象已对其应用 `Readonly` 修改符：

```typescript
// hovering over shelfLocations shows:
const shelfLocations: Readonly<{
  entrance: {
    status: string;
  };
  frontCounter: {
    status: string;
  };
  endCap: {
    status: string;
  };
}>;
```

> 代码注释译文　悬停显示于 shelfLocations：

请记住，`Readonly`修饰符只在对象的_第一级_起作用。如果尝试修改`frontCounter`属性，TypeScript 会抛出错误：

```ts twoslash
// @errors: 2540
const shelfLocations = Object.freeze({
  entrance: {
    status: "on-sale",
  },
  frontCounter: {
    status: "staff-pick",
  },
  endCap: {
    status: "new-release",
  },
});

// ---cut---
shelfLocations.frontCounter = {
  status: "new-release",
};
```

然而，我们能够修改特定位置的嵌套 `status` 属性：

```typescript
shelfLocations.entrance.status = "new-release";
```

这与 JavaScript 中`Object.freeze`的行为一致。它只在第一层使对象及其属性不可变。它并不使整个对象深度不可变。

使用 `as const` 使整个对象都变为不可变，包括所有嵌套的属性：

```ts twoslash
const shelfLocations = {
  entrance: {
    status: "on-sale",
  },
  frontCounter: {
    status: "staff-pick",
  },
  endCap: {
    status: "new-release",
  },
} as const;

console.log(shelfLocations);
//          ^?
```

当然，这只是一个类型层面的注解。`Object.freeze` 提供了运行时的不可变性，而 `as const` 提供了类型层面的不可变性。我实际上更倾向于后者——在运行时做更少的工作总是好事。

虽然 `as const` 和 `Object.freeze` 都能强制不可变性，但 `as const` 更为方便和高效。除非你特地需要对象的顶层在运行时被冻结，否则应使用 `as const`。

### 练习

#### 练习 1 · 从函数返回元组

在本练习中，我们处理一个名为 `fetchData` 的异步函数，该函数从 URL 获取数据并返回结果。

无论函数成功还是失败，它都会返回一个元组。元组的第一个成员如果fetch操作失败，会包含错误信息，第二个成员如果操作成功，则包含获取的数据。

这里是如何当前实现函数的：

```typescript
const fetchData = async () => {
  const result = await fetch("/");

  if (!result.ok) {
    return [new Error("Could not fetch data.")];
  }

  const data = await result.json();

  return [undefined, data];
};
```

这里是一个使用 `fetchData` 的异步 `example` 函数，包括几个测试用例：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

const fetchData = async () => {
  const result = await fetch("/");

  if (!result.ok) {
    return [new Error("Could not fetch data.")];
  }

  const data = await result.json();

  return [undefined, data];
};
// ---cut---
const example = async () => {
  const [error, data] = await fetchData();

  type Tests = [
    Expect<Equal<typeof error, Error | undefined>>,
    Expect<Equal<typeof data, any>>,
  ];
};
```

当前，元组的两个成员都被推断为 `any`，这并不理想。

```typescript
const [error, data] = await fetchData();

// hovering over error and data shows:
const error: any;
const data: any;
```

> 代码注释译文　悬停超过错误和数据显示：

你的任务是修改 `fetchData` 函数的实现，使得 TypeScript 能够推断出其返回类型为一个 Promise，且该 Promise 的类型为元组。

根据是否成功执行 fetch 操作，元组应包含错误信息，或者一个 `undefined` 和获取到的数据。

提示：解决这一挑战有两种可能的办法。一种方法是为函数定义一个明确的返回类型。或者，你可以尝试在函数内为 `return` 值添加或更改类型标注。

<Exercise title="练习 1: 从函数返回元组" filePath="/src/028-mutability/106-as-const-to-make-functions-infer-a-tuple.problem.ts"></Exercise>

#### 练习 2 · 推断数组中的字面量值

让我们重新回顾之前的练习，并进一步完善我们的解决方案。

接受一个包含具有 `type` 属性的对象数组的 `modifyButtons` 函数：

```ts twoslash
// @errors: 2345
type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const modifyButtons = (attributes: ButtonAttributes[]) => {};

const buttonsToChange = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
];

modifyButtons(buttonsToChange);
```

之前，错误通过将 `buttonsToChange` 指定为 `ButtonAttributes` 类数组来解决：

```typescript
const buttonsToChange: ButtonAttributes[] = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
];
```

这次，你的任务是通过找到不同的解决方案来解决错误。具体来说，你应该修改 `buttonsToChange` 数组，使得 TypeScript 推断 `type` 属性的字面量类型。

你不应修改 `ButtonAttributes` 类型定义或 `modifyButtons` 函数。

<Exercise title="练习 2: 在数组中推断字面量值" filePath="/src/028-mutability/107-as-const-can-make-strings-infer-as-their-literals-in-objects.explainer.ts"></Exercise>

#### 解答 1 · 从函数返回元组

如前所述，这个问题有两种不同的解决方案。

##### 方法 1 · 定义返回类型

首先，定义 `fetchData` 函数的返回类型。

在 `Promise` 类型中，定义了一个元组，第一个成员是 `Error` 或 `undefined`，第二个成员是可选的 `any`：

```typescript
const fetchData = async (): Promise<[Error | undefined, any?]> => {
  ...
```

这种技术工作完美无缺。

##### 方法 2 · 使用 `as const`

而不是指定返回类型，第二种解决方案是在返回值上使用 `as const`：

```typescript
import { Equal, Expect } from "@total-typescript/helpers";

const fetchData = async () => {
  const result = await fetch("/");

  if (!result.ok) {
    return [new Error("Could not fetch data.")] as const; // added as const here
  }

  const data = await result.json();

  return [undefined, data] as const; // added as const here
};
```

> 代码注释译文　此处添加为 const

有了这些变化，当我们检查 `example` 函数中的 `fetchData` 的返回类型时，可以看到 `error` 被推断为 `Error | undefined`，`data` 是 `any`：

```typescript
const example = async () => {
  const [error, data] = await fetchData();

  // ...
};

// hovering over error shows:
const error: Error | undefined;

// hovering over data shows:
const data: any;
```

> 代码注释译文　悬停显示错误： ｜ 悬停显示数据：

在这种情况之下，没有 `as const` 时，TypeScript 正在做两件错事。首先，它将每个返回的数组都推断为 _数组_，而不是元组。这是 TypeScript 的默认行为：

```typescript
const data = await result.json();

const result = [undefined, data];

// hovering over result shows:
const result: any[];
```

> 代码注释译文　悬停显示结果：

我们还可以看到，当 `undefined` 被放置在与 `any` 的数组时，TypeScript 推断数组为 `any[]`。  这是 TypeScript 的第二个错误 - 崩溃我们的 `undefined` 值，所以它就消失了。

然而，通过使用 `as const`，TypeScript 正确推断返回值为元组(`Promise<[string | undefined, any]>`)。  这是一个伟大的例子，说明 `as const` 如何帮助 TypeScript 给我们最好的类型推断。

#### 解答 2 · 推断数组中的字面量值

让我们来看一些不同的解决这个挑战的选项。

##### 方法 1 · 标注整个数组

使用 `as const` 施加的断言可以解决这个问题。通过将整个数组注释为 `as const`，TypeScript 将推断 `type` 属性的字面量类型：

```typescript
const buttonsToChange = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
] as const;
```

hovering over `buttonsToChange` 显示 TypeScript 将 `type` 属性认定为 常量类型，`modifyButtons` 在 `buttonsToChange` 被传递到它时 将不再报错：

```typescript
// hovering over buttonsToChange shows:
const buttonsToChange: readonly [
  {
    readonly type: "button";
  },
  {
    readonly type: "submit";
  },
];
```

> 代码注释译文　悬停显示于 buttonsToChange：

##### 方法 2 · 标注数组成员

另一种解决方法是给数组中的每个成员添加 `as const` 的类型标注：

```typescript
const buttonsToChange = [
  {
    type: "button",
  } as const,
  {
    type: "submit",
  } as const,
];
```

hovering over `buttonsToChange` 显示出一些有趣的事情。每个对象现在都被推断为 `readonly`，但数组本身不是：

```typescript
// hovering over buttonsToChange shows:
const buttonsToChange: (
  | {
      readonly type: "button";
    }
  | {
      readonly type: "submit";
    }
)[];
```

> 代码注释译文　悬停显示于 buttonsToChange：

`buttonsToChange` 数组现在不再被推断为固定长度的元组，因此我们可以向其中添加新的对象：

```typescript
buttonsToChange.push({
  type: "button",
});
```

这种行为源于将数组中的每个成员都标记为 `as const`，而不是整个数组。

然而，这一推论足够满足 `modifyButtons`，因为它匹配 `ButtonAttributes` 类型。

##### 方法 3 · 对字符串使用 `as const`

最后我们将看一种使用 `as const` 在字符串字面量上推断字面量类型的解决方案：

```typescript
const buttonsToChange = [
  {
    type: "button" as const,
  },
  {
    type: "submit" as const,
  },
];
```

现在当我们悬停在 `buttonsToChange` 上时，失去了 `readonly` 标志，因为 `as const` 只是针对对象中字符串的内容，而不是对象本身：

```typescript
// hovering over buttonsToChange shows:
const buttonsToChange: (
  | {
      type: "button";
    }
  | {
      type: "submit";
    }
)[];
```

> 代码注释译文　悬停显示于 buttonsToChange：

但再次强调，这仍然足够强类型以满足 `modifyButtons` 的要求。

当像这样使用 `as const` 时，会向 TypeScript 发出一个提示，告诉它在它不会 otherwise 推断出的类型上进行类型推断。这在你想要允许修改的同时，仍想推断出一个枚举值时可能很有用。
