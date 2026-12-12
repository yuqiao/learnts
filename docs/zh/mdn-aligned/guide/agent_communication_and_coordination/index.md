# 代理通信与协调

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/agent_communication_and_coordination/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/agent_communication_and_coordination/index.md)

** 代理人** 是描述自主 JavaScript 执行者的 JavaScript 正式术语。  大多数你写的 JavaScript 都会在单个线索中执行，但你可能用特定的平台 APIs 创建更多的线索，如 [网络工人](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)。

本指南解释了与线程协调相关的一般计算机科学概念以及 JavaScript 如何执行这些概念。  它还引入了 APIs，用于实现交叉线程通信：`Worker/postMessage`，`SharedArrayBuffer`，和 `Atomics`。

建议在阅读此文前先理解 [已打入数组的](../typed_arrays/index.md). 之后，你可以继续使用 [执行模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) 的参考，以潜入技术细节。

> [！NOTE ]
> 在本篇文章中，我们将互换使用"线条"和"代理人"。代理是 JavaScript 引擎抽象，而线程是执行细节;代理可能或不会在单独的操作系统线程中运行。技术上，我们应该到处使用"代理人"，因为你只能与 JavaScript 中的代理人进行互动，但是在谈论一般的计算机科学概念如锁时，使用"线条"更自然。
>
> 另外，本指南与 [AI 代理设备](https://en.wikipedia.org/wiki/AI_agent) 无关。

## 两个代理之间的通信

JavaScript 语言谱不提供 APIs 用于创建代理，获得另一个代理的引用，或相互交换数据。  虽然"工人"的概念在网络和 Node.js 中都存在，但其 APIs 基本上是截然不同的。  本指南使用 [网络工人](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)。

### 创建代理

使用 `Worker/Worker` 构造函数创建并持有一个孩子代理的参考：

```js
// -- main.js --
const worker = new Worker("./worker.js", { type: "module" });
```

父母的代理人可以是窗口或者另一个工人。  例如，要在浏览器中运行此示例，你可以在 HTML 文件中引用 `main.js`：

```html
<script src="main.js" type="module"></script>
```

### 通过消息通信

两个代理使用_messages_进行通信。 消息通过_消息频道_发送。 母代理(此处为 `main.js`) 及其子代理(此处为 `worker.js`) 默认存在一条消息通道，这条通道会通向默认端口：

- `main.js` 使用 `Worker/postMessage` 发送消息，并在 `worker` 对象上使用 `Worker/message_event` 事件接收消息。
- `worker.js` 使用 `DedicatedWorkerGlobalScope/postMessage` 发送消息，并使用 `self` 上的 `DedicatedWorkerGlobalScope/message_event` 事件接收消息。

然而，这仅限于创作者与其创造的代理人之间的沟通。 需要使用专用的 `MessageChannel` 时，需要使用任何两个代理通信。  你通过默认通道将其中的 `MessagePort` 对象传递给工人，然后完全使用该端口：

```js
// -- main.js --
const worker = new Worker("./worker.js", { type: "module" });
const { port1, port2 } = new MessageChannel();

// We'll explain the [port2] parameter soon
worker.postMessage({ hereIsYourPort: port2 }, [port2]);

// Mark the port as ready for receiving messages
port1.start();
```

> 代码注释译文　很快我们解释一下[Port2]参数 ｜ 标记端口为已准备好接收信件

```js
// -- worker.js --
// Use top-level await (only available inside modules) so code following it
// only evaluates when the port is received
const port = await new Promise((resolve, reject) => {
  self.addEventListener(
    "message",
    (e) => {
      const port = e.data.hereIsYourPort;
      if (!(port instanceof MessagePort)) {
        reject(new Error("I'm expecting a dedicated port"));
        return;
      }
      resolve(port);
    },
    { once: true },
  );
});

// Mark the port as ready for receiving messages
port.start();
```

> 代码注释译文　使用顶级等待( 仅在模块内部可用) 所以遵循代码 ｜ 仅在收到端口时进行评价 ｜ 标记端口为已准备好接收信件

> [！NOTE ]
> 在之后的所有例子中，我们将假设这些线条存在于 `main.js` 和 `worker.js` 的顶端。  我们不会重复的

现在，每个代理可以给 `MessagePort/postMessage` 打电话，并听 `MessagePort` 对象上的 `MessagePort/message_event` 事件。

使用消息通道，你也可以连接两个没有亲子关系的代理商，例如由同一线程创建的两位工人：

```js
const { port1, port2 } = new MessageChannel();
const worker1 = new Worker("./worker1.js", { type: "module" });
const worker2 = new Worker("./worker2.js", { type: "module" });

worker1.postMessage({ hereIsYourPort: port1 }, [port1]);
worker2.postMessage({ hereIsYourPort: port2 }, [port2]);
```

以实际为例，我们实施一个数猜游戏。  `main.js` 定义了密号，`worker.js` 试图猜测。  每次 `main.js` 都会告诉 `worker.js` 猜数是否正确，太低，还是太高，工人会调整其猜数。  以下是 `main.js` 如何使用 `MessageEvent.data` 接收工人的猜测，并使用 `port1.postMessage()` 提供反馈：

```js
// -- main.js --
const secretNumber = 63;

port1.addEventListener("message", (e) => {
  const workerGuess = e.data;
  console.log("Worker guessed:", workerGuess);
  if (workerGuess < secretNumber) {
    port1.postMessage("Too low");
  } else if (workerGuess > secretNumber) {
    port1.postMessage("Too high");
  } else {
    port1.postMessage("Correct");
    console.log("Worker successfully guessed the secret number!");
  }
});
```

接下来是工人如何向 `main.js` 并根据其反馈进行调整：

```js
// -- worker.js --
let low = 0;
let high = 100;
let lastGuess = Math.floor((low + high) / 2);

// First guess submitted immediately after initialization
port.postMessage(lastGuess);
port.addEventListener("message", (e) => {
  const feedback = e.data;
  if (feedback === "Correct") {
    console.log("Yay");
    return;
  }
  if (feedback === "Too low") {
    low = lastGuess + 1;
  } else if (feedback === "Too high") {
    high = lastGuess - 1;
  }
  if (low > high) {
    throw new Error(
      "Sorry, the feedback from main.js is inconsistent and I suspect main is cheating",
    );
  }
  lastGuess = Math.floor((low + high) / 2);
  port.postMessage(lastGuess);
});

port.start();
```

> 代码注释译文　初始化后立即提交的第一次猜测

如果你在浏览器中运行此功能，工人和主线程都会输出到同一个 DevTools 控制台，所以你可以看到输出为：

```plain
Worker guessed: 50                              main.js
Worker guessed: 75                              main.js
Worker guessed: 62                              main.js
Worker guessed: 68                              main.js
Worker guessed: 65                              main.js
Worker guessed: 63                              main.js
Worker successfully guessed the secret number!  main.js
Yay                                             worker.js
```

### 通过复制或转移发送消息

你可以将许多类型的 JavaScript 值传递到 `postMessage`。在数字猜测的例子中，我们通过数字表示猜想，字符串表示反馈，对象表示 `MessagePort`。默认情况下，每个代理都有自己的 [内存空间](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model#agent_execution_model)，因此当一个对象从一个堆积到另一个堆积时，在目标堆积中会生成一个复制品。副本使用 [结构化克隆算法](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)，它只支持一组固定的数据类型。当试图复制一个不支持的对象时，会抛出一个 `DOMException`。

![Two agents, an HTML page and a worker, each contain a heap with one object. An arrow labeled postMessage() points from the object in the page's heap to the object in the worker's heap.](../../../../original/mdn/guide/agent_communication_and_coordination/message-copy-diagram.svg)

复制一个对象可以使发送者和接收者独立地操纵这个对象而不影响另一个对象。 缺点是，对象在接受方的作用域中重新构造，意思是：

- 它没有与原创作者绑定，因此 `MessagePort` 无法工作(事实上，如果读到 [可序列化对象](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm#supported_types) 的列表，可以看到 `MessagePort` 在此没有列出)。
- 同种数据有两本，增加了内存使用。

为了解决这些问题，你可以不复制对象，而通过_ transfering_来通过。转移对象在目标域中使用一个稍有不同的算法构建，并在源域中标记为_detached_。源对象仍然存在，但其转移的资源现在可以通过目标域中的新对象获得：

![An HTML page and a worker each contain a heap. The original object in the page's heap is gray with a dashed border and labeled Detached. An arrow labeled Transfer points to a green object in the worker's heap.](../../../../original/mdn/guide/agent_communication_and_coordination/message-transfer-diagram.svg)

要传输一个对象，你仍然会将其(或含有它的其他对象)传递给 `postMessage()`。`postMessage()` 的第二个参数取一个信件内应该传输而不是复制的对象列表。  这解释了数字猜游戏中的以下一行：

```js
worker.postMessage({ hereIsYourPort: port2 }, [port2]);
```

整个对象 `{ hereIsYourPort: port2 }` 照常复制，可以同时用于两个代理，虽然它没有被分配到发送器中的变量，所以会立即被扔到那里。`port2` 资源由工人代理中的新对象接管，而源实例则标为脱离。分解的效果依赖于对象类型，但一般操作要么抛出错误，要么什么都不做。对于一个 `MessagePort`，原对象失去与另一个端口的连接。

除 `MessagePort` 外，另一个广泛使用的可转让对象是 `ArrayBuffer`，它恰好既可复制，又可转让。当一个 `ArrayBuffer` 被复制时，源和接收者各自持有独立的复制，一方的突变不影响另一方。`ArrayBuffer` 被转移时，它再次被标记为 _ detached_。一个脱离的数组缓冲器作为一个对象依然存在，但不再提供对内存的访问。这意味着：

- `ArrayBuffer/byteLength` 变为 `0`(在缓冲器和相关的打字数组视图中)。
- 方法，例如 `ArrayBuffer/resize` 和 `ArrayBuffer/slice`，在引用时抛出一个 `TypeError`. 相关键入的数组视图' 方法也抛出一个 `TypeError`。

你可以检查 `ArrayBuffer` 是否通过它的 `ArrayBuffer/detached` 属性分离。

在纯 JavaScript 中，也可以使用其 `ArrayBuffer/transfer` 或 `ArrayBuffer/transferToFixedLength` 方法将内存的所有权从一个 `ArrayBuffer` 转移到另一个。

```js
const buffer1 = new ArrayBuffer(1024);
console.log(buffer1.detached); // false
console.log(buffer1.byteLength); // 1024

const buffer2 = buffer1.transfer();
console.log(buffer1.detached); // true
console.log(buffer1.byteLength); // 0
console.log(buffer2.byteLength); // 1024
```

## 使用 SharedArrayBuffer 共享内存

除复制和转让外，还有第三种数据流经模式：_共享_。在分享中，双方持有一个共享内存的对象。内存共享仅供 `SharedArrayBuffer` 对象使用。发送方和接收方仍然持有 `SharedArrayBuffer` 对象的显著实例，但它们代表指向相同的内存跨度，一方的突变可以被另一方所见。

![An HTML page and a worker each contain a heap with a SharedArrayBuffer object. A dashed, double-headed arrow labeled Sharing connects the objects, which refer to the same underlying memory.](../../../../original/mdn/guide/agent_communication_and_coordination/message-sharing-diagram.svg)

### 启用共享内存

内存共享本身并不危险;然而，它允许执行高精度时钟(我们不会在这里进入细节)，它被揭示为允许 [光谱](<https://en.wikipedia.org/wiki/Spectre_(security_vulnerability) > 攻击。  对此，浏览器仅限制共享内存访问 [横贯原生](https://developer.mozilla.org/en-US/docs/Web/API/Window/crossOriginIsolated) 网站。

> [！NOTE ]
> 如果你正在使用 Node.js 来进行此教程( 这意味着你已经将之前的示例修改为节点特定的 APIs)，你可以忽略此节，因为共享内存默认是可用的。

如果你正在使用本地 HTTP 服务器进行这些示例的实验，你必须使你的网站实现横源隔离，例如发送以下标题：

```http
Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Opener-Policy: same-origin
```

完成此任务后，你可以进行以下检查，确认共享内存启用：

```js
console.log(window.crossOriginIsolated); // true
console.log("SharedArrayBuffer" in window); // true
```

现在可以分享内存，但只能在 [代理集群](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model#agent_clusters_and_memory_sharing) 内——即使其集群外的代理商有消息通道，也不能分享内存。 窗口和它的奉献者在同一组，所以我们的例子会很好。

### 使用共享缓冲区

`SharedArrayBuffer` (SAB) 接口与 `ArrayBuffer` 基本相同。  你可以构造一个 `SharedArrayBuffer`，分配指定的字节数。

```js
const sab = new SharedArrayBuffer(1024);
```

你可以通过构建 [视图](../typed_arrays/index.md) 来读写内存内容，如 `Int8Array`。

```js
const int8 = new Int8Array(sab);
int8[0] = 63;
```

你可以创建 SAB 中的 [切片( X)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/slice)，它将分配一个新的共享内存跨度并复制其内容。

```js
const sab2 = sab.slice();
// Entire sab is copied
const int82 = new Int8Array(sab2);
console.log(int82[0]); // 63
```

> 代码注释译文　整个 sab 复制

`SharedArrayBuffer` 和 `ArrayBuffer` 之间有几种不同(当然除了内存共享行为)：

- 可扩展的 SAB 只能被_growd_，而正常的可扩展缓冲既可以生长，也可以缩水。
- 不可转移/分离特别服务委员会。

要创建可重排/可重排的 SAB，请通过 `maxByteLength` 选项，指定允许它生长的最大长度。然后，你可以使用 [`grow()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/grow)。

```js
const sabResizable = new SharedArrayBuffer(1024, { maxByteLength: 2048 });
console.log(sabResizable.byteLength); // 1024

sabResizable.grow(2000);
console.log(sabResizable.byteLength); // 2000
```

### 发送 SharedArrayBuffer

`SharedArrayBuffer` 对象在传递到 `postMessage()` 时总是共享(只要安全要求得到满足);不需要额外选项。双方可以修改这个记忆跨度，观察对方的修改。你也可以直接通过一个 `SharedArrayBuffer` 的视图——视图和 `buffer` 对象都同时被复制，但基础内存跨度仍然共享。

在以下例子中，我们将与消息端口共享 `main.js` 和 `worker.js` 之间的缓冲。 替换 `main.js` 中的行：

```js
worker.postMessage({ hereIsYourPort: port2 }, [port2]);
```

使用：使用时间：

```js
const sab = new SharedArrayBuffer(1024);
worker.postMessage({ hereIsYourPort: port2, andHereIsOurSAB: sab }, [port2]);
```

在 `worker.js` 内部，将初始接收代码替换为：

```js
const { port, sab } = await new Promise((resolve, reject) => {
  self.addEventListener(
    "message",
    (e) => {
      const port = e.data.hereIsYourPort;
      if (!(port instanceof MessagePort)) {
        reject(new Error("I'm expecting a dedicated port"));
        return;
      }
      const sab = e.data.andHereIsOurSAB;
      if (!(sab instanceof SharedArrayBuffer)) {
        reject(new Error("I'm expecting a shared array buffer"));
        return;
      }
      resolve({ port, sab });
    },
    { once: true },
  );
});
```

为了验证这个设置是否有效，尝试使用消息协调一个短写读取交换。 工人立即更新 `SharedArrayBuffer`，并张贴一条消息给主线。  主线程接收到该消息并读取新值。 以后再谈更高效的通讯。

```js
// -- main.js --
const int8 = new Int8Array(sab);

port1.addEventListener("message", (e) => {
  console.log(int8[0]); // 63
});
```

```js
// -- worker.js --
const int8 = new Int8Array(sab);
int8[0] = 63;
port.postMessage("I've modified the memory. Please check");
```

## 使用 Atomics 访问共享内存

在上述例子中，我们用一个信息来强制实施以下顺序：

1. 工人写给记忆
2. 工人帖子消息( M)
3. 主代理接收消息并运行事件倾听器
4. 主代理读取内存

基于事件的协调问题在于事件是同步的：步骤 2 到步骤 3 之间的时间取决于浏览器的事件循环。在这种情况下，你可能也不妨不依赖共享记忆而前后传递价值。共享内存的优点正是可以(大部分)同步通信，而不将任务队列交给其他的 Async 任务。

在单个代理中，[正在运行到完成](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model#run-to-completion) 语义保证了多个同步任务上良好效果的顺序：

```js
const promise = Promise.resolve();
let i = 0;
promise.then(() => {
  i += 1;
  console.log(i);
});
promise.then(() => {
  i += 1;
  console.log(i);
});
```

这里，总顺序总是 `i += 1; console.log(i); i += 1; console.log(i);`，而从来没有 `i += 1; i += 1; console.log(i); console.log(i);`。

当同步工作属于不同的代理时，就没有这种保证。下面的例子中，工人向主剂发送 `started` 信息，并立即开始在循环中加增共享整数。收到消息后，主要代理机同时运行同一环路。工人完成后，会发出 `finished` 信息，主要代理记录最终值。

```js
// -- main.js --
const i = new Int32Array(sab, 0, 1);

port1.addEventListener("message", ({ data }) => {
  if (data === "started") {
    for (let n = 0; n < 10_000_000; n++) {
      i[0] += 1;
    }
  } else if (data === "finished") {
    console.log(i[0]); // Usually less than 20000000
  }
});
```

> 代码注释译文　一般小于 2000000

```js
// -- worker.js --
const i = new Int32Array(sab, 0, 1);

port.postMessage("started");
for (let n = 0; n < 10_000_000; n++) {
  i[0] += 1;
}
port.postMessage("finished");
```

因为给一个端口的信息是按顺序发送的，所以 `finished` 处理器总是在主代理自身循环完成后运行，所以在记录值时，两个代理都已完成计数。记录的数值可能仍然低于 `20000000`，运行时也有所不同。这是因为 `i[0] += 1` 不是一个单步：它读 `i[0]`，添加 1，并将结果写回。至少有两种订单是可能的;第一个订单不减增量，是：

1. `main.js` 读 `i[0]` 时为 `currentI`
2. `main.js` 写 `i[0] = currentI + 1`。
3. `worker.js` 读 `i[0]` 时为 `currentI + 1`
4. `worker.js` 写 `i[0] = currentI + 2`。

第二部，失去增量，是：

1. `main.js` 读 `i[0]` 时为 `currentI`
2. `worker.js` 读 `i[0]` 时为 `currentI`
3. `main.js` 写 `i[0] = currentI + 1`。
4. `worker.js` 写 `i[0] = currentI + 1`。

要解决这个问题，我们必须使用一种机制来确保跨代理执行命令，因此 `main.js` 中一个语句完成并产生其效果之前，`worker.js` 中一个语句不能执行，反之亦然。  `Atomics` 命名空间的方法提供这种能力。

### 读取和写入

最基本的 `Atomics` 基本类型是 `Atomics.load()` 和 `Atomics.store()`，它们分别读写在特定索引上。  它们可以使用任何签名或无签名的整数数组(`Uint8ClampedArray` 除外)。

索引读/写语法的问题在于，一个写法的效果不需要立即被其他代理物观测到。 考虑以下索引读/写：

```js
// -- main.js --
const a = new Int32Array(sab);
a[0] = 63;
console.log("Main:", a[1]);
```

```js
// -- worker.js --
const a = new Int32Array(sab);
a[1] = 15;
console.log("Worker:", a[0]);
```

理论上，无论这些操作如何命令，只要每个代理执行它的代码顺序，至少一个日志条目必须是非 `0`(尝试列出所有可能的四种语句命令，限制是 `a[0] = 63` 在 `console.log(a[1])` 之前，`a[1] = 15` 在 `console.log(a[0])` 之前！)。然而，实际上，两种日志都可能打印为 0。这可能是由下列顺序引起的：

1. `main.js` 读 `a[1]` 时为 `0`。
2. `worker.js` 读 `a[0]` 时为 `0`。
3. `main.js` 写 `a[0] = 63`。
4. `worker.js` 写 `a[1] = 15`。
5. `main.js` 和 `worker.js` 分别使用已经获取的 `a[1]` 和 `a[0]` 值执行他们的 `console.log`。

注意，如何在 `a[0] = 63` 和 `a[1] = 15` 语句之前重新排序读取源代码末端的 `a[1]` 和 `a[0]` 的表达式。这种指令的重排可以在 JavaScript 编译器和 CPU 两种中发生，以优化连续的内存操作。在每个特工中，这个命令完美地保留了你们期待的顺序执行保证例如，对于 `main.js`，`a[0] = 63` 写法从不读回，所以在 `a[1]` 读完后重新排序是完全好的。然而，这却造成了多种代理商的问题。

与 `Atomics.load()` 和 `Atomics.store()` 一起，你明确告诉编译器和 CPU 不允许这样的重排，内存读写顺序必须与 JavaScript 代码执行顺序一致。

```js
// -- main.js --
const a = new Int32Array(sab);
Atomics.store(a, 0, 63);
console.log("Main:", Atomics.load(a, 1));
```

```js
// -- worker.js --
const a = new Int32Array(sab);
Atomics.store(a, 1, 15);
console.log("Worker:", Atomics.load(a, 0));
```

这里，虽然你可能仍然可以在其中的一条日志中看到 `0`(例如，因为主 `load` 发生在工人 `store` 之前)，但保证它们永远不会同时是 `0`。

> [！NOTE ]
> 如果你想进一步保证这两个新值都被观察到，需要在 `Atomics.load()` 呼叫前将两个代理 [等待，请等待](#等待和通知) 都制成，比如使用一个 `while (Atomics.load(a, 1) === 0);` 循环。

此外，原子负载/储存操作为其他_非原子_读/写操作确立了部分订单。具体来说，如果 A 代理运行 `Atomics.store()`，然后 B 代理读取与 `Atomics.load()` 相同的值，那么 A 在原子存储之前执行的所有非原子写作也必须在原子负载后成为 B 执行的所有非原子读取的可观察性。这实质上在两个线程之间形成了一个"同步点"，很像 `message` 事件。例如：

```js
// -- main.js --
a[0] = 63;
// Set a "Ready" flag in a[1]; assume initially it's not 1.
Atomics.store(a, 1, 1);
```

> 代码注释译文　在 [1] 中设置一个"准备" 旗帜; 假设它最初不是 1。

```js
// -- worker.js --
// Spin until a[1] receives the "Ready" flag
while (Atomics.load(a, 1) !== 1);
console.log(a[0]); // 63
```

> 代码注释译文　旋转到 a[1] 接收“ 准备” 旗

> [！NOTE ]
> 在单个代理内部，`worker.js` 代码绝对会是一个错误，因为如果循环永远不更新值，`a[1]` 就不可能在循环中改变。  许多同步无穷的循环只有共享内存才有意义！
>
> 在 [等待和通知](#等待和通知) 中，我们将看看如何使这个代码稍稍多一些表现力，少一点像虫子。

唯一可能的命令如下：

1. `main.js` 写 `a[0] = 63`.  `worker.js` 在 `while` 环形中持续旋转，因为 `a[1]` 不是正确的值。
2. `main.js` 将 `a[1]` 作为 `1` 存储。
3. `worker.js` 装入新的 `a[1]` 值，退出 `while` 环路。
4. `worker.js` 读 `a[0]` 时为 `63`。

我们在商店/负载对的帮助下，成功确定了从 1 到 4 的订单，因此 `worker.js` 可以观察 `main.js` 所写的 `a[0]` 的新值，尽管没有使用原子操作。

### 原子更新

下一组操作直接替换了几个 [复合任务](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#assignment_operators) 运算符。  正如我们已经证明的那样，`+=` 运算符不是原子：其他指令可能在读写之间执行，导致最终写入不会写入你期望的值。  要修复此功能，你可以用 `Atomics.add()` 替换：

```js
// -- main.js --
const i = new Int32Array(sab, 0, 1);

port1.addEventListener("message", ({ data }) => {
  if (data === "started") {
    for (let n = 0; n < 10_000_000; n++) {
      Atomics.add(i, 0, 1);
    }
  } else if (data === "finished") {
    console.log(i[0]); // Guaranteed 20000000
  }
});
```

> 代码注释译文　担保 2000000

```js
// -- worker.js --
const i = new Int32Array(sab, 0, 1);

port.postMessage("started");
for (let n = 0; n < 10_000_000; n++) {
  Atomics.add(i, 0, 1);
}
port.postMessage("finished");
```

与之前的数据-race 例的唯一区别是，我们已经用 `Atomics.add(i, 0, 1)` 取代了两个 `i[0] += 1` 语句。但是现在，它不仅拥有 `load`/`store` 的同样"相继一致"的保证，而且每个区块的读-改-写序列也保证是原子，因此有两个原子区块可以自由命令，但永远不互不相隔：。

1. 原子块：
1. `main.js` 读 `i[0]` 时为 `currentI`
2. `main.js` 写 `i[0] = currentI + 1`。
2. 原子块：
1. `worker.js` 读 `i[0]` 时为 `currentI + 1`
2. `worker.js` 写 `i[0] = currentI + 2`。

少数其他化合物分配运算符有各自的 `Atomics` 方法：

 | 运算符 | 方法 | 
| ----------------------------------------------------------------------------- | --------------------------- |
 | [`+=`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment) | `Atomics.add()` | 
 | [`-=`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment) | `Atomics.sub()` | 
 | [`&=`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND_assignment) | `Atomics.and()` | 
 | [`\|=`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR_assignment) | `Atomics.or()` | 
 | [`^=`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR_assignment) | `Atomics.xor()` | 

如果操作与上面的方法之一不对应，则仍然可以使用一般的 `Atomics.compareExchange()` 方法代替。  此方法是以下序列的替换：

```js
const oldValue = array[index];
if (oldValue === expectedValue) {
  array[index] = newValue;
}
return oldValue;
```

例如，如果有 `array[index] *= multiplier` 操作，可以使用下列方法使其成为原子：操作：

```js
function atomicMultiply(array, index, multiplier) {
  let oldValue = Atomics.load(array, index);

  while (true) {
    const observed = Atomics.compareExchange(
      array,
      index,
      oldValue,
      oldValue * multiplier,
    );

    if (observed === oldValue) {
      return oldValue;
    }

    oldValue = observed;
  }
}
```

这个函数旋转成环形。  每次它都尝试写 `oldValue * multiplier`，条件是在其原子块时，该指数值仍然是 `oldValue`.  如果值已改变，则会重新尝试使用新的 `oldValue`。

也有无条件的交换方法，`Atomics.exchange()`.  此方法是以下序列的替换：

```js
const oldValue = array[index];
array[index] = newValue;
return oldValue;
```

当你想要重置一些内存时，请使用此方法，并在重置时获得其值。例如，它可用于时钟：

```js
// -- worker.js --
while (true) {
  Atomics.add(a, 0, 1);
}
```

```js
// -- main.js --
const ticksSinceLastCheck = Atomics.exchange(a, 0, 0);
// ticksSinceLastCheck records how many times the worker has spun.
```

> 代码注释译文　ticksSinceLastCheck 记录了工人的螺旋形次数。

如果将它分为 `load` 和 `store` 操作，那么工人可能在此期间又做了 `add` 操作，但静静地放弃。

## 等待和通知

在上述例子中，无论何时一个代理等待另一个代理完成操作，我们都会使用无限循环，比如 `while (Atomics.load(a, 1) !== 1);` 的例子。这叫 [忙着等](https://en.wikipedia.org/wiki/Busy_waiting)基本上，它会阻断整个线程执行其他任务，直到某个其他线程写出它期望的值。可以通过在 `while` 环内拨打 `Atomics.pause()` 来使这个功能稍微提高效率。这个方法可能让 CPU 分配较少的资源，因为它只是等待而不是实际进行计算，而没有要求 CPU 立即被输出到其他线程。

```js
// -- worker.js --
while (Atomics.load(a, 1) !== 1) {
  Atomics.pause();
}
```

或者，你可以把它改为一个明确的基于通知的系统，同时保持同步。`Atomics.wait()` 和 `Atomics.notify()` 方法允许你这样做——等待线程不必继续检查值;写线程在写完之后就通知它。

> [！NOTE ]
> 与之前引入的方法，`wait()`，`waitAsync()`，`notify()` 不同，它们只能运行在 `Int32Array` 和 `BigInt64Array` 视图上。

这里，`worker.js` 线程如果 `a[1] === 0` 则停止。

```js
// -- worker.js --
Atomics.wait(a, 1, 0);
console.log(a[0]);
```

停止，直到另一条线索——就我们的情况而言，`main.js`——通知它：

```js
// -- main.js --
a[0] = 63;
Atomics.store(a, 1, 1);
Atomics.notify(a, 1);
```

一些重要的注释需要指出：

- `Atomics.wait()` 也阻止线程执行其他任务。  在网络上，主线程无法被屏蔽，所以调用 `Atomics.wait()` 就会将一个错误扔到那里。
- `Atomics.wait()` 随时返回，不论 `a[1]` 是否实际改变。
- 除了检查初始值，`store` 和 `wait` 运行的内存索引是完全任意的：他们不在乎该值实际代表什么。该索引作为等候代理名单的 ID。初始旗下检查确保如果工人 `wait` 发生在 `notify` 已经呼叫后，`wait` 会立即继续而不是永远睡觉，所以你应该在呼叫 `notify` 前立即设定并且只设定 `a[1]` 到 `1`(代表"我们的情况下")。

你也可以指定一个 `timeout`，然后线程会恢复，尽管没有收到通知：

```js
// -- worker.js --
const result = Atomics.wait(a, 1, 0, 100); // Wait about 100ms
if (result === "timed-out") {
  // Decide what to do here: wait again? Throw an error?
  // Change to an asynchronous wait instead?
} else {
  // result can be either "not-equal" - i.e., a[1] is already "Ready"
  // without waiting or "ok" - i.e., some other thread notified it
  console.log(a[0]);
}
```

> 代码注释译文　等一百多分钟吧 ｜ 做决定吧，再等等？丢出错误？ ｜ 换成同步等待？ ｜ 结果是“ 不均等”，即 a[ 1] 已经是“ 已就绪 ” ｜ 要么是"好的" 要么是其他线索通知了它

`Atomics.waitAsync()` 方法提供了与 `wait()` 相同的功能，但以 Promise 的形式出现，因此可以同时进行其他同步工作。

```js
// -- main.js --
const result = Atomics.waitAsync(a, 1, 0, 100); // Wait about 100ms
if (!result.async) {
  // Already ready
  // (Note: because timeout is not 0, result.value is always "not-equal")
  console.log(a[0]);
} else {
  const resultValue = await result.value;
  if (resultValue === "ok") {
    console.log(a[0]);
  } else {
    // resultValue is "timed-out" here; decide what to do
  }
}
```

> 代码注释译文　等一百多分钟吧 ｜ 已经准备好了 ｜ resultValue 是"超时"，决定怎么做

你必须仔细权衡三种等待机制的影响：

- 忙碌的等待会阻断线程而不产生 CPU。完成后，CPU 可以在没有 [上下文切换](https://en.wikipedia.org/wiki/Context_switch) 的情况下立即恢复，但当它旋转时，这个核心被占用，无法承担其他任务(尽管操作系统可能决定如果当前线程使用 CPU 已经太久了)。这是最快的机制，当你预计等待时间非常短，甚至比两个上下文开关所花费的时间还要短。
- 同步 `Atomics.wait()` 屏蔽线程，但生成 CPU。CPU 核心可以带其他线程，可能需要当这个线程继续时进行上下文切换。这是最高效的机制，当你期望等待时间超过两个上下文开关时，并且可能最好让其他线程在此期间使用 CPU，但你更喜欢保持代码同步。
- 一个同步 `Atomics.waitAsync()` 使用普通的 Promise 语义：等待完成的代码作为代理中的另一个任务回来，但同一线程中的其他代码继续执行。当当前线程有其他同样重要的工作，必须同时进行时，例如主线程，这才是有用的，主线程需要使页面变成页面，并响应用户的交互。

## 有用的共享内存模式

让我们看看一些共同的技术和概念，以确保多线程的性能和正确性。

共同的内存协议需要回答这些问题：

- 谁可以访问记忆的每一部分？
- 哪些操作必须一起进行而不从其他线程中分离操作？
- 特工怎么知道数据可以读到或安全覆盖？
- 协议需要多少工作当一个代理在单独工作，和当许多代理竞争访问？

### 锁和互斥量

a [锁定(_L)](<https://en.wikipedia.org/wiki/Lock_(computer_science) >)，又称_mutex_(用于"相互排除")，是一种确保线程在访问特定资源的同时，没有其它线程能够访问同一资源的机制。每个线程在访问受保护数据之前都会获得锁，并在之后发布。获取和发布之间的代码称为_关键节_。

> [！NOTE ]
> [富特克斯(_F)](https://en.wikipedia.org/wiki/Futex) 对于"快速用户-空间的 mutex"来说是短的，但有些混乱，它不是 mutex——它是一种等待机制，可以用来执行 mutex.  在 JavaScript 中，futexes 是唯一由 `Atomics.wait()` / `Atomics.waitAsync()` 和 `Atomics.notify()` 提供的内置等待机制;我们的变种例子就是以这个机制为基础的。

突变只是一种协议，在物理上并不妨碍另一线程访问内存。  只要协议得到维护，不同的线程就永远不会有重叠的临界段，从而保护整个操作序列而不使每个个体读写原子。

例如，为锁和值创建一个带有空间的缓冲器。  在我们的协议中，每个参与的代理将创建一个 `Int32Array` 视图，其中第一个元素代表锁(`1` 表示解锁，`0` 表示锁)，第二个则持有受保护的数据。

```js
const sab = new SharedArrayBuffer(8);
const shared = new Int32Array(sab);
shared[0] = 1;
```

参与的代理人可以执行协议当代理机呼叫 `lock()` 试图获取锁时：

- `Atomics.compareExchange()` 被调用，试图将第一个元素设置到 `0`(clocked)，但只有它目前是 `1`(可用)。
- 如果失败——即由于另一个代理持有锁而已经 `0`——`Atomics.wait()` 让呼叫者睡觉，但锁仍然包含 `0`(锁可能已经在 `compareExchange()` 和 `wait()` 之间释放)。
- 代理只有在目前持有锁的代理呼叫 `unlock()` 时才会醒过来，这时既将锁元素重置到 `1`，又唤醒了队列中最早的等待代理，与 `Atomics.notify()` 同时出现。
- 醒后，代理试图再次获得锁，但如果有新人(例如，如果释放代理立即再次呼叫 `lock()`)先拿到锁，则可能仍然失败，在这种情况下，由于 `while()` 循环，这个代理再次回到睡眠状态。
- 循环仅在锁定获取成功时退出。

```js
function lock() {
  while (Atomics.compareExchange(shared, 0, 1, 0) !== 1) {
    Atomics.wait(shared, 0, 0);
  }
}

function unlock() {
  Atomics.store(shared, 0, 1);
  Atomics.notify(shared, 0, 1);
}
```

此处可称锁锁对。 关键区段必须用 `Statements/try...catch` 块包裹，`unlock()` 在 `finally` 中调用，所以即使关键区段抛出例外，锁也会释放：。

```js
lock();
try {
  shared[1] *= 2;
  shared[1] += 1;
} finally {
  unlock();
}
```

虽然临界部分使用普通的索引读/写，但其他剂永远不会观察到 stale 值，因为 `lock()`/`unlock()` 中的原子操作确立了一个顺序一致的顺序顺序。

围绕所有共享数据的一个突变是一个直接的起点，但它会串行所有受保护的工作。  如果代理人能够在独立地区运作，那么，给这些地区单独的锁——或者把每个地区分配给一个单一的写作者——就能够允许更多的货币。

这种简单的变种有多种改进的机会：

- 如果一个特工在锁被它锁不住的时候不小心打给 `unlock()` 怎么办？
- ：我们可以通过将布尔值旗换成每个代理的独有的 ID 来解决这个问题，因此 `unlock()` 只有在锁中的 ID 与代理 ID 匹配的情况下才能继续。
- 如果一个特工在已经持有锁时不慎拨打 `lock()`(这叫做_再入_)，怎么办？这会导致它无限期地等待自己，所有其他等待锁的特工也永远不会得到。
- ：我们只能等到锁中所有者 ID 与当前 ID 不匹配时，才能让 `lock()` 解决这个问题。

> [！NOTE ]
> 复入常见于巢函数调用;例如，如果一个临界部分呼叫另一个同样试图使用同一锁来建立临界部分的函数。如果锁是非惯用的(它不执行这个机制)，那么每个代理都必须确保关键部分永远不能重新进入。

- 如果重新进入锁的特工呼叫 `unlock()` 怎么办？这会导致锁被提前释放，尽管还有另一个 `lock()` 呼叫，预计锁仍然被扣住。
- ：我们需要添加一个计数器，每个 `lock()` 的加量和每个 `unlock()` 的减量，只有在计数器达到零时才实际释放锁。
- 如果等待代理总是输给新来的却永远得不到锁呢？
- ：我们需要一些调度机制，以确保新来者不会跳过队列。

### 自旋锁

在上述例子中，等待锁的代理机会睡觉，并要求其他代理机会用 `unlock()` 通知。在争议高时，这是高效的，因为锁可能不会很快获得，最好将 CPU 交给不需要锁的其他过程。但是当争议度低时，将线程排入和排出 CPU 会比刚在等待时占据 CPU 产生额外的间接费用。

使用忙碌的等待而不是让竞争者睡觉。将以前的变种变成旋锁，将其函数替换为：

```js
function lock() {
  while (Atomics.compareExchange(shared, 0, 1, 0) !== 1) {
    Atomics.pause();
  }
}

function unlock() {
  Atomics.store(shared, 0, 1);
}
```

`Atomics.pause()` 只是 CPU 的表演提示你可以删除它，但仍保留同样的功能。

> [！WARNING ]
> 使用主线的旋转不推荐，因为它会冻结整个页面。 一般来说，除非设计非常仔细，自旋锁实际上可能不会比常规等待更能发挥效果。

有时，无论争议是高是低，都不适合你在写入代码时决定。当只有两个竞争者而忙碌等待效率更高时，或者当有一千个竞争者必须使用定期等待时，同样的守则可能运行。在这种情况下，可以使用混合方法，即先旋转一段时间(例如 10 次迭代)，如果锁仍未获得，那么就拨打 `Atomics.wait()`。`Atomics.pause()` 页上有一个例子。

### 信号量

突变只允许一个代理一次访问资源;一个 [变频(_semaphore_](<https://en.wikipedia.org/wiki/Semaphore_(programming) >)，另一方面，概括允许最多达到指定数量的同时代理。

为了执行这个功能，共享内存会保留一个可用的_permits_的计数：获得许可减少计数，释放一个递增，如果没有许可，则代理等待。

```js
const sab = new SharedArrayBuffer(4);
const permits = new Int32Array(sab);
permits[0] = 3;
```

每个工人都对该缓冲器形成自己的观点，并使用以下函数：

```js
const permits = new Int32Array(sab);

function acquire() {
  while (true) {
    const available = Atomics.load(permits, 0);
    if (available === 0) {
      Atomics.wait(permits, 0, 0);
    } else if (
      Atomics.compareExchange(permits, 0, available, available - 1) ===
      available
    ) {
      return;
    }
  }
}

function release() {
  Atomics.add(permits, 0, 1);
  Atomics.notify(permits, 0, 1);
}

acquire();
try {
  // Perform a task that requires one permit.
} finally {
  release();
}
```

> 代码注释译文　执行需要一次许可的任务。

可能注意到，如果我们设定 `1` 的最大许可数量，我们得到的代码与 mutex 例子基本相同，事实上，我们的简单的 mutex 只是一个_二元 semapore_( 最多 1 个许可)。

当同时代理试图访问同一资源时，拥有多个许可的 semaphore(称为_计算 semaphore_)仍然遇到问题。semaphore 的目标是适度地进入有限的资源池(例如，如果只有 4 个可用的缓冲器的话)。你还需要一个单独的机制来分配这些资源给代理，以避免同时访问。

### 避免死锁

当代理商在一个循环中互相等待时，会出现_deadlock_，所以没有人能取得进展。  例如：

1. A 探员获得 X 号锁
2. B 探员得到锁 Y。
3. A 探员等着收购 Y 却还持有 X
4. B 探员等着收购 X，而 Y 还在等

```js
// -- a.js --
lockX.lock();
try {
  lockY.lock(); // Waiting for lockY.unlock() in b.js...
  try {
    // Work requiring both locks
  } finally {
    lockY.unlock();
  }
} finally {
  lockX.unlock();
}
```

> 代码注释译文　等待 b.js 中的 lockY.unlock( )..。 ｜ 需要两个锁的工作

```js
// -- b.js --
lockY.lock();
try {
  lockX.lock(); // Waiting for lockX.unlock() in a.js...
  try {
    // Work requiring both locks
  } finally {
    lockX.unlock();
  }
} finally {
  lockY.unlock();
}
```

> 代码注释译文　等待 a.js 中的 lockX.unlock()..。 ｜ 需要两个锁的工作

两者都无法到达释放其锁的代码。

等待锁只是陷入僵局的一种方式：两个特工也可能等待另一个特工的讯息等。

防止僵局需要每个机构高度的纪律。例如，当一个操作需要多个锁时，协议必须指定这些锁的获取顺序。每个代理都必须确保锁最终释放，特别是在出现错误时(通过使用 `try...finally`)。如何在编译器或静态检查器级别上执行此类协议是一个活跃的研究领域。

### 无锁算法

锁是强大和方便的(当执行正确时)，但是它们也是有点重量级的，特别是在没有争论的时候。  对于每个关键部分——其长度可能与单一的读写操作一样短——上述修改体引起 `Atomics.compareExchange()`、`Atomics.store()` 和 `Atomics.notify()` 的间接费用，但使用旋转锁时除外。

事实上，即使是像 `Atomics.load(uint16, 0)` 那样简单的东西，也可能需要一个内部锁！如果你考虑一下，`Uint16Array` 中的元素由两个字节组成。  如果一个极其简单的 CPU 只允许读取内存字节逐字节，则看起来会像以下(假设小-endian 字节顺序)：

```js
const firstByte = uint8[0]; // uint8 is the same memory span viewed as Uint8Array
const secondByte = uint8[1];

const value = firstByte + (secondByte << 8);
```

> 代码注释译文　uint8 和 Uint8 箭头的内存长度相同

如果另一个代理在第一个和第二个语句之间写出一个新的二字节值，最终读取的字节可能结合了新旧值，而不是一个连贯的 `uint16` 值。这叫做"伤感读"原子读写同一元素时从不撕裂，因为引擎要么对感兴趣的字节加锁，要么使用提供所需原子性的原生 CPU 指令。锁定涉及两个额外的步骤(获取和发布)，并且可能比无锁定执行慢得多;前者或后者是否使用取决于操作系统，CPU 架构，JavaScript 引擎等，以及操作的字节大小。要知道在当前环境中特定字节大小的原子操作是否在没有锁的情况下执行，请使用 `Atomics.isLockFree()`。

```js
Atomics.isLockFree(4); // true: required for 4-byte atomic operations
Atomics.isLockFree(7); // false: not a supported atomic element size
```

> 代码注释译文　真：4 字节原子操作需要 ｜ 假：不支持的原子元素大小

并非所有操作都是_tear-free_。读/写在 `Int16`，`Uint16`，`Int32`，`Uint32` 类型上，无论使用 `Atomics` 还是索引访问，都永不撕裂。其他数据类型如果使用索引访问，可能会撕裂，所以需要使用 `Atomics` 来避免眼泪，或者——对于不支持的类型，比如浮点，执行自己一个锁。`Atomics.isLockFree` 告诉你这种无泪保证是来自锁还是来自本土的指令。

也可以避免自己代码中的锁。  回顾上文的原子乘法：

```js
function atomicMultiply(array, index, multiplier) {
  let oldValue = Atomics.load(array, index);

  while (true) {
    const observed = Atomics.compareExchange(
      array,
      index,
      oldValue,
      oldValue * multiplier,
    );

    if (observed === oldValue) {
      return oldValue;
    }

    oldValue = observed;
  }
}
```

这里没有明显的锁。 代理商不积极执行一个批判部分;它只是反复重复读写序列，直到发现两者之间没有竞争对手。 这使得无接触者案件越快越好，但当争议高时，可能会重复多次。

### 生产者—消费者交接

常见的两条线程需要访问同一内存的情况是，一个是_生产者_，另一个是_消费者_。有了正常的锁，每次，两个代理商都争抢锁，如果数据还没有准备好(例如，生产者发现消费者还没有读过，或者消费者发现生产者还没有写过;你还需要一个单独的准备旗来追踪这个)，代理商就回去睡觉，让其他代理商拿走锁;这样做是低效的。手动图案让两位特工轮流，将锁和准备旗合为同一协议。

我们再次从 2 元素共享记忆开始。第一个元素是州旗：`0` 表示空，`1` 表示满。  第二个要素有一个价值。

```js
const sab = new SharedArrayBuffer(8);
const shared = new Int32Array(sab);
```

制作方等待值位为"满"(即消费者尚未阅读)。  当槽"空"时，它会写出新的值，并通知消费者。

```js
// -- producer.js --
function produce(value) {
  while (Atomics.load(shared, 0) !== 0) {
    Atomics.wait(shared, 0, 1);
  }

  shared[1] = value;
  Atomics.store(shared, 0, 1);
  Atomics.notify(shared, 0, 1);
}

produce(63);
produce(64);
```

相反，消费者在值位"空"时等待，在成为"满"时读取新值。

```js
// -- consumer.js --
function consume() {
  while (Atomics.load(shared, 0) !== 1) {
    Atomics.wait(shared, 0, 0);
  }

  const value = shared[1];
  Atomics.store(shared, 0, 0);
  Atomics.notify(shared, 0, 1);
  return value;
}

console.log(consume()); // 63
console.log(consume()); // 64
```

该协议取决于拥有一个生产者和一个消费者。有了多个制作人，两个代理都可以看到空位，并覆盖对方的数据，所以在制作人中仍然需要一个变种。消费者也是如此。与所有生产商和消费者共享锁相比，这仍然是个进步：它让生产者和消费者的_群体之间可以相互控制，而无需竞争。

## 使用共享内存的猜数字游戏

为了关闭这个向导，让我们用这个交接模式重新执行我们的 [数猜游戏](#通过消息通信). 两种剂在生产与消费之间交替：工人产生一种猜想，主线消耗而产生反馈。 它们的整数是两组的：

- `shared[0]` 表示转弯方向为：工人为 `0`，主线为 `1`。
- `shared[1]` 持有猜想或反馈，取决于该猜想的转折。 反馈是 `-1` 表示"太低"，`1` 表示"太高"，`0` 表示"更正"。

```js
// -- main.js --
const worker = new Worker("./worker.js", { type: "module" });
const sab = new SharedArrayBuffer(8);
const shared = new Int32Array(sab);
const secretNumber = 63;

// The turn flag is initially 0, so the worker takes the first turn
worker.postMessage(sab);

// Wait until the worker has started. The browser may not start the
// worker until the main thread returns to the event loop.
await new Promise((resolve) => {
  worker.addEventListener("message", resolve, { once: true });
});

while (true) {
  // Wait until the worker finishes its turn
  while (Atomics.load(shared, 0) !== 1) {
    // We use busy waiting here because we expect the worker to come
    // back very quickly and the main thread can't use Atomics.wait().
    // In more complex scenarios, you probably want to use Atomics.waitAsync()
    // to avoid blocking the main thread.
    Atomics.pause();
  }

  const workerGuess = shared[1];
  console.log("Worker guessed:", workerGuess);
  const feedback =
    workerGuess < secretNumber ? -1 : workerGuess > secretNumber ? 1 : 0;

  shared[1] = feedback;
  Atomics.store(shared, 0, 0);
  Atomics.notify(shared, 0, 1);

  if (feedback === 0) {
    console.log("Worker successfully guessed the secret number!");
    break;
  }
}
```

> 代码注释译文　转弯旗最初是 0，所以工人要先转弯 ｜ 等工人开始吧浏览器可能不会启动 ｜ 工人，直到主线线返回到事件循环。 ｜ 等到工人轮到他们了 ｜ 我们在这里等，因为我们期待工人来 ｜ 返回速度很快，主线无法使用 Atomics.wait ()。 ｜ 在更复杂的情景下，你可能想要使用原子。 waitAsync () ｜ 以避免阻断主线。

```js
// -- worker.js --
const sab = await new Promise((resolve) => {
  self.addEventListener("message", (e) => resolve(e.data), { once: true });
});
const shared = new Int32Array(sab);
let low = 0;
let high = 100;

// Tell the main thread that the worker has started
self.postMessage("ready");

while (true) {
  const lastGuess = Math.floor((low + high) / 2);
  // Worker initiates the handoff here by making a guess
  shared[1] = lastGuess;
  Atomics.store(shared, 0, 1);
  Atomics.notify(shared, 0, 1);

  // Wait until the main agent writes the feedback
  while (Atomics.load(shared, 0) !== 0) {
    Atomics.wait(shared, 0, 1);
  }

  const feedback = shared[1];
  if (feedback === 0) {
    console.log("Yay");
    break;
  }
  if (feedback === -1) {
    low = lastGuess + 1;
  } else if (feedback === 1) {
    high = lastGuess - 1;
  }
  if (low > high) {
    throw new Error(
      "Sorry, the feedback from main.js is inconsistent and I suspect main is cheating",
    );
  }
}
```

> 代码注释译文　告诉主线工人已经开始了 ｜ 工人通过猜测启动这里的交接 ｜ 等待主代理撰写反馈

这执行同样的功能，并且注意两个循环是如何同步的—— 这应该比传递消息回转高效得多！

## 参见

- [JavaScript 执行模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- [网络工人 API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- `SharedArrayBuffer`
- `Atomics`
- `Worker.postMessage()`
