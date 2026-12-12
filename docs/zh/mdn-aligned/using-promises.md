# 使用 Promise

Mozilla Contributors · [英文原文](../../original/mdn/using-promises.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/using-promises.md)

`Promise` 是表示一个同步操作最终完成或失败的天体。  由于大多数人是已经创建的 Promise 的消费者，本指南将在解释如何创建之前解释返回的 Promise 的消费。

本质上，Promise 是你附加回调函数的返回对象，而不是通过回调函数变成函数。想象一个函数，`createAudioFileAsync()`，一个同步生成一个给定配置记录的音效文件，以及两个回调函数函数：一个是如果音频文件成功创建，另一个是如果出错，就叫。

这里有一些代码，使用 `createAudioFileAsync()`：

```js
function successCallback(result) {
  console.log(`Audio file ready at URL: ${result}`);
}

function failureCallback(error) {
  console.error(`Error generating audio file: ${error}`);
}

createAudioFileAsync(audioSettings, successCallback, failureCallback);
```

如果 `createAudioFileAsync()` 被重写以返回 Promise，你会将你的回调函数附加到其中：

```js
createAudioFileAsync(audioSettings).then(successCallback, failureCallback);
```

该公约有几个优点。每个人，我们都会探索

## 链条

一个常见的需要是，在前一次行动成功时，每次行动开始，然后由前一次步骤产生的结果，然后向后执行两个或多个同步操作。  在旧时代，连续进行几次同步操作，将会导致经典 [回调函数地狱](https://medium.com/@raihan_tazdid/callback-hell-in-javascript-all-you-need-to-know-296f7f5d3c1)：

```js-nolint
doSomething(function (result) {
  doSomethingElse(result, function (newResult) {
    doThirdThing(newResult, function (finalResult) {
      console.log(`Got the final result: ${finalResult}`);
    }, failureCallback);
  }, failureCallback);
}, failureCallback);
```

有了 Promise，我们通过创建 Promise 链来完成这个任务。  Promise 的 API 设计使得这个大项，因为回调函数被附着在返回的 Promise 对象上，而不是被传入函数。

魔力如下：`then()` 函数返回一个**新 Promise **，与原作不同：

```js
const promise = doSomething();
const promise2 = promise.then(successCallback, failureCallback);
```

这第二个 Promise(`promise2`)代表不仅 `doSomething()` 的完成，而且你通过的 `successCallback` 或 `failureCallback` 的完成——这可以是其他同步的函数返回一个 Promise.  当情况是这样时，任何加入 `promise2` 的回调函数会被 `successCallback` 或 `failureCallback` 返回的 Promise 后面排队。

> [！NOTE ]
> 如果你想要使用一个工作示例，你可以使用以下模板创建任何函数返回 Promise：
>
> ```js
> function doSomething() {
>   return new Promise((resolve) => {
>     setTimeout(() => {
>       // Other things to do before completion of the promise
>       console.log("Did something");
>       // The fulfillment value of the promise
>       resolve("https://example.com/");
>     }, 200);
>   });
> }
> ```

> 代码注释译文　Promise 完成前的其他任务 ｜ Promise 的实现值
>
> 下文 [围绕旧回调函数 API 创建 Promise](#围绕旧回调函数-api-创建-promise) 节讨论了执行情况。

有了这种模式，可以创建更长的处理链，其中每个 Promise 代表完成链中一个同步步骤。  此外，实参到 `then` 是可选的，`catch(failureCallback)` 是 `then(null, failureCallback)` 的简称——所以如果你所有步骤的处理错误代码相同，可以将其附加到链条的末端：

```js
doSomething()
  .then(function (result) {
    return doSomethingElse(result);
  })
  .then(function (newResult) {
    return doThirdThing(newResult);
  })
  .then(function (finalResult) {
    console.log(`Got the final result: ${finalResult}`);
  })
  .catch(failureCallback);
```

你可能看到这个用 [箭头函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 表示：

```js
doSomething()
  .then((result) => doSomethingElse(result))
  .then((newResult) => doThirdThing(newResult))
  .then((finalResult) => {
    console.log(`Got the final result: ${finalResult}`);
  })
  .catch(failureCallback);
```

> [！NOTE ]
> 箭函数表达式可以有一个 [隐式返回](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions#function_body);因此，`() => x` 是 `() => { return x; }` 的简称。

`doSomethingElse` 和 `doThirdThing` 可以返回任何值——如果他们返回 Promise，那么 Promise 首先等待到它解决，接下来的回调函数得到的就是实现值，而不是 Promise 本身。总是从 `then` 回调函数返回 Promise 很重要，即使 Promise 总是解决到 `undefined`。如果前一位处理者启动 Promise 但并未归还，则无法再追踪其结算，而 Promise 据说是"飘扬"。

```js example-bad
doSomething()
  .then((url) => {
    // Missing `return` keyword in front of fetch(url).
    fetch(url);
  })
  .then((result) => {
    // result is undefined, because nothing is returned from the previous
    // handler. There's no way to know the return value of the fetch()
    // call anymore, or whether it succeeded at all.
  });
```

> 代码注释译文　获取前缺少 `return` 关键字( URL)。 ｜ 结果未定义，因为没有从上一个返回 ｜ 处理者。无法知道获取的返回值( ) ｜ 打电话，或者它是否成功。

通过返回 `fetch` 呼叫(即 Promise)的结果，我们既可以追踪其完成情况，也可以在完成时得到其价值。

```js example-good
doSomething()
  .then((url) => {
    // `return` keyword added
    return fetch(url);
  })
  .then((result) => {
    // result is a Response object
  });
```

> 代码注释译文　结果是一个响应对象

如果有种族条件的话，浮扬的 Promise 可能更糟——如果最后一位处理者的许诺不还，下一个 `then` 处理者会叫早，它读到的任何值都可能是不完整的。

```js example-bad
const listOfIngredients = [];

doSomething()
  .then((url) => {
    // Missing `return` keyword in front of fetch(url).
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        listOfIngredients.push(data);
      });
  })
  .then(() => {
    console.log(listOfIngredients);
    // listOfIngredients will always be [], because the fetch request hasn't completed yet.
  });
```

> 代码注释译文　获取前缺少 `return` 关键字( URL)。 ｜ listOfIngredients 将永远是[]，因为获取请求尚未完成。

因此，作为经验法则，每当操作遇到 Promise 时，就返回并推迟到下一个 `then` 处理器处理。

```js example-good
const listOfIngredients = [];

doSomething()
  .then((url) => {
    // `return` keyword now included in front of fetch call.
    return fetch(url)
      .then((res) => res.json())
      .then((data) => {
        listOfIngredients.push(data);
      });
  })
  .then(() => {
    console.log(listOfIngredients);
    // listOfIngredients will now contain data from fetch call.
  });
```

> 代码注释译文　listOfIngredients 将包含从获取呼叫中获取的数据。

更能将嵌套链平整成单链，这样比较简单，使错误处理更容易。 详情见下文 [缠绕](#缠绕) 节。

```js
doSomething()
  .then((url) => fetch(url))
  .then((res) => res.json())
  .then((data) => {
    listOfIngredients.push(data);
  })
  .then(() => {
    console.log(listOfIngredients);
  });
```

使用 [`async`/`await`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 可以帮助你写出更直观，类似于同步代码的代码。  下面是使用 `async` / `await` 的同一例子：

```js
async function logIngredients() {
  const url = await doSomething();
  const res = await fetch(url);
  const data = await res.json();
  listOfIngredients.push(data);
  console.log(listOfIngredients);
}
```

注意代码的外观与同步代码完全相同，除了 Promise 前面的 `await` 关键字。 唯一的权衡之一是，可能很容易忘记 [`await`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 关键词，只有在出现类型不匹配时(例如试图使用 Promise 作为值)才能固定。

`async` / `await` 建立在 Promise 的基础上——例如，`doSomething()` 与以前一样是功能，所以从 Promise 到 `async` / `await` 需要做的最小的重构。  你可以在 [自动调用函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 和 [`await`](await.md) 引用中更多地阅读 `async` / `await` 语法。

> [！NOTE ]
> `async` / `await` 的同普通的 Promise 链具有相同的货币语义。  一个 ASync 函数中的 `await` 并不停止整个程序，只有依赖于其值的部分，因此其他 ASync 任务在 `await` 等待时仍然可以运行。

## 处理错误

之前在末日金字塔里见过 `failureCallback` 三次而在 Promise 链的末端只有一次：

```js
doSomething()
  .then((result) => doSomethingElse(result))
  .then((newResult) => doThirdThing(newResult))
  .then((finalResult) => console.log(`Got the final result: ${finalResult}`))
  .catch(failureCallback);
```

如果有例外，浏览器会向下查看 `.catch()` 处理器或 `onRejected` 的链条。 以同步代码的操作方式为模型的很多：

```js
try {
  const result = syncDoSomething();
  const newResult = syncDoSomethingElse(result);
  const finalResult = syncDoThirdThing(newResult);
  console.log(`Got the final result: ${finalResult}`);
} catch (error) {
  failureCallback(error);
}
```

这种与同步代码的对称性最终会以 `async`/`await` 语法为最终：

```js
async function foo() {
  try {
    const result = await doSomething();
    const newResult = await doSomethingElse(result);
    const finalResult = await doThirdThing(newResult);
    console.log(`Got the final result: ${finalResult}`);
  } catch (error) {
    failureCallback(error);
  }
}
```

Promises 通过捕捉所有错误，甚至抛出例外和编程错误，解决了与末日的回调函数金字塔存在的根本缺陷。这对于同步作业的功能构成至关重要。现在所有错误都由链末端的 [`catch()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch) 方法处理，你几乎永远不应该使用 `try` / `catch` 而不使用 `async` / `await`。

### 缠绕

在以上涉及 `listOfIngredients` 的例子中，第一个在另一个 `then()` 处理器的返回值中有一个 Promise 链巢，而第二个则使用完全平整的链。 简单的 Promise 链最好不筑巢而保持扁平，因为筑巢可能是粗心大意的成分造成的。

Nesting 是一种限制 `catch` 语句的作用域的控制结构。 具体来说，一个筑巢的 `catch` 只捕捉到它的作用域和以下的故障，而不是巢的作用域外链上方更高的错误。  如果使用正确，则更精确地进行错误回收：

```js
doSomethingCritical()
  .then((result) =>
    doSomethingOptional(result)
      .then((optionalResult) => doSomethingExtraNice(optionalResult))
      .catch((e) => {}),
  ) // Ignore if optional stuff fails; proceed.
  .then(() => moreCriticalStuff())
  .catch((e) => console.error(`Critical failure: ${e.message}`));
```

> 代码注释译文　如果可选内容失败，则忽略; 继续。

注意这里的可选步骤是筑巢的——筑巢不是因凹陷造成的，而是将外侧的 `(` 和 `)` 括号放在台阶周围。

内置错误-静态 `catch` 处理器只捕获 `doSomethingOptional()` 和 `doSomethingExtraNice()` 的故障，之后代码与 `moreCriticalStuff()` 恢复。  重要的是，如果 `doSomethingCritical()` 失败，其错误只被最终(出局)`catch` 抓住，不会被内 `catch` 处理器吞噬。

在 `async` / `await` 中，这个代码看起来像：

```js
async function main() {
  try {
    const result = await doSomethingCritical();
    try {
      const optionalResult = await doSomethingOptional(result);
      await doSomethingExtraNice(optionalResult);
    } catch (e) {
      // Ignore failures in optional steps and proceed.
    }
    await moreCriticalStuff();
  } catch (e) {
    console.error(`Critical failure: ${e.message}`);
  }
}
```

> 代码注释译文　忽略可选步骤中的失败并进行。

> [！NOTE ]
> 如果你没有复杂的错误处理，你很可能不需要巢 `then` 处理器。相反，使用一个平整的链条，并将错误处理逻辑放在结尾。

### 抓捕后系链

链路可以_after_ a 失败，即 `catch` 失败，即使一个动作在链路中失败，它也有利于完成新的动作。 参见以下例子：

```js
doSomething()
  .then(() => {
    throw new Error("Something failed");

    console.log("Do this");
  })
  .catch(() => {
    console.error("Do that");
  })
  .then(() => {
    console.log("Do this, no matter what happened before");
  });
```

这将输出以下文本：

```plain
Do that
Do this, no matter what happened before
```

> [！NOTE ]
> 文本"做这个"没有显示，因为"某事失败"错误导致拒绝。

在 `async` / `await` 中，这个代码看起来像：

```js
async function main() {
  try {
    await doSomething();
    throw new Error("Something failed");
    console.log("Do this");
  } catch (e) {
    console.error("Do that");
  }
  console.log("Do this, no matter what happened before");
}
```

### Promise 拒绝事件

如果 Promise 拒绝事件没有被任何处理器处理，就会向呼叫堆栈顶端喷泡，主机需要表面。网络上，每当 Promise 被拒绝，两个事件之一都会被发送到全球作用域(一般这要么是 [`window`](https://developer.mozilla.org/en-US/docs/Web/API/Window)，要么是网络工人使用，要么是 [`Worker`](https://developer.mozilla.org/en-US/docs/Web/API/Worker) 或其他工人基于接口)。这两项活动是：

- [`unhandledrejection`](https://developer.mozilla.org/en-US/docs/Web/API/Window/unhandledrejection_event)
- ：当 Promise 被拒绝时发送，但没有可用的拒绝处理器。
- [`rejectionhandled`](https://developer.mozilla.org/en-US/docs/Web/API/Window/rejectionhandled_event)
- ：当一个处理器被附着在已经导致 `unhandledrejection` 事件的已被拒绝的 Promise 上时发送。

在这两种情况下，事件(类型 [`PromiseRejectionEvent`](https://developer.mozilla.org/en-US/docs/Web/API/PromiseRejectionEvent))作为成员有 [`promise`](https://developer.mozilla.org/en-US/docs/Web/API/PromiseRejectionEvent/promise) 属性表示被拒绝的 Promise，以及 [`reason`](https://developer.mozilla.org/en-US/docs/Web/API/PromiseRejectionEvent/reason) 属性提供拒绝 Promise 的理由。

这些可以提供 Promise 的倒置错误处理，以及帮助调试你的 Promise 管理器的问题。这些处理器是全球的，每个上下文，所以所有错误都会到同一个事件处理器那里去，不管来源如何。

在 [Node.js](https://developer.mozilla.org/en-US/docs/Glossary/Node.js) 中，处理 Promise 拒绝略有不同。  你通过为 Node.js `unhandledRejection` 事件添加一个处理器来捕捉未处理的拒绝( 注意名称资本化的差别)，像这样：

```js
process.on("unhandledRejection", (reason, promise) => {
  // Add code here to examine the "promise" and "reason" values
});
```

> 代码注释译文　在此添加代码以检查“ Promise” 和“ 合理” 值

对于 Node.js，为了防止错误被登录到控制台(否则会发生的默认动作)，添加到 `process.on()` 的听器是所有必要的;不需要等效于浏览器运行时的 [`preventDefault()`](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) 方法。

不过，如果你加上 `process.on` 的听器，但里面没有代码可以处理被拒绝的 Promise，那么它们就会被扔到地板上，默默地忽略。  所以，最好你应该在这个听者内部添加代码，检查每个被拒绝的 Promise，并确保它不是由实际的代码错误引起的。

## 组成

同步运行的操作有四个 [组成工具](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#promise_concurrency)：`Promise.all()`，`Promise.allSettled()`，`Promise.any()`，和 `Promise.race()`。

我们可以同时开始行动等待他们都这样完成：

```js
Promise.all([func1(), func2(), func3()]).then(([result1, result2, result3]) => {
  // use result1, result2 and result3
});
```

> 代码注释译文　使用结果 1、结果 2 和结果 3

如果数组中的 Promise 中有一个拒绝，`Promise.all()` 立即拒绝返回的 Promise。其他业务仍在继续，但其结果无法通过 `Promise.all()` 的返回值获得。这可能造成意想不到的状态或行为。`Promise.allSettled()` 是另一个组成工具，确保所有操作在解决前都完成。

这些方法都同时运行 Promise——一个 Promise 的序列同时启动，不等待对方。 使用一些智能 JavaScript 的序列组成是可能的：

```js
[func1, func2, func3]
  .reduce((p, f) => p.then(f), Promise.resolve())
  .then((result3) => {
    /* use result3 */
  });
```

在这个例子中，我们 [减少](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) an 数组同步函数下到 Promise 链。 以上代码相当于：。

```js
Promise.resolve()
  .then(func1)
  .then(func2)
  .then(func3)
  .then((result3) => {
    /* use result3 */
  });
```

这可以被制成可重复使用的构件函数，这在功能编程中很常见：。

```js
const applyAsync = (acc, val) => acc.then(val);
const composeAsync =
  (...funcs) =>
  (x) =>
    funcs.reduce(applyAsync, Promise.resolve(x));
```

`composeAsync()` 函数接受任何函数的编号为实参，并返回一个新的函数，接受一个初始值，通过组成管道传递：

```js
const transformData = composeAsync(func1, func2, func3);
const result3 = transformData(data);
```

序列构成也可以用下列方式进行更为简洁的：

```js
let result;
for (const f of [func1, func2, func3]) {
  result = await f(result);
}
/* use last result (i.e. result3) */
```

然而，在按顺序编译 Promise 之前，考虑是否真的有必要——总是最好同时运行 Promise，这样它们就不会不必要地互相阻断，除非一个 Promise 的处决取决于另一个的结果。

## 取消

`Promise` 本身没有第一个- 类协议用于取消，但你可能可以直接取消基础同步操作，典型使用 [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)。

## 围绕旧回调函数 API 创建 Promise

`Promise` 可以使用它的 [构造函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise) 从头开始创建。  这只应该用来包装旧的 APIs。

在理想的世界中，所有同步函数都已经返回 Promise.  不幸的是，一些 APIs 仍然期望回调函数的成功和/或失败以旧的方式通过。  最明显的例子是 `Window.setTimeout` 函数：

```js
setTimeout(() => saySomething("10 seconds passed"), 10 * 1000);
```

混合旧式的回调函数和 Promise 有问题。  如果 `saySomething()` 失败或包含编程错误，则没有结果。这是 `setTimeout()` 设计中固有的。

幸运的是，我们可以把 `setTimeout()` 包在 Promise 中。最佳的做法是将回调函数 - 接受函数的包装在尽可能低的水平上，然后永远不再直接呼叫它们：

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(10 * 1000)
  .then(() => saySomething("10 seconds"))
  .catch(failureCallback);
```

Promise 构造函数需要执行器函数，它可以让我们手动解决或拒绝 Promise。由于 `setTimeout()` 并没有真正失败，我们只字不提这个案子的拒绝。  关于执行者函数如何工作的更多信息，请参见 [`Promise()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise) 参考文献。

## 时间安排

最后，我们将研究更技术性的细节，即登记在册的回调函数何时被呼叫。

### 保证

在回调函数 - 基于 API 中，回调函数何时以及如何被调用取决于 API 执行器。  例如，回调函数可以被叫作同步或同步：

```js example-bad
function doSomething(callback) {
  if (Math.random() > 0.5) {
    callback();
  } else {
    setTimeout(() => callback(), 1000);
  }
}
```

上述设计由于导致所谓的"扎尔戈州"而遭到强烈的阻遏。在设计同步 APIs 时，这意味着有时回调函数被同步称为同步，但在其他情况下又被同步称为同步，给呼叫者造成了模糊。进一步的背景，见 [用于同步的 APIs 设计](https://blog.izs.me/2013/08/designing-apis-for-asynchrony/) 条，该条一词最初是正式提出的。API 设计使得副作用难以分析：

```js
let value = 1;
doSomething(() => {
  value = 2;
});
console.log(value); // 1 or 2?
```

另一方面，Promise 是 [控制权的倒置](https://en.wikipedia.org/wiki/Inversion_of_control) 的一种形式——API 执行器在回调函数被调用时并不控制。相反，维持回调函数队列和决定何时调用回调函数的任务被下放到 Promise 执行，API 用户和 API 开发者都自动获得强大的语义保证，包括：。

- JavaScript 事件循环的 [当前运行完成](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model#run-to-completion) 之前，与 [`then()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then) 一起添加的回调函数永远不会被引用。
- 这些回调函数将被引用，即使它们被添加到 _after _ Promise 所代表的同步操作的成败中。
- 多发回调函数可以通过多次拨打 [`then()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then) 来加入。 将依插入顺序逐一援引。

为了避免出奇，函数传递到 [`then()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then) 永远不会被同步称为，即使与已经解开的 Promise：

```js
Promise.resolve().then(() => console.log(2));
console.log(1);
// Logs: 1, 2
```

与其立即运行，通过输入的函数会被放在微任务队列上，这意味着它会晚点运行(仅在创建它的函数退出后，当 JavaScript 执行堆栈为空时)，就在控制返回到事件循环之前;即很快：

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(0).then(() => console.log(4));
Promise.resolve()
  .then(() => console.log(2))
  .then(() => console.log(3));
console.log(1); // 1, 2, 3, 4
```

### 任务队列对微任务

Promise 回调函数作为 [微任务](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) 处理，而 `Window.setTimeout` 回调函数作为任务队列处理。

```js
const promise = new Promise((resolve, reject) => {
  console.log("Promise callback");
  resolve();
}).then((result) => {
  console.log("Promise callback (.then)");
});

setTimeout(() => {
  console.log("event-loop cycle: Promise (fulfilled)", promise);
}, 0);

console.log("Promise (pending)", promise);
```

上面的代码将输出：

```plain
Promise callback
Promise (pending) Promise {<pending>}
Promise callback (.then)
event-loop cycle: Promise (fulfilled) Promise {<fulfilled>}
```

详见 [任务对微任务](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth#tasks_vs._microtasks)。

### Promise 和任务碰撞时

如果你遇到你有 Promise 和任务(例如事件或回调函数)以不可预知的命令开火的情况，你可能从使用微任务来检查状态或平衡你的 Promise 得到好处，当 Promise 有条件创建时。

如果你认为微任务可能有助于解决这个问题，请参见 [微任务指南](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)，以学习更多如何使用 `Window.queueMicrotask()` 来将一个函数作为微任务进行排队。

## 另见

- `Promise`
- `Statements/async_function`
- `Operators/await`
- [Promises/A+ specification](https://promisesaplus.com/)
- 邮袋 db.com 上的 [Promise 有问题](https://pouchdb.com/2015/05/18/we-have-a-problem-with-promises.html)(2015)
