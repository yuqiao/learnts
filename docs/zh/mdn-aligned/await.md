# await

Mozilla Contributors · [英文原文](../../original/mdn/await.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/await.md)

** `await` ** 运算符用于等待 `Promise` 并获得其实现值。它只能用于 [自动调用函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 内部或 [模块](modules.md) 顶级。

## 语法

```js-nolint
await expression
```

### 参数

- `expression`
- ：带有 [优先级](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence#table) 14 (前缀运算符) 或以上表达式。  它的值可以是 `Promise`，[可当量对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#thenables)，也可以是任何其他值。

### 返回值

Promise 或可当量对象的实现值，或者，如果表达式不能当量，表达式本身的值。

### 异常

如果拒绝 Promise 或可选对象，则丢弃拒绝理由。

## 描述

`await` 通常通过通过一个 `Promise` 作为 `expression` 来解开 Promise. 使用 `await` 会暂停其周围的 `async` 函数的执行，直到 Promise 解决(即完成或拒绝)。  当执行恢复时，`await` 表达式的值变为已实现的 Promise 的值。

如果 Promise 被拒绝，则 `await` 表达式会抛出被拒绝的值。 包含 `await` 表达式的函数会错误的 [显示在堆栈跟踪中](#改善栈追踪).  否则，如果被拒绝的 Promise 没有等待或立即返回，则呼叫者函数将不会出现在堆栈跟踪中。

`expression` 的解法与 `Promise.resolve()` 相同：它总是被转换成原生的 `Promise`，然后等待。  如果 `expression` 是 a：

- 原生 `Promise`(即 `expression` 属于 `Promise` 或子类，`expression.constructor === Promise`)：Promise 直接使用并等待原生，不呼叫 `then()`。
- [可切换对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#thenables)(包括非本地 Promise，多填充，代用，孩子类等)：与原生 [`Promise()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise) 构造函数一起构造一个新的 Promise，通过拨打对象的 `then()` 方法，用拨打 `resolve` 回调函数的处理器通过。
- 非可抵偿值：构建并使用了已经实现的 `Promise`。

即使已经实现已使用的 Promise，ASync 函数的执行仍然暂停，直到下一个勾选。在此期间，Async 函数的呼号恢复了处决。 [见下文实例。](#await-对执行过程的影响)

由于 `await` 只在 Aync 函数和模块内部有效，而这两个部分本身是同步的并返回 Promise，`await` 表达式从不屏蔽主线程，只推迟实际取决于结果的代码的执行，即 `await` 表达式之后的任何内容。

## 示例

### 等待 Promise 的兑现

如果一个 `Promise` 被传递到 `await` 表达式，它会等待 `Promise` 实现，并返回已实现的值。

```js
function resolveAfter2Seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x);
    }, 2000);
  });
}

async function f1() {
  const x = await resolveAfter2Seconds(10);
  console.log(x); // 10
}

f1();
```

### 转换为 promise

[可交换对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#thenables) 的解析度与实际 `Promise` 对象的解析度相同。

```js
async function f2() {
  const thenable = {
    then(resolve) {
      resolve("resolved!");
    },
  };
  console.log(await thenable); // "resolved!"
}

f2();
```

也可以拒绝：

```js
async function f2() {
  const thenable = {
    then(_, reject) {
      reject(new Error("rejected!"));
    },
  };
  await thenable; // Throws Error: rejected!
}

f2();
```

> 代码注释译文　丢出错误：已拒绝！

### promise 被拒绝

如果值不是 `Promise`，`await` 将值转换为已解的 `Promise`，并等待它。 等待值的身份不会改变，只要它没有可调用的 `then` 属性。

```js
async function f3() {
  const y = await 20;
  console.log(y); // 20

  const obj = {};
  console.log((await obj) === obj); // true
}

f3();
```

### 处理被拒绝的 promise

如果 `Promise` 被否决，则被否决的值会被抛出。

```js
async function f4() {
  try {
    const z = await Promise.reject(new Error("rejected!"));
  } catch (e) {
    console.error(e); // Error: rejected!
  }
}

f4();
```

你可以在等待 Promise 之前，通过链条将 [`catch()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch) 处理器处理拒绝的 Promise，而不设置 `try` 块。

```js
const response = await promisedFunction().catch((err) => {
  console.error(err);
  return "default response";
});
// response will be "default response" if the promise is rejected
```

> 代码注释译文　如果 Promise 被拒绝，响应将是“ 默认响应 ”

这是建立在 `promisedFunction()` 从不同步抛出错误的假设之上的，但总是返回一个被拒绝的 Promise. 设计最适当的基于 Promise 的功能就是如此，通常看起来是：

```js
function promisedFunction() {
  // Immediately return a promise to minimize chance of an error being thrown
  return new Promise((resolve, reject) => {
    // do something async
  });
}
```

> 代码注释译文　立即返回 Promise 以尽可能减少出错的可能性 ｜ 做点什么同步

然而，如果 `promisedFunction()` 确实同步抛出一个错误，错误就不会被 `catch()` 处理器抓住。  在这种情况下，`try...catch` 声明是必要的。

### 在顶层使用 await

你可以在 [模块](modules.md) 的顶级使用 `await` 关键词( ASync 函数之外)。这意味着使用 `await` 的模块的模块会在孩子自己跑步前等待孩子模块执行，同时不屏蔽不依赖于那些孩子模块的模块兄弟。

以下是模块使用 [获取 API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) 并指定 [`export`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) 语句中的等待的例子。 包含此内容的任何模块将等待获取解决后，才能运行任何代码。

```js
// fetch request
const colors = fetch(
  "https://mdn.github.io/js-examples/module-examples/top-level-await/data/colors.json",
).then((response) => response.json());

export default await colors;
```

> 代码注释译文　获取请求

顶级 `await` 不是免费的;它具有深刻的影响，因为它意味着 [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph) 的一部分只能同步地被评价。 更多信息请参见 [模块图](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph#top-level_await_and_asynchronous_evaluation) 指南。

### await 对执行过程的影响

当在代码中遇到 `await`(无论是在 ASync 函数中还是在模块中)时，等待的表达式都会被执行，而所有依赖于表达式值的代码都会被暂停。控制退出函数并返回呼叫器。当等待的表达式值解决后，另一个继续暂停代码的 [微任务](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) 会得到排程。即使等待的值是已经解开的 Promise 或不是 Promise，这种情况也会发生：在所有其他已经排好时间表的微任务处理完毕之前，执行不会返回到当前的函数。例如，考虑以下代码：

```js
async function foo(name) {
  console.log(name, "start");
  console.log(name, "middle");
  console.log(name, "end");
}

foo("First");
foo("Second");

// First start
// First middle
// First end
// Second start
// Second middle
// Second end
```

> 代码注释译文　开始 ｜ 第一中间 ｜ 第一端：开始 ｜ 第二开始 ｜ 第二中间 ｜ 第二端：

在这种情况下，函数 `foo` 是同步的，因为它没有包含任何 `await` 表达式。 三种说法在同一勾点中发生。  因此，两个函数调用会按顺序执行所有语句。  Promise 术语中，函数对应：

```js
function foo(name) {
  return new Promise((resolve) => {
    console.log(name, "start");
    console.log(name, "middle");
    console.log(name, "end");
    resolve();
  });
}
```

然而，一旦出现一个 `await`，函数就成为同步，以下声明的执行被推迟到下一个勾选。

```js
async function foo(name) {
  console.log(name, "start");
  await console.log(name, "middle");
  console.log(name, "end");
}

foo("First");
foo("Second");

// First start
// First middle
// Second start
// Second middle
// First end
// Second end
```

> 代码注释译文　开始 ｜ 第一中间 ｜ 第二开始 ｜ 第二中间 ｜ 第一端：开始 ｜ 第二端：

相当于：

```js
function foo(name) {
  return new Promise((resolve) => {
    console.log(name, "start");
    resolve(console.log(name, "middle"));
  }).then(() => {
    console.log(name, "end");
  });
}
```

额外的 `then()` 处理器可以与传递给构造函数的执行器合并，因为它没有等待任何同步操作。然而，它的存在将代码分割成一个额外的微任务，用于每次呼叫 `foo`。这些微任务被安排和进行的方式相互交织，这既可以使你的代码变慢，又可以引入不必要的种族条件。因此，确保仅在必要的时候使用 `await`(将 Promise 解开，输入其值)。

微任务不仅通过 Promise 分辨率，其他网络 APIs 也安排了，并且它们以同样的优先执行。  这个例子使用 `Window.queueMicrotask()` 来演示每个 `await` 表达式遇到时，微任务队列是如何处理的。

```js
let i = 0;

queueMicrotask(function test() {
  i++;
  console.log("microtask", i);
  if (i < 3) {
    queueMicrotask(test);
  }
});

(async () => {
  console.log("async function start");
  for (let i = 1; i < 3; i++) {
    await null;
    console.log("async function resume", i);
  }
  await null;
  console.log("async function end");
})();

queueMicrotask(() => {
  console.log("queueMicrotask() after calling async function");
});

console.log("script sync part end");

// Logs:
// async function start
// script sync part end
// microtask 1
// async function resume 1
// queueMicrotask() after calling async function
// microtask 2
// async function resume 2
// microtask 3
// async function end
```

> 代码注释译文　async 函数启动 ｜ 脚本同步部分结束 ｜ 微任务 1 ｜ async 函数恢复 1 ｜ queueMicrotask () 呼叫后 ASync 函数 ｜ 微任务 2 ｜ async 函数恢复 2 ｜ 微任务 3 ｜ async 函数端点

在这个例子中，`test()` 函数总是在 Async 函数恢复之前被调用，因此，他们每个调度的微任务总是以交织的方式执行。另一方面，由于 `await` 和 `queueMicrotask()` 的调度微任务都一样，执行顺序总是根据排程顺序来决定。这就是为什么在调用 Aync 函数之后的 " queueMicrotask () " 日志第一次在 Aync 函数恢复之后出现。

### 改善栈追踪

有时，当一个 Promise 从一个 Aync 函数直接返回时，`await` 会被省略。

```js
async function noAwait() {
  // Some actions...

  return /* await */ lastAsyncTask();
}
```

> 代码注释译文　一些动作..。

然而，考虑 `lastAsyncTask` 同时投出错误的情况。

```js
async function lastAsyncTask() {
  await null;
  throw new Error("failed");
}

async function noAwait() {
  return lastAsyncTask();
}

noAwait();

// Error: failed
//    at lastAsyncTask
```

> 代码注释译文　时间：lastAsyncTask

只有 `lastAsyncTask` 出现在堆栈跟踪中，因为 Promise 在已经从 `noAwait` 返回后被拒绝——从某种意义上说，Promise 与 `noAwait` 无关。改善堆栈跟踪，你可以使用 `await` 来解开 Promise，这样例外会被丢入当前函数中。例外随后会立即被包裹到一个新的被否决的 Promise 中，但在错误创建过程中，调用者会出现在堆栈跟踪中。

```js
async function lastAsyncTask() {
  await null;
  throw new Error("failed");
}

async function withAwait() {
  return await lastAsyncTask();
}

withAwait();

// Error: failed
//    at lastAsyncTask
//    at async withAwait
```

> 代码注释译文　时间：lastAsyncTask ｜ 以 Aync withAwait 键

与一些流行的信念相反，`return await promise` 至少与 `return promise` 一样快，因为光谱和引擎是如何优化本地 Promise 的分辨率的。 有个建议给 [使 `return promise` 更快化。](https://github.com/tc39/proposal-faster-promise-adoption)，你也可以读到 [V8 在 Aync 函数上的优化](https://v8.dev/blog/fast-async)..。  因此，除了结构学原因外，`return await` 几乎总是更可取。

## 规范

## 浏览器兼容性

## 参见

- `Statements/async_function`
- [`async function` 表达式](async-function.md)
- `AsyncFunction`
- v8.dev 上的 [顶级等待](https://v8.dev/features/top-level-await) (2019) (中文(简体) )。
- [TypeScript - 闪烁规则：`return-await`](https://typescript-eslint.io/rules/return-await/)
