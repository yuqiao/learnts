# 书籍配套 · book-content

Matt Pocock · [课程原包](../../../../original/courses/total-typescript-book.tar.gz) · [授权说明](../../../../original/README.md) · [英文原文](../../../../original/courses/total-typescript-book/book-content/preview-01.md) · [译文目录](../../../README.md)

## 向函数传递类型

让我们快速回顾一下我们之前看到的 `Array` 类型。

```ts
Array<string>;
```

这种类型描述一个字符串数组。为实现这一点，我们是在另一个类型 (`Array`) 中传递一个类型 (`string`)。

有多种其他类型可以接收类型，例如 `Promise<string>`、`Record<string, string>`，以及其他类型。在每种情况下，我们都使用角括号来传递类型给另一个类型。

但我们也可以用这种语法来传递类型给函数。

### 向 `Set` 传入类型

`Set` 是 JavaScript 特性，代表着一个独特的值集合。

要创建一个 `Set`，使用 `new` 关键字并调用 `Set`：

```typescript
const formats = new Set();
```

如果我们在 `formats` 变量上悬停，我们可以看到它被打成 `Set<unknown>`：

```typescript
// hovering over `formats` shows:

const formats: Set<unknown>;
```

> 代码注释译文　悬停显示于 `formats`：

这是因为 `Set` 不知道它应该是什么类型！我们没有传递任何值给它，所以它默认是 `unknown` 类型。

一种方法可以修正它，就是把一些值传递到 `Set`，这样它就能理解它应该是什么类型：

```typescript
const formats = new Set(["CD", "DVD"]);
```

但是，我们不想在一开始就把任何价值传给它。

我们可以绕过这个方向，在使用括号语法时将一个_类型_传递到 `Set`：

```typescript
const formats = new Set<string>();
```

现在，`formats` 理解它是一个字符串集合，添加其他类型的内容将失败：

```typescript
formats.add("Digital"); // this works

formats.add(8); // red squiggly line under `8`

// Error message:

// Argument of type 'number' is not assignable to parameter of type 'string'.ts
```

> 代码注释译文　这个有用 ｜ `8` 下的红色斜线 ｜ 错误消息： ｜ 类型的实参数字不能指定为类型 ' 字符串' 的参数。

这在 TypeScript 中是非常重要的理解点。你可以将类型，以及值，传递给函数。

### 哪些函数可以接受类型实参

TypeScript 中大多数函数_不能_收到类型。  你可能想要通过类型的一个常见例子是，在呼叫 `document.getElementById` 时。

```typescript
const audioElement = document.getElementById("player");
```

我们知道 `audioElement` 会变成 `HTMLAudioElement`  这个类型来自 DOM 打字，我们稍后再谈。

因此，我们应当能够把它传给 `document.getElementById`，这是有道理的：

```typescript
// Red line under HTMLAudioElement
// Expected 0 type arguments, but got 1.
const audioElement = document.getElementById<HTMLAudioElement>("player");
```

> 代码注释译文　HTML 音频元素下的红线 ｜ 0 类型实参，但得到 1。

但不幸的是，我们无法做到。我们得到一个错误，说 `.getElementById` 需要零类型参数。

我们可以通过悬停在函数上来查看一个函数是否可以接收类型参数。让我们尝试悬停在 `.getElementById` 上。

```
(method) Document.getElementById(elementId: string): HTMLElement | null
```

`.getElementById` 在其悬浮中没有角括号(`<>`)。  让我们把它与一个功能对比，该函数的 _ can_接收类型参数，比如 `document.querySelector`：

```
(method) ParentNode.querySelector<Element>(selectors: string): Element | null
```

`.querySelector` 在括号前有一些角括号。  它显示了其中的默认值 - 在这种情况下，`Element`。

为了把上面的代码修好我们可以用 `.querySelector` 来替换 `.getElementById`

```typescript
const audioElement = document.querySelector<HTMLAudioElement>("#player");
```

所有事情都正常工作。

所以，要判断一个函数是否可以接受类型参数，可以悬停在它上面，看是否含有任何方括号。
