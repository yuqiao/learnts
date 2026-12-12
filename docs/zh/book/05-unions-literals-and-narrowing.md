# 第 5 章　联合类型、字面量与收窄

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](04-essential-types-and-annotations.md) · [下一章](06-objects.md) · [英文原文](../../original/book/05-unions-literals-and-narrowing.md) · [译文目录](../README.md)

如果一个值可能属于多种类型，TypeScript 能帮上什么忙？本章先介绍怎样用联合类型描述这些可能性，再看编译器如何根据运行时执行的检查收窄类型。

## 联合类型与字面量

### 联合类型

联合类型是 TypeScript 用来表示一个值可以是“这个类型或那个类型”的方式。

这种状况在 JavaScript 中时常出现。 想象一下你星期二的值是 `string`，但其余时间是 `null`：

```ts twoslash
const message = Date.now() % 2 === 0 ? "Hello Tuesdays!" : null;
//    ^?
```

如果在 `message` 上悬停，我们可以看到 TypeScript 将其类型推断为 `string | null`。

这是一个联合类型，意思是 `message` 可以是 `string` 也可以是 `null`。

#### 声明联合类型

我们可以声明自己的联合类型。

例如，你可能有一个 `id`，可以是 `string` 或 `number`：

```ts twoslash
const logId = (id: string | number) => {
  console.log(id);
};
```

这意味着 `logId` 可以接受 `string` 或 `number` 作为实参，但不能接受 `boolean`：

```ts twoslash
// @errors: 2345
const logId = (id: string | number) => {
  console.log(id);
};
// ---cut---
logId("abc");

logId(123);

logId(true);
```

要创建联合类型，`|` 运算符用于分隔类型。每个类型的成员称为联合类型的成员。

联合类型在创建自己的类型别名时也适用。例如，我们可以将我们之前的定义 refactor 成一个类型别名：

```typescript
type Id = number | string;

function logId(id: Id) {
  console.log(id);
}
```

联合类型可以包含多种不同的类型 - 并不一定要是基本类型，也不需要有任何关系。当它们变得特别大时，你可以使用这种语法（在联合类型的第一成员前使用 `|`）来提高可读性：

```typescript
type AllSortsOfStuff =
  | string
  | number
  | boolean
  | object
  | null
  | {
      name: string;
      age: number;
    };
```

联合类型可以用于多种不同的方式，它们是创建灵活类型定义的强大工具。

### 字面量类型

正如 TypeScript 允许我们从多个类型创建联合类型一样，它也允许我们创建表示特定原始值类型的类型，这些类型称为标注类型。

基本类型可以用来表示具有特定值的字符串、数字或布尔值。

```typescript
type YesOrNo = "yes" | "no";
type StatusCode = 200 | 404 | 500;
type TrueOrFalse = true | false;
```

在 `YesOrNo` 类型中，`|` 运算符用于创建字符串常量 `"yes"` 和 `"no"` 的联合类型。这意味着 `YesOrNo` 类型的值只能是这两个字符串之一。

这一特性就是我们见过的自动完成功能，例如在 `document.addEventListener` 这样的函数中。

```typescript
document.addEventListener(
  // DOMContentLoaded, mouseover, etc.
  "click",
  () => {},
);
```

`addEventListener` 的第一个参数是字符串字面量的联合类型，因此我们能得到不同事件类型的自动完成。

### 组合多个联合类型

当我们将两个联合类型进行合并时，它们会组合成一个大的联合类型。

例如，我们可以创建 `DigitalFormat` 和 `PhysicalFormat` 类型，这些类型包含一个联合类型：

```tsx
type DigitalFormat = "MP3" | "FLAC";

type PhysicalFormat = "LP" | "CD" | "Cassette";
```

那么，我们可以将 `AlbumFormat` 定义为 `DigitalFormat` 和 `PhysicalFormat` 的联合类型：

```tsx
type AlbumFormat = DigitalFormat | PhysicalFormat;
```

现在，我们可以使用 `DigitalFormat` 类型来处理数字格式的函数，使用 `AnalogFormat` 类型来处理模拟格式的函数。`AlbumFormat` 类型可用于处理所有情况的函数。

这样，我们可以确保每个函数只处理它应该处理的案例，TypeScript 如果我们尝试传递不正确的格式给函数，会抛出错误。

```ts twoslash
// @errors: 2345
type PhysicalFormat = "LP" | "CD" | "Cassette";
// ---cut---
const getAlbumFormats = (format: PhysicalFormat) => {
  // function body
};

getAlbumFormats("MP3");
```

> 代码注释译文　函数车体

### 练习

#### 练习 1 · `string` 或 `null`

这里有一个名为 `getUsername` 的函数，它接受一个 `username` 字符串作为输入。如果 `username` 不等于 `null`，则返回一个新的插值字符串。否则，返回 `"Guest"`。

```typescript
function getUsername(username: string) {
  if (username !== null) {
    return `User: ${username}`;
  } else {
    return "Guest";
  }
}
```

在第一次测试中，我们呼叫 `getUsername`，并在字符串中通过"爱丽丝"，它如预期的那样通过。  但是，在第二次测试中，我们有一个红色的条线下方 `null`  当它传到 `getUsername`：

```ts twoslash
// @errors: 2345
import { Equal, Expect } from "@total-typescript/helpers";

function getUsername(username: string) {
  if (username !== null) {
    return `User: ${username}`;
  } else {
    return "Guest";
  }
}

// ---cut---
const result = getUsername("Alice");

type test = Expect<Equal<typeof result, string>>;

const result2 = getUsername(null);

type test2 = Expect<Equal<typeof result2, string>>;
```

通常我们不会显式地调用 `getUsername` 函数传入 `null`，但在这种情况下，处理 `null` 值很重要。例如，我们可能从数据库中的用户记录中获取 `username`，而用户是否拥有名字取决于他们是如何注册的。

目前，`username` 参数仅接受 `string` 类型，`null` 的检查没有做任何事情。更新函数参数的类型，使错误得到解决，并让函数能够处理 `null`。

<Exercise title="Exercise 1: `string` or `null`" filePath="/src/018-unions-and-narrowing/053-introduction-to-unions.problem.ts"> </Exercise>

#### 练习 2 · 限定函数参数的取值

这里有一个名为 `move` 的函数，它接受一个类型为字符串的 `direction` 和一个类型为数字的 `distance`。

```tsx
function move(direction: string, distance: number) {
  // Move the specified distance in the given direction
}
```

> 代码注释译文　将指定距离移到指定方向

函数的实现并不重要，但理念是希望可以向上、向下、向左或向右移动。

这里调用 `move` 函数可能看起来像这样：

```typescript
move("up", 10);

move("left", 5);
```

为了测试这个函数，我们有一些 `@ts-expect-error` 直接量，告诉 TypeScript 我们期望以下行抛出错误。

然而，由于当前的 `move` 函数接受一个 `string` 类型的 `direction` 参数，我们可以传入任何字符串，即使它不是一个有效的方向。还有一个测试期望传入 `20` 作为距离不生效，但该值也被接受。

这导致 TypeScript 在`@ts-expect-error`指令下绘制红色的波浪线：

```ts twoslash
// @errors: 2578
function move(direction: string, distance: number) {
  // Move the specified distance in the given direction
}
// ---cut---
move(
  // @ts-expect-error - "up-right" is not a valid direction
  "up-right",
  10,
);

move(
  // @ts-expect-error - "down-left" is not a valid direction
  "down-left",
  20,
);
```

> 代码注释译文　将指定距离移到指定方向

你的任务是更新 `move` 函数，使其只接受 `"up"`、`"down"`、`"left"` 和 `"right"` 这四个字符串。这样，TypeScript 将会抛出错误，当尝试传递其他字符串时。

<Exercise title="练习 2: 限制函数参数" filePath="/src/018-unions-and-narrowing/054-literal-types.problem.ts"></Exercise>

#### 解答 1 · `string` 或 `null`

解决方案是将 `username` 参数更新为 `string` 和 `null` 的联合类型：

```typescript
function getUsername(username: string | null) {
  // function body
}
```

> 代码注释译文　函数车体

通过这一更改，`getUsername` 函数现在可以接受 `null` 作为 `username` 参数的有效值，错误将得到解决。

#### 解答 2 · 限定函数参数的取值

为限制 `direction` 能取的值，我们可以使用一个联合类型（在本例中为字符串）。

这里就是这样：

```typescript
function move(direction: "up" | "down" | "left" | "right", distance: number) {
  // Move the specified distance in the given direction
}
```

> 代码注释译文　将指定距离移到指定方向

通过这一更改，我们现在可以为可能的 `direction` 值进行自动完成。

为了更清楚一些，我们可以创建一个新的类型别名叫做 `Direction`，并相应地更新参数：

```typescript
type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction, distance: number) {
  // Move the specified distance in the given direction
}
```

> 代码注释译文　将指定距离移到指定方向

## 类型收窄

### 类型的宽与窄

一些类型是其他类型的更宽版本。例如，`string` 比字符串 `"small"` 更宽。这是因为 `string` 可以是任何字符串，而 `"small"` 只能是字符串 `"small"`。

在反向情况下，我们可以说 `"small"` 是 `string` 的更具体类型。`404` 是 `number` 的更具体类型，`true` 是 `boolean` 的更具体类型。

只有在有某种共同关系的类型中才如此。例如，`"small"` 并不是 `number` 的狭义版本——因为 `"small"` 本身不是数字。

在 TypeScript 中，类型更窄的版本总能替代更宽的版本。

例如，如果一个函数接受一个 `string`，我们可以传递 `"small"`:

```typescript
const logSize = (size: string) => {
  console.log(size.toUpperCase());
};

logSize("small");
```

但若一个函数接受 `"small"`，我们不能传递任何随机的 `string`：

```ts twoslash
// @errors: 2345
const recordOfSizes = {
  small: "small",
  large: "large",
};

const logSize = (size: "small" | "large") => {
  console.log(recordOfSizes[size]);
};

logSize("medium");
```

如果你熟悉集合理论中的"子类型"和"超级类型"的概念，这个想法就类似了。  `"small"` 是 `string` 的子类型(它比较具体)，`string` 是 `"small"` 的超级类型。

### 联合类型比它的成员更宽

联合类型比其成员的类型更宽。例如，`string | number` 比单独的 `string` 或 `number` 更宽。

这表示我们可以将一个 `string` 或 `number` 传递给接受 `string | number` 的函数：

```typescript
function logId(id: string | number) {
  console.log(id);
}

logId("abc");
logId(123);
```

然而，这在反向情况下不起作用。我们不能将 `string | number` 传递给只接受 `string` 的函数。

例如，如果我们将这个 `logId` 函数仅接受 `number` 类型，TypeScript 在尝试传递 `string | number` 时会抛出错误：

```ts twoslash
// @errors: 2345
function logId(id: number) {
  console.log(`The id is ${id}`);
}

type User = {
  id: string | number;
};

const user: User = {
  id: 123,
};

logId(user.id);
```

悬停在 `user.id` 上显示：

```
Argument of type 'string | number' is not assignable to parameter of type 'number'.
  Type 'string' is not assignable to type 'number'.
```

所以，要将一个联合类型看作比其成员类型更宽的类型。

### 什么是类型收窄？

TypeScript 中的类型泛化（Narrowing）让我们可以通过运行时的代码，将一个更宽的类型变为更窄的类型。

当我们要根据值的类型进行不同的处理时，这很有用。例如，我们可能想分别处理 `string` 和 `number`，或者分别处理 `"small"` 和 `"large"`。

### 用 `typeof` 收窄类型

一种缩小值类型的方法是使用 `typeof` 操作符，结合使用 `if` 语句。

考虑一个参数 `year` 中包含的函数 `getAlbumYear`，它可以是 `string`，也可以是 `number`. 如下是使用 `typeof` 运算符缩小 `year` 的类型：

```typescript
const getAlbumYear = (year: string | number) => {
  if (typeof year === "string") {
    console.log(`The album was released in ${year.toUppercase()}.`); // `year` is string
  } else if (typeof year === "number") {
    console.log(`The album was released in ${year.toFixed(0)}.`); // `year` is number
  }
};
```

看起来很直接，但背后有一些重要的事情需要认识到。

作用在类型收窄中非常重要。在第一个 `if` 块中，TypeScript 理解 `year` 是一个 `string`，因为我们使用了 `typeof` 操作符来检查它的类型。在 `else if` 块中，TypeScript 理解 `year` 是一个 `number`，因为我们使用了 `typeof` 操作符来检查它的类型。

这让我们可以在 `year` 是 `string` 时调用 `toUpperCase`，在 `year` 是 `number` 时调用 `toFixed`。

然而，除了条件块之外，`year` 的类型仍然是联合类型 `string | number`。这是因为收窄只在块的作用域内生效。

对于销售插图，如果在`year`联合类型中添加一个`boolean`，第一个`if`块仍然会得到`string`类型的值，但第二个`else`块则会得到`number | boolean`类型的值。

```typescript
const getAlbumYear = (year: string | number | boolean) => {
  if (typeof year === "string") {
    console.log(`The album was released in ${year}.`); // `year` is string
  } else if (typeof year === "number") {
    console.log(`The album was released in ${year}.`); // `year` is number | boolean
  }

  console.log(year); // `year` is string | number | boolean
};
```

这是 TypeScript 如何读取你的运行时代码并用来收窄一个值类型的强大示例。

### 其他收窄方式

`typeof` 运算符只是类型收窄的一种方式。

TypeScript 可以使用其他条件运算符如 `&&` 和 `||`，并在转换为布尔值时考虑其真值性。也可以使用 `instanceof` 和 `in` 等运算符来检查对象属性。甚至可以抛出错误或使用早期返回来收窄类型。

我们将这些内容在接下来的练习中进行更深入的探讨。

### 练习

#### 练习 1 · 用 `if` 语句收窄类型

这里有一个名为 `validateUsername` 的函数，它接受一个 `string` 或 `null`，并总是返回一个 `boolean`：

```ts twoslash
// @errors: 18047
function validateUsername(username: string | null): boolean {
  return username.length > 5;

  return false;
}
```

测试用户名长度的检查通过：

```typescript
it("should return true for valid usernames", () => {
  expect(validateUsername("Matt1234")).toBe(true);

  expect(validateUsername("Alice")).toBe(false);

  expect(validateUsername("Bob")).toBe(false);
});
```

然而，在函数体中 `username` 的下方存在一个错误，因为它有可能为 `null`，而我们正尝试对其访问属性。

```typescript
it("Should return false for null", () => {
  expect(validateUsername(null)).toBe(false);
});
```

你的任务是将 `validateUsername` 函数进行重写，添加类型收窄，以便处理 `null` 情况，并使所有测试通过。

<Exercise title="Exercise 1: Narrowing with `if` Statements" filePath="/src/018-unions-and-narrowing/059-narrowing-with-if-statements.problem.ts"> </Exercise>

#### 练习 2 · 通过抛出异常收窄类型

这里有一行代码，使用 `document.getElementById` 来获取一个 HTML 元素，该元素可以返回 `HTMLElement` 或 `null`：

```typescript
const appElement = document.getElementById("app");
```

目前，要判断 `appElement` 是否为 `HTMLElement` 的测试失败：

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

const appElement = document.getElementById("app");

// ---cut---
type Test = Expect<Equal<typeof appElement, HTMLElement>>;
```

你的任务是使用 `throw` 来收窄 `appElement` 的类型，再由测试检查它。

<Exercise title="练习 2: 抛出错误以收窄类型" filePath="/src/018-unions-and-narrowing/062-throwing-errors-to-narrow.problem.ts"></Exercise>

#### 练习 3 · 用 `in` 收窄类型

这里有一个名为 `handleResponse` 的函数，它接受一个 `APIResponse` 类型，该类型是两个对象类型的联合类型。

`handleResponse` 函数的目标是检查提供的对象是否具有 `data` 属性。如果存在，该函数应返回 `id` 属性。如果不存在，应抛出一个 `Error`，其消息来自 `error` 属性。

```tsx
type APIResponse =
  | {
      data: {
        id: string;
      };
    }
  | {
      error: string;
    };

const handleResponse = (response: APIResponse) => {
  // How do we check if 'data' is in the response?

  if (true) {
    return response.data.id;
  } else {
    throw new Error(response.error);
  }
};
```

> 代码注释译文　如何检查数据是否在回应中？

目前，以下测试中出现了若干错误。

第一个错误是 `Property 'data' does not exist on type 'APIResponse'`

```tsx
test("passes the test even with the error", () => {
  // there is no error in runtime

  expect(() =>
    HandleResponseOrThrowError({
      error: "Invalid argument",
    }),
  ).not.toThrowError();

  // but the data is returned, instead of an error.

  expect(
    HandleResponseOrThrowError({
      error: "Invalid argument",
    }),
  ).toEqual("Should this be 'Error'?");
});
```

> 代码注释译文　运行时没有错误 ｜ 而不是错误。

然后我们有反向错误，`Property 'error' does not exist on type 'APIResponse'`：

```
Property data does not exist on type 'APIResponse'.
```

你的任务是找到`handleResponse`函数中`if`条件的正确语法，以进行类型收窄。

这些变更应在函数内进行，而不影响其他部分的代码。

<Exercise title="练习 3: 使用 `in` 收窄" filePath="/src/018-unions-and-narrowing/064-narrowing-with-in-statements.problem.ts"></Exercise>

#### 解答 1 · 用 `if` 语句收窄类型

有几种不同的方式来验证用户名长度。

##### 方法 1 · 检查真值

我们可以通过 `if` 语句来检查 `username` 是否为真值。如果为真，我们可以返回 `username.length > 5`，否则返回 `false`：

```typescript
function validateUsername(username: string | null): boolean {
  // Rewrite this function to make the error go away

  if (username) {
    return username.length > 5;
  }

  return false;
}
```

> 代码注释译文　重写此函数以让错误消失

这一逻辑存在一个陷阱。如果 `username` 是一个空字符串，它将返回 `false`，因为空字符串是假值。这种情况与我们在这道练习中希望的行为匹配，但请记住这一点。

##### 方法 2 · 检查 `typeof username` 是否为 `"string"`

我们可以使用 `typeof` 来检查用户名是否为字符串：

```typescript
function validateUsername(username: string | null): boolean {
  if (typeof username === "string") {
    return username.length > 5;
  }

  return false;
}
```

这避免了空字符串的问题。

##### 方法 3 · 检查 `typeof username` 是否不等于 `"string"`

类似上面的情况，我们也可以检查 `typeof username !== "string"`。

在这种情况下，如果 `username` 不是字符串，我们知道它可能是 `null`，可以立即返回 `false`。否则，我们返回对长度大于 5 的检查：

```typescript
function validateUsername(username: string | null | undefined): boolean {
  if (typeof username !== "string") {
    return false;
  }

  return username.length > 5;
}
```

这说明 TypeScript 理解了检查的_逆过程_。非常聪明。

##### 方法 4 · 检查 `typeof username` 是否为 `"object"`

A 个 JavaScript 的奇特性是，`null` 的类型等于 `"object"`。

TypeScript 知道这一点，所以我们才能实际利用它。我们可以检查 `username` 是否是一个对象，如果它是的话，我们可以返回 `false`：

```typescript
function validateUsername(username: string | null): boolean {
  if (typeof username === "object") {
    return false;
  }

  return username.length > 5;
}
```

##### 方法 5 · 把检查结果提取到独立变量

最后，为提高可读性和可复用性，你可以将该检查存储在自己的变量 `isUsernameOK` 中。

这里就是它会怎样呈现的样子：

```typescript
function validateUsername(username: string | null): boolean {
  const isUsernameOK = typeof username === "string";

  if (isUsernameOK) {
    return username.length > 5;
  }

  return false;
}
```

TypeScript 是聪明 enough 来理解 `isUsernameOK` 的值对应于 `username` 是否为字符串。非常聪明。

上述所有选项都使用 `if` 语句通过使用 `typeof` 来进行类型收窄。

不管选择哪种选项，记住你可以始终使用一个 `if` 语句来收窄类型，并添加满足条件的代码。

#### 解答 2 · 通过抛出异常收窄类型

这段代码的问题是 `document.getElementById` 返回的是 `null | HTMLElement`。但我们希望在使用 `appElement` 之前，确保它是一个 `HTMLElement`。

我们很确定 `appElement` 存在。如果它不存在，我们可能需要早期崩溃应用，以便能够获得有关出错原因的有用错误信息。

所以，我们可以添加一个 `if` 语句，检查 `appElement` 是否为假值，然后抛出错误：

```typescript
if (!appElement) {
  throw new Error("Could not find app element");
}
```

通过添加这个错误条件，我们可以确定如果 `appElement` 是 `null`，就不会执行后续的任何代码。

如果在`if`语句之后hover到`appElement`，TypeScript 现在知道`appElement`是一个`HTMLElement`——它不再是`null`。这意味着我们的测试现在也通过了。

```ts twoslash
import { Equal, Expect } from "@total-typescript/helpers";

const appElement = document.getElementById("app");

if (!appElement) {
  throw new Error("Could not find app element");
}

// ---cut---
console.log(appElement);
//          ^?

type Test = Expect<Equal<typeof appElement, HTMLElement>>; // passes
```

抛出错误可以帮助你在运行时识别问题。在这一特定情况下，它缩小了代码 _outside_ 于立即的 `if` 语句作用域。 amazing.

#### 解答 3 · 用 `in` 收窄类型

你的第一反应是检查 `response.data` 是否为真值。

```ts twoslash
// @errors: 2339
type APIResponse =
  | {
      data: {
        id: string;
      };
    }
  | {
      error: string;
    };

// ---cut---
const handleResponse = (response: APIResponse) => {
  if (response.data) {
    return response.data.id;
  } else {
    throw new Error(response.error);
  }
};
```

但你会得到一个错误。这是因为 `response.data` 只在 union 的其中一个成员上可用。TypeScript 不知道 `response` 是那个有 `data` 的成员。

##### 方法 1 · 改变类型

它可能会让人觉得，把 `APIResponse` 类型改为添加 `.data` 到两个分支中：

```tsx
type APIResponse =
  | {
      data: {
        id: string;
      };
    }
  | {
      data?: undefined;
      error: string;
    };
```

这确实是处理它的一种方式。但有一种内置的方式可以实现。

##### 方法 2 · 使用 `in`

我们可以使用 `in` 运算符来检查 `response` 上是否存在特定的键。

在这一示例中，会检查键 `data`：

```ts twoslash
type APIResponse =
  | {
      data: {
        id: string;
      };
    }
  | {
      error: string;
    };

// ---cut---
const handleResponse = (response: APIResponse) => {
  if ("data" in response) {
    return response.data.id;
  } else {
    throw new Error(response.error);
  }
};
```

如果 `response` 没有 `data`，那它必定是带有 `error` 的，所以我们抛出一个 `Error`，并附上错误信息。

你可以通过在每个 `if` 语句分支中的 `.data` 和 `.error` 上悬停来检查这一点。TypeScript 会显示你在每个情况下 `response` 的类型。

使用 `in` 这里能给我们一个很好的方式来缩小可能具有不同键的对象。

## 定位 unknown 与 never

让我们暂停一下，介绍一些在 TypeScript 中扮演重要角色的类型，特别是在讨论“宽类型”和“窄类型”时。

### 最宽的类型 `unknown`

TypeScript 的最宽类型是 `unknown`。它表示我们不知道它是什么。

如果想象一个尺度，最宽的类型在上，最窄的类型在下，`unknown`则位于最上。其他类型如字符串、数字、布尔值、null、undefined及其对应的字面量均可赋值给`unknown`，如其可赋值图所示：

![unknown 类型的可赋值关系](../../original/book/images/065-introduction-to-unknown.explainer_ohm9pd.png)

考虑这个例子函数 `fn`，它接受一个类型为 `unknown` 的 `input` 参数：

```ts twoslash
const fn = (input: unknown) => {};

// Anything is assignable to unknown!
fn("hello");
fn(42);
fn(true);
fn({});
fn([]);
fn(() => {});
```

> 代码注释译文　任何东西都可以转让给未知的！

上述所有函数调用都是有效的，因为 `unknown` 可赋值给任何其他类型。

`unknown` 类型是当您想表示在 JavaScript 中真正未知的东西时的首选选择。例如，当您从外部来源获得东西，如表单输入或调用 webhook 时，它非常有用。

#### `unknown` 与 `any` 有什么区别？

你可能会 wondering 之间 `unknown` 和 `any` 的区别。它们都是宽类型，但有一个关键的不同。

`any` 并不符合我们定义的“宽”和“窄”类型。它打破了类型系统。  它根本不是类型，而是选择退出 TypeScript 的类型检查的一种方式。

`any` 可以赋值给任何类型，任何类型也可以赋值给 `any`。`any` 是比其他所有类型都更宽泛且更窄的类型。

另一方面，`unknown` 是 TypeScript 类型系统的一部分。它比每一个其他类型都宽，因此不能被赋值给任何类型。

```ts twoslash
// @errors: 18046
const handleWebhookInput = (input: unknown) => {
  input.toUppercase();
};

const handleWebhookInputWithAny = (input: any) => {
  // no error
  input.toUppercase();
};
```

> 代码注释译文　无错误

这表示 `unknown` 是一个安全类型，但 `any` 不是。`unknown` 表示“我不清楚这个是什么”，而 `any` 表示“我不关心这个是什么”。

### 最窄的类型 `never`

如果 `unknown` 是 TypeScript 中最宽的类型，`never` 是最窄的。

`never` 表示永远不会发生的事。它是类型层级的最底层。

你很少会自己使用 `never` 类型标注，而是会在错误信息中出现，悬停 - 通常是在类型收窄时。

但首先，让我们来看一个简单的 `never` 类型的例子：

#### `never` 与 `void`

让我们考虑一个永远不会返回任何东西的函数：

```typescript
const getNever = () => {
  // This function never returns!
};
```

> 代码注释译文　这函数再也没有回来！

当悬停此函数时，TypeScript 将推断它返回 `void`，表示它本质上返回了 nothing。

```typescript
// hovering over `getNever` shows:

const getNever: () => void;
```

> 代码注释译文　悬停显示于 `getNever`：

然而，如果在函数内部抛出错误，该函数将永远返回：

```typescript
const getNever = () => {
  throw new Error("This function never returns");
};
```

通过这一更改，TypeScript 将推断该函数的类型为 `never`：

```typescript
// hovering over `getNever` shows:

const getNever: () => never;
```

> 代码注释译文　悬停显示于 `getNever`：

`never` 类型表示永远不会发生的事情。

有一些奇怪的含义对于 `never` 类型来说。

你不能将任何东西赋值给 `never`，除了 `never` 本身。

```ts twoslash
// @errors: 2345
const getNever = () => {
  throw new Error("This function never returns");
};
// ---cut---
const fn = (input: never) => {};

fn("hello");
fn(42);
fn(true);
fn({});
fn([]);
fn(() => {});

// no error here, since we're assigning `never` to `never`

fn(getNever());
```

> 代码注释译文　这儿没有错误，因为我们正把 `never` 分配给 `never`

然而，你可以将 `never` 赋值给任何类型：

```typescript
const str: string = getNever();

const num: number = getNever();

const bool: boolean = getNever();

const arr: string[] = getNever();
```

这种行为在一开始看起来极其奇怪，但后来我们会看到为什么它很有用。

让我们更新图表，包括 `never`：

![类型可赋值关系图](../../original/book/images/067-introduction-to-never.explainer_ktradt.png)

这为我们提供了 TypeScript 类型层次结构的完整概览。

### 练习

#### 练习 1 · 用 `instanceof` 收窄异常类型

在 TypeScript 中，最常见的地方之一是遇到`unknown`类型，尤其是在使用`try...catch`语句来处理可能危险的代码时。让我们考虑一个例子：

```ts twoslash
// @errors: 18046
const somethingDangerous = () => {
  if (Math.random() > 0.5) {
    throw new Error("Something went wrong");
  }

  return "all good";
};

try {
  somethingDangerous();
} catch (error) {
  if (true) {
    console.error(error.message);
  }
}
```

在上述代码片段中，我们有一个名为 `somethingDangerous` 的函数，它有50/50的概率抛出错误。

注意，`catch` 子句中的 `error` 变量被类型为 `unknown`。

现在，我们想仅在错误包含 `message` 属性时才使用 `console.error()` 来日志。我们知道，错误通常会带有 `message` 属性，如以下示例所示：

```typescript
const error = new Error("Some error message");

console.log(error.message);
```

你的任务就是更新 `if` 语句，以在登录它之前有合适的条件检查 `error` 是否有信件属性。请检查 date=中的日期值 (帮助) 练习标题要获得提示..。 记住 `Error` 是类

<Exercise title="练习 1: 使用 `instanceof` 收窄错误" filePath="/src/018-unions-and-narrowing/065.5-narrowing-with-instanceof-statements.problem.ts"></Exercise>

#### 练习 2 · 将 `unknown` 收窄到具体类型

这里有一个 `parseValue` 函数，它接受一个类型为 `unknown` 的 `value`：

```ts twoslash
// @errors: 18046
const parseValue = (value: unknown) => {
  if (true) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

该函数的目标是返回 `value` 对象的 `data` 属性的 `id` 属性。如果 `value` 对象没有 `data` 属性，应抛出错误。

这里有一些测试用例，用于展示在 `parseValue` 函数内部需要进行的类型收窄程度。

```typescript
it("Should handle a { data: { id: string } }", () => {
  const result = parseValue({
    data: {
      id: "123",
    },
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toBe("123");
});

it("Should error when anything else is passed in", () => {
  expect(() => parseValue("123")).toThrow("Parsing error!");

  expect(() => parseValue(123)).toThrow("Parsing error!");
});
```

你的任务是修改 `parseValue` 函数，使测试通过且错误消失。你希望自己挑战这一点，仅通过在函数内收窄 `value` 的类型。不更改类型。这将需要一个非常大的 `if` 语句！

<Exercise title="练习 2: 将 `unknown` 收窄为一个值" filePath="/src/018-unions-and-narrowing/066-narrowing-unknown-to-a-value.problem.ts"></Exercise>

#### 练习 3 · 可复用的类型守卫

让我们想象有两个函数，它们都接受一个类型为 `unknown` 的 `value`，并尝试将该值解析为一个字符串数组。

这里是一个函数，它将一组名字连接成一个字符串：

```typescript
const joinNames = (value: unknown) => {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value.join(" ");
  }

  throw new Error("Parsing error!");
};
```

这里是一个第二个函数，它遍历名字的数组，并为每个名称添加前缀：

```typescript
const createSections = (value: unknown) => {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value.map((item) => `Section: ${item}`);
  }

  throw new Error("Parsing error!");
};
```

两者都有相同的条件检查：

```ts
if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
```

这是创造可复用类型守门员的一个绝佳机会。

所有测试都已通过。你的任务是尝试将这两个函数进行重构，以使用一个可复用的类型守门器，并去除重复的代码。事实上，TypeScript 使这一过程比你预期的要容易得多。

<Exercise title="练习 3: 可复用的类型守门人" filePath="/src/018-unions-and-narrowing/072.5-reusable-type-guards.problem.ts"></Exercise>

#### 解答 1 · 用 `instanceof` 收窄异常类型

解决这一挑战的方式是使用 `instanceof` 操作符来收窄 `error`。

其中，我们检查错误信息，我们会检查 `error` 是否是 `Error` 类的实例：

```typescript
if (error instanceof Error) {
  console.log(error.message);
}
```

`instanceof` 运算符也覆盖了从 `Error` 类继承的其他类，例如 `TypeError`。

在这种情况下，我们是在将错误信息记录到控制台 - 但这可能被用于在我们的应用程序中显示不同的内容，或者将错误记录到外部服务。

尽管在这一特定例子中对所有类型的 `Error` 都起作用，但无法覆盖某人抛出非 `Error` 对象的情况。

```typescript
throw "This is not an error!";
```

为了更安全地处理这些边缘情况，可以包括一个 `else` 块，该块会抛出 `error` 变量，如所示：

```typescript
if (error instanceof Error) {
  console.log(error.message);
} else {
  throw error;
}
```

使用这种技术，我们可以安全地处理错误，避免任何潜在的运行时错误。

#### 解答 2 · 将 `unknown` 收窄到具体类型

这里是我们的起始点：

```ts twoslash
// @errors: 18046
const parseValue = (value: unknown) => {
  if (true) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

为了解决这个错误，我们需要使用条件检查来收窄类型。让我们一步步来完成。

首先，我们通过替换 `true` 为类型检查来验证 `value` 的类型是否为 `object`：

```ts twoslash
// @errors: 18047 2339
const parseValue = (value: unknown) => {
  if (typeof value === "object") {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

然后我们检查 `value` 参数是否具有 `data` 属性，使用 `in` 运算符：

```ts twoslash
// @errors: 18047 18046
const parseValue = (value: unknown) => {
  if (typeof value === "object" && "data" in value) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

With this change, TypeScript 是抱怨 `value` 可能是 `null`。这是因为当然，`typeof null` 是 `"object"`。谢谢，JavaScript！

为了解决这个问题，我们可以在第一个条件中加入 `&& value`，以确保它不是 `null`：

```ts twoslash
// @errors: 18046
const parseValue = (value: unknown) => {
  if (typeof value === "object" && value && "data" in value) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

现在我们的条件检查是通过的，但 `value.data` 被认为是 `unknown` 类型还是个错误。

我们现在需要将 `value.data` 的类型窄定为 `object`，并确保它不是 `null`。在此时，我们也需要指定返回类型为 `string`，以避免返回 `unknown` 类型。

```ts twoslash
// @errors: 2339
const parseValue = (value: unknown): string => {
  if (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    typeof value.data === "object" &&
    value.data !== null
  ) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

最后，我们还将添加一个检查，确保 `id` 是一个字符串。如果不是，TypeScript 将会抛出错误：

```typescript
const parseValue = (value: unknown): string => {
  if (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    typeof value.data === "object" &&
    value.data !== null &&
    "id" in value.data &&
    typeof value.data.id === "string"
  ) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};
```

现在当我们悬停在 `parseValue` 上时，可以看到它接受一个 `unknown` 输入，并且总是返回一个 `string`：

```typescript
// hovering over `parseValue` shows:

const parseValue: (value: unknown) => string;
```

> 代码注释译文　悬停显示于 `parseValue`：

得益于这一巨大的条件判断，我们的测试通过了，错误消息也消失了！

这通常不是..。 如何写出你的代码。略说一乱。  你可以用 [佐德佐德佐德佐德](https://zod.dev) 这样的库来做这个，用一个更漂亮的 API  但这是了解 `unknown` 和类型收窄在 TypeScript 中是如何工作的，这是很好的方法。

#### 解答 3 · 可复用的类型守卫

第一步是创建一个名为 `isArrayOfStrings` 的函数，用于进行条件检查：

```typescript
const isArrayOfStrings = (value) => {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
};
```

我们这里没有给 `value` 声明类型 - `unknown` 是合适的，因为它是可以是任何东西。

现在我们可以将这两个函数 refactor 到使用这个类型守卫：

```typescript
const joinNames = (value: unknown) => {
  if (isArrayOfStrings(value)) {
    return value.join(" ");
  }

  throw new Error("Parsing error!");
};

const createSections = (value: unknown) => {
  if (isArrayOfStrings(value)) {
    return value.map((item) => `Section: ${item}`);
  }

  throw new Error("Parsing error!");
};
```

令人难以置信的是，这全部就是 TypeScript 需要的，以在`if`语句中的`value`类型进行收窄。它足够智能，能理解在`isArrayOfStrings`被调用在`value`时，`value`必定是一个字符串数组。

我们可以由此观察到，当在 `isArrayOfStrings` 上悬停时。

```typescript
// hovering over `isArrayOfStrings` shows:
const isArrayOfStrings: (value: unknown) => value is string[];
```

> 代码注释译文　悬停显示于 `isArrayOfStrings`：

我们所看到的这种返回类型是一类上游。 这是一种表示"如果这个函数返回 `true`，那么值的类型就是 `string[]`"的方法。

我们将在这本书的后续章节中讨论如何编写自己的类型谓词，但很有用的是，TypeScript 自己也能进行推断。

## 可辨识联合类型

在这一部分，我们将来看 TypeScript 开发者常用的一种常见模式。它被称为“区分类型”。

要理解什么是区分型联合，首先来看它解决的问题。

### 把所有字段都设为可选的问题

让我们想象我们是在 modelling 一个数据获取。我们有一个 `State` 类型，其中包含一个 `status` 属性，这个属性可以处于三个状态之一：`loading`、`success` 或 `error`。

```typescript
type State = {
  status: "loading" | "success" | "error";
};
```

这很有用，但我们还需要捕获一些额外的数据。来自 fetch 的数据，或者如果 fetch 失败时的错误信息。

我们可以给 `State` 类型添加 `error` 和 `data` 属性：

```typescript
type State = {
  status: "loading" | "success" | "error";
  error?: string;
  data?: string;
};
```

让我们想象有一个 `renderUI` 函数，它根据输入返回一个字符串。

```ts twoslash
// @errors: 18048
type State = {
  status: "loading" | "success" | "error";
  error?: string;
  data?: string;
};
// ---cut---
const renderUI = (state: State) => {
  if (state.status === "loading") {
    return "Loading...";
  }

  if (state.status === "error") {
    return `Error: ${state.error.toUpperCase()}`;
  }

  if (state.status === "success") {
    return `Data: ${state.data}`;
  }
};
```

这都看起来不错， except 对于 `state.error` 所产生的错误。TypeScript 指出 `state.error` 可能是 `undefined`，而我们不能对 `undefined` 调用 `toUpperCase`。

这是因为我们在声明 `State` 类型时方式错误。我们使其 `error` 和 `data` 属性与它们出现的状况无关。换句话说，有可能创建永远不会在我们应用中发生的类型：

```typescript
const state: State = {
  status: "loading",
  error: "This is an error", // should not happen on "loading!"
  data: "This is data", // should not happen on "loading!"
};
```

> 代码注释译文　不应该发生"装弹"！

我可将这种类型描述为“一个可选值的集合”。它太过宽松了。我们需要收紧它，使得 `error` 只能在 `error` 上发生，`data` 只能在 `success` 上发生。

### 用可辨识联合类型解决问题

解决方案是将我们的 `State` 类型转换为一个区分值的联合类型。

被区分的联合类型是一种具有共同属性的类型，该属性称为“判别子句”，它是一个唯一的字面量类型，用于每个联合类型成员。

在我们的案例中，`status` 属性是判别符。

让我们把每个状态分别表示为单独的对象字面量：

```typescript
type State =
  | {
      status: "loading";
    }
  | {
      status: "error";
    }
  | {
      status: "success";
    };
```

现在，我们可以将 `error` 和 `data` 属性分别与 `error` 和 `success` 状态关联：

```typescript
type State =
  | {
      status: "loading";
    }
  | {
      status: "error";
      error: string;
    }
  | {
      status: "success";
      data: string;
    };
```

现在，如果我们在一个名为 `renderUI` 的函数中悬停在 `state.error` 上，可以看到 TypeScript 知道 `state.error` 是一个 `string`：

```ts twoslash
type State =
  | {
      status: "loading";
    }
  | {
      status: "error";
      error: string;
    }
  | {
      status: "success";
      data: string;
    };

// ---cut---
const renderUI = (state: State) => {
  if (state.status === "loading") {
    return "Loading...";
  }

  if (state.status === "error") {
    return `Error: ${state.error.toUpperCase()}`;
    //                     ^?
  }

  if (state.status === "success") {
    return `Data: ${state.data}`;
  }
};
```

这得益于 TypeScript 的类型收窄——它知道`state.status`是`"error"`，所以知道`state.error`在`if`块中是`string`。

为了清理我们的基本类型，我们可以为每个状态使用类型别名：

```typescript
type LoadingState = {
  status: "loading";
};

type ErrorState = {
  status: "error";
  error: string;
};

type SuccessState = {
  status: "success";
  data: string;
};

type State = LoadingState | ErrorState | SuccessState;
```

如果注意到你的类型像“可选项的集合”，考虑使用区分型联合类型。

### 练习

#### 练习 1 · 解构可辨识联合类型

考虑一个用作区分的联合类型 `Shape`，其中包含两种类型：`Circle` 和 `Square`。两者都具有一个 `kind` 属性，用作区分。

```tsx
type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;
```

这个 `calculateArea` 函数从传入的 `Shape` 对象中提取 `kind`、`radius` 和 `sideLength` 属性，并根据相应的类型计算面积：

```ts twoslash
// @errors: 2339
type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

// ---cut---
function calculateArea({ kind, radius, sideLength }: Shape) {
  if (kind === "circle") {
    return Math.PI * radius * radius;
  } else {
    return sideLength * sideLength;
  }
}
```

然而，TypeScript 正在下面显示错误 `'radius'` 和 `'sideLength'`。

你的任务是更新 `calculateArea` 函数的实现，使得从传入的 `Shape` 中解构属性时不会出错。提示：我之前展示的示例并没有使用解构，但有些解构是可能的。

<Exercise title="练习 1: 解构一个判别型联合类型" filePath="/src/018-unions-and-narrowing/075-destructuring-a-discriminated-union.problem.ts"></Exercise>

#### 练习 2 · 用 switch 语句收窄可辨识联合类型

这里我们有上一节课中提到的 `calculateArea` 函数，但没有使用任何解构。

```typescript
function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}
```

你的任务是将这段函数用 `switch` 语句代替 `if/else` 语句。`switch` 语句应用于收窄 `shape` 的类型，并据此计算面积。

<Exercise title="练习 2: 使用开关语句对区分型联合类型进行类型收窄" filePath="/src/018-unions-and-narrowing/076-narrowing-a-discriminated-union-with-a-switch-statement.problem.ts"></Exercise>

#### 练习 3 · 可辨识元组

这里有一个名为 `fetchData` 的函数，它返回一个 Promise，该 Promise 解决后返回一个 `APIResponse` 元组，包含两个元素。

第一个元素是表示反应的类型的字符串。  第二个元素可以是 `User` 对象中的数组在数据成功检索的情况下，也可以是字符串在出现错误时：

```ts
type APIResponse = [string, User[] | string];
```

这里就是 `fetchData` 函数的外观：

```typescript
async function fetchData(): Promise<APIResponse> {
  try {
    const response = await fetch("https://api.example.com/data");

    if (!response.ok) {
      return [
        "error",
        // Imagine some improved error handling here
        "An error occurred",
      ];
    }

    const data = await response.json();

    return ["success", data];
  } catch (error) {
    return ["error", "An error occurred"];
  }
}
```

> 代码注释译文　想象一下这里一些改进了的错误处理

然而，如下面的测试所示，当前的 `APIResponse` 类型允许其他组合，这并非我们所希望的。例如，它会允许在返回数据时传递错误信息。

```ts twoslash
// @errors: 2344
import { Equal, Expect } from "@total-typescript/helpers";

type User = {
  id: number;
  name: string;
};

type APIResponse = [string, User[] | string];

async function fetchData(): Promise<APIResponse> {
  try {
    const response = await fetch("https://api.example.com/data");

    if (!response.ok) {
      return [
        "error",
        // Imagine some improved error handling here
        "An error occurred",
      ];
    }

    const data = await response.json();

    return ["success", data];
  } catch (error) {
    return ["error", "An error occurred"];
  }
}
// ---cut---
async function exampleFunc() {
  const [status, value] = await fetchData();

  if (status === "success") {
    console.log(value);

    type test = Expect<Equal<typeof value, User[]>>;
  } else {
    console.error(value);

    type test = Expect<Equal<typeof value, string>>;
  }
}
```

> 代码注释译文　想象一下这里一些改进了的错误处理

问题源于 `APIResponse` 类型是一个“可选集合”。

`APIResponse`类型需要更新，使得返回的元组有两个可能的组合。

如果第一个元素是 `"error"`，那么第二个元素应该是错误信息。

如果第一个元素是 `"success"`，那么第二个元素应该是一个 `User` 对象的数组。

你的任务是重新定义 `APIResponse` 类型为一个区分型元组，仅允许上述定义的 `success` 和 `error` 状态的特定组合。

<Exercise title="练习 3: 区分型元组" filePath="/src/018-unions-and-narrowing/078-destructuring-a-discriminated-tuple.problem.ts"></Exercise>

#### 练习 4 · 处理可辨识联合类型的默认值

我们再次带来我们的 `calculateArea` 函数：

```typescript
function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}
```

直到现在，测试用例涉及检查`Shape`的`kind`是否为`circle`或`square`，然后根据情况计算面积。

然而，新增了一个测试用例，用于处理函数中未传递 `kind` 情况下的情况：

```ts twoslash
// @errors: 2345
import { Equal, Expect } from "@total-typescript/helpers";
import { it, expect } from "vitest";

type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}

// ---cut---
it("Should calculate the area of a circle when no kind is passed", () => {
  const result = calculateArea({
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});
```

TypeScript 在 `radius` 处显示错误：

测试期望如果未传递`kind`，则形状应被视为一个圆。然而，当前实现并未考虑这一点。

你的挑战是：

1. 对 `Shape` 联合类型进行更新，以便我们可省略 `kind`。
2. 将 `calculateArea` 函数进行调整，确保 TypeScript 的类型收窄在函数内正常工作。

<Exercise title="练习 4: 使用歧视性联合处理默认值" filePath="/src/018-unions-and-narrowing/080-adding-defaults-to-discriminated-union.problem.ts"></Exercise>

#### 解答 1 · 解构可辨识联合类型

在看有效的解决方案之前，让我们看看一个不起作用的尝试。

##### 一次失败的参数解构尝试

由于我们知道 `kind` 在所有分支的 discriminated union 中都是存在的，我们可以尝试使用 rest parameter 的语法来带来其他属性：

```typescript
function calculateArea({ kind, ...shape }: Shape) {
  // rest of function
}
```

> 代码注释译文　函数其余部分

在条件分支中，我们可以指定 `kind` 并从 `shape` 对象中解构：

```ts twoslash
// @errors: 2339
type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;
// ---cut---
function calculateArea({ kind, ...shape }: Shape) {
  if (kind === "circle") {
    const { radius } = shape;

    return Math.PI * radius * radius;
  } else {
    const { sideLength } = shape;

    return sideLength * sideLength;
  }
}
```

然而，这种方法并不起作用，因为 `kind` 属性已经与其余形状分离。  因此，TypeScript 无法跟踪 `kind` 与 `shape` 中其他属性的关系。  `radius` 和 `sideLength` 都在其下方有错误消息。

TypeScript 给出这些错误，因为它仍然无法确定函数参数中的属性是 `Circle` 还是 `Square`。

##### 可行的解构方法

而不是在函数参数级别进行解构，我们 instead 将函数参数 revert 回 `shape`：

```typescript
function calculateArea(shape: Shape) {
  // rest of function
}
```

> 代码注释译文　函数其余部分

并把解构操作移到条件分支内：

```ts
function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    const { radius } = shape;

    return Math.PI * radius * radius;
  } else {
    const { sideLength } = shape;

    return sideLength * sideLength;
  }
}
```

现在在`if`条件中，TypeScript 能识别`shape`确实是`Circle`，并允许我们安全地访问`radius`属性。在`else`条件中，类似的方法被应用于`Square`。

这种做法有效的原因在于，TypeScript 在条件分支中进行解构时，可以跟踪`kind`与其他`shape`属性之间的关系。

一般来说，我更倾向于在处理区分型联合类型时避免展开解构。但如果想使用，那就应在条件分支内部进行。

#### 解答 2 · 用 switch 语句收窄可辨识联合类型

第一步是清除 `calculateArea` 函数，并添加 `switch` 关键字，并将 `shape.kind` 作为我们的开关条件：

```typescript
function calculateArea(shape: Shape) {
  switch (shape.kind) {
    case "circle": {
      return Math.PI * shape.radius * shape.radius;
    }
    case "square": {
      return shape.sideLength * shape.sideLength;
    }
    // Potential additional cases for more shapes
  }
}
```

> 代码注释译文　可能增加的形状

作为一项不错的附加功能，TypeScript 在 `switch` 语句的各个情况中提供了智能提示。这是一条确保我们处理了所有情况的高效方式。

##### 遗漏部分情况

作为实验，注释掉`kind`为`square`的情况：

```typescript
function calculateArea(shape: Shape) {
  switch (shape.kind) {
    case "circle": {
      return Math.PI * shape.radius * shape.radius;
    }
    // case "square": {
    //   return shape.sideLength * shape.sideLength;
    // }
    // Potential additional cases for more shapes
  }
}
```

> 代码注释译文　大小写“平方”：{ ｜ 返回形状。sideLength * 形状。 sideLength ; ｜ 可能增加的形状

现在当我们悬停在函数上时，可以看到返回类型是 `number | undefined`。这是因为 TypeScript 能够认识到，如果 `square` 案例中没有返回值，任何 `square` 形状的输出都将为 `undefined`。

```typescript
// hovering over `calculateArea` shows
function calculateArea(shape: Shape): number | undefined;
```

> 代码注释译文　悬停超过 `calculateArea` 显示

switch 语句在区分类型联合（discriminated unions）时表现得很出色！

#### 解答 3 · 解构由元组组成的可辨识联合类型

当完成时，你的 `APIResponse` 类型应该看起来像这样：

```typescript
type APIResponse = ["error", string] | ["success", User[]];
```

我们为 `APIResponse` 类型创建了两种可能的组合。一种是错误状态，另一种是成功状态。并且没有使用对象，而是使用了元组。

你可能在想 - 其中哪里是判别符？它就是元组的第一个元素。这被称为一个判别元组。

和这个对 `APIResponse` 类型的更新一样，错误已经消失了！

##### 理解元组成员之间的关系

在 `exampleFunc` 函数内部，我们使用数组解构来提取 `status` 和 `value` 从 `APIResponse` 元组中：

```typescript
const [status, value] = await fetchData();
```

尽管 `status` 和 `value` 变量是分开的，TypeScript 仍然跟踪它们背后的关系。  如果检查 `status` 并等于 `"success"`，TypeScript 可以缩小 `value`，自动成为 `User[]` 类型的：

```typescript
// hovering over `status` shows
const status: "error" | "success";
```

> 代码注释译文　悬停超过 `status` 显示

注意，这种智能行为仅适用于区分元组，不会与区分对象一起使用——如我们在之前的练习中所见。

#### 解答 4 · 处理可辨识联合类型的默认值

在我们看看可行的解决方案之前，让我们先看看几种不完全正确的方法。

##### 第一次尝试，创建 `OptionalCircle` 类型

一种可能的第一步是通过丢弃 `kind` 属性来创建一个 `OptionalCircle` 类型：

```typescript
type OptionalCircle = {
  radius: number;
};
```

然后我们就会更新 `Shape` 类型，包括新的类型：

```typescript
type Shape = Circle | OptionalCircle | Square;
```

此解决方案最初似乎起作用，因为它解决了半径测试用例中的错误。

然而，这种方法在 `calculateArea` 函数内部引入了错误，因为使用了不完整的 discriminated union，因为并非所有成员都具有 `kind` 属性。

```typescript
function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    // error on shape.kind
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}
```

> 代码注释译文　形状出错。 knd

##### 第二次尝试，修改 `Circle` 类型

而不是开发一个新的类型，我们could修改`Circle`类型，使`kind`属性为可选：

```typescript
type Circle = {
  kind?: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;
```

这一修改允许我们区分圆形和正方形。标记型联合类型仍保持原样，同时也能容纳`kind`未被指定的可选情况。

然而，`calculateArea`函数内部现在有一个新的错误：

```ts twoslash
// @errors: 2339
type Circle = {
  kind?: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

// ---cut---
function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}
```

错误告诉我们，TypeScript 现在无法将 `shape` 的类型窄定为 `Square`，因为我们没有检查 `shape.kind` 是否为 `undefined`。

##### 修复新出现的错误

这可以通过为 `kind` 添加额外的检查来修复，但相反，我们只需调整我们的条件检查方式。

我们将先检查是否存在一个`square`，然后退而求其次，使用`circle`：

```typescript
if (shape.kind === "square") {
  return shape.sideLength * shape.sideLength;
} else {
  return Math.PI * shape.radius * shape.radius;
}
```

通过先检查 `square`，所有不是正方形的形状默认视为圆。圆被视作可选的，这保持了我们的区分型联合类型，并使函数保持灵活。

有时候，只需翻转运行时的逻辑，TypeScript 就会变得愉快！
