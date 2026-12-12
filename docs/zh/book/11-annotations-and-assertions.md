# 第 11 章　类型标注和类型断言

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](10-deriving-types.md) · [下一章](12-the-weird-parts.md) · [英文原文](../../original/book/11-annotations-and-assertions.md) · [译文目录](../README.md)

到目前为止，本书用到的类型标注都比较简单。我们已经接触过变量标注，它能告诉 TypeScript 一个变量应该具有什么类型。

```typescript
let name: string;

name = "Waqas";
```

我们也见过如何定义函数参数和返回类型：

```typescript
function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

这些注解是告诉 TypeScript 某些东西应该是什么类型的指令。如果我们从 `greet` 函数返回一个 `number`，TypeScript 会报错。我们已经告诉 TypeScript 我们返回的是 `string`，所以它期望一个 `string`。

但有时候我们并不想遵循这种模式。有时，我们希望 TypeScript 自己去推断。

有时候，我们想让 TypeScript 误以为某些类型。

在本章，我们将探讨更多通过注解和断言与 TypeScript 编译器进行通信的方法。

## 标注变量和标注值

TypeScript 中，注解变量和值之间存在差异。它们的冲突方式可能令人困惑。

### 显式标注时以变量类型为准

让我们再来看一下我们在这本书中一直看到的变量注解。

在这一示例中，我们声明了一个变量 `config`，并将其注解为一个 `Record`，其中字符串键对应 `Color` 值：

```typescript
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

const config: Record<string, Color> = {
  foreground: { r: 255, g: 255, b: 255 },
  background: { r: 0, g: 0, b: 0 },
  border: "transparent",
};
```

这里，我们是在给一个变量添加类型标注。我们说 `config` 是一个 `Record`，其中键是字符串，值是 `Color`。这很有用，因为如果指定的 `Color` 与类型不匹配，TypeScript 会显示错误：

```ts twoslash
// @errors: 2353
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

// ---cut---
const config: Record<string, Color> = {
  border: { incorrect: 0, g: 0, b: 0 },
};
```

但这种方法存在一个问题。如果我们尝试访问任何其中一个键，TypeScript 会感到困惑：

```ts twoslash
// @errors: 2339
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

const config: Record<string, Color> = {};

// ---cut---
config.foreground.r;
```

首先，它不知道在对象上定义了前景。  其次，它不知道前景是 `Color` 类型的 `string` 版本还是对象版本。

这因为我们在类型上告诉 TypeScript `config` 是一个包含任意数量字符串键的 `Record`。我们注解了变量，但实际的值却被丢弃了。这是一个重要的点——当你注解一个变量时，TypeScript 会：

1. 确保传递给变量的值符合注解。
2. 忘记值的类型。

这有一些好处 - 我们可以向 `config` 添加新的键，TypeScript 也不会抱怨：

```typescript
config.primary = "red";
```

但这一点我们并不想要 - 这是一个不应该被更改的配置对象。

### 省略标注时以值推断类型

一种解决方法是删除该变量注解。

```typescript
const config = {
  foreground: { r: 255, g: 255, b: 255 },
  background: { r: 0, g: 0, b: 0 },
  border: "transparent",
};
```

因为没有变量注解，`config` 被推断为提供值的类型。

但现在我们失去了检查 `Color` 类型是否正确的能力。我们可以给 `foreground` 键添加一个 `number`，TypeScript 会自动忽略这个错误：

```typescript
const config = {
  foreground: 123,
};
```

看起来我们陷入了僵局。我们都想推断出值的类型，同时也想将其限制为某种特定的形状。

### 用 `satisfies` 标注值

`satisfies` 操作符是告诉 TypeScript 一个值必须满足某些条件的方式，但仍然允许 TypeScript 推断类型。

让我们用它来确保我们的 `config` 对象有正确的形状：

```typescript
const config = {
  foreground: { r: 255, g: 255, b: 255 },
  background: { r: 0, g: 0, b: 0 },
  border: "transparent",
} satisfies Record<string, Color>;
```

现在，我们得到了两全其美的效果。这意味着我们可以轻松访问这些键：

```typescript
config.foreground.r;

config.border.toUpperCase();
```

但我们也告诉 TypeScript，`config` 必须是带有字符串键和 `Color` 值的 `Record`.  如果我们尝试添加一个不匹配此形状的密钥，TypeScript 将会显示一个错误：

```ts twoslash
// @errors: 2322
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

// ---cut---
const config = {
  primary: 123,
} satisfies Record<string, Color>;
```

当然，我们现在失去了在 `config` 中添加新键的能力，因为 TypeScript 会发出警告。

```ts twoslash
// @errors: 2339
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

const config = {} satisfies Record<string, Color>;
// ---cut---
config.somethingNew = "red";
```

因为 TypeScript 现在将 `config` 推测为一个仅包含固定键的普通对象。

复述曰：

- 当你使用一个变量注解时，变量的类型会生效。
- 当你不使用变量注解时，值的类型会占上风。
- 当你使用 `satisfies` 时，你可以告诉 TypeScript 一个值必须满足某些条件，但仍然允许 TypeScript 推理类型。

#### 用 `satisfies` 收窄值的类型

一个关于`satisfies`的常见误解是，它不会影响值的类型。这并不完全正确——在某些情况下，`satisfies`有助于将值窄定为特定类型。

让我们来看这个例子：

```tsx
const album = {
  format: "Vinyl",
};
```

这里有一个 `album` 对象，包含一个 `format` 的键。根据我们之前学过的可变性章节，TypeScript 会将 `album.format` 推测为 `string`。我们希望确保 `format` 是三个值之一：`CD`、`Vinyl` 或 `Digital`。

我们可以给它一个变量注解：

```tsx
type Album = {
  format: "CD" | "Vinyl" | "Digital";
};

const album: Album = {
  format: "Vinyl",
};
```

但如今，`album.format` 是 `"CD" | "Vinyl" | "Digital"`。如果想传递给只接受 `"Vinyl"` 的函数，这可能会成为一个问题。

相反，我们可以使用 `satisfies`：

```typescript
const album = {
  format: "Vinyl",
} satisfies Album;
```

现在，`album.format` 被推断为 `"Vinyl"`，因为我们告诉 TypeScript `album` 满足 `Album` 类型。因此，`satisfies` 是将 `album.format` 的值收窄为特定类型。

## 通过断言指定值的类型

有时候，TypeScript 推理类型的方式并不符合我们的预期。在 TypeScript 中，我们可以使用断言来强制值被推论为特定类型。

### `as` 断言

`as` 施加的断言是一种告诉 TypeScript 你对一个值了解更多的方法。这是一种告诉 TypeScript 以不同类型来处理一个值的方法。

让我们来看一个例子。

想象你正在构建一个具有URL查询字符串中一些信息的网页。

你明白用户无法访问此页面而不传递 `?id=some-id` 到 URL。

```ts twoslash
const searchParams = new URLSearchParams(window.location.search);

const id = searchParams.get("id");
//    ^?
```

但 TypeScript 不知道 `id` 总是字符串。它认为 `id` 可能是字符串或 `null`。

所以，我们强制它。我们可以使用 `as` 来告诉 TypeScript，我们知道 `searchParams.get("id")` 总是字符串：

```ts twoslash
const searchParams = new URLSearchParams(window.location.search);
// ---cut---
const id = searchParams.get("id") as string;
//    ^?
```

现在 TypeScript 知道 `id` 一定是一个字符串，我们可以将其当作字符串使用。

这 `as` 有点不安全！如果 `id` 某种原因没有被包含在 URL 中，它在运行时会是 `null`，但在编译时却会被识别为 `string`。这意味着如果我们对 `id` 调用 `.toUpperCase()`，就会导致程序崩溃。

但在这类情况下，当我们真正知道 TypeScript 关于我们代码行为的更多信息时，这很有用。

#### 另一种语法

作为`as`的替代方式，你可以将值前缀加上用方括号括起来的类型：

```typescript
const id = <string>searchParams.get("id");
```

这比`as`更不常见，但行为完全相同。`as`更常见，所以更推荐使用。

#### `as` 的局限

`as` 有一些使用上的限制。它不能用来将不相关的类型进行转换。

考虑这个例子，其中 `as` 用于断言一个字符串应该被当作数字处理：

```ts twoslash
// @errors: 2352
const albumSales = "Heroes" as number;
```

TypeScript 实现了这一点，尽管我们使用了 `as`，但我们或许犯了错误。错误信息告诉我们字符串和数字没有共同的属性，但如果真的要继续，我们可以再次使用 `as` 声明，首先将字符串声明为 `unknown`，然后再声明为 `number`：

```tsx
const albumSales = "Heroes" as unknown as number; // no error
```

> 代码注释译文　无错误

使用 `as` 来断言为 `unknown as number`，红色的波浪线会消失，但那并不意味着操作是安全的。毕竟，没有方式将 `"Heroes"` 转换为一个有意义的数字。

同一行为也适用于其他类型。

在这一示例中，`Album` 接口和 `SalesData` 接口没有共享任何共同的属性：

```ts twoslash
// @errors: 2352
interface Album {
  title: string;
  artist: string;
  releaseYear: number;
}

interface SalesData {
  sales: number;
  certification: string;
}

const paulsBoutique: Album = {
  title: "Paul's Boutique",
  artist: "Beastie Boys",
  releaseYear: 1989,
};

const paulsBoutiqueSales = paulsBoutique as SalesData;
```

再次，TypeScript 展示了关于缺乏共同属性的警告。

所以，`as` 拥有一些内置的保护措施。但通过使用 `as unknown as X`，你可以轻松地绕过它们。因为 `as` 在运行时不会做任何事情，所以这是一种方便的方式，告诉 TypeScript 一个值的类型。

### 非空断言

另一个我们能使用的断言是非空断言，这通过使用 `!` 运算符来指定。这提供了一种快速方式，告诉 TypeScript 一个值不是 `null` 或 `undefined`。

回到我们之前提到的 `searchParams` 示例，我们可以使用非空断言来告诉 TypeScript `id` 永远不会是 `null`：

```typescript
const searchParams = new URLSearchParams(window.location.search);

const id = searchParams.get("id")!;
```

这迫使 TypeScript 将 `id` 视为字符串，尽管在运行时它可能为 `null`。这相当于使用 `as string`，但更加方便。

你也可以在访问可能或可能未定义的属性时使用它：

```typescript
type User = {
  name: string;
  profile?: {
    bio: string;
  };
};

const logUserBio = (user: User) => {
  console.log(user.profile!.bio);
};
```

或者，当调用一个可能未定义的函数时：

```typescript
type Logger = {
  log?: (message: string) => void;
};

const main = (logger: Logger) => {
  logger.log!("Hello, world!");
};
```

这些类型在运行时都会失败，如果值未定义。但 TypeScript 却向我们保证这一点，这是一件方便的谎言。

非空断言，像其他断言一样，是一个危险的工具。它尤其令人讨厌，因为只有一字符长，比`as`更容易被遗漏。

为好玩，我喜欢至少使用三个或四个连续的，以确保开发人员知道他们所做的事情是危险的：

```typescript
// Yes, this syntax is legal
const id = searchParams.get("id")!!!!;
```

> 代码注释译文　是的，这个语法是合法的

## 抑制错误的指令

断言不是 TypeScript 唯一用来撒谎的方式。可以使用几种注释指令来抑制错误。

### `@ts-expect-error`

本书练习题中，我们看到过几个`@ts-expect-error`的例子。这个指令让我们能够告诉 TypeScript，期望在接下来的一行代码中发生错误。

在这一示例中，我们通过将字符串传递给期望数值类型的函数，创建了一个错误。

```typescript
function addOne(num: number) {
  return num + 1;
}

// @ts-expect-error
const result = addOne("one");
```

但错误在编辑器中没有显示，因为我们告诉 TypeScript 预期它。

然而，如果我们将一个数字传入函数，错误就会显现：

```ts twoslash
// @errors: 2578
function addOne(num: number) {
  return num + 1;
}

// ---cut---
// @ts-expect-error
const result = addOne(1);
```

所以，TypeScript 预期每个 `@ts-expect-error` 指令都要被使用 - 要跟随一个错误。

令人沮丧的是，`@ts-expect-error` 只能确保会发生一个错误，而无法期望具体的错误类型。

### `@ts-ignore`

注释 `@ts-ignore` 的行为与 `@ts-expect-error` 有所不同。它不会期望出现错误，而是忽略任何发生的错误。

回到我们的 `addOne` 示例，我们可以使用 `@ts-ignore` 来忽略将字符串传递给函数时发生的错误：

```typescript
// @ts-ignore
const result = addOne("one");
```

但如果我们之后修复了这个错误，`@ts-ignore` 也不会告诉我们它被忽略：

```typescript
// @ts-ignore
const result = addOne(1); // No errors here!
```

> 代码注释译文　这里没有错误！

一般来说，`@ts-expect-error` 比 `@ts-ignore` 更有用，因为它告诉你你已经修复了错误。这意味着你可以得到一个警告来删除该指令。

### `@ts-nocheck`

最后，`@ts-nocheck` 直接指令将完全移除文件的类型检查。

要使用它，要在文件顶部添加该指令：

```tsx
// @ts-nocheck
```

关闭所有检查，TypeScript 将不会显示任何错误，但它也無法保護你從運行時的問題中受到保護。

一般来说，你不应该使用 `@ts-nocheck`。我曾因在大型文件中没有注意到 `@ts-nocheck` 在最前面而失去了好几个小时的光阴。

### 抑制报错与 `as any`

TypeScript 开发者工具箱中有一个工具 _also_ 会抑制错误，但不是注释指令 - `as any`。

`as any` 是一个极其强大的工具，因为它将 TypeScript 的一个谎言（`as`）与禁用所有类型检查的类型（`any`）结合在一起。

这表示你可以用它来抑制几乎任何错误。我们上面的例子？没问题：

```typescript
const result = addOne({} as any);
```

`as any` 将空对象转换为 `any`，这禁用了所有类型检查。这意味着 `addOne` 将会愉快地接受它。

#### `as any` 与抑制报错指令

当存在多种抑制错误的方式时，我更倾向于使用 `as any`。错误抑制指令范围过广，会针对整行代码进行抑制。这可能导致意外地抑制了你本意不抑制的错误。

```typescript
// @ts-ignore
const result = addone("one");
```

这里我们调用 `addone` 而不是 `addOne`。错误抑制指令将抑制该行的错误，同时也会抑制该行发生的任何其他错误。

使用 `as any` 而不是更精确：

```ts twoslash
// @errors: 2552
const addOne = (num: number) => num + 1;
// ---cut---
const result = addone("one" as any);
```

现在，你只会抑制你本意要抑制的错误。

## 何时抑制报错

我们查看的每一个错误抑制工具，本质上都是告诉 TypeScript "保持安静"。TypeScript 并不尝试限制你每次遇到错误时都使用 `@ts-ignore` 或 `as any` 来抑制它。

采用这种做法会限制 TypeScript 的实用性。你的代码会编译，但你很可能会遇到很多运行时错误。

但有时抑制错误是明智的。让我们探讨几种不同的场景。

### 当你掌握了编译器无法获知的信息

TypeScript 中最重要的事情就是，实际上你是在写 JavaScript。

这二者之间的不一致意味着类型有时可能出错。这可能意味着你对运行时的代码了解得比 TypeScript 更多。

这种情况会发生，当第三方库没有良好的类型定义，或者当你在处理一个 TypeScript 无法理解的复杂模式。

错误抑制指令存在于此，它们允许你修补在 TypeScript 与它生成的 JavaScript 之间有时出现的差异。

但这种对 TypeScript 的优越感可能会带来危险。因此，让我们将其与一种非常相似的感觉进行比较：

### 当编译器推断不出预期结果

一些模式更适合于被输入，而其他模式则更难被 TypeScript 理解，这会导致你抑制更多的错误。

一个简单的例子是构造一个对象。在 JavaScript 中，这两种模式之间没有实质上的区别：

```ts twoslash
// @errors: 2339
// Static
const obj = {
  a: 1,
  b: 2,
};

// Dynamic
const obj2 = {};

obj2.a = 1;
obj2.b = 2;
```

在第一种情况下，我们通过传递键值来构造一个对象。在第二种情况下，我们先构造一个空对象，之后再添加键值。第一种模式是静态的，第二种是动态的。

但 TypeScript 中，第一个模式更容易处理。TypeScript 可以推断 `obj` 的类型为 `{ a: number, b: number }`。但 `obj2` 的类型它无法推断——它只是一个空对象。实际上，当你尝试这样做时，会得到错误。

但如果你习惯用动态的方式构造对象，这可能会让人感到沮丧。你知道 `obj2` 会有 `a` 和 `b` 两个键，但 TypeScript 并不这样处理。

在这些情况下，有点 tempting（有点诱惑）去稍微违背规则，通过使用一个 `as` 来告诉 TypeScript 你了解自己在做什么：

```typescript
const obj2 = {} as { a: number; b: number };

obj2.a = 1;
obj2.b = 2;
```

这与前一种情况略有不同，此时你知道的比 TypeScript 更多。在这种情况下，你可以进行一个简单的运行时重构，使 TypeScript 满意，从而避免抑制错误。

你越熟悉 TypeScript，就越能发现这些模式。你就能发现 TypeScript 缺乏关键信息时，需要使用 `as` 的时候，以及你使用的模式是否让 TypeScript 充分发挥其作用。

如果觉得要抑制一个错误，看看是否可以将你的代码重构为 TypeScript 理解更好的模式。毕竟，与其与当前搏斗，不如顺其自然。

### 当你读不懂报错

让我们说，你已经 coding 了几个小时。一个未读的 Slack 消息通知在你眼前闪烁。功能几乎完成，只是需要添加一些类型。你有 20 分钟的会议。然后 TypeScript 显示了一个你无法理解的错误。

TypeScript 错误可以极其难读。它们可以很长、多层次，并且充满了你从未听过类型的参考。

这一刻，TypeScript 最令人沮丧。足够多的开发者因此彻底远离 TypeScript。

所以，你抑制这个错误。你添加一个 `@ts-ignore` 或者 `as any`，然后继续操作。

几周后，一个bug被报告了。你最终又回到代码库的相同区域。你追踪错误到你所抑制的精确行。

你通过抑制错误所节省的时间，最终会反过来让你后悔。你并没有节省时间，而是借用了它。

这就是你无法理解错误时的情况，我建议你坚持下去。TypeScript 正在尝试与你沟通。试着重构你的运行时代码。使用书中提到的 IDE 超能力章中所提到的所有工具来调查错误提及的类型。

将你投入修复 TypeScript 错误的时间，看作是投资自己。你不仅是在修复未来的潜在bug，也在提升自己的理解。

## 练习

### 练习 2 · 向 TypeScript 补充信息

这个 `handleFormData` 函数接受一个类型为 `SubmitEvent` 的参数 `e`，这是一个来自 DOM 类型的全局类型，当表单提交时被发出。

在函数中，我们使用 `e.preventDefault()`，该方法在 `SubmitEvent` 上可用，以阻止表单的默认提交行为。然后我们尝试创建一个新的 `FormData` 对象 `data`，使用 `e.target`：

```ts twoslash
// @lib: dom,es2023,dom.iterable
// @errors: 2345
const handleFormData = (e: SubmitEvent) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const value = Object.fromEntries(data.entries());
  return value;
};
```

在运行时，这段代码工作无误。然而，在类型层面，TypeScript 在 `e.target` 处显示错误。你的任务是向 TypeScript 提供额外信息，以解决该错误。

<Exercise title="练习 2: 提供额外信息给 TypeScript" filePath="/src/045-annotations-and-assertions/141-as-and-as-any.problem.ts"></Exercise>

### 练习 4 · 用断言解决问题

这里我们将重新回顾一次之前的练习，但以不同的方式来解决。

`findUsersByName` 函数接受一些 `searchParams` 作为第一个参数，其中 `name` 是可选的字符串属性。第二个参数是 `users`，它是一个包含 `id` 和 `name` 属性的对象数组：

```ts twoslash
// @errors: 2345
const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) => user.name.includes(searchParams.name));
  }

  return users;
};
```

如果 `searchParams.name` 被定义，我们希望通过这个 `name` 来过滤 `users` 数组。你的任务是调整代码，使错误消失。

之前我们通过将 `searchParams.name` 提取为一个 const 变量，并对其进行检查来解决这个问题。

然而，这次你需要用两种不同的方式来解决：一次使用 `as`，另一次使用非空断言。

注意，这比之前的解决方案稍微不安全，但仍然是一个值得学习的好技巧。

<Exercise title="练习 4: 解决断言问题" filePath="/src/045-annotations-and-assertions/143.5-non-null-assertions.problem.ts"></Exercise>

### 练习 6 · 确保配置有效

我们又回到了包含 `development`、`production` 和 `staging` 三个成员的 `configurations` 对象。每个成员都包含与该环境相关的特定设置：

```ts twoslash
// @errors: 2578
const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
    // @ts-expect-error
    notAllowed: true,
  },
};
```

我们还拥有一个 `Environment` 类型，以及一个通过测试用例，该测试用例检查 `Environment` 是否等于 `"development" | "production" | "staging"`：

```ts
type Environment = keyof typeof configurations;

type test = Expect<
  Equal<Environment, "development" | "production" | "staging">
>;
```

尽管测试用例通过了，但`configurations`对象中的`staging`存在错误。我们期望在`notAllowed: true`处出现错误，但`@ts-expect-error`指令无法生效，因为 TypeScript 未识别`notAllowed`不是允许的类型。

你的任务是确定一种合适的方式来标注我们的 `configurations` 对象，以便从它那里获得准确的 `Environment` 推断，同时对不允许的成员抛出错误。提示：考虑使用一个辅助类型，允许你指定数据形状。

<Exercise title="练习 6: 强制有效配置" filePath="/src/045-annotations-and-assertions/146.5-typeof-keyof-and-satisfies-keyword.problem.ts"></Exercise>

### 练习 7 · 变量标注、`as` 和 `satisfies`

在本练习中，我们将考察 TypeScript 中三种不同的类型设置：变量注解、`as` 和 `satisfies`。

第一个场景包括将 `const obj` 声明为一个空对象，然后将键 `a` 和 `b` 应用到它。使用 `as Record<string, number>`，我们期望 `obj` 或 `a` 的类型是数字：

```typescript
const obj = {} as Record<string, number>;
obj.a = 1;
obj.b = 2;

type test = Expect<Equal<typeof obj.a, number>>;
```

第二，我们有一个 `menuConfig` 对象，它被分配到一个以 `string` 为键的类型记录。  `menuConfig` 或有含有 `label` 和 `link` 属性的天体，或有含有 `label` 和 `children` 属性的天体，其中包含 `label` 和 `link` 的天体的数组：

```ts twoslash
// @errors: 2339
import { Equal, Expect } from "@total-typescript/helpers";

// ---cut---
const menuConfig: Record<
  string,
  | {
      label: string;
      link: string;
    }
  | {
      label: string;
      children: {
        label: string;
        link: string;
      }[];
    }
> = {
  home: {
    label: "Home",
    link: "/home",
  },
  services: {
    label: "Services",
    children: [
      {
        label: "Consulting",
        link: "/services/consulting",
      },
      {
        label: "Development",
        link: "/services/development",
      },
    ],
  },
};
type tests = [
  Expect<Equal<typeof menuConfig.home.label, string>>,
  Expect<
    Equal<
      typeof menuConfig.services.children,
      {
        label: string;
        link: string;
      }[]
    >
  >,
];
```

在第三种情况下，我们试图使用 `satisfies` 与 `document.getElementById('app')` 和 `HTMLElement`，但结果出现了错误：

```ts twoslash
// @errors: 1360 2344
import { Equal, Expect } from "@total-typescript/helpers";
// ---cut---
// Third Scenario
const element = document.getElementById("app") satisfies HTMLElement;

type test3 = Expect<Equal<typeof element, HTMLElement>>;
```

> 代码注释译文　第三个设想方案

你的任务是将这些注释重新排列，以解决上述问题。

到本练习结束时，你应该已经使用了 `as`、变量注解以及 `satisfies` 每次各一次。

<Exercise title="练习 7: 变量注解 vs. `as` vs. `satisfies`" filePath="/src/045-annotations-and-assertions/147-satisfies-vs-as-vs-variable-annotations.problem.ts"></Exercise>

### 练习 8 · 创建深层只读对象

这里有一个 `routes` 对象：

```ts twoslash
// @errors: 2578
const routes = {
  "/": {
    component: "Home",
  },
  "/about": {
    component: "About",
    // @ts-expect-error
    search: "?foo=bar",
  },
};

// @ts-expect-error
routes["/"].component = "About";
```

当在 `/about` 路由下添加一个 `search` 字段时，应该引发一个错误，但目前它并没有这么做。我们还期望一旦 `routes` 对象被创建，它就不能被修改。例如，将 `About` 赋值给 `Home component` 应该会引发错误，但 `@ts-expect-error` 指示没有问题。

测试中，我们期望访问 `routes` 对象的属性返回 `Home` 和 `About`，而不是将这些视为字面量，但这两个都目前失败了：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";
const routes = {
  "/": {
    component: "Home",
  },
  "/about": {
    component: "About",
    search: "?foo=bar",
  },
};

// ---cut---
type tests = [
  Expect<Equal<(typeof routes)["/"]["component"], "Home">>,
  Expect<Equal<(typeof routes)["/about"]["component"], "About">>,
];
```

你的任务是更新 `routes` 对象的类型，以解决所有错误。这将需要你使用 `satisfies` 以及另一个确保对象是深不可测只读的注解。

<Exercise title="练习 8: 创建一个深读-only 对象" filePath="/src/045-annotations-and-assertions/148-satisfies-with-as-const.problem.ts"></Exercise>

### 解答 2 · 向 TypeScript 补充信息

我们在这项挑战中遇到的错误是 `EventTarget | null` 类型与所需参数类型 `HTMLFormElement` 不兼容。这个问题的根源在于这些类型不匹配，且 `null` 是不允许的。

```ts twoslash
// @lib: dom,es2023,dom.iterable
// @errors: 2345
const handleFormData = (e: SubmitEvent) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const value = Object.fromEntries(data.entries());
  return value;
};
```

首先，必须确保 `e.target` 不为 null。

#### 使用 `as`

我们可以使用 `as` 关键字将 `e.target` 转换为特定类型。

然而，如果我们将它视为 `EventTarget`，错误仍将发生：

```ts twoslash
// @lib: dom,es2023,dom.iterable
// @errors: 2345
const handleFormData = (e: SubmitEvent) => {
  e.preventDefault();
  const data = new FormData(e.target as EventTarget);
  const value = Object.fromEntries(data.entries());
  return value;
};
```

由于我们知道代码在运行时有效，并且有测试覆盖它，我们可以强制 `e.target` 是 `HTMLFormElement` 类型：

```typescript
const data = new FormData(e.target as HTMLFormElement);
```

可选地，我们可以创建一个新的变量 `target`，并将赋值后的类型转换结果赋给它：

```typescript
const target = e.target as HTMLFormElement;
const data = new FormData(target);
```

无论如何，这一更改解决了错误，`target` 现在被推断为 `HTMLFormElement`，代码运行正常。

#### 使用 `as any`

更快的解决方案是将 `e.target` 变量使用 `as any` 来告诉 TypeScript 我们不关心该变量的类型：

```typescript
const data = new FormData(e.target as any);
```

使用 `as any` 可以更快地绕过错误信息，但也有其缺点。

例如，我们无法利用自动补全，也无法对来自 `HTMLFormElement` 类型的其他 `e.target` 属性进行类型检查。

面对这样的情况，最好使用最具体的 `as` 断言。  这可以传达你对 `e.target` 的清晰理解，不仅对 TypeScript，也对其他可能读取你的代码的开发者。

### 解答 4 · 用断言解决问题

在 `findUsersByName` 函数内部，TypeScript 因为一个奇怪的原因对 `searchParams.name` 进行了抱怨。

想象一下，如果 `searchParams.name` 是一个返回 `string` 或 `undefined` 的 getter：

```typescript
const searchParams = {
  get name() {
    return Math.random() > 0.5 ? "John" : undefined;
  },
};
```

现在，TypeScript 不能确定 `searchParams.name` 永远是 `string`.  所以它才在 `filter` 函数内部抱怨

这就是为什么我们以前能够解决这个问题，将 `searchParams.name` 提取到一个常数变量中，并对照这个进行核对—— 这保证这个名字将是字符串。

然而，这次我们将采用不同的方法来解决。

目前，`searchParams.name` 被类型为 `string | undefined`。我们想告诉 TypeScript 我们知道得比它多，知道在 `filter` 回调中 `searchParams.name` 一定不会是 `undefined`。

```ts twoslash
// @errors: 2345
const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) => user.name.includes(searchParams.name));
  }
  return users;
};
```

#### 添加 `as string`

一种解决方法是将 `searchParams.name` 添加 `as string`：

```ts twoslash
const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) =>
      user.name.includes(searchParams.name as string),
    );
  }
  return users;
};
```

这消除了 `undefined`，现在只是一个 `string`。

#### 添加非空断言

另一种解决方法是给 `searchParams.name` 添加一个非空断言，这通过在要访问的属性后添加 `!` 后缀操作符来实现：

```ts twoslash
const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) => user.name.includes(searchParams.name!));
  }
  return users;
};
```

`!` 运算符告诉 TypeScript 从变量中删除任何 `null` 或 `undefined` 的类型，留下我们仅有的 `string`。

这两种解决方案都将移除错误，使代码能够按预期运行。但 neither 能够保护我们免受在随机情况下返回 `string | undefined` 的 `get` 函数的侵害。

由于这是一类比较罕见的情况，我们甚至可以说 TypeScript 在这里有点过于保护了。所以，使用断言感觉是合适的选择。

### 解答 6 · 确保配置有效

第一步是确定我们的 `configurations` 对象的结构。

在这种情况下，它是一个 `Record`，其中键是 `string`，值是一个包含 `apiBaseUrl` 和 `timeout` 属性的对象。

```typescript
const configurations: Record<
  string,
  {
    apiBaseUrl: string;
    timeout: number
  }
> = {
  ...
```

这一更改使 `@ts-expect-error` 指令按预期工作，但现在我们遇到了一个与 `Environment` 类型未正确推断相关的错误：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

const configurations: Record<
  string,
  {
    apiBaseUrl: string;
    timeout: number;
  }
> = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
    // @ts-expect-error
    notAllowed: true,
  },
};

// ---cut---
type Environment = keyof typeof configurations;
//   ^?

type test = Expect<
  Equal<Environment, "development" | "production" | "staging">
>;
```

我们需要确保 `configurations` 仍然被推断为其类型，同时也要对传入的值进行类型检查。

这是使用 `satisfies` 关键字的完美应用。

而不是将 `configurations` 对象注释为 `Record`，我们将会使用 `satisfies` 关键字进行类型约束：

```typescript
const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
    // @ts-expect-error
    notAllowed: true,
  },
} satisfies Record<
  string,
  {
    apiBaseUrl: string;
    timeout: number;
  }
>;
```

这允许我们指定传递到配置对象中的值必须符合类型中定义的条件，同时让类型系统能够推断出开发、生产及预发布环境下的正确类型。

### 解答 7 · 变量标注、`as` 和 `satisfies`

让我们通过 `satisfies`、`as` 和变量注解的解决方案来探讨。

#### 何时使用 `satisfies`

对于使用 `Record` 的第一个场景，`satisfies` 关键字无法使用，因为无法向空对象添加动态成员。

```ts twoslash
// @errors: 2339
const obj = {} satisfies Record<string, number>;

obj.a = 1;
```

在第二种情景中，我们用 `menuConfig` 对象开始，我们首先对两个成员都不存在的 `menuConfig.home` 和 `menuConfig.services` 的错误。

这是我们需要使用 `satisfies` 来确保一个值被检查而不改变推断的线索：

```typescript
const menuConfig = {
  home: {
    label: "Home",
    link: "/home",
  },
  services: {
    label: "Services",
    children: [
      {
        label: "Consulting",
        link: "/services/consulting",
      },
      {
        label: "Development",
        link: "/services/development",
      },
    ],
  },
} satisfies Record<
  string,
  | {
      label: string;
      link: string;
    }
  | {
      label: string;
      children: {
        label: string;
        link: string;
      }[];
    }
>;
```

使用这个 `satisfies` 的用法，测试用例得以通过。

只是为了验证第三个场景，`satisfies` 无法与 `document.getElementById("app")` 一起使用，因为它被推断为 `HTMLElement | null`。

```ts twoslash
// @errors: 1360
const element = document.getElementById("app") satisfies HTMLElement;
```

#### 何时使用 `as`

如果尝试在第三个例子中使用变量注解，将得到与 `satisfies` 相同的错误。

```ts twoslash
// @errors: 2322
const element: HTMLElement = document.getElementById("app");
```

通过排除法，`as` 是这种情况下正确的选择：

```typescript
const element = document.getElementById("app") as HTMLElement;
```

通过这一更改，`element` 被推断为 `HTMLElement`。

#### 使用变量标注

这将我们引向第一个场景，其中使用变量注解是正确选择：

```typescript
const obj: Record<string, number> = {};
```

注意，此处可以使用 `as`，但这样做不够安全，可能会带来后续的麻烦，因为我们强制了一个值必须属于特定类型。变量注解只是将一个变量标记为特定类型，并检查传入的任何内容，这是更正确、更安全的做法。

一般来说，当你在 `as` 与变量注解之间有选择时，应选择变量注解。

#### 小结

本练习的关键在于掌握何时使用 `as`、`satisfies` 和变量注解的思维模型：

使用 `as` 时，告诉 TypeScript 你比它知道得更多。

使用 `satisfies` 时，可以确保一个值被检查，而不改变该值在推断中的类型。

其余时间，使用变量注解。

### 解答 8 · 创建深层只读对象

我们开始在 `routes` 内部使用了一个 `@ts-expect-error` 指令，但该指令没有按预期工作。

因为想要一个配置对象具有特定的形状，同时还能访问其中某些部分，这正是`satisfies`的完美用例。

在 `routes` 对象的末尾，加入一个 `satisfies`，该对象将是 `string` 的 `Record`，和一个具有 `component` 属性的对象是 `string`：

```tsx
const routes = {
  "/": {
    component: "Home",
  },
  "/about": {
    component: "About",
    // @ts-expect-error
    search: "?foo=bar",
  },
} satisfies Record<
  string,
  {
    component: string;
  }
>;
```

这一更改解决了 `routes` 对象内部的 `@ts-expect-error` 直接命令的问题，但仍然存在 `routes` 对象未读取只读的错误。

为了解决这个问题，我们需要将 `routes` 对象应用 `as const`。这将使 `routes` 变为只读，并添加必要的不可变性。

如果在 `satisfies` 后添加 `as const`，将得到以下错误：

```ts twoslash
// @errors: 1355
const routes = {
  // ...contents
} satisfies Record<
  string,
  {
    component: string;
  }
> as const;
```

换句话说，`as const` 只能应用于一个值，而不是类型。

使用 `as const` 的正确方式是放在 `satisfies` 前面。

```tsx
const routes = {
  // routes as before
} as const satisfies Record<
  string,
  {
    component: string;
  }
>;
```

> 代码注释译文　和以前一样的路线

现在我们的测试通过了。

这种将 `as const` 和 `satisfies` 结合使用的设置，当需要一个特定形状的配置对象同时确保不可变性时，是非常理想的。
