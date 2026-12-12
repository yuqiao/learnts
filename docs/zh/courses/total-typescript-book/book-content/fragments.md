# 书籍配套 · book-content

Matt Pocock · [课程原包](../../../../original/courses/total-typescript-book.tar.gz) · [授权说明](../../../../original/README.md) · [英文原文](../../../../original/courses/total-typescript-book/book-content/fragments.md) · [译文目录](../../../README.md)

#### 联合类型的可分配性

现在我们对联合类型有了基本的理解，让我们想想他们在我们的应用中是如何工作的。

考虑这个图表：

![配套课程插图](../../../../original/courses/total-typescript-book/book-content/images/053.5-unions-diagram.explainer.svg)

顶部是 `string | number`  下面是两个框 `string` 和 `number`，每个框都有自己的连接箭头指向 `string | number`。此图显示 `string` 和 `number` 都可以指定为 `string | number`。

然而，这在反向情况下不起作用。我们不能将 `string | number` 传递给只接受 `string` 的函数。

例如，如果我们将这个 `logId` 函数仅接受 `number` 类型，TypeScript 在尝试传递 `string | number` 时会抛出错误：

```tsx
function logId(id: number) {
  console.log(`The id is ${id}`);
}

type User = {
  id: string | number;
};

const user: User = {
  id: 123,
};

logId(user.id); // red squiggly line under user.id
```

> 代码注释译文　红色的线，在用户.id 下

悬停在 `user.id` 上显示：

```
Argument of type 'string | number' is not assignable to parameter of type 'number'.
  Type 'string' is not assignable to type 'number'.
```

这是因为 `user.id`_可以_成为 `string`，TypeScript 试图保护我们不意外地将一个 `string` 传递到一个只接受 `number` 的函数。

#### 窄对象可传递到大对象类型

你可能有一个类型叫 `User`：

```typescript
type User = {
  id: string;
  name: string;
  email: string;
};
```

然后，你可以有另一个类型叫做 `UserWithoutId`：

```typescript
type UserWithoutId = {
  name: string;
  email: string;
};
```

哪个更窄？`User` 还是 `UserWithoutId`？

答案是 `User` 是 `UserWithoutId` 的较窄版本。 更具体。 其属性比 `UserWithoutId` 多，所以是狭义的类型。

这意味着无论我们期待 `UserWithoutId`，我们也可以通过 `User`：

```typescript
const logUser = (user: UserWithoutId) => {
  console.log(user.name);
};

const user: User = {
  id: "123",
  name: "Waqas",
  email: "waqas@example.com",
};

logUser(user);
```

这有点反直觉，但它是 TypeScript 的类型系统的一个基本部分。  我们将在后面的一章中更详细地审查这个问题的影响。

#### 窄类型折叠成大类型

让我们看看类型的狭义与它们更大的类型在联合类型内部结合的程度。

想象一下我们创建一个 `IconSize` 类型：

```typescript
type IconSize = "small" | "medium" | "large" | string;
```

如果我们在 `IconSize` 上悬停，我们会看到什么？

```ts
type IconSize = string;
```

看来我们的 `IconSize` 类型已经减少到 `string` 了  `"small"`，`"medium"`，和 `"large"` 是无处可见的。

让我们重新审视可分配性图表，看看这里发生了什么。

按照我们以前的例子所看到的规律，我们可能绘制出这样的可分配性图：

![配套课程插图](../../../../original/courses/total-typescript-book/book-content/images/057-literals-vs-wider-types.explainer.1.svg)

然而，这个图表并不十分准确。

TypeScript 看到 `"small"` 拥有 `string` 的所有属性。 换句话说，是字符串的"子集"。  所以它会把联合类型折叠成更大的类型，`string`. 和 `"medium"` 和 `"large"` 一样所以，这意味着 `IconSize` 类型实际上只是 `string`。

更准确的可分配性图表是这样的：

![配套课程插图](../../../../original/courses/total-typescript-book/book-content/images/057-literals-vs-wider-types.explainer.2.svg)

我们看到，当试图通过一个大小变成一个想象中的函数，`getResolvedIconSize`..。 ..。 输入时，个人尺寸不会有自动补全：

```typescript
const getResolvedIconSize = (
  iconSize: "small" | "medium" | "large" | string,
) => {
  // function body
};

getResolvedIconSize("small"); // no autocompletion for "small"
```

> 代码注释译文　函数车体 ｜ 小型的自动补全号

这是因为 TypeScript 将 `iconSize` 视为仅仅是 `string`，而不是字面量类型中的联合类型。

这种事也会发生，当

#### 自动补全与大类型的字面量类型的特技

函数签名中有一个工作轮，可以添加，当字面量类型处于联合类型中，类型范围更广时，它就会工作。

将宽度类型包裹在括号中，并包括一个有空对象的闪光灯，我们就能得到理想的行为：

```typescript
const getResolvedIconSize = (
  iconSize: "small" | "medium" | "large" | (string & {}),
) => {
  // function body
};
```

> 代码注释译文　函数车体

虽然这个伎俩很有趣，但是如果没有对其影响进行恰当的思考和理解，它就不是应该应用的东西。 稍后再看这个语法的幕后。

现在，这里的大外卖是，你不应该把字面量的联合类型和它们更大的类型一起当作"这个或者那个"来考虑。  相反，把它们看作是一个更广阔的类型，因为 TypeScript 将决心这样做。

---

## 类型收窄无效时

### 类型收窄带 `Map` 的

这里有一个 `processUserMap` 函数，它用 `eventMap`，即 `Map`，其中包含 `string` 的键和 `Event` 类型的值，上面有一个 `message` 字符串：

```typescript
type Event = {
  message: string;
};

const processUserMap = (eventMap: Map<string, Event>) => {
  if (eventMap.has("error")) {
    const message = eventMap.get("error").message; // red squiggly line under `eventMap.get("error")`

    throw new Error(message);
  }
};
```

> 代码注释译文　`eventMap.get("error")` 下的红色斜线

悬停在 `eventMap.get("error")` 错误上告诉我们 `Object is possibly 'undefined'`。

我们得到这个错误是因为 TypeScript 无法理解 `.has` 和 `.get` 在 `Map` 上的关系，就像它与正则对象一样。

在地图中，`.has()` 函数刚刚返回了布尔值。TypeScript 不知道布尔值与地图有任何关系，所以当它试图用 `.get()` 访问值时，它返回 `Event | undefined`，而不是仅仅返回 `Event`。

为了解决这个问题，我们将通过将 `event` 提取到一个常数中来来解析重构的代码。  然后我们可以检查 `event` 是否存在，并使用范围界定来对我们有利：

```typescript
const processUserMap = (eventMap: Map<string, Event>) => {
  const event = eventMap.get("error");

  if (event) {
    const message = event.message;

    throw new Error(message);
  }
};
```

这个重构版本的代码在判断变量之间的关系时，比 TypeScript 想要做的事情更接近一些，而不是像 `has` 或 `get` 一样使用方法中构建的地图。

### `Boolean()` 的收窄没有预期的

类型收窄可以使用一些其他的类型守卫来完成，但在某些情况下，这一过程不会如预期的那样奏效。

考虑这个 `canAttendRatedRMovies` 函数使用 JavaScript 的 `Boolean()` 函数时没有预期效果：

```typescript
function canAttendRatedRMovies(age: number | null): boolean {
  // Why isn't this working?

  const isOldEnough = Boolean(age && age >= 17);

  if (isOldEnough) {
    return true; // Supposed to indicate the customer can purchase explicit lyrics version
  }

  return false;
}
```

> 代码注释译文　为什么这样不行？ ｜ 应该是表示客户可以购买明确的歌词版本

但如果我们用双弹 `!!` 将年龄检查转换成布尔值，一切都如预期的那样：

```typescript
// Works as Expected!

const isOldEnough = !!(age && age >= 18);
```

> 代码注释译文　工作如预期！

这之所以可行，是因为 TypeScript 对于"not"(`!`)，"or"(`||`)，"和"(`&&`)"的运算符语法，确实很擅长理解。  然而，在看 `Boolean(age && age >= 18)` 时，TypeScript 只看到 `Boolean` 部分。 不承认这与 `age` 有关。

不仅像 `Boolean` 那样函数不会像预期的那样缩小。 某些对象如 `Map` 也可能有问题。

---

### 类型收窄开关( 真) 模式

你可能熟悉 `switch (true)` 模式。这种模式让人想起一个 `if` 语句，但可以适应切换语句构造。

以下是一个 `categorizeAlbumSales` 函数的例子，它使用这个模式返回一个字符串，解释根据专辑的 `certification` 属性售出的专辑数量：。

```tsx
function categorizeAlbumSales(album: Album): string {
  switch (true) {
    case album.certification === "diamond": {
      return "Over 10,000,000 albums sold";
    }

    case album.certification === "multi-platinum": {
      return "2,000,000 to 9,999,999 albums sold";
    }

    case album.certification === "platinum": {
      return "1,000,000 to 1,999,999 albums sold";
    }

    case album.certification === "gold": {
      return "500,000 to 999,999 albums sold";
    }

    default: {
      return "Less than 500,000 albums sold";
    }
  }
}
```

案子中被传到的条件是我们检查真值判断的状态。  在这种情况下，每个 `album` 的 `certification` 属性都会被精确缩小，以返回一个特定的字符串。

这种模式可以被调整为检查任意的属性，并有助于在与多个类型收窄语句合作时避免复杂。

---

#### `as const` 为不可变数组

`as const` 断言也可以用于创建只读的数组：

```typescript
const readOnlyGenres = ["rock", "pop", "unclassifiable"] as const;
```

大部分情况下，章节前文讨论的只读数组的规则仍然适用——像 `push` 和 `pop` 这样的突变不会奏效，但是像 `map` 和 `reduce` 这样的方法会起作用。

然而，使用 `as const` 与数组时存在关键差异。  当使用带有数组的 `as const` 时，TypeScript 会推断数组的元素为字面量类型。

让我们来比较一下行为：

```typescript
const readOnlyGenres: readonly string[] = ["rock", "pop", "unclassifiable"];

// hovering over readOnlyGenres shows:
const readOnlyGenres: readonly string[];

const readOnlyGenresAsConst = ["rock", "pop", "unclassifiable"] as const;

// hovering over readOnlyGenresAsConst shows:
const readOnlyGenresAsConst: readonly ["rock", "pop", "unclassifiable"];
```

> 代码注释译文　悬停显示于 readOnlyGenres： ｜ 悬停显示于 readOnlyGenresAsConst：

`readOnlyGenresAsConst` 不仅是不可变数组，TypeScript 也推断数组的元素是字面量类型。  这意味着数组只能包含准确的字符串 `"rock"`，`"pop"`，和 `"unclassifiable"`。

这意味着 `includes` 和 `indexOf` 等数组方法在各种情况下都不会表现得像预期的那样。

例如，使用一个不在数组中的字符串调用 `indexOf` 时，常规 `readonly` 数组会返回 `-1`，但 `as const` 数组会返回一个错误：

```typescript
readOnlyGenres.indexOf("jazz"); // -1

readOnlyGenresAsConst.indexOf("jazz"); // red squiggly line under "jazz"

// hovering over "jazz" shows:
// Argument of type '"jazz"' is not assignable to parameter of type '"rock" | "pop" | "unclassifiable"'
```

> 代码注释译文　红色的条条线，在"爵士乐"下面 ｜ 悬停在"jazz"上显示： ｜ 类型“ jazz” 的参数不能指定为类型“ rock” 的参数“ pop”。

##### 改进只读数组处理 `ts-reset`

虽然这种特定的打字方式增加了 TypeScript 的可预测性，但与你习惯于 JavaScript 中的行为相比，它可能会受到限制和烦恼。

总计 TypeScript 的 `ts-reset` 库可以帮助实现此目标。  它在全球范围内调整了 TypeScript 的一些类型，包括更新数组，以便在使用 `includes` 和 `indexOf` 时接受任意字符串：

```typescript
readOnlyGenresAsConst.indexOf("jazz"); // No error when `ts-reset` is imported
```

> 代码注释译文　`ts-reset` 导入时没有出错

`ts-reset` 库提供了一种平衡 TypeScript 所提供的严格性和灵活性的方法。  虽然有些开发者可能更喜欢 TypeScript 更严格的方法，但如果你发现只读的数组麻烦，这个库是你工具包中有用的补充，可以使 TypeScript 体验更平滑。 找出 [更多关于 GitHub 上的 `ts-reset` 内容](https://github.com/total-typescript/ts-reset) 号

---

### 电子数字对联合类型

我们现在已经看到两种方法来代表 TypeScript 中的一组相关值：enums 和联合类型。

例如，我们可以代表一张专辑作为 enum 的地位：

```typescript
enum AlbumStatus {
  NewRelease = "NewRelease",
  OnSale = "OnSale",
  StaffPick = "StaffPick",
}
```

或者我们可以把它作为联合类型：

```typescript
type AlbumStatus = "NewRelease" | "OnSale" | "StaffPick";
```

使用联合类型，你将字符串值手动传递到函数。带个安眠药，你通过安眠药成员。

```typescript
logStatus("NewRelease"); // Union
logStatus(AlbumStatus.NewRelease); // Album
```

那么，你什么时候用一个电荷，什么时候用一个联合类型？

#### 重构

enums 的主要好处之一是它们可以很容易地被重塑。  如果需要更改成员名称，只需在一个地方更改。

例如，如果我们想要将 `NewRelease` 改为 `NewAlbum`，我们只需要修改 enum 定义。  我们甚至可以使用 TypeScript 的重构工具，通过重命名符号自动做到这一点。

但如果我们想改变字符串值在联合类型中，我们需要改变每一个使用它的地方。

```typescript
// 3 Changes, one per function call

logStatus("NewRelease");
logStatus("NewRelease");
logStatus("NewRelease");

// 1 Change, in the enum definition

logStatus(AlbumStatus.NewRelease);
logStatus(AlbumStatus.NewRelease);
logStatus(AlbumStatus.NewRelease);
```

#### Enum 成员可以有 JSDoc 评论

TypeScript 支持有 JSDoc 注释的 enums，这可以帮助记录 enum 成员。

```typescript
enum AlbumStatus {
  /**
   * A new release
   */
  NewRelease = "NewRelease",
  /**
   * An album that is on sale
   */
  OnSale = "OnSale",
  /**
   * An album that is a staff pick
   */
  StaffPick = "StaffPick",
}
```

可以在编辑器中看到，当你在 enum 成员上悬停时：

```typescript
logStatus(AlbumStatus.NewRelease); // Hover over NewRelease to see the JSDoc comment
```

> 代码注释译文　翻越新发行，看 JSDoc 的评论

虽然你可以将 JSDoc 的评论加入到联合类型成员中，但是当通过函数的电话时，评论不会在编辑器中显示。

```typescript
logStatus("NewRelease"); // No information provided when hovering over NewRelease
```

> 代码注释译文　悬停超过新释放时未提供信息

#### 元素必须导入

### 练习 3 · 全球打字法引入 `any` 类型

在这项行动中，我们正在与一个名为 `getObj` 的函数合作。函数解析 a JSON 字符串，并将解析对象指定给 `const obj`：

```typescript
const getObj = () => {
  const obj = JSON.parse('{ "a": 123, "b": 456 }');

  return obj;
};
```

目前 `obj` 的类型推断值为 `any`。

在测试用例中，人们期望如果我们尝试访问 `obj.c`，TypeScript 应该投出一个错误。  然而，`@ts-expect-error` 指令没有如预期的那样发挥作用：

```typescript
it("Should return an obj", () => {
  const obj = getObj();

  expect(obj.b).toEqual(456);

  expect(
    // @ts-expect-error c doesn't exist on obj // red squiggly line under @ts-expect-error line
    obj.c,
  ).toEqual(undefined);
});
```

> 代码注释译文　@ts- expect- error 线条下的红色斜线

TypeScript 无法动态分解 JSON 对象，以准确找出它返回的内容。  你的任务是在 `obj` 中添加一个标注，使测试用例能够通过，同时确保我们只能访问现有的属性。

### 解答 3 · 全球打字法引入 `any` 类型

函数类似 `JSON.parse()` 默认返回 `any`.  这就是为什么 `@ts-expect-error` 指令在尝试访问测试用例中的 `obj.c` 时没有找到错误。

为了解决这一挑战，我们需要确保 `obj` 上的 `any` 类型被压制。

通过在 `getObj` 函数内部增加一个类型标注到 `obj`，我们可以在没有任何问题的情况下，覆盖 `any` 类型。  在这种情况下，`a` 和 `b` 都是数字：

```tsx
const getObj = () => {
  const obj: {
    a: number;
    b: number;
  } = JSON.parse('{ "a": 123, "b": 456 }');

  return obj;
};
```

有了这一变化，测试就如预期的那样通过。

#### 使用 `ts-reset` 库

将类型标注加到 `obj` 的做法存在相关风险。例如，如果 `JSON.parse` 被调用到一个不包含属性在 `obj` 类型标注中的对象上，TypeScript 就不会产生错误，直到运行时。

为了解决这一问题，`ts-reset` 库可以使用：

```typescript
import "@total-typescript/ts-reset";
```

此库将覆盖一些函数的全局打字。与 `ts-reset` 相比，`JSON.parse()` 现在返回 `unknown` 类型而不是 `any`。这迫使你在使用解析数据之前缩小类型，防止意外 `any` 类型在你的应用程序中扩散。

`ts-reset` 库也与 Zod 合作良好，以及平庸的老式类型收窄技术，例如使用 `in` 的 `if` 语句。

无论是使用 Zod 还是平凡的老式类型收窄技术，`ts-reset` 库都是控制你的类型的绝佳方法。

### 练习 8 · 注释函数错误

考虑一个名为 `getUserFromLocalStorage` 的函数，它取一个 `id`，并返回 `localStorage` 的用户对象：

```typescript
const getUserFromLocalStorage = (id: string) => {
  const user = localStorage.getItem(id);
  if (!user) {
    return undefined;
  }

  return JSON.parse(user);
};
```

这个函数可以在两种情景中的任何一种中抛出错误：首先，由于从 `localStorage` 中检索到的数据格式不正确，当出现 `SyntaxError` 时会抛出错误。  第二，如果出现 `DOMException` 因异常 DOM 事件而发生。

我们试图通过定义一个类型 `PossibleErrors` 来概括这些可能的错误如下：

```typescript
type PossibleErrors = SyntaxError | DOMException;
```

理想的情况是，我们应该能够对 `getUserFromLocalStorage` 返回一个 `user` 或扔出一个 `PossibleErrors` 类型所代表的错误进行注释。

然而，实际上当我们将这个函数呼叫包在一个 `try-catch` 块中时，`catch` 块的错误参数 `e` 被打成 `unknown`。

```typescript
// outside of the function

try {
  const user = getUserFromLocalStorage("user-1");
} catch (
  // How do we make this typed as PossibleErrors?
  e
) {}
```

> 代码注释译文　函数范围以外 ｜ 我们如何把这个打成可能的错误？

你的挑战就是确定类型 `e` 如何作为 `PossibleErrors` 所代表的类型之一。 注意没有特定的标注，所以有不同的方法来解决这个问题。

最佳解决办法是实施一个类型，它将返回 `data` 或具体的 `error`，并更新 `getUserFromLocalStorage` 的实施，以包括自己的试捕渔获物。

这场练习很艰难，可能要求你重新审视你以前章节中学到的东西！

### 解答 8 · 注释函数错误

与一些语言不同，TypeScript 不使用可以描述潜在错误的 `throws` 语法。  目前无法具体说明函数可能投出的哪类错误：

```tsx
// This won't work!
const getUserFromLocalStorage = (id: string): throws PossibleErrors => {
  // ...
};
```

> 代码注释译文　这行不通的！

此外，TypeScript 不允许渔获条款的标注。  你不能直接注释 `e`，必须是特定的类型错误：

```typescript
// This won't work!

try {
  const user = getUserFromLocalStorage("user-1");
} catch (e) {
  // You can't annotate 'e' like this
  e: PossibleErrors; // red squiggly line under PossibleErrors
}
```

> 代码注释译文　这行不通的！ ｜ 你不能这样给"你"做笔记 ｜ 可能错误下的红色斜线

这意味着我们必须做一些额外工作，以可识别的模式处理错误。

#### 使用 `instanceof` 处理错误

解决这个问题的一个方法是使用 `instanceof` 来检查错误是否为特定的类型：

```tsx
// inside the `catch` block

if (e instanceof SyntaxError) {
  // Handle SyntaxError
}

if (e instanceof DOMException) {
  // Handle DOMException
}
```

> 代码注释译文　`catch` 块内 ｜ 处理语法错误 ｜ 处理 DOM 例外

此解决方案将有效，但它需要你的函数的用户处理错误而不是函数本身。

#### 使用类型处理错误

更好的解决方案是使用类型来捕捉函数内部的必要信息。

`Result` 类型是一种可辨识结合，包括函数成功时为 `true` 的 `success` 属性，而非功能时为 `false` 属性。  当函数成功时，`data` 属性将包含数据。  当它不是时，`error` 属性将包含特定错误：

```tsx
type Result =
  | {
      success: true;
      data: any;
    }
  | {
      success: false;
      error: SyntaxError | DOMException;
    };
```

有了 `Result` 类型的创建，我们就可以用它来注释 `getUserFromLocalStorage` 函数的返回类型。  在函数内部，我们可以添加一个 `try-catch` 块，可以安全访问 `localStorage`，并妥善处理成功和错误案例：

```typescript
const getUserFromLocalStorage = (id: string): Result => {
  try {
    const user = localStorage.getItem(id);
    if (!user) {
      return {
        success: true,
        data: undefined,
      };
    }

    return {
      success: true,
      data: JSON.parse(user),
    };
  } catch (e) {
    if (e instanceof DOMException) {
      return {
        success: false,
        error: e,
      };
    }
    if (e instanceof SyntaxError) {
      return {
        success: false,
        error: e,
      };
    }
    throw e;
  }
};
```

虽然这是一个动词性解决方案，但它为用户提供了更好的体验。  函数投出错误的可能性较小，如果投出错误，则会处理错误。  这个 `Result` 类型模式在自己的应用中是很好的采用！

# 14. 类型你无法控制

在最后一章中，我们简要讨论了如何创建声明文件，可以用来将类型添加到你的项目中。  现在我们将扩大讨论范围，将你无法控制的类型包括进来。  这包括 JavaScript 特性的类型，Node.js，DOM，以及流行的第三方库。

## TypeScript 编译器选项

让我们从一些 `tsconfig.json` 选项开始，这些选项决定 TypeScript 允许你在你的项目中使用的语言特征。

### `target`

`target` 选项指定 TypeScript 生成 JavaScript 代码时应当瞄准的 ECMAScript 版本。  TypeScript 型舰艇，拥有各种 `.d.ts` 声明文件，对应不同的 ECMAScript 型。

例如，如果你正在构建一个必须支持旧浏览器的网页应用程序，你可能会设置 `target` 到 `ES5`：

```json
{
  "compilerOptions": {
    "target": "ES5"
    // other options...
  }
}
```

> 代码注释译文　其他选项..。

`ES5` 作为目标，TypeScript 只允许你使用与 ECMAScript 5.兼容的特性。  这意味着你将无法使用后来引入的语言特征。

例如，试图调用 `.replaceAll()` 字符串方法将会导致一个错误：

```tsx
const songTitle = "Run Run Run";

songTitle.replaceAll("Run", "Bye"); // red squiggly line under replaceAll

// hovering over replaceAll shows:
Property 'replaceAll' does not exist on type '"Run Run Run"'. Do you need to change your target library? Try changing the `lib` compiler option to es2021 or later.
```

> 代码注释译文　replaceAll 下的红色斜线 ｜ 悬停显示于 replaceAll：

如错误消息所示，TypeScript 承认 ECMAScript 5 中不能提供 `replaceAll` 方法，建议将其改为支持它的后期版本。

在这种情况下，将 `target` 改为 `ES2021` 或以后的，可以使用 `.replaceAll()` 方法。

### `lib`

错误消息中的另一个建议是更新 `lib` 编译器选项。  `lib` 选项允许你指定 TypeScript 在编译时应当包含的内置类型定义中的数组，同时仍然针对特定的 ECMAScript 版本。  然而，`lib` 设定会接受的更多。

例如，如果正在构建一个网页应用程序，你会想要将 `DOM` 和 `DOM.Iterable` 选项包含在 `lib` 数组中：

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"]
    // other options...
  }
}
```

> 代码注释译文　其他选项..。

`DOM` 选项从 `lib.dom.d.ts` 中引入了类型定义，这些定义对应 DOM API，而 `DOM.Iterable` 则将注入 `symbol.iterator` 的全局接口添加到 DOM 节点中，使其具有可执行性：。

值得注意的是，默认情况下，`lib` 选项是根据 `target` 设置设定的，但 TypeScript 团队建议明确指定所有选项为最佳做法。

#### `target` 和 `lib` 将不填充

`target` 指定 ECMAScript 版本，`lib` 指定类型定义包含，因此，以下配置似乎会给 JavaScript 的旧版本带来更新的特性：。

```tsx
// inside tsconfig.json
{
  "compilerOptions": {
    "target": "ES5",
    "lib": ["ES5", "DOM", "DOM.Iterable"],
    // other options...
```

> 代码注释译文　内侧 tsconfig.json 中 ｜ 其他选项..。

然而，TypeScript 无法在旧环境中不支持的"下层"或多填充功能。

想想这个例子，我们希望使用 `string.replaceAll` 等新 JS 特性，可选择与 `?.` 连锁，以及无效与 `??` 连锁，同时瞄准 `ES5`：

```tsx
// API's are NOT transformed
const str = "Hello, world!";

str.replaceAll("Hello,", "Goodbye, cruel");

// Syntax IS transformed:
const searchSongs = (input?: { search?: string }) => {
  // Optional chaining
  const search = input?.search;

  // Nullish coalescing
  const defaultedSearch = search ?? "Hello";
};
```

> 代码注释译文　API's 是 NOT 转换 ｜ 语法 IS 转换： ｜ 可选链条 ｜ 零星结缔

TypeScript 转录此代码时，它只会改变语法——在这种情况下，可选的链式和无序的联结。

API 方法不以任何方式进行多填充或变形，而是按原样保留。  如果代码运行在不支持这些特性的环境中，这可能导致运行时错误。  在这种情况下，`replaceAll` 将不会被转换，并且会在一个不支持它的 ES5 - 仅限环境中抛出一个错误。

如前所述，保持你的 `target` 和 `lib` 选项同步是一个好主意。  这保证了你只使用目标环境中可用的特性，并且帮助避免了与不支持的 APIs 存在的潜在问题。

### `skipLibCheck`

即使排除 `node_modules` 被 TypeScript 检查，编译器也会继续检查你使用的库的类型定义。

这种行为由 `tsconfig.json` 文件中的 `skipLibCheck` 选项控制。 默认情况下，`skipLibCheck` 被设定为 `false`，这意味着 TypeScript 会为你项目中的所有 `.d.ts` 文件执行类型检查。

然而，在你的 TypeScript 项目中设置 `true`，是一个好主意：

```json
{
  "compilerOptions": {
    "skipLibCheck": true
    // other options...
  }
}
```

> 代码注释译文　其他选项..。

设置 `skipLibCheck` 到 `true` 可以显著加快编译过程。  大多数项目不会有很多自定义声明文件，而且你不太可能对随你的依赖关系而来的 `.d.ts` 文件进行修改。

速度和确保类型正确性之间是平衡的，但在这种情况下，使 `skipLibCheck` 成为能力的好处大于使其关闭的缺点。

## 类型绝对端的第三方库

TypeScript 舰载类型为最基本库，但并不覆盖外面的每一个库。  你见过如何创建自己的 `.d.ts` 文件，用于将类型添加到你的项目中，但有可能会有一个更简单的解决方案。

[`DefinitelyTyped` GitHub 仓库](https://github.com/DefinitelyTyped/DefinitelyTyped) 为众多不自行运送定义的流行 JavaScript 库提供了高质量的类型定义。

通过安装一个包含 `@types/` 和你的库作为 dev 依赖的软件包，你可以添加 TypeScript 能够立即使用的定义类型。

例如，说你是在使用 `diff` 库来检查两个字符串之间的差异：

```tsx
import Diff from "diff"; // red squiggly line under "diff"

const message1 = "Now playing: 'Run Run Run'";
const message2 = "Now playing: 'Bye Bye Bye'";

const differences = Diff.diffChars(message1, message2);
```

> 代码注释译文　红色的条纹，在“diff”下

TypeScript 在 `import` 语句下方报告了一个错误，尽管该库在每周超过40百万次的NPM安装中已经安装过了：

```tsx
// hovering over "diff" shows:
Could not find a declaration file for module 'diff'. Try `npm install --save-dev @types/diff` if it exists or add a new declaration (.d.ts) file containing `declare module 'diff';`
```

> 代码注释译文　悬停超过“ diff” 显示：

由于我们使用 `pnpm` 而不是 `npm`，我们的安装命令看起来像这样：

```bash
pnpm i -D @types/diff
```

一旦从 DefinitelyTyped 安装了类型定义，TypeScript 将识别 `diff` 库，并为它提供类型检查和自动完成：

```tsx
// hovering over differences shows:
const differences: Diff.Change[];
```

> 代码注释译文　悬停显示差异：

### 用 `@types/node` 键入 Node.js

不只是专业库在 `DefinitelyTyped` 中拥有类型定义。

尽管 Node.js 本身是写在 JavaScript 中的，但它有自己的 APIs 的套装，TypeScript 默认时并不知道。

`DefinitelyTyped` repo 包括一个名为 `@types/node` 的软件包，它为 Node.js - 特异性 APIs 带来了类型定义，包括 `process` 和 `fs` 等全局对象用于文件系统功能。

如果你正在构建一个 Node.js 应用程序，你肯定想要安装 `@types/node` 作为 dev 依赖。

`DefinitelyTyped` 寄存器拥有类型，可容纳数千个流行库，但如果你最终找到一个没有覆盖的库，你总是可以创建自己的类型定义来贡献！

## 类型与库同船

现在我们已经谈论了如何在第三方库中加入类型，让我们看看库是如何用自己的类型来进行航行的。

例如，我们将看看 Zod – 一个流行的库，它允许在运行时构建和验证数据对象。

运行安装命令 `pnpm i zod` 之后，`node_modules` 目录下将创建一个 `zod` 子目录。其中将找到一个 `package.json` 文件，该文件包含一个 `types` 键，指向该库的类型定义。

```tsx
// inside node_modules/zod/package.json
{
  "types": "index.d.ts",
  // other keys...
}
```

> 代码注释译文　节点/分区/包装内。 json ｜ 其他密钥..。

在 `index.d.ts` 中包含 `zod` 库的类型定义：

```tsx
// inside node_modules/zod/index.d.ts
import * as z from "./external";
export * from "./external";
export { z };
export default z;
```

> 代码注释译文　节点/分区/index.d.ts 内

此外，`lib`文件夹中的每个`.js`文件都有对应的`.d.ts`文件，该文件包含 JavaScript 代码的类型定义。

虽然一个库不需要将 `types` 密钥纳入其 `package.json` 文件中，但确实让开发者更容易遵循库的类型定义。

无论是在 `node_modules` 内部还是你自己的代码，只要你有 `.js` 文件并有相应的 `.d.ts` 文件，TypeScript 就可以为库提供类型检查和自动补全。

### 打入非代码文件

在 Webpack 等一些环境中，可以将像图像这样的导入非编码文件最终被并入带有字符串标识符的捆绑中。

考虑这个例子，多个 `.png` 图像被导入。TypeScript 通常不会将 PNG 文件识别为模块，因此在每个导入语句下都会报告错误。

```tsx
import pngUrl1 from "./example1.png"; // red squiggly line under "./example1.png"
import pngUrl2 from "./example2.png"; // red squiggly line under "./example2.png"
import pngUrl3 from "./example3.png"; // red squiggly line under "./example3.png"
import pngUrl4 from "./example4.png"; // red squiggly line under "./example4.png"

// hovering over "./example1.png" shows:
Cannot find module './example1.png' or its corresponding type declarations.
```

> 代码注释译文　红色的条状线条，在"./例 1.png"下。 ｜ 红色的条状线条，在"./例 2.png"下。 ｜ 红色的条状线条，在"./例 3.png"下。 ｜ 红色的条状线，在"./例 4.png"下。 ｜ 悬停显示“ ./ 示例 1. png ”：

恰好如此，`declare module` 语法也可以用来声明类型对像图像或 JSON 文件这样的非编码文件。

为了支持 `.png` 的导入，创建一个新的文件 `png.d.ts`。在该文件中，我们将从 `declare module` 开始，但由于我们不能使用相对模块名称，我们将使用一个通配符 `*` 来匹配任何 `*.png` 文件。在声明中，我们将说 `png` 是一个字符串，并将其作为默认导出：

```tsx
// inside png.d.ts
declare module "*.png" {
  const png: string;

  export default png;
}
```

> 代码注释译文　内 png.d.ts 中

随着 `png.d.ts` 文件的到位，TypeScript 将识别导入的 `.png` 文件为字符串，而不报告任何错误。

模块的申报中使用通配符，是了解在 TypeScript 项目中与非 JavaScript 文件合作的好伎俩。

## 声明文件错觉

现在已经看到声明文件背后的"Hows"和"whys"的多个例子，我们以一些关于这个话题的最后想法来结束这一章。

常见的误解是，TypeScript 项目应该拥有其 `.d.ts` 文件内的所有类型定义。 设想 `index.ts` 文件将拥有执行文件，`types.d.ts` 文件将包含执行的类型定义：

```tsx
// index.ts
import { Example } from "./types";

type Example2 = Example;

// types.d.ts
export type Example = string;
```

这不是一个好的方法做事情。声明文件并不是类型的全覆盖位置。 一种 `.d.ts` 文件应该用于对 TypeScript 的作用域进行全局修改，或者用于描述 JavaScript 来添加类型检查。 毕竟，声明文件提供了一种环境背景，而这种环境是全球性的。

更好的办法是将类型保留在 `.ts` 文件中，仿佛它们属于普通模块。  由于 `skipLibCheck` 应该在你的 `tsconfig.json` 文件里设置为 `true`，TypeScript 将不会在你的项目中的 `.d.ts` 文件上执行类型检查。 将你的类型保存在 `.ts` 文件内，将确保你的代码被正确类型 - 检查。

好消息是从 `.d.ts` 到 `.ts` 文件的过渡很简单——只需将 `types.d.ts` 重命名为 `types.ts`，并更新你项目中的导入语句。  如果 TypeScript 找到错误，它会提醒你，如果你使用 `.d.ts` 文件就不会发生。

要记住的经验法则是，你应该保留 `.ts` 文件中的类型定义，并且只使用 `.d.ts` 文件进行全局修改或 JavaScript 描述。

## 练习

### 练习 2 · 迭代 DOM 节点

我们在这里选择了所有在 `document.querySelectorAll` 页面上的 `div` 元素。由此产生了 `NodeList`，由 `HTMLDivElement` 组成：

```tsx
const elements = document.querySelectorAll("div");
```

接下来，我们试图绕过 `elements` 中的每个元素：

```tsx
for (const element of elements) {
  // red squiggly line under elements
  element.innerHTML = "Hello World!";
}
```

> 代码注释译文　元素下红色的斜线

但是，TypeScript 在 `elements` 下引起一个错误：

```tsx
// hovering over "elements" shows:
Type 'NodeListOf<HTMLDivElement>' must have a '[Symbol.iterator]()' method that returns an iterator.
```

> 代码注释译文　悬停超过"元素"显示：

此错误是由于我们 TypeScript 配置文件 `tsconfig.json` 中的配置错误所致。

目前，配置如下：

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "esModuleInterop": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "lib": ["ES2022", "DOM"]
  }
}
```

你的任务是确定这个错误背后的原因，并更新 tsconfig.json 以使代码按预期运行。

### 解答 2 · 迭代 DOM 节点

TypeScript 给我们一个错误，因为它不承认 `elements` 是可移动的对象。为了使 DOM 节点可以移动，我们需要在 `lib` 选项中明确包括 `DOM.Iterable`：

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "esModuleInterop": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"]
  }
}
```

值得注意的是，如果你不指定 `lib` 选项，默认情况下 `DOM.Iterable` 会被包含在内。然而，明确说明哪些库被列入，有助于防止以后出现潜在问题，特别是在 Node.js 等不同环境中运作时。通过将 `ES2022`，`DOM`，`DOM.Iterable` 纳入你的 TypeScript 配置，你将做好充分准备，在你的网络开发项目中处理 DOM 迭代。

### 将它放在一起：A Generic `Result` 类型

把这些概念集合起来，创造一个泛型 `Result` 类型。  这是 TypeScript 中处理成功和错误状态的常见模式。

首先，我们定义 `Result` 类型：

```tsx
type Result<TResult, TError extends { message: string } = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };
```

这里，`Result` 是接受两个类型参数 `TResult` 和 `TError` 的泛型类型，返回一个可辨识联合类型，其中第一个分支代表一个成功的操作，第二个分支代表一个不成功的操作。

`TError` 类型参数受限制于一个带有 `message` 属性的天体，默认为 `Error` 类型。  这意味着如果需要，你可以在更具体的错误类型中通过，比如 `TypeError` 或 `SyntaxError`。

现在，我们可以使用 `Result` 类型来表示一个操作的结果，它可以成功或者失败：

```tsx
const createRandomNumber = (): Result<number> => {
  const num = Math.random();

  if (num > 0.5) {
    return {
      success: true,
      data: 123,
    };
  }

  return {
    success: false,
    error: new Error("Something went wrong"),
  };
};
```

在这个例子中，`createRandomNumber` 返回一个 `Result` 类型，它代表一个随机数字，如果数字小于 0.5，则它要么成功生成，要么错误。

当我们使用 `createRandomNumber` 时，TypeScript 将基于返回值推断结果的类型，并使用类型收窄于 `.success` 来确定操作是否成功：

```tsx
const result = createRandomNumber();

if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error.message);
}
```

这可以成为处理应用程序中的成功和错误状态的强大模式，并且可以帮助你避免使用 `try-catch` 块来支持更明确的错误处理。

# 15. CommonJS vs. 互联网文件馆的存檔，存档日期 2013-09-02. ES 模块

JavaScript 仍然是非常年轻的语言。 其年轻化最明显，当你看你是如何模块化你的代码。截至 2024 年，写作时间，JavaScript 中存在_2_方式将你的代码模块化：CommonJS (CJS)和 ECMAScript 模块 (ESM)。

了解这两个模块系统之间的差异，以及它们如何相互操作，对于写现代 JavaScript 应用程序至关重要。

## 概览

CommonJS 是最早出现，并且是创建的，用于与 Node.js 一起使用。  它引入了用于导入模块的 `require` 函数，以及用于导出功能的 `module.exports` 对象。  CJS 模块有自己的作用域，这有助于防止与全球作用域的意外相互作用。

```javascript
// an import statement in CommonJS:
const module = require("module");

// an export statement in CommonJS:
module.exports = "Hello, world!";
```

> 代码注释译文　CommonJS 中的导入语句： ｜ CommonJS 中的导出语句：

ECMAScript 模块，常被称为 ES 模块或 ESM，后来作为 ECMAScript 标准的一部分运抵。  ESM 采用了使用 `import` 和 `export` 语句的更宣示语法：

```javascript
// an import statement in ESM:
import module from "module";

// an export statement in ESM:
export default "Hello, world!";
```

> 代码注释译文　ESM 中的导入语句： ｜ ESM 中的导出语句：

ESM 系统的设计在浏览器和 Node.js 环境中都无缝工作，为 JavaScript 提供了统一的模块系统。

然而，在生态系统中仍然有 CommonJS 的痕迹。许多现有的库和代码库都严重依赖 CJS，即使使用捆绑器和用 ESM 语法写代码，你也可能发现输出仍然以 CommonJS 格式进行。使事情更混乱，一些用 CommonJS 写成的 NPM 包可以在 ESM 中工作，但不能相反。

本章的目标是为将来的应用代码中所有内容都是 ES 模块的将来做好准备，同时为你提供工具来处理任何可能遇到的互操作性问题。

## 将 ESM 导入到 CommonJS 系统

让我们看看一个非常典型的错误，它在同一项目中与 CommonJS 和 ES 模块同时工作时会出现。

考虑这两个 JavaScript 文件：

我们这里有 `esm-module.js`，是使用 `export default` 到导出的模块，在 ESM 语法中是值：

```tsx
// esm-module.js
const hello = () => {
  console.log("Hello from Matt!");
};
export default hello;
```

然后在 `index.js` 内部，`esm-module.js` 文件的导入使用 `require` 语句：

```tsx
// index.js
const esModule = require("./esm-module.js"); // cjs require

const main = async () => {
  esModule.default();
};

main();
```

> 代码注释译文　所需费用

还有一个带有 `dev` 脚本的 `package.json` 文件。 脚本调用 `nodemon`，这个工具在文件有修改时会自动重运行我们的应用程序。

然而，当脚本与 `npm run dev` 命令运行时，我们从 `esm-module.js` 文件得到一个错误：

```typescript
export default hello;
^^^^^^
SyntaxError: Unexpected token 'export'
```

问题是 `index.js` 文件是用 CommonJS 语法写成的，它试图用 ES 模块语法 `export default` 来输出导入的东西。

以下是这些文件的简化视图：

```javascript
// index.js
const esModule = require("./es-module.js");

// esm-module.js
export default "Hello, world!";
```

### 正在用 `await import` 修正错误

为了纠正这个错误，我们需要用这种方式来修复，我们导入 `index.js` 中的 `esm-module.js` 文件。

与其在 CommonJS `require` 语法中原导入语法，不如使用 `await import` 语法。  这是一个动态的导入语句，Promise 返回指定的模块的模块命名空间对象。

由于语法是 async，因此应该像这样在 aync 函数内部使用：

```tsx
// inside index.js
const main = async () => {
  const esModule = await import("./esm-module.mjs");
  esModule.default();
};
main();
```

> 代码注释译文　内索引.js

使用 `await import` 语法是将 ES 模块 - 兼容材料导入 CommonJS 系统的初级方法。

然而，仅此修改并不能消除错误。  `await import` 语法既能瞄准 CommonJS 和 ES 模块，又能默认 Node.js 将目标作为 CommonJS 文件处理。

我们需要明确告诉 Node.js 我们的文件是 ES 模块我们可以通过将文件扩展名更改为 `.mjs` 来做到这一点：

```tsx
const esModule = await import("./esm-module.mjs");
```

Node.js 通过使用 `.mjs` 扩展，承认文件是 ES 模块。 这使得我们可以利用其中的 `import` 和 `export` 语句。

做了这些修改后，我们的代码就如预期的那样运行。

## 将 CommonJS 导入到 ESM 系统

在将 ESM 导入 CJS 的同时，需要与 `await import` 语法进行一些工作，并将文件重命名为 `.mjs`，将 CommonJS 导入 ESM"just works"。

这里有 `index.mjs` 文件它从 `commonjs.cjs` 中产生导入 `hello`，并在 `main` 函数中使用：

```tsx
//index.mjs
import hello from "./cjs-module.cjs";

const main = async () => {
  hello();
};

main();
```

`cjs-module.js` 文件使用设置 `module.exports` 到 `hello` 函数的 CommonJS 语法：

```tsx
// cjs-module.cjs
const hello = () => {
  console.log("Hello!");
};

module.exports = hello;
```

运行此代码不会出错。

这里要记住的要点是，直接将 CommonJS 导入到一个 ESM 系统中是支持的，但是如果没有额外的步骤，则相反的情况是不真实的。

## `This Expression is Not Callable`

当在 TypeScript 中写入 ESM 模块时，你可能会遇到一个错误，上面写着 `This expression is not callable`。此错误发生在你试图调用从模块导入的函数时。

例如，这个 `index.ts` 使用 `await import` 语法从 `esm-module.js` 中导入 a 函数：

```tsx
// inside index.ts

const main = async () => {
  const esModule = await import("./esm-module.mjs");

esModule.default(); // red squiggly line under default
};
main();

// hovering over default shows:
This expression is not callable.
```

> 代码注释译文　指数值内 ｜ 默认情况下的红色斜线 ｜ 悬停显示默认值：

TypeScript 知道 `esModule` 是从模块进口的，从悬停上面看到：

```tsx
// hovering over esModule shows:
const esModule: {
  default: typeof import("src/esm-module");
};
```

> 代码注释译文　悬停显示于 esModule：

在 `esm-module.ts` 文件内部，我们有一个名为 `hello` 的函数，我们作为默认导出出口：

```tsx
const hello = () => {
  console.log("Hello!");
};
export default hello;
```

尽管文件是汇编成 JavaScript 的 TypeScript 文件，TypeScript 不承认它应该将 `esm-module.ts` 文件视为 ES 模块。

### 名称 ES 模块以 `.mts` 命名

为了解决这个问题，我们需要告诉 TypeScript，正在导入的 `esm-module` 文件是 ES 模块。  要做到这一点，我们需要将文件重命名为 `esm-module.mts`。

通过这个更改，当 TypeScript 编译文件时，它会生成一个 `esm-module.mjs` 文件。  这意味着我们还需要更新 `index.ts` 文件中的导入：

```tsx
// index.ts
const main = async () => {
  const esModule = await import("./esm-module.mjs"); // Dynamic import
  esModule.default();
};
main();
```

> 代码注释译文　动态导入

TypeScript 完成此编译，得益于 TypeScript 中的 `moduleNodeNext` 和 `moduleResolutionNodeNext` 配置：

```tsx
{
  compilerOptions: {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "isolatedModules": true,
}
```

如果没有这些配置，TypeScript 将假设文件是 CommonJS 文件，并且需要你使用 `esModule.default.default()` 访问默认的导出。  如果你在代码库中碰到过双 `default`，现在你知道为什么了。

然而，当文件扩展为 `.mts` 时，`esModule.default()` 会正确运行。

注意 `index.ts` 文件内部，调用 `esModule.default()` 是因为 `esm-module.mts` 内部的 `export default` 语法而强制的。  如果将导出更改为 `export const hello`，则会与 `index.ts` 文件的 `esModule.hello` 一起访问。

理解 TypeScript 如何识别 CommonJS 和 ESM 文件，对于识别两个模块系统合并时出现的错误很重要。

## 浏览器无法使用 CommonJS

需要知道的一个重要问题是浏览器不能运行 CommonJS 的 `require` 呼叫。 这个问题在使用 TypeScript 时变得特别明显。

这里有一个 `example.ts` 文件，`run.js` 的导入 a 函数并执行：

```tsx
// example.ts
import run from "./run.js";
run("Hello!");
```

虽然这个代码看起来使用 ES6 导入语法，但默认 TypeScript 会用 `require()` 的调用将这个转写到 CommonJS 语法：

```tsx
// dist/example.js
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const run_js_1 = require("./run.js");
(0, run_js_1.run)("Hello!");
```

让我们看看，当我们试图在浏览器中运行此功能时，在 `index.html` 文件中将 `dist/example.js` 添加到脚本标记中时会发生什么：

```html
<script src="dist/example.js"></script>
```

在浏览器环境中试图加载此内容时，会出现错误：`exports is not defined`。

此错误的发生是因为转录 JavaScript 代码包括引用 `exports`，它是由该定义提供的全球对象。Node.js 运行时。  然而，`exports` 在浏览器环境中并不存在，导致 JavaScript 代码失败。

### 配置 TypeScript 到输出 ESM

为了修复这一点，我们需要告诉 TypeScript 输出 ES6 模块而不是 CommonJS。

首先，将 `.ts` 文件重命名为 `.mts`，以表示它是 TypeScript 模块文件。  这个更改将使 TypeScript 输出一个 `.mjs` 文件，其中包含 ES6 导入 / 导出语法，现代浏览器支持这个语法。

在编译 `.mts` 文件后，`script` 标签需要更新，以指向 `.mjs` 文件，同时添加 `type="module"` 属性：

```html
<script type="module" src="dist/example.mjs"></script>
```

现在在浏览器中重新装入页面时，`hello` 会按预期打印到控制台。 浏览器理解 ESM，并适当加载资源。

## 执行正确的模块语法

正如我们在上述例子中所看到的，知道你在 TypeScript 中释放的代码是 CommonJS 还是 ESM 代码，可能会让人困惑。

仅仅写 `export default` 或 `export =` 是不够的，因为 TypeScript 符合节点的框架，它对于 CommonJS 或 ESM 模块是什么有其独特的解释。

TypeScript 符合节点的框架，它对于 CommonJS 或 ESM 模块是什么有不同的解释。  所以单写 `export default` 或 `export =` 是不够的。

为了告诉 TypeScript 执行正确的模块语法，`verbatimModuleSyntax` 选项可以添加到 `tsconfig.json` 文件中：

```tsx
// tsconfig.json
{
  "compilerOptions": {
    "module": "NodeNext",
    "verbatimModuleSyntax": true
    ...
```

`verbatimModuleSyntax` 一旦被添加并设置为真，TypeScript 在使用不正确的语法时会显示错误。

例如，考虑使用 `export default` 语法的这个文件 `cjs-module.ts`：

```tsx
// cjs-module.ts
const hello = () => {
  console.log("Hello!");
};

export default hello; // red squiggly line under export default hello
```

> 代码注释译文　导出默认的问候下红色的条状线

`verbatimModuleSyntax` 启用后，TypeScript 会在 `export default` 行下显示一个错误，该错误告诉我们我们正在将语法混合在一起：

```tsx
// hovering over export default hello shows:
ESM syntax is not allowed in a CommonJS module when 'verbatimModuleSyntax' is enabled.
```

> 代码注释译文　悬停超过导出默认的 Hello 显示：

为了修复这个问题，我们需要使用 `export =` 的语法：

```tsx
// cjs-module.ts

const hello = () => {
  console.log("Hello!");
};
export = hello;
```

尝试使用ESM导入时，将显示警告。

```tsx
import { z } from "zod"; // rsl under import statement

// hovering over the import shows:
ESM syntax is not allowed in a CommonJS module when 'verbatimModuleSyntax' is enabled.
```

> 代码注释译文　导入语句下的 rsl ｜ 悬停显示导入：

这个功能在你想要精确地描述你使用的语法和你生成的 JavaScript 时很有帮助。

在以下各节中，我们会保留 promial 模块语法的启用，因为我们发现当你想要完全采用 ESM 或 CommonJS 时，如何调整一些默认设置。我们还将研究如何让 TypeScript 和 Node.js 都了解正在发生的事情。

## 默认将 `.ts` 文件作为 ESM 处理

为了配置 TypeScript 在 TypeScript 和节点默认情况下采用 ESM，可以进行快速配置的改变。

`package.json` 文件内部，增加一个 `type` 字段，并将其设置为 `module`：

```json
// package.json
{
  "name": "my-project",
  // ... other settings ...
  "type": "module"
}
```

更改后，TypeScript 和 NodeJS 默认会将你的文件作为 ESM 处理，而无需将你的全部文件重命名为 `.mts`。

之所以改变的原因是 TypeScript 遵循了节点处理模块类型时的行为。 默认情况下，节点会查看它正在导入的文件最近的 `package.json` 文件。  如果看到 `type` 设置为 `module`，节点会将文件当作里面有 `import` 和 `export` 的语句一样对待。  否则，它会默认为 CommonJS。

添加 `type: module` 是所有新项目的建议做法，即使在将旧项目迁移到 ESM 时也是如此。

## 将 ESM 语法翻译为 CJS 语法

举例来说，假设我们没有在 `package.json` 文件中指定 `type: module` 字段。  这意味着 TypeScript 默认会将文件作为 CommonJS 文件处理。

这里我们有 `index.ts`，使用 ESM `import` 语句到导入 a 模块从 `other-module.ts` 中，但用 TypeScript 的错误消息：

```tsx
// index.ts
import otherModule from "./other-module.js"; // red squiggly line under otherModule

const main = async () => {
  otherModule();
};

main();

// hovering over otherModule shows:
ESM syntax is not allowed in a CommonJS module when 'verbatimModuleSyntax' is enabled.
```

> 代码注释译文　otherModule 下的红色斜线 ｜ 悬停显示于 otherModule：

以下是 `other-module.js` 的外观，包括导出使用 ESM 语法的错误：

```tsx
const hello = () => {
  console.log("Hello!");
};
export default hello; // red squiggly line under export statement

// hovering over export statement shows:
ESM syntax is not allowed in a CommonJS module when 'verbatimModuleSyntax' is enabled.
```

> 代码注释译文　导出语句下的红色斜线 ｜ 悬停多于导出语句显示：

### 使用 `require` 将输入为 `any`

传统的解决这个问题的固定方式是使用 `require` 而不是 `import` 在 `index.ts` 中，使用 `module.exports` 而不是 `export default` 在 `other-module.ts` 中：

```tsx
// index.ts
const otherModule = require("./other-module.js");
const main = async () => {
  otherModule();
};
main();

// other-module.ts
const hello = () => {
  console.log("Hello!");
};

module.exports = hello;
```

然而，随着这些变化，当我们悬停在 `index.ts` 的 `otherModule` 上，我们可以看到 TypeScript 已经将 `otherModule` 打入 `any`：

```tsx
// hovering over otherModule shows:
const otherModule: any;
```

> 代码注释译文　悬停显示于 otherModule：

这是因为 TypeScript 将 `require` 当作返回 `any` 的函数：

```tsx
// hovering over require shows:
var require: NodeRequire (id: string) => any
```

> 代码注释译文　悬停超过需要显示：

为了在进出口 CommonJS 模块时获得更好的打字，有更好的语法可以使用。

### 进出口 CommonJS 模块

在导出一个 CommonJS 模块时，TypeScript 倾向于使用 `export =` 语法而不是 `module.exports`：

```tsx
// other-module.ts
const hello = () => {
  console.log("Hello!");
};

export = hello;
```

然后，当你去导入时，CJS 模块，而不是用 `const` 来创建一个带有 `require` 的变量，而是像这样使用 `import` 与 `require` 函数：

```tsx
// index.ts
import otherModule = require("./other-module.js");
const main = async () => {
  otherModule(); // red squiggly line under otherModule
};
main();
```

> 代码注释译文　otherModule 下的红色斜线

这些语法变化将使 TypeScript 能够推断输出的模块中的正确类型，但只支持顶级导入。

### 多个导出和导入

为了导出的多个事物，一个对象可以用于 `export =` 语法：

```tsx
// other-module.ts

export = {
  hello: helloFunction,
  goodbye: goodbyeFunction,
};
```

然后，将顶级的 `otherModule` 从下列部分导入，然后进行结构解析：

```tsx
// index.ts
import otherModule = require("./other-module.js");
const { hello, goodbye } = otherModule;
```

现在编译代码时，导入和导出语句将转换为熟悉的 CommonJS `require` 和 `module.exports` 语法。

这个语法一开始可能看起来有些奇怪，但这是 TypeScript 策略的一部分，用来弥合 CommonJS 和 ECMAScript 模块之间的空隙。

## Node.js 项目配置输出

正如我们所见，TypeScript 会直接将一个 `.cts` 文件编译成一个 `.cjs` 文件，其中导入和导出正确。同样，一个包含 ESM 导入和导出的 `.mts` 文件也会编译成 `.mjs` 文件。如果你的项目只有 `.ts` 文件，TypeScript 将会检查 `package.json` 的 `"type": module` 设置。如果没有，则默认将文件作为 CommonJS 文件处理，结果产生 `.cjs` 文件。

然而，在 Node.js 项目上工作时，重要的是，你的文件全部被编译成 `.js` 文件，并使用正确的模块语法。

此处对于 `tsconfig.json` 文件的 `module` 和 `moduleResolution` 设置都使用 `NodeNext` 选项很重要：

```tsx
// tsconfig.json
{
  "compilerOptions": {
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    ...
```

`module` 和 `moduleResolution` 选项使用 `NodeNext` 保证 TypeScript 将生成与 Node.js 兼容的 `.js` 文件。

`module` 选项告诉 TypeScript 发送 ESM 语法，`moduleResolution` 选项告诉 TypeScript 使用 ESM 解析算法解决模块。

这个分辨率算法告诉 TypeScript 正在导入的模块在哪里查找。在进行导入的文件内部，如果导入指向相对或绝对路径，则直接解决路径。否则，导入将作为包名处理，并在 `node_modules` 目录中查找，必要时移动到父目录中。如果模块完全找不到，则解析会失败，TypeScript 会抛出一个错误。

这些 `NodeNext` 设置也和我们在先前的例子中启用的 `verbatimModuleSyntax` `tsconfig.json` 选项一起发挥良好。  这告诉 TypeScript 执行正则导入语法，如果你的 TypeScript 文件不被识别为 ESM，则丢出错误。

简言之，对于 Node.js 应用程序，在你的 `tsconfig.json` 文件中设置 `ModuleNodeNext`，`ModuleResolutionNodeNext`，和 `verbatimModuleSyntax: true`。

## 导入 ESM 中的类型

`verbatimModuleSyntax` 选项启用后，需要使用模块中给导入类型的特定的语法。

考虑这个 `module-containing-types.ts` 文件为导出个 `Example` 类型，同时具有 `console.log` 副作用：

```tsx
// module-containing-types.ts

console.log("Hello from ESM Module");

export type Example = string;
```

当尝试使用 `import` 语法导入 `Example` 类型时，TypeScript 会显示一个错误：

```tsx
import { Example } from "./module-containing-types.js"; // red squiggly line under Example

// hovering over Example shows:
'Example' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.ts
```

> 代码注释译文　示例下红色的条状线条 ｜ 悬停显示示例：

要纠正这个错误，请使用 `import type` 语法：

```tsx
import type { Example } from "./module-containing-types.js";
```

此语法告诉 TypeScript，你只想要从导入文件中的类型，而不是模块本身。  TypeScript 编译代码时，将不会将模块包含在已发射的 JavaScript 中。由于类型在运行时被擦除，`module-containing-types` 文件中剩下的全部是带有空对象的 `export`。

### 将边效果保存在 ESM

`verbatimModuleSyntax` 启用后，`console.log` 副作用无法进入已发射的 JavaScript，因为只有类型被输出。

然而，如果你确实想要包含副作用，你除了输出的类型之外，还必须使用导入的模块本身：

```tsx
import type { Example } from "./module-containing-types.js";
import "./module-containing-types.js";

type OtherExample = Example;

// emitted JavaScript:

import "./module-containing-types.js";
type Example2 = string;
console.log("Hello from ESM Module");
```

> 代码注释译文　JavaScript 发射：

简言之，TypeScript 中的 `import type` 语法允许你明确控制所释放的成分，只需将从转录代码中消失的类型带入。如果一行没有运行时的特异性，你可以立即告诉，在运行时时，它将被擦除。另一方面，标准导入语句将永远坚持在运行时。

这是一个有趣的怪胎，使用 `verbatimModuleSyntax` 在 TypeScript。

## 在 CJS 和 ESM 之间选择

我们讨论了很多关于使用 CommonJS 和 ESM，以及如何配置 TypeScript，以便及早显示错误，并释放正确的代码。

但问题仍然是：_你应该选择哪一个？_

你的目标应该是使用和发射 ESM

ES 模块是未来如何写 JavaScript 代码的方向。  ESM 系统无缝运作，无论是在浏览器，Node.js 中，还是在 Bun 和 Deno 等实验运行时。 这是一种普遍接受的标准。

然而，一些开发者喜欢坚持 CommonJS.  他们的原因常常围绕着 CommonJS 如何解决模块。

例如，CommonJS 并不要求你在导入文件时指定文件扩展名，但 ESM 确实如此。  然而，CommonJS 比 ESM 更难捆绑拆分，这在将生产用包减到最小时会造成障碍。

以你所选择的和对所运物资的理解来看你应该是 ESM 型如果你选择的框架允许，则在 `package.json` 中添加 `"type": "module"`。

现在的拥抱 ESM 将简化你未来的生活，特别是在开发库供 NPM 上发行时。

此时你应该对 CommonJS (CJS)和 ECMAScript 模块(ESM)都感到舒适，足以调试问题和配置 TypeScript，以便从应用程序开发侧顺利运行。

记住，JavaScript 生态系统在不断演变，今天被认为是最佳的做法可能明天改变。与社区保持联系，不断学习，不要害怕实验。

如果你遇到任何绊脚石，不要犹豫连接到 TypeScript 迪斯科德总机上！那里的社区一直热切地希望帮助和分享他们在出版 TypeScript 应用程序和库方面的经验。

### 导入内部 `declare module`

有个有趣的边缘案例，你可以运行在使用 `declare module`。如果你想要保留你正在工作的文件的脚本，但是导入一些类型可以在 `declare module` 块内使用呢？

你无法在文件的顶端显示 `import`，因为这样文件将会变成模块。但是，你可以在 `declare module` 块内使用 `import`：

```typescript
// inside express.d.ts

declare module "express" {
  import { Request } from "express";

  export interface MyType {
    hello: string;
  }
}
```

> 代码注释译文　内快报。 d. ts
