# 资源管理

Mozilla Contributors · [英文原文](../../original/mdn/resource_management.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md)

本指南讲述了 JavaScript 中如何做_资源管理_。资源管理与 [内存管理](../mdn-aligned/guide/memory_management/index.md)，这是一个更高级的主题，通常由 JavaScript。资源管理是指管理 JavaScript 自动清理的资源。有时，记忆中可以有一些未使用的对象，因为其不会干扰应用逻辑，但资源泄露往往导致一些无法工作的东西，或者很多多余的内存使用。因此，这不是关于优化的可选功能，而是写正确程序的核心功能！

> [！NOTE ]
> 虽然内存管理和资源管理是两个独立的话题，但有时可以钩入内存管理系统来做资源管理，作为最后手段。例如，如果你有一个代表外部资源控件的 JavaScript 对象，可以在拾取的控件为垃圾时创建 `FinalizationRegistry` 来清理资源，因为事后绝对无法访问资源。然而，最终敲定者无法保证会运行，因此依赖它来获取关键资源并不是个好主意。

## 问题背景

首先，让我们看看需要管理的资源的几个例子：

- **文件手柄**：一个文件手柄用于读写字节在文件中。  当你用完它时，你必须拨打 [`fileHandle.close()`](https://nodejs.org/api/fs.html#filehandleclose)，否则文件将保持打开，即使 JS 对象已经无法访问。正如链接的 Node.js 文件所言：

> 如果一个 `<FileHandle>` 没有使用 `fileHandle.close()` 方法关闭，它将尝试自动关闭文件描述符并发出一个过程警告，帮助防止内存泄漏。请不要依赖这种行为，因为它可能不可靠，文件可能不会关闭。相反，总是明确关闭 `<FileHandle>` s。Node.js 可能在未来改变这种行为。

- ** 网络连接**：一些连接，如 `WebSocket` 和 `RTCPeerConnection`，如果没有消息传输，就需要关闭。  否则，连接仍然开放，连接池的大小往往非常有限。
- **史卓明读者**：如果不拨打 `ReadableStreamDefaultReader.releaseLock()`，溪流会被锁定，不允许其他读者消费。

以下是一个具体的例子，使用可读流：

```js
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue("a");
    controller.enqueue("b");
    controller.enqueue("c");
    controller.close();
  },
});

async function readUntil(stream, text) {
  const reader = stream.getReader();
  let chunk = await reader.read();

  while (!chunk.done && chunk.value !== text) {
    console.log(chunk);
    chunk = await reader.read();
  }
  // We forgot to release the lock here
}

readUntil(stream, "b").then(() => {
  const anotherReader = stream.getReader();
  // TypeError: ReadableStreamDefaultReader constructor can only
  // accept readable streams that are not yet locked to a reader
});
```

> 代码注释译文　我们忘了放锁在这里 ｜ 类型错误：可读性 Stream Default Reader 构造函数只能使用 ｜ 接受尚未锁定到读取器的可读流

这里，我们有一个流释放出三块数据。我们从溪边读到的直到找到字母"b"`readUntil` 返回时，溪流只消耗了部分，因此我们应该能够继续使用另一读器从溪流读取。然而，我们忘记了释放锁，所以虽然 `reader` 已经无法使用，但流仍然被锁定，我们无法再创建另一个读者。

本案的解决方案是直截了当的：在 `readUntil` 的结尾拨打 `reader.releaseLock()`.  但是，仍有一些问题：

- 不一致：不同的资源有不同的释放方式。  例如，我们有 `close()`，`releaseLock()`，`disconnect()` 等。 模式并不普遍。
- 处理错误：`reader.read()` 呼叫失败后会怎样？然后 `readUntil` 会终止，永远无法接到 `reader.releaseLock()` 的电话。  我们可以用 `Statements/try...catch` 来修正这个：

  ```js
  async function readUntil(stream, text) {
    const reader = stream.getReader();
    try {
      let chunk = await reader.read();

      while (!chunk.done && chunk.value !== text) {
        console.log(chunk);
        chunk = await reader.read();
      }
    } finally {
      reader.releaseLock();
    }
  }
  ```

但你必须记住，每当你拥有一些重要的资源时，你都要这样做。

- 范围：在上述例子中，`reader` 在退出 `try...finally` 语句时已经关闭，但在其作用域中仍然可用。  这意味着它关闭后你可能会不小心使用它。
- 多资源：如果我们有两位读者在不同流派上，我们必须记住释放他们两人。 这样做是值得尊敬的：

  ```js
  const reader1 = stream1.getReader();
  const reader2 = stream2.getReader();
  try {
    // do something with reader1 and reader2
  } finally {
    reader1.releaseLock();
    reader2.releaseLock();
  }
  ```

> 代码注释译文　做一些与读者 1 和读者 2

然而，这带来了更多的处理问题的错误。如果 `stream2.getReader()` 抛出，则 `reader1` 不会被放出;如果 `reader1.releaseLock()` 抛出一个错误，则 `reader2` 不会被放出。  这意味着我们实际上必须把每个资源获取-释放对包装在自己的 `try...finally` 中：

  ```js
  const reader1 = stream1.getReader();
  try {
    const reader2 = stream2.getReader();
    try {
      // do something with reader1 and reader2
    } finally {
      reader2.releaseLock();
    }
  } finally {
    reader1.releaseLock();
  }
  ```

> 代码注释译文　做一些与读者 1 和读者 2

你看，一个看似良性的任务叫 `releaseLock`，能够很快导致巢式锅炉板代码。这就是为什么 JavaScript 为资源管理提供综合语言支持的原因。

## `using` 和 `await using` 声明

我们的解决方案是变量声明的两种特殊类型：`Statements/using` 和 `Statements/await_using`.  它们与 `const` 类似，但只要资源为_可处置_，变量在作用域退出时会自动释放资源。 以上述相同的例子，我们可以将其改写为：

```js
{
  using reader1 = stream1.getReader();
  using reader2 = stream2.getReader();

  // do something with reader1 and reader2

  // Before we exit the block, reader1 and reader2 are automatically released
}
```

> 代码注释译文　做一些与读者 1 和读者 2 ｜ 在我们离开这个块之前，阅读器 1 和读器 2 自动发布

> [！NOTE ]
> 在撰写时，`ReadableStreamDefaultReader` 不执行可支配协议。  这是一个假设的例子。

首先，注意外加的护栏围绕代码。这为 `using` 的申报创造了新的 [块作用域](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block)。`using` 申报的资源在 `using` 的作用域出局时自动释放，在这种情况下，每当我们离开区块时，要么是因为所有语句都已执行，要么是因为某处遇到了错误或 `return` / `break` / `continue`。

这意味着 `using` 只能用于一个有明确寿命的作用域——即不能在脚本的顶级使用，因为脚本的顶级的变量在作用域中用于页面上所有未来的脚本，这实际上意味着如果页面永远不卸载，资源永远无法释放。然而，可以在 [模块](../mdn-aligned/modules.md) 的顶级使用，因为模块执行完成后，模块范围就结束。

现在我们知道 `using` 什么时候开始清理了但是，怎样做？`using` 需要资源来执行_disponsable_协议。  如果对象有 [`[Symbol.dispose]() `](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/dispose) method. This method is called with no arguments to perform cleanup. For example, in the reader case, the ` [Symbol.disppose] ` property can be a simple alias or wrapper of ` releaseLock `，则该对象为可支配性：

```js
// For demonstration
class MyReader {
  // A wrapper
  [Symbol.dispose]() {
    this.releaseLock();
  }
  releaseLock() {
    // Logic to release resources
  }
}

// OR, an alias
MyReader.prototype[Symbol.dispose] = MyReader.prototype.releaseLock;
```

> 代码注释译文　用于演示 ｜ 包装 ｜ 释放资源的逻辑 ｜ OR，别名

通过可支配协议，`using` 可以一致地处置所有资源，而不知道其是什么类型资源。

每个作用域都有与之相关的资源列表，按被宣布的顺序排列。作用域退出时，资源按反向顺序处理，使用呼号为 `[Symbol.dispose]()` 方法。例如，在上述例子中，`reader1` 在 `reader2` 之前被宣布，所以 `reader2` 先被处理，然后是 `reader1`。试图处置一个资源时出现错误不会妨碍处置其他资源。这符合 `try...finally` 模式，并尊重资源之间可能存在的依赖关系。

`await using` 与 `using` 非常相似。 语法告诉你，一个 `await` 发生于某处——不是当资源被宣布时，而是实际上当它被处理时。  `await using` 要求资源为_async duble_，这意味着它拥有 [`[Symbol.asyncDispose]() `](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncDispose) method. This method is called with no arguments and returns a promise that resolves when the cleanup is done. This is useful when the cleanup is asynchronous, such as ` fileHandle .close()'，在这种情况下，处置的结果只能同步被知道。

```js
{
  await using fileHandle = open("file.txt", "w");
  await fileHandle.write("Hello");

  // fileHandle.close() is called and awaited
}
```

> 代码注释译文　fileHandle。 close () 被调用并等待

因为 `await using` 需要做一个 `await`，所以它只有在 `await` 所在的上下文中才允许，这包括 `async` 函数内部和模块中顶级的 `await`。

资源依次清理，而不是同时清理：在调用下一个资源 `[Symbol.asyncDispose]()` 方法之前，一个资源的 `[Symbol.asyncDispose]()` 方法的返回值会被 `await` ed。

需要注意的是：

- `using` 和 `await using` 是_opt in_。 互联网文件馆的存檔，存档日期 2013-09-02.  如果你使用 `let`，`const`，或 `var` 来声明资源，则不会像其他不可处置值一样发生自动处理。
- `using` 和 `await using` 要求资源是可支配的(或可支配的)。  如果资源没有分别拥有 `[Symbol.dispose]()` 或 `[Symbol.asyncDispose]()` 方法，则在声明行处会得到一个 `TypeError`.  但是，资源可以是 `null` 或 `undefined`，允许你有条件地获取资源。
- 和 `const` 一样，`using` 和 `await using` 变量不能重新分配，尽管它们持有的对象的属性可以更改。  然而，`[Symbol.dispose]()`/`[Symbol.asyncDispose]()` 方法在声明时已经保存，因此在声明后更改方法不影响清理。
- 将范围与资源寿命混为一谈时，有些有缺陷。几个例子见 [`using`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/using#examples)。

## `DisposableStack` 和 `AsyncDisposableStack` 对象

`using` 和 `await using` 是特殊的语法。 语法是方便的，隐藏了许多复杂之处，但有时需要手动操作。

一个常见的例子：如果你不想在_this_ 作用域结尾处处理资源，但在某些地方_ 后_ 作用域，怎么办？考虑一下：

```js
let reader;
if (someCondition) {
  reader = stream.getReader();
} else {
  reader = stream.getReader({ mode: "byob" });
}
```

正如我们所说，`using` 就像 `const`：它必须初始化，不能被重新分配，所以你可以尝试这样：

```js
if (someCondition) {
  using reader = stream.getReader();
} else {
  using reader = stream.getReader({ mode: "byob" });
}
```

然而，这意味着所有逻辑都必须写在 `if` 或 `else` 内部，导致大量重复。我们想要做的是，在一个范围获得和登记资源，但在另一个范围加以处置。我们可以为此使用 `DisposableStack`，这是一个拥有可支配资源集合的对象，它本身也是可支配的：

```js
{
  using disposer = new DisposableStack();
  let reader;
  if (someCondition) {
    reader = disposer.use(stream.getReader());
  } else {
    reader = disposer.use(stream.getReader({ mode: "byob" }));
  }
  // Do something with reader
  // Before scope exit, disposer is disposed, which disposes reader
}
```

> 代码注释译文　做一些与读者 ｜ 作用域退出前，处置器将被处理，处理读取器

你可能拥有尚未执行可支配协议的资源，因此会被 `using` 拒绝。在这种情况下，可以使用 `DisposableStack/adopt`。

```js
{
  using disposer = new DisposableStack();
  // Suppose reader does not have the [Symbol.dispose]() method,
  // then it cannot be used with using.
  // However, we can manually pass a disposer function to disposer.adopt
  const reader = disposer.adopt(stream.getReader(), (reader) =>
    reader.releaseLock(),
  );
  // Do something with reader
  // Before scope exit, disposer is disposed, which disposes reader
}
```

> 代码注释译文　如果读者没有 [Symbol.dispose]() 方法， ｜ 之后不能使用。 ｜ 然而，我们可以手动将一个函数处置器传递给处置器。 ｜ 做一些与读者 ｜ 作用域退出前，处置器将被处理，处理读取器

你可能要进行处置行动但并不是任何资源都"被剥离"的或许你只是想在多个连接同时打开时登录一条信息，写着"所有数据库连接关闭"。  在这种情况下，可以使用 `DisposableStack/defer`。

```js
{
  using disposer = new DisposableStack();
  disposer.defer(() => console.log("All database connections closed"));
  const connection1 = disposer.use(openConnection());
  const connection2 = disposer.use(openConnection());
  // Do something with connection1 and connection2
  // Before scope exit, disposer is disposed, which first disposes connection1
  // and connection2 and then logs the message
}
```

> 代码注释译文　做连接 1 和连接 2 的动作 ｜ 作用域退出前，处置者被处理，处理连接 1 ｜ 连接 2，然后登录消息

你可能想要做 _有条件的_ 处理 - 例如，只有在错误发生时才会处理所请求的资源。在这种情况下，你可以使用 `DisposableStack/move` 来保存否则将被处理的资源。

```js
class MyResource {
  #resource1;
  #resource2;
  #disposables;
  constructor() {
    using disposer = new DisposableStack();
    this.#resource1 = disposer.use(getResource1());
    this.#resource2 = disposer.use(getResource2());
    // If we made it here, then there were no errors during construction and
    // we can safely move the disposables out of `disposer` and into `#disposables`.
    this.#disposables = disposer.move();
    // If construction failed, then `disposer` would be disposed before reaching
    // the line above, disposing `#resource1` and `#resource2`.
  }
  [Symbol.dispose]() {
    this.#disposables.dispose(); // Dispose `#resource2` and `#resource1`.
  }
}
```

> 代码注释译文　如果我们在这里，那么没有错误在施工和 ｜ 我们可以安全地把一次性物品从 `disposer` 移到 `#disposables` ｜ 如果施工失败，`disposer` 将在到达前处理 ｜ 上方的线条，处理 `#resource1` 和 `#resource2`。 ｜ 处置 `#resource2` 和 `#resource1`。

`AsyncDisposableStack` 与 `DisposableStack` 类似，但用于使用 Aync 可支配资源。 其 `use()` 方法预计为 Aync 可支配，其 `adopt()` 方法预计为 Aync 清理函数，其 `dispose()` 方法预计为 Aync 回调函数。  它提供 `[Symbol.asyncDispose]()` 方法。  如果你同时有同步和同步两种功能，你仍可以通过同步资源。

`DisposableStack` 的参考文献中包含更多实例和细节。

## 处理错误

资源管理特征的一个主要用途是，确保资源总是被处理，即使出现错误。让我们调查一些复杂的错误处理情况。

我们首先要用以下代码，即 `using`，强性防错误：

```js
async function readUntil(stream, text) {
  // Use `using` instead of `await using` because `releaseLock` is synchronous
  using reader = stream.getReader();
  let chunk = await reader.read();

  while (!chunk.done && chunk.value !== text) {
    console.log(chunk.toUpperCase());
    chunk = await reader.read();
  }
}
```

> 代码注释译文　使用 `using` 而不是 `await using`，因为 `releaseLock` 是同步的

假设 `chunk` 是 `null`  然后 `!chunk.done` 会扔出一个 `TypeError`，导致函数终止。  函数出口前，`stream[Symbol.dispose]()` 被调用，这释放了溪流上的锁。

```js
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue("a");
    controller.enqueue(null);
    controller.enqueue("b");
    controller.enqueue("c");
    controller.close();
  },
});

readUntil(stream, "b")
  .catch((e) => console.error(e)) // TypeError: chunk.toUpperCase is not a function
  .then(() => {
    const anotherReader = stream.getReader();
    // Successfully creates another reader
  });
```

> 代码注释译文　类型错误：块。toUpperCase 不是函数类型 ｜ 成功创建另一个阅读器

因此，`using` 不吞噬任何错误：所有发生的错误仍然被抛出，但在此之前资源就被关闭了。  如果资源清理本身也出现错误，怎么办？让我们用一个更精心构思的例子：

```js
class MyReader {
  [Symbol.dispose]() {
    throw new Error("Failed to release lock");
  }
}

function doSomething() {
  using reader = new MyReader();
  throw new Error("Failed to read");
}

try {
  doSomething();
} catch (e) {
  console.error(e); // SuppressedError: An error was suppressed during disposal
}
```

> 代码注释译文　被压制错误：处置过程中被压制错误

`doSomething()` 呼叫中产生了两个错误：一个在 `doSomething` 期间抛出错误，另一个在处理 `reader` 时因为第一个错误而抛出错误。两个错误都拼凑在一起所以你们抓到的就是 `SuppressedError`这是一个特殊错误，可以包住两个错误：`SuppressedError/error` 属性包含后来的错误，`SuppressedError/suppressed` 属性包含较早的错误，它会因为后来的错误而得到"被压制"。

如果我们有不止一个资源，而且_它们都_在处置过程中抛出一个错误(这应该非常罕见-处置失败已经很少了！)，那么之前的每一个错误都会被后来的错误压制，形成一个被压制的错误链。

```js
class MyReader {
  [Symbol.dispose]() {
    throw new Error("Failed to release lock on reader");
  }
}

class MyWriter {
  [Symbol.dispose]() {
    throw new Error("Failed to release lock on writer");
  }
}

function doSomething() {
  using reader = new MyReader();
  using writer = new MyWriter();
  throw new Error("Failed to read");
}

try {
  doSomething();
} catch (e) {
  console.error(e); // SuppressedError: An error was suppressed during disposal
  console.error(e.suppressed); // SuppressedError: An error was suppressed during disposal
  console.error(e.error); // Error: Failed to release lock on reader
  console.error(e.suppressed.suppressed); // Error: Failed to read
  console.error(e.suppressed.error); // Error: Failed to release lock on writer
}
```

> 代码注释译文　被压制错误：处置过程中被压制错误 ｜ 错误：发布读取器锁定失败 ｜ 错误：读取失败 ｜ 错误：释放锁定到写入器上失败

- `reader` 是最后发布的，因此其错误是最新的，因此压制了其他一切：它以 `e.error` 的形式出现。
- `writer` 先发布，因此其错误晚于原退出错误，但早于 `reader` 错误：其显示为 `e.suppressed.error`。
- "失读"的原错误是最早的错误，所以以 `e.suppressed.suppressed` 的形式出现。

## 示例

### 自动释放对象 URL

在下面的例子中，我们创建一个 [对象 URL](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/blob) 到 blob(在真正的应用程序中，这个 blob 会被从某个地方获取，比如一个文件或一个获取回复)，这样我们就可以将 blob 下载为文件。为了防止资源泄漏，我们必须在不再需要时(即下载成功开始时)用 `URL/revokeObjectURL_static` 释放 URL 对象。由于 URL 本身只是字符串，因此不执行可支配协议，我们不能直接将 `url` 与 `using` 一起声明;因此，我们创建 `DisposableStack` 作为 `url` 的处置者。`disposer` 一旦退出作用域，即立即撤销对象 URL，即是 `link.click()` 完成或某处发生错误的时候。

```js
const downloadButton = document.getElementById("download-button");
const exampleBlob = new Blob(["example data"]);

downloadButton.addEventListener("click", () => {
  using disposer = new DisposableStack();
  const link = document.createElement("a");
  const url = disposer.adopt(
    URL.createObjectURL(exampleBlob),
    URL.revokeObjectURL,
  );

  link.href = url;
  link.download = "example.txt";
  link.click();
});
```

### 自动取消未完成的请求

在下面的例子中，我们 [获取](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch) 同时使用 `Promise.all()` 列出资源列表。`Promise.all()` 失败，并在一个请求失败后立即拒绝由此产生的 Promise;然而，另一个待决请求继续运行，尽管其结果无法为程序所获取。为了避免这些剩余的请求不必要地消耗资源，我们需要在 `Promise.all()` 结算时自动取消在建请求。我们用 `AbortController` 来取消，并且把它的 `AbortController/signal` 传递给每个 `fetch()` 的电话。如果 `Promise.all()` 实现，那么函数返回正常，控制器中止，因为没有待处理的取消请求，所以是无害的;如果 `Promise.all()` 拒绝，函数投掷，那么控制器中止并取消所有待处理的请求。

```js
async function getAllData(urls) {
  using disposer = new DisposableStack();
  const { signal } = disposer.adopt(new AbortController(), (controller) =>
    controller.abort(),
  );

  // Fetch all URLs in parallel
  // Automatically cancel any incomplete requests if any request fails
  const pages = await Promise.all(
    urls.map((url) =>
      fetch(url, { signal }).then((response) => {
        if (!response.ok)
          throw new Error(
            `Response error: ${response.status} - ${response.statusText}`,
          );
        return response.text();
      }),
    ),
  );
  return pages;
}
```

> 代码注释译文　平行获取所有 URL ｜ 如果任何请求失败，则自动取消任何不完整的请求

## 容易踩到的坑

资源处理语法提供了许多强大的错误处理保证，确保资源无论发生什么都会被清理，但有些陷阱你可能仍然遇到：

- 忘记使用 `using` 或 `await using`。资源管理语法只在知道自己需要的时候才有帮助，但是忘记使用的时候，就没有什么可以骂你的！不幸的是，没有好的方法可以防止这种在事实之前发生，因为没有关于某物是可支配资源的协同线索，即使对于可支配资源，你也可能想在不自动处理的情况下宣布。你可能需要类型检查器与插件结合才能捕捉到这些问题，如 [TypeScript - 斜体](https://typescript-eslint.io/)( [仍然计划进行这项工作](https://github.com/typescript-eslint/typescript-eslint/issues/8255) )。
- 后用无量。一般来说，`using` 语法确保当一个资源脱离作用域时，它会被释放，但有许多方法可以维持一个超出其约束的变量的值。JavaScript 没有 Rust 这样的所有制机制，因此可以声明一个不使用 `using` 的别名，或者在 [结束](../mdn-aligned/guide/closures/index.md) 中保存资源等。`Statements/using` 参考文献中包含许多此类陷阱的例子。再说一遍，在复杂的控制流中也没有正确检测这个的好方法，所以你需要小心。

资源管理特征不是银弹。 相对于人工引用的处理方法，这绝对是一个改进，但是它不够聪明，无法防止所有资源管理错误。你还需要小心并理解你使用的资源的语义。

## 结论

以下是资源管理系统的关键组成部分：

- `Statements/using` 和 `Statements/await_using` 申报自动资源处置。
- _可处置_和_同步可支配_协议，分别使用 `Symbol.dispose` 和 `Symbol.asyncDispose`，用于资源执行。
- `using` 和 `await using` 不合适时的 `DisposableStack` 和 `AsyncDisposableStack` 对象。

有了这些 APIs 的正确使用，你可以创建与外部资源互动的系统，这些系统在不大量锅炉板代码的情况下，保持强健和坚固，以对抗所有错误条件。
