# Node.js 24.x · 进程

Node.js contributors · [许可](../../original/node/LICENSE) · [英文原文](../../original/node/process.md) · [译文目录](../README.md)

`process` 对象提供当前 Node.js 过程的信息，并对其进行控制。

```mjs
import process from 'node:process';
```

```cjs
const process = require('node:process');
```

## 进程事件

`process` 对象是一个 [`EventEmitter`][] 的实例。

### 事件：`'beforeExit'`

Node.js 空出事件循环时，`'beforeExit'` 事件会被释放，没有额外工作需要安排。通常，Node.js 进程会在没有工作安排时退出，但注册在 `'beforeExit'` 事件的听众可以同步通话，从而导致 Node.js 进程继续。

收听器回调函数函数被引用，其值为 [`process.exitCode`][] 传作为唯一的实参。

`'beforeExit'` 事件是_not_因导致明确终止的条件而排放的，例如呼叫 [`process.exit()`][] 或未被抓住的例外。

`'beforeExit'` 应_not_作为 `'exit'` 事件的一种替代，除非其意图是安排额外工作。

```mjs
import process from 'node:process';

process.on('beforeExit', (code) => {
  console.log('Process beforeExit event with code: ', code);
});

process.on('exit', (code) => {
  console.log('Process exit event with code: ', code);
});

console.log('This message is displayed first.');

// Prints:
// This message is displayed first.
// Process beforeExit event with code: 0
// Process exit event with code: 0
```

> 代码注释译文　此信件首先显示。 ｜ 处理 beforeExit 事件，代码：0 ｜ 处理带有代码的退出事件：0

```cjs
process.on('beforeExit', (code) => {
  console.log('Process beforeExit event with code: ', code);
});

process.on('exit', (code) => {
  console.log('Process exit event with code: ', code);
});

console.log('This message is displayed first.');

// Prints:
// This message is displayed first.
// Process beforeExit event with code: 0
// Process exit event with code: 0
```

> 代码注释译文　此信件首先显示。 ｜ 处理 beforeExit 事件，代码：0 ｜ 处理带有代码的退出事件：0

### 事件：`'disconnect'`

如果 Node.js 过程与 IPC 通道一起产卵(参见 [Child Process][] 和 [Cluster][] 文档)，IPC 通道关闭后 `'disconnect'` 事件将被释放。

### 事件：`'exit'`

* `code` {integer}

`'exit'` 事件在 Node.js 进程即将退出时会因以下任一原因被释放：

* `process.exit()` 方法被明确称为;
* Node.js 事件循环型机车不再有任何额外工作需要完成。

无法阻止事件循环的退出，并且永远 `'exit'` 听众已运行完毕 Node.js 进程将终止。

以 [`process.exitCode`][] 属性指定的退出代码引用听众回调函数函数，或以 `exitCode` 实参传递给 [`process.exit()`][] 方法。

```mjs
import process from 'node:process';

process.on('exit', (code) => {
  console.log(`About to exit with code: ${code}`);
});
```

```cjs
process.on('exit', (code) => {
  console.log(`About to exit with code: ${code}`);
});
```

听器函数 ** 必须**只执行**同步**操作。  Node.js 进程在呼叫 `'exit'` 事件听众后会立即退出，导致事件循环中仍然排队的任何额外工作被放弃。  例如，在以下例子中，永远不会出现超时：

```mjs
import process from 'node:process';

process.on('exit', (code) => {
  setTimeout(() => {
    console.log('This will not run');
  }, 0);
});
```

```cjs
process.on('exit', (code) => {
  setTimeout(() => {
    console.log('This will not run');
  }, 0);
});
```

### 事件：`'message'`

* `message` {Object|boolean|number|string|null} 是解析的 JSON 对象或可序列化的基本类型值。
* `sendHandle` {net.Server|net.Socket} a [`net.Server`][] 或 [`net.Socket`][] 对象，或未定义。

如果 Node.js 过程与 IPC 通道一起产出(参见 [Child Process][] 和 [Cluster][] 文档)，则每当孩子过程收到父母程序使用 [`childprocess.send()`][] 发送的信息时，`'message'` 事件就会被释放。

消息通过序列化和剖析。 由此产生的信息可能与最初发送的信息不同。

如果 `serialization` 选项被设定为产卵过程时使用的 `advanced`，`message` 实参可以包含 JSON 无法代表的数据。 详见 [Advanced serialization for `child_process`][]。

### 事件：`'multipleResolves'`

> 稳定：0 - 贬值

* `type` {string} 决议类型。 一种是 `'resolve'` 或 `'reject'`。
* `promise` {Promise} 不止一次解决或拒绝的 Promise。
* `value` {any} 原解后 Promise 或解决或拒绝的值。

`'multipleResolves'` 事件在 `Promise` 出现时会释放：

* 解脱不止一次。
* 多次被拒绝。
* 以决心拒绝。
* 以拒后决。

这对跟踪应用程序中的潜在错误有用，同时使用 `Promise` 构造函数，因为多个分辨率被默吞。  然而，这一事件的发生并不一定表明有错误。  例如，[`Promise.race()`][] 可以触发 `'multipleResolves'` 事件。

由于事件在以上 [`Promise.race()`][] 例等情况下不可靠，因此已经贬值。

```mjs
import process from 'node:process';

process.on('multipleResolves', (type, promise, reason) => {
  console.error(type, promise, reason);
  setImmediate(() => process.exit(1));
});

async function main() {
  try {
    return await new Promise((resolve, reject) => {
      resolve('First call');
      resolve('Swallowed resolve');
      reject(new Error('Swallowed reject'));
    });
  } catch {
    throw new Error('Failed');
  }
}

main().then(console.log);
// resolve: Promise { 'First call' } 'Swallowed resolve'
// reject: Promise { 'First call' } Error: Swallowed reject
//     at Promise (*)
//     at new Promise (<anonymous>)
//     at main (*)
// First call
```

> 代码注释译文　解析：Promise { '第一次呼叫' } '吞咽决心' ｜ 拒绝：Promise { '第一次呼叫' } 错误：被吞没 ｜ 时间：Promise (*) ｜ 位于新 Promise (<anonymous> ) 时 ｜ 主要(*) ｜ 第一次打电话

```cjs
process.on('multipleResolves', (type, promise, reason) => {
  console.error(type, promise, reason);
  setImmediate(() => process.exit(1));
});

async function main() {
  try {
    return await new Promise((resolve, reject) => {
      resolve('First call');
      resolve('Swallowed resolve');
      reject(new Error('Swallowed reject'));
    });
  } catch {
    throw new Error('Failed');
  }
}

main().then(console.log);
// resolve: Promise { 'First call' } 'Swallowed resolve'
// reject: Promise { 'First call' } Error: Swallowed reject
//     at Promise (*)
//     at new Promise (<anonymous>)
//     at main (*)
// First call
```

> 代码注释译文　解析：Promise { '第一次呼叫' } '吞咽决心' ｜ 拒绝：Promise { '第一次呼叫' } 错误：被吞没 ｜ 时间：Promise (*) ｜ 位于新 Promise (<anonymous> ) 时 ｜ 主要(*) ｜ 第一次打电话

### 事件：`'rejectionHandled'`

* `promise` {Promise} 后期处理 Promise。

`'rejectionHandled'` 事件在 `Promise` 被拒绝后，在 Node.js 事件循环的一个转弯后，就会被释放出来，并且会附带一个错误处理器(例如使用 [`promise.catch()`][])。

`Promise` 对象在 `'unhandledRejection'` 事件之前会被排放，但在处理过程中得到了一个拒绝处理器。

对于 `Promise` 链条，不存在一个可以总是处理拒绝的顶级概念。  `Promise` 的拒绝在本质上是同步的，可以在未来的某个时间点处理，可能比事件循环要晚得多，`'unhandledRejection'` 事件需要它来释放。

另一种说法是，与同步码中出现不断增长的无处理例外列表不同，除了 Promises，还可以出现不断增长的无处理拒绝列表。

在同步码中，当未处理的例外列表增加时，`'uncaughtException'` 事件会被释放。

在同步代码中，当未处理的拒绝列表增长时，`'unhandledRejection'` 事件会被释放，而未处理的拒绝列表收缩时，`'rejectionHandled'` 事件也会被释放。

```mjs
import process from 'node:process';

const unhandledRejections = new Map();
process.on('unhandledRejection', (reason, promise) => {
  unhandledRejections.set(promise, reason);
});
process.on('rejectionHandled', (promise) => {
  unhandledRejections.delete(promise);
});
```

```cjs
const unhandledRejections = new Map();
process.on('unhandledRejection', (reason, promise) => {
  unhandledRejections.set(promise, reason);
});
process.on('rejectionHandled', (promise) => {
  unhandledRejections.delete(promise);
});
```

在这个例子中，`unhandledRejections` `Map` 会随着时间而增长和收缩，反映拒绝开始不处理，然后被处理。有可能在错误日志中记录这种错误，或者定期记录(这可能是对长期运行的应用程序最好的记录)，或者在进程退出时记录(对于脚本来说很可能是最方便的)。

### 事件：`'workerMessage'`

* `value` {any} A 使用 [`postMessageToThread()`][] 传输的值。
* `source` {number} 主线的传输工人线程 ID 或 `0`。

`'workerMessage'` 事件是针对另一方通过 [`postMessageToThread()`][] 发送的任何消息而发射的。

### 事件：`'uncaughtException'`

* `err` {Error} 未触及的例外。
* `origin` {string} 表示例外是否源于未处理的拒绝或同步错误。可以是 `'uncaughtException'` 还是 `'unhandledRejection'`。后者用于在基于 `Promise` 的 Aync 上下文(或如果 `Promise` 被拒绝)和 [`--unhandled-rejections`][] 旗设定为 `strict` 或 `throw`(即默认)，而拒绝则不处理，或者在命令行入口 ES 模块静态加载阶段发生拒绝时。

`'uncaughtException'` 事件在未发现的 JavaScript 例外气泡一直回事件循环时被释放出来。默认情况下，Node.js 通过将堆栈跟踪打印到 `stderr`，并以代码 1 退出，压倒任何先前设置的 [`process.exitCode`][] 来处理此类例外。为 `'uncaughtException'` 事件添加一个处理器会超越这个默认行为。或者，修改 `'uncaughtException'` 处理器中的 [`process.exitCode`][]，从而让进程与所提供的退出代码一起退出。否则，在有这种处理者在场的情况下，进程将以 0 退出。

```mjs
import process from 'node:process';
import fs from 'node:fs';

process.on('uncaughtException', (err, origin) => {
  fs.writeSync(
    process.stderr.fd,
    `Caught exception: ${err}\n` +
    `Exception origin: ${origin}\n`,
  );
});

setTimeout(() => {
  console.log('This will still run.');
}, 500);

// Intentionally cause an exception, but don't catch it.
nonexistentFunc();
console.log('This will not run.');
```

> 代码注释译文　有意引起例外，但别抓住它。

```cjs
const fs = require('node:fs');

process.on('uncaughtException', (err, origin) => {
  fs.writeSync(
    process.stderr.fd,
    `Caught exception: ${err}\n` +
    `Exception origin: ${origin}\n`,
  );
});

setTimeout(() => {
  console.log('This will still run.');
}, 500);

// Intentionally cause an exception, but don't catch it.
nonexistentFunc();
console.log('This will not run.');
```

> 代码注释译文　有意引起例外，但别抓住它。

可以在不压倒默认行为的情况下，通过安装 `'uncaughtExceptionMonitor'` 的听器来监视 `'uncaughtException'` 事件以退出进程。

#### 警告：正确使用 `'uncaughtException'`。

`'uncaughtException'` 是一种简单的例外处理机制，意在仅作为最后手段使用。事件_不应_ 用作等值 `On Error Resume Next`。未经处理的例外本身意味着应用程序处于未定义状态。试图恢复应用代码而不从例外中适当恢复，可能会引起更多无法预见和无法预料的问题。

事件处理器内部的例外将不被抓住。相反，该流程将使用非零退出代码退出，堆栈跟踪会被打印出来。 这样做是为了避免无限的重复。

在未发现例外后试图正常恢复，可能类似于在更新计算机时拔出电线。  十次中九无事。  但第十次，这个系统变得腐败。

`'uncaughtException'` 的正确使用是在关闭进程前同步清理分配的资源(如文件描述符，手柄等)。 ** `'uncaughtException'` 后恢复正常运行不安全。 **

要以更可靠的方式重新启动一个崩溃的应用程序，无论 `'uncaughtException'` 是否发射，都应该在单独的进程中使用外部显示器来检测应用程序故障，并在需要时恢复或重新启动。

### 事件：`'uncaughtExceptionMonitor'`

* `err` {Error} 未触及的例外。
* `origin` {string} 表示例外是否源于未处理的拒绝或同步错误。可以是 `'uncaughtException'` 还是 `'unhandledRejection'`。后者用于在基于 `Promise` 的 Aync 上下文(或如果 `Promise` 被拒绝)和 [`--unhandled-rejections`][] 旗设定为 `strict` 或 `throw`(即默认)，而拒绝则不处理，或者在命令行入口 ES 模块静态加载阶段发生拒绝时。

`'uncaughtExceptionMonitor'` 事件在 `'uncaughtException'` 事件被发射之前即已发射，或者通过 [`process.setUncaughtExceptionCaptureCallback()`][] 安装的钩子被调用。

安装 `'uncaughtExceptionMonitor'` 倾听器不会在 `'uncaughtException'` 事件被释放后改变行为。如果没有安装 `'uncaughtException'` 听器，进程仍将崩溃。

```mjs
import process from 'node:process';

process.on('uncaughtExceptionMonitor', (err, origin) => {
  MyMonitoringTool.logSync(err, origin);
});

// Intentionally cause an exception, but don't catch it.
nonexistentFunc();
// Still crashes Node.js
```

> 代码注释译文　有意引起例外，但别抓住它。 ｜ 仍在坠毁 Node.js

```cjs
process.on('uncaughtExceptionMonitor', (err, origin) => {
  MyMonitoringTool.logSync(err, origin);
});

// Intentionally cause an exception, but don't catch it.
nonexistentFunc();
// Still crashes Node.js
```

> 代码注释译文　有意引起例外，但别抓住它。 ｜ 仍在坠毁 Node.js

### 事件：`'unhandledRejection'`

* `reason` {Error|any} 拒绝 Promise 的对象(通常为 [`Error`][] 对象)。
* `promise` {Promise} 被拒绝的 Promise。

`'unhandledRejection'` 事件在事件循环转弯内，每逢 `Promise` 被拒绝，且 Promise 上没有附加错误处理器时，就会被释放。在使用 Promises 编程时，例外被封装为"被拒绝的 Promise"。拒绝可以使用 [`promise.catch()`][] 进行捕捉和处理，并通过 `Promise` 链进行传播。`'unhandledRejection'` 事件对于检测和跟踪被拒绝的 Promise(其拒绝尚未处理)很有用。

```mjs
import process from 'node:process';

process.on('unhandledRejection', (reason, promise) => {
  console.log('Unhandled Rejection at:', promise, 'reason:', reason);
  // Application specific logging, throwing an error, or other logic here
});

somePromise.then((res) => {
  return reportToUser(JSON.pasre(res)); // Note the typo (`pasre`)
}); // No `.catch()` or `.then()`
```

> 代码注释译文　应用程序特定日志，扔出错误，或者其他逻辑 ｜ 注意类型 (`pasre`) ｜ 无 `.catch()` 或 `.then()`

```cjs
process.on('unhandledRejection', (reason, promise) => {
  console.log('Unhandled Rejection at:', promise, 'reason:', reason);
  // Application specific logging, throwing an error, or other logic here
});

somePromise.then((res) => {
  return reportToUser(JSON.pasre(res)); // Note the typo (`pasre`)
}); // No `.catch()` or `.then()`
```

> 代码注释译文　应用程序特定日志，扔出错误，或者其他逻辑 ｜ 注意类型 (`pasre`) ｜ 无 `.catch()` 或 `.then()`

以下还会触发要发射的 `'unhandledRejection'` 事件：

```mjs
import process from 'node:process';

function SomeResource() {
  // Initially set the loaded status to a rejected promise
  this.loaded = Promise.reject(new Error('Resource not yet loaded!'));
}

const resource = new SomeResource();
// no .catch or .then on resource.loaded for at least a turn
```

> 代码注释译文　初始将装入状态设置为已拒绝的 Promise ｜ 资源上至少一个转弯

```cjs
function SomeResource() {
  // Initially set the loaded status to a rejected promise
  this.loaded = Promise.reject(new Error('Resource not yet loaded!'));
}

const resource = new SomeResource();
// no .catch or .then on resource.loaded for at least a turn
```

> 代码注释译文　初始将装入状态设置为已拒绝的 Promise ｜ 资源上至少一个转弯

在此例子中，可以像其他 `'unhandledRejection'` 事件一般那样，将拒绝作为开发者错误跟踪。  为了处理这种故障，`resource.loaded` 可附带一个非操作性的 [`.catch(() => { })`][`promise.catch()`] 处理器，从而防止 `'unhandledRejection'` 事件被排放。

如果 `'unhandledRejection'` 事件被发射但未处理，则将作为一个未处理的例外提出。这与 `'unhandledRejection'` 事件的其他行为一起，可以通过 [`--unhandled-rejections`][] 旗改变。

### 事件：`'warning'`

* 警告的 `warning` {Error} 键属性是：
* `name` {string} 警告名称。** 过失：** `'Warning'`。
* `message` {string} A 系统提供的警告描述。
* `stack` {string} 堆栈追踪到发布警告的代码中的位置。

Node.js 发出进程警告时，`'warning'` 事件会被释放。

过程警告类似于错误，因为它描述了正在提请用户注意的特殊情况。然而，警告不是正常 Node.js 和 JavaScript 错误处理流量的一部分。Node.js 一旦发现错误的编码做法，可能导致应用性能次优，错误或安全漏洞，就可以发出警告。

```mjs
import process from 'node:process';

process.on('warning', (warning) => {
  console.warn(warning.name);    // Print the warning name
  console.warn(warning.message); // Print the warning message
  console.warn(warning.stack);   // Print the stack trace
});
```

> 代码注释译文　打印警告名称 ｜ 打印警告消息 ｜ 打印堆栈跟踪

```cjs
process.on('warning', (warning) => {
  console.warn(warning.name);    // Print the warning name
  console.warn(warning.message); // Print the warning message
  console.warn(warning.stack);   // Print the stack trace
});
```

> 代码注释译文　打印警告名称 ｜ 打印警告消息 ｜ 打印堆栈跟踪

默认情况下，Node.js 将会将进程警告打印到 `stderr`。`--no-warnings` 命令行选项可以用于压制默认控制台输出，但 `'warning'` 事件仍将被 `process` 对象释放。目前，除了去除警告之外，无法压制特定的警告类型。为了压制腐烂警告，检查 [`--no-deprecation`][] 旗。

以下例子说明了当事件添加过多的听众时会打印到 `stderr` 的警告：

```console
$ node
> events.defaultMaxListeners = 1;
> process.on('foo', () => {});
> process.on('foo', () => {});
> (node:38638) MaxListenersExceededWarning: Possible EventEmitter memory leak
detected. 2 foo listeners added. Use emitter.setMaxListeners() to increase limit
```

相比之下，以下示例关闭默认警告输出，并在 `'warning'` 事件上添加自定义处理器：

```console
$ node --no-warnings
> const p = process.on('warning', (warning) => console.warn('Do not do that!'));
> events.defaultMaxListeners = 1;
> process.on('foo', () => {});
> process.on('foo', () => {});
> Do not do that!
```

`--trace-warnings` 命令行选项可用于设定默认控制台输出用于警告，包括警告的完整堆栈跟踪。

使用 `--throw-deprecation` 命令行旗发射 Node.js，将会导致自定义的贬值警告作为例外抛出。

使用 `--trace-deprecation` 命令行旗会使得自定义的折叠与堆栈跟踪一起打印到 `stderr`。

使用 `--no-deprecation` 命令行旗将压制所有自定义的贬值报告。

`*-deprecation` 命令行旗只影响使用 `'DeprecationWarning'` 名称的警告。

#### 正在发送自定义警告

发布自定义或应用程序专用警告请参见 [`process.emitWarning()`][process_emit_warning] 方法。

#### Node.js 警告名称

Node.js 发射的类型(`name` 属性识别)没有严格的警告准则。 警告的新类型随时可以添加。 最常见的警告类型中有一些包括：

* `'DeprecationWarning'` - 表示使用已贬值的 Node.js API 或特征。  这种警告必须包括 `'code'` 属性识别 [deprecation code][]。
* `'ExperimentalWarning'` - 表示使用实验性的 Node.js API 或特征。  这种特征必须谨慎使用，因为它们随时可能改变，并且不受与所支持的特征相同的严格的语义化和长期支持政策的约束。
* `'MaxListenersExceededWarning'` - 表示在 `EventEmitter` 或 `EventTarget` 上为某一事件注册的听众过多。这往往表明记忆漏水。
* `'TimeoutOverflowWarning'` - 表示向 `setTimeout()` 或 `setInterval()` 函数提供了一个无法与 32 位签名整数一致的数字值。
* `'TimeoutNegativeWarning'` - 表示向 `setTimeout()` 或 `setInterval()` 函数提供了负数。
* `'TimeoutNaNWarning'` - 表示一个不是数字的数值已经提供给 `setTimeout()` 或 `setInterval()` 函数。
* `'UnsupportedWarning'` - 表示使用一个将忽略而不是作为错误处理的不支持的选项或特性。 一个例子是使用 HTTP/2 兼容 API 时使用 HTTP 响应状态消息。

### 事件：`'worker'`

* `worker` {Worker} 创建的 {Worker}。

`'worker'` 事件在创建了新的 {Worker} 线程后被释放。

### 信号事件

Node.js 进程收到信号后，信号事件会释放出来。  请参看 signal(7)，列出标准 POSIX 信号名称，如 `'SIGINT'`，`'SIGHUP'` 等。

[`Worker`][] 线程上没有信号。

信号处理器会接收信号的名称(`'SIGINT'`，`'SIGTERM'` 等)作为第一个实参。

每个事件的名称将是信号的大写常见名称(例如。  `'SIGINT'` 表示 `SIGINT` 信号)。

```mjs
import process from 'node:process';

// Begin reading from stdin so the process does not exit.
process.stdin.resume();

process.on('SIGINT', () => {
  console.log('Received SIGINT. Press Control-D to exit.');
});

// Using a single function to handle multiple signals
function handle(signal) {
  console.log(`Received ${signal}`);
}

process.on('SIGINT', handle);
process.on('SIGTERM', handle);
```

> 代码注释译文　开始从 stdin 读取，进程不会退出。 ｜ 使用单个函数处理多个信号

```cjs
// Begin reading from stdin so the process does not exit.
process.stdin.resume();

process.on('SIGINT', () => {
  console.log('Received SIGINT. Press Control-D to exit.');
});

// Using a single function to handle multiple signals
function handle(signal) {
  console.log(`Received ${signal}`);
}

process.on('SIGINT', handle);
process.on('SIGTERM', handle);
```

> 代码注释译文　开始从 stdin 读取，进程不会退出。 ｜ 使用单个函数处理多个信号

* `'SIGUSR1'` 由 Node.js 保留，用于启动 [debugger][].  可以安装一个听器，但这样做可能会干扰调试器。
* `'SIGTERM'` 和 `'SIGINT'` 在非 Windows 平台上设有默认的处理器，在以代码 `128 + signal number` 退出前重设终端模式。如果其中的某个信号安装了听器，其默认行为将被移除。信号事件同步发射，因此 Node.js 在收听器调用前，如果事件循环是空的，则可以退出。
* `'SIGPIPE'` 默认被忽略。它可以安装一个听器。
* `'SIGHUP'` 在控制台窗口关闭时生成于 Windows 上，在其他平台上生成于各类型似条件下。见信号(7)。它可以安装一个听器，然而 Node.js 会在大约 10 秒后被 Windows 无条件终止。在非 Windows 平台上，`SIGHUP` 的默认行为是终止 Node.js，但一旦一个听众安装了它默认的行为，就会被移除。
* `'SIGTERM'` 在 Windows 上不支持，可以被听。
* 终端的 `'SIGINT'` 在所有平台上都得到支持，通常可以使用 <kbd> Ctrl </kbd> + <kbd> C </kbd> 生成(尽管这可能会被配置)。  当 [terminal raw mode][] 启用时，它不会生成，并且使用 <kbd> Ctrl </kbd> + <kbd> C </kbd>。
* `'SIGBREAK'` 在按下 <kbd> Ctrl </kbd> + <kbd> Break </kbd> 时在 Windows 上交付。  在非温道平台上，它可以被听，但无法发送或生成。
* `'SIGWINCH'` 在控制台调整尺寸后交付。  在 Windows 上，只有在光标被移动时，或者在原始模式中使用可读 tty 时，才会在写到控制台时发生。
* `'SIGKILL'` 不能安装一个听器，它将无条件终止所有平台的 Node.js。
* `'SIGSTOP'` 无法安装一个听器。
* `'SIGBUS'`，`'SIGFPE'`，`'SIGSEGV'`，和 `'SIGILL'` 等在不人工使用杀(2)方式饲养时，内在地将过程置于无法安全地调用 JS 听者状态。 这样做可能会使这一进程停止回应。
* `0` 可以被发送到测试进程是否存在，如果进程存在，它就不会有效果，但是如果进程不存在，它会抛出错误。

Windows 不支持信号，因此不等同于信号终止，但 Node.js 提供了一些与 [`process.kill()`][] 的仿真，和 [`subprocess.kill()`][]：

* 发送 `SIGINT`，`SIGTERM`，和 `SIGKILL` 会导致目标过程无条件终止，之后子过程会报告该过程通过信号终止。
* 发送信号 `0` 可以用作测试进程是否存在的平台独立方式。

## `process.abort()`

`process.abort()` 方法使 Node.js 进程立即退出，生成一个核心文件。

[`Worker`][] 线程中不提供此特性。

## `process.allowedNodeEnvironmentFlags`

* 类型：{Set}

`process.allowedNodeEnvironmentFlags` 属性是 [`NODE_OPTIONS`][] 环境变量范围内允许使用的专用的，只读的 `Set` 旗。

`process.allowedNodeEnvironmentFlags` 扩展 `Set`，但将 `Set.prototype.has` 覆盖，以识别几种不同的可能的旗帜表示。  `process.allowedNodeEnvironmentFlags.has()` 将返回 `true`，情况如下：

* 旗帜可能省略主单(`-`)或双(`--`)破折号;例如，`--inspect-brk` 的 `inspect-brk`，或 `-r` 的 `r`。
* 传入 V8 的旗帜(如 `--v8-options` 所列)可以替换一个或多个_非领衔_划线表示一个下划线，或者反之;例如 `--perf_basic_prof`，`--perf-basic-prof`，`--perf_basic-prof` 等。
* 旗帜可能包含一个或多个等值(`=`)字符;所有在第一个等值之后并包括第一个等值字符的字符将被忽略;例如，`--stack-trace-limit=100`。
* [`NODE_OPTIONS`][] 内必须允许使用旗帜 _ must_ be energy unit。

当在 `process.allowedNodeEnvironmentFlags` 上悬挂时，旗帜只显示 _ce_; 每个标记将开始一个或多个破折号。转至 V8 的旗帜将包含下划线而不是非领先的破折号：

```mjs
import { allowedNodeEnvironmentFlags } from 'node:process';

allowedNodeEnvironmentFlags.forEach((flag) => {
  // -r
  // --inspect-brk
  // --abort_on_uncaught_exception
  // ...
});
```

```cjs
const { allowedNodeEnvironmentFlags } = require('node:process');

allowedNodeEnvironmentFlags.forEach((flag) => {
  // -r
  // --inspect-brk
  // --abort_on_uncaught_exception
  // ...
});
```

方法 `add()`，`clear()`，`process.allowedNodeEnvironmentFlags` 中的 `delete()` 无所作为，将默默失败。

如果编译 Node.js 时 _ 不包含_ [`NODE_OPTIONS`][] 支持( shown in [`process.config`][] )，`process.allowedNodeEnvironmentFlags` 将包含允许的 _would_。

## `process.arch`

* 类型：{string}

Node.js 二进制的操作系统 CPU 架构。 可能的值为：`'arm'`，`'arm64'`，`'ia32'`，`'loong64'`，`'mips'`，`'mipsel'`，`'ppc64'`，`'riscv64'`，`'s390'`，`'s390x'`，`'x64'`。

```mjs
import { arch } from 'node:process';

console.log(`This processor architecture is ${arch}`);
```

```cjs
const { arch } = require('node:process');

console.log(`This processor architecture is ${arch}`);
```

## `process.argv`

* 类型：{string\[]}

`process.argv` 属性返回一个包含命令行实参在 Node.js 进程启动时通过的数组。第一个元素将是 [`process.execPath`][]。如果需要访问 `argv[0]` 的原始值，请参见 `process.argv0`。如果提供了 [program entry point][]，第二个元素将是其绝对路径。其余元素为附加命令线实参。

例如，假设 `process-args.js` 的以下脚本：

```mjs
import { argv } from 'node:process';

// print process.argv
argv.forEach((val, index) => {
  console.log(`${index}: ${val}`);
});
```

> 代码注释译文　打印进程.argv

```cjs
const { argv } = require('node:process');

// print process.argv
argv.forEach((val, index) => {
  console.log(`${index}: ${val}`);
});
```

> 代码注释译文　打印进程.argv

启动 Node.js 进程如下：

```bash
node process-args.js one two=three four
```

生成输出：

```text
0: /usr/local/bin/node
1: /Users/mjr/work/node/process-args.js
2: one
3: two=three
4: four
```

## `process.argv0`

* 类型：{string}

`process.argv0` 属性存储了 Node.js 开始时 `argv[0]` 通过原值的只读副本。

```console
$ bash -c 'exec -a customArgv0 ./node'
> process.argv[0]
'/Volumes/code/external/node/out/Release/node'
> process.argv0
'customArgv0'
```

## `process.availableMemory()`

* 回返：{number}

获得进程仍然可用的自由内存量(以字节计)。

更多信息请参见 [`uv_get_available_memory`][uv_get_available_memory]。

## `process.channel`

* 类型：{Object}

如果 Node.js 过程是用 IPC 通道产卵(参见 [Child Process][] 文档)，`process.channel` 属性就是 IPC 通道的参考。  如果没有 IPC 频道，则此属性为 `undefined`。

### `process.channel.ref()`

这个方法使 IPC 频道在 `.unref()` 之前被调用的情况下，使过程的事件循环保持运行。

通常，这通过 `process` 对象上的 `'disconnect'` 和 `'message'` 的听器数量来管理。  然而，这个方法可以用来明确要求特定的行为。

### `process.channel.unref()`

这个方法使得 IPC 频道不能使过程的事件循环运行，甚至让它完成频道开放时。

通常，这通过 `process` 对象上的 `'disconnect'` 和 `'message'` 的听器数量来管理。  然而，这个方法可以用来明确要求特定的行为。

## `process.chdir(directory)`

* `directory` {string}

`process.chdir()` 方法更改 Node.js 进程当前的工作目录，或丢弃一个例外，如果失败的话( 例如，如果指定的 `directory` 不存在)。

```mjs
import { chdir, cwd } from 'node:process';

console.log(`Starting directory: ${cwd()}`);
try {
  chdir('/tmp');
  console.log(`New directory: ${cwd()}`);
} catch (err) {
  console.error(`chdir: ${err}`);
}
```

```cjs
const { chdir, cwd } = require('node:process');

console.log(`Starting directory: ${cwd()}`);
try {
  chdir('/tmp');
  console.log(`New directory: ${cwd()}`);
} catch (err) {
  console.error(`chdir: ${err}`);
}
```

[`Worker`][] 线程中不提供此特性。

## `process.config`

* 类型：{Object}

`process.config` 属性返回一个冻结的 `Object`，其中包含用于编译当前 Node.js 可执行文件的配置选项的 JavaScript 表示式。  这与运行 `./configure` 脚本时产生的 `config.gypi` 文件相同。

可能的产出的例子有：

```json
{
  "target_defaults":
   { "cflags": [],
     "default_configuration": "Release",
     "defines": [],
     "include_dirs": [],
     "libraries": [] },
  "variables":
   {
     "host_arch": "x64",
     "napi_build_version": 5,
     "node_install_npm": "true",
     "node_prefix": "",
     "node_shared_cares": "false",
     "node_shared_http_parser": "false",
     "node_shared_libuv": "false",
     "node_shared_zlib": "false",
     "node_use_openssl": "true",
     "node_shared_openssl": "false",
     "target_arch": "x64",
     "v8_use_snapshot": 1
   }
}
```

## `process.connected`

* 类型：{boolean}

如果 Node.js 过程与 IPC 通道一起产卵(参见 [Child Process][] 和 [Cluster][] 文档)，只要 IPC 通道连接起来，`process.connected` 属性就会返回 `true`，并在 `process.disconnect()` 调用后返回 `false`。

一旦 `process.connected` 是 `false`，则不再可能使用 `process.send()` 通过 IPC 信道发送消息。

## `process.constrainedMemory()`

* 回返：{number}

根据 OS 施加的限制获取进程可用的内存量(以字节计)。  如果没有这种限制，或者限制不明，则返回 `0`。

更多信息请参见 [`uv_get_constrained_memory`][uv_get_constrained_memory]。

## `process.cpuUsage([previousValue])`

* `previousValue` {Object} 调用 `process.cpuUsage()` 的上一个返回值
* 回返：{Object}
* `user` {integer}
* `system` {integer}

`process.cpuUsage()` 方法返回当前过程的用户和系统 CPU 的时间使用，在一个带有属性 `user` 和 `system` 的对象中，其值为微秒值(百万秒)。这些值分别测量了用户和系统代码中花费的时间，如果多个 CPU 核心正在为这一过程进行工作，最终可能大于实际所花费的时间。

先前调用 `process.cpuUsage()` 的结果可以作为实参传入函数，以获得 diff 读数。

```mjs
import { cpuUsage } from 'node:process';

const startUsage = cpuUsage();
// { user: 38579, system: 6986 }

// spin the CPU for 500 milliseconds
const now = Date.now();
while (Date.now() - now < 500);

console.log(cpuUsage(startUsage));
// { user: 514883, system: 11226 }
```

> 代码注释译文　旋转 CPU 秒 500 毫秒

```cjs
const { cpuUsage } = require('node:process');

const startUsage = cpuUsage();
// { user: 38579, system: 6986 }

// spin the CPU for 500 milliseconds
const now = Date.now();
while (Date.now() - now < 500);

console.log(cpuUsage(startUsage));
// { user: 514883, system: 11226 }
```

> 代码注释译文　旋转 CPU 秒 500 毫秒

## `process.cwd()`

* 回返：{string}

`process.cwd()` 方法返回 Node.js 进程当前工作目录。

```mjs
import { cwd } from 'node:process';

console.log(`Current directory: ${cwd()}`);
```

```cjs
const { cwd } = require('node:process');

console.log(`Current directory: ${cwd()}`);
```

## `process.debugPort`

* 类型：{number}

Node.js 调试器启用时使用的端口。

```mjs
import process from 'node:process';

process.debugPort = 5858;
```

```cjs
process.debugPort = 5858;
```

## `process.disconnect()`

如果 Node.js 过程与 IPC 通道一起产卵(参见 [Child Process][] 和 [Cluster][] 文档)，`process.disconnect()` 方法将会关闭 IPC 通道与母进程，一旦没有其他连接使其保持生命，孩子进程就可以优雅地退出。

拨打 `process.disconnect()` 的效果与从母进程拨打 [`ChildProcess.disconnect()`][] 的效果相同。

如果 Node.js 过程没有与 IPC 通道产卵，`process.disconnect()` 会变成 `undefined`。

## `process.dlopen(module, filename[, flags])`

* `module` {Object}
* `filename` {string}
* `flags` {os.constants.dlopen} ** 过失：** `os.constants.dlopen.RTLD_LAZY`

`process.dlopen()` 方法允许动态加载共享对象。  它主要被 `require()` 用于装载 C++ Addons，除特殊情况外，不应直接使用。 换句话说，[`require()`][] 应该比 `process.dlopen()` 更受青睐，除非有特定的原因，如自定义 dlopen 旗或者从 ES 模块装入。

`flags` 实参是一个整数，可以指定 dlopen 行为。 详情见 [`os.constants.dlopen`][] 文件。

拨打 `process.dlopen()` 时的一个重要要求是必须经过 `module` 的试听。  然后通过 `module.exports` 可以访问由 C++ Addon 输出的函数。

下面的例子说明如何加载一个名为 `local.node` 的 C++ Addon，即导出 a `foo` 函数。  所有符号在调用返回前都通过通过 `RTLD_NOW` 常数加载。 举例来说，假定有常数。

```mjs
import { dlopen } from 'node:process';
import { constants } from 'node:os';
import { fileURLToPath } from 'node:url';

const module = { exports: {} };
dlopen(module, fileURLToPath(new URL('local.node', import.meta.url)),
       constants.dlopen.RTLD_NOW);
module.exports.foo();
```

```cjs
const { dlopen } = require('node:process');
const { constants } = require('node:os');
const { join } = require('node:path');

const module = { exports: {} };
dlopen(module, join(__dirname, 'local.node'), constants.dlopen.RTLD_NOW);
module.exports.foo();
```

## `process.emitWarning(warning[, options])`

* `warning` {string|Error} 发出警告。
* `options` {Object}
* `type` {string} 当 `warning` 是 `String` 时，`type` 是用于警告的_ 类型_。** 默认：** `'Warning'`。
* `code` {string} 用于发布警告的独有标识符。
* `ctor` {Function} 当 `warning` 是 `String` 时，`ctor` 是用于限制生成的堆栈痕量的可选函数。 ** Default：** `process.emitWarning`。
* `detail` {string} 附加文本随错误一起包含。

`process.emitWarning()` 方法可用于发布自定义或应用特定过程警告。  这些可以通过在 [`'warning'`][process_warning] 事件上添加一个处理器来听。

```mjs
import { emitWarning } from 'node:process';

// Emit a warning with a code and additional detail.
emitWarning('Something happened!', {
  code: 'MY_WARNING',
  detail: 'This is some additional information',
});
// Emits:
// (node:56338) [MY_WARNING] Warning: Something happened!
// This is some additional information
```

> 代码注释译文　发出警告，并附加代码和细节。 ｜ 这是一些额外的信息

```cjs
const { emitWarning } = require('node:process');

// Emit a warning with a code and additional detail.
emitWarning('Something happened!', {
  code: 'MY_WARNING',
  detail: 'This is some additional information',
});
// Emits:
// (node:56338) [MY_WARNING] Warning: Something happened!
// This is some additional information
```

> 代码注释译文　发出警告，并附加代码和细节。 ｜ 这是一些额外的信息

在这个例子中，`process.emitWarning()` 内部生成一个 `Error` 对象，然后传递给 [`'warning'`][process_warning] 处理器。

```mjs
import process from 'node:process';

process.on('warning', (warning) => {
  console.warn(warning.name);    // 'Warning'
  console.warn(warning.message); // 'Something happened!'
  console.warn(warning.code);    // 'MY_WARNING'
  console.warn(warning.stack);   // Stack trace
  console.warn(warning.detail);  // 'This is some additional information'
});
```

> 代码注释译文　堆栈跟踪

```cjs
process.on('warning', (warning) => {
  console.warn(warning.name);    // 'Warning'
  console.warn(warning.message); // 'Something happened!'
  console.warn(warning.code);    // 'MY_WARNING'
  console.warn(warning.stack);   // Stack trace
  console.warn(warning.detail);  // 'This is some additional information'
});
```

> 代码注释译文　堆栈跟踪

如果 `warning` 作为 `Error` 对象传承，则 `options` 实参会被忽略。

## `process.emitWarning(warning[, type[, code]][, ctor])`

* `warning` {string|Error} 发出警告。
* `type` {string} 当 `warning` 是 `String` 时，`type` 是用于警告的_ 类型_。** 默认：** `'Warning'`。
* `code` {string} 用于发布警告的独有标识符。
* `ctor` {Function} 当 `warning` 是 `String` 时，`ctor` 是用于限制生成的堆栈痕量的可选函数。 ** Default：** `process.emitWarning`。

`process.emitWarning()` 方法可用于发布自定义或应用特定过程警告。  这些可以通过在 [`'warning'`][process_warning] 事件上添加一个处理器来听。

```mjs
import { emitWarning } from 'node:process';

// Emit a warning using a string.
emitWarning('Something happened!');
// Emits: (node: 56338) Warning: Something happened!
```

> 代码注释译文　使用字符串发出警告。 ｜ 消息：(节点：56338) 警告：出事了！

```cjs
const { emitWarning } = require('node:process');

// Emit a warning using a string.
emitWarning('Something happened!');
// Emits: (node: 56338) Warning: Something happened!
```

> 代码注释译文　使用字符串发出警告。 ｜ 消息：(节点：56338) 警告：出事了！

```mjs
import { emitWarning } from 'node:process';

// Emit a warning using a string and a type.
emitWarning('Something Happened!', 'CustomWarning');
// Emits: (node:56338) CustomWarning: Something Happened!
```

> 代码注释译文　使用字符串和类型发送警告。 ｜ 消息：(节点：56338) 定制警告：出事了！

```cjs
const { emitWarning } = require('node:process');

// Emit a warning using a string and a type.
emitWarning('Something Happened!', 'CustomWarning');
// Emits: (node:56338) CustomWarning: Something Happened!
```

> 代码注释译文　使用字符串和类型发送警告。 ｜ 消息：(节点：56338) 定制警告：出事了！

```mjs
import { emitWarning } from 'node:process';

emitWarning('Something happened!', 'CustomWarning', 'WARN001');
// Emits: (node:56338) [WARN001] CustomWarning: Something happened!
```

> 代码注释译文　消息：(节点：56338) [WARN001]自定义警告：出事了！

```cjs
const { emitWarning } = require('node:process');

process.emitWarning('Something happened!', 'CustomWarning', 'WARN001');
// Emits: (node:56338) [WARN001] CustomWarning: Something happened!
```

> 代码注释译文　消息：(节点：56338) [WARN001]自定义警告：出事了！

在前作的每一个例子中，`process.emitWarning()` 内部生成一个 `Error` 对象，然后传递给 [`'warning'`][process_warning] 处理器。

```mjs
import process from 'node:process';

process.on('warning', (warning) => {
  console.warn(warning.name);
  console.warn(warning.message);
  console.warn(warning.code);
  console.warn(warning.stack);
});
```

```cjs
process.on('warning', (warning) => {
  console.warn(warning.name);
  console.warn(warning.message);
  console.warn(warning.code);
  console.warn(warning.stack);
});
```

如果 `warning` 作为 `Error` 对象传递，则会传递给 `'warning'` 事件处理器未修改(而可选的 `type`，`code` 和 `ctor` 实参会被忽略)：

```mjs
import { emitWarning } from 'node:process';

// Emit a warning using an Error object.
const myWarning = new Error('Something happened!');
// Use the Error name property to specify the type name
myWarning.name = 'CustomWarning';
myWarning.code = 'WARN001';

emitWarning(myWarning);
// Emits: (node:56338) [WARN001] CustomWarning: Something happened!
```

> 代码注释译文　使用错误对象发送警告。 ｜ 使用错误名称属性指定类型名称 ｜ 消息：(节点：56338) [WARN001]自定义警告：出事了！

```cjs
const { emitWarning } = require('node:process');

// Emit a warning using an Error object.
const myWarning = new Error('Something happened!');
// Use the Error name property to specify the type name
myWarning.name = 'CustomWarning';
myWarning.code = 'WARN001';

emitWarning(myWarning);
// Emits: (node:56338) [WARN001] CustomWarning: Something happened!
```

> 代码注释译文　使用错误对象发送警告。 ｜ 使用错误名称属性指定类型名称 ｜ 消息：(节点：56338) [WARN001]自定义警告：出事了！

如果 `warning` 是一个字符串或 `Error` 对象以外的任何对象，则会丢弃 `TypeError`。

虽然进程警告使用 `Error` 对象，但进程警告机制**不是**代替正常错误处理机制。

如果警告 `type` 是 `'DeprecationWarning'`，则执行以下附加处理：

* 如果使用 `--throw-deprecation` 命令行旗，则会作为例外投掷折旧警告，而不是作为事件发射。
* 如果使用 `--no-deprecation` 命令行旗，则会压制失色警告。
* 如果使用 `--trace-deprecation` 命令行旗，则将折叠警告连同全堆痕一起打印到 `stderr`。

### 避免重复警告

作为一种最佳做法，每个过程只应发出一次警告。为此，将 `emitWarning()` 放在布尔值后面。

```mjs
import { emitWarning } from 'node:process';

function emitMyWarning() {
  if (!emitMyWarning.warned) {
    emitMyWarning.warned = true;
    emitWarning('Only warn once!');
  }
}
emitMyWarning();
// Emits: (node: 56339) Warning: Only warn once!
emitMyWarning();
// Emits nothing
```

> 代码注释译文　发信人：(节点：56339) 警告：只警告一次！ ｜ 说不出口

```cjs
const { emitWarning } = require('node:process');

function emitMyWarning() {
  if (!emitMyWarning.warned) {
    emitMyWarning.warned = true;
    emitWarning('Only warn once!');
  }
}
emitMyWarning();
// Emits: (node: 56339) Warning: Only warn once!
emitMyWarning();
// Emits nothing
```

> 代码注释译文　发信人：(节点：56339) 警告：只警告一次！ ｜ 说不出口

## `process.env`

* 类型：{Object}

`process.env` 属性返回包含用户环境的对象。  见环境论(7)。

这个对象的一个例子看起来像：

```json
{
  "TERM": "xterm-256color",
  "SHELL": "/usr/local/bin/bash",
  "USER": "maciej",
  "PATH": "~/.bin/:/usr/bin:/bin:/usr/sbin:/sbin:/usr/local/bin",
  "PWD": "/Users/maciej",
  "EDITOR": "vim",
  "SHLVL": "1",
  "HOME": "/Users/maciej",
  "LOGNAME": "maciej",
  "_": "/usr/local/bin/node"
}
```

可以修改此对象，但这种修改不会在 Node.js 进程之外反映，或者(除非明确要求)到其他 [`Worker`][] 线程。 换言之，以下例子行不通：

```bash
node -e 'process.env.foo = "bar"' && echo $foo
```

将：

```mjs
import { env } from 'node:process';

env.foo = 'bar';
console.log(env.foo);
```

```cjs
const { env } = require('node:process');

env.foo = 'bar';
console.log(env.foo);
```

在 `process.env` 上指定一个属性会暗中将值转换为字符串。** 这种行为已经贬值。** 当值不是字符串，数字，或布尔值时，未来的 Node.js 版本可能会抛出错误。

```mjs
import { env } from 'node:process';

env.test = null;
console.log(env.test);
// => 'null'
env.test = undefined;
console.log(env.test);
// => 'undefined'
```

```cjs
const { env } = require('node:process');

env.test = null;
console.log(env.test);
// => 'null'
env.test = undefined;
console.log(env.test);
// => 'undefined'
```

使用 `delete` 从 `process.env` 中删除一个属性。

```mjs
import { env } from 'node:process';

env.TEST = 1;
delete env.TEST;
console.log(env.TEST);
// => undefined
```

```cjs
const { env } = require('node:process');

env.TEST = 1;
delete env.TEST;
console.log(env.TEST);
// => undefined
```

在 Windows 操作系统中，环境变量是大小写不敏感的。

```mjs
import { env } from 'node:process';

env.TEST = 1;
console.log(env.test);
// => 1
```

```cjs
const { env } = require('node:process');

env.TEST = 1;
console.log(env.test);
// => 1
```

除非在创建 [`Worker`][] 实例时明确指定，否则每个 [`Worker`][] 线程都有自己的 `process.env` 复制件，基于其母线程的 `process.env`，或者任何被指定为 [`Worker`][] 构造函数的 `env` 选项。`process.env` 的更改不会在 [`Worker`][] 线程之间可见，只有主线程可以做出操作系统或本土加成可见的更改。在 Windows 上，[`Worker`][] 实例上的 `process.env` 副本以对大小写敏感的方式运行，不同于主线程。

## `process.execArgv`

* 类型：{string\[]}

`process.execArgv` 属性返回了 Node.js 进程启动时通过的 Node.js —— 特定命令行选项的集合。这些选项不出现在 [`process.argv`][] 属性返回的数组中，也不包括 Node.js 可执行文件，脚本名称，或脚本名称之后的任何选项。这些选项对于培养与父母相同执行环境的儿童过程很有用。

```bash
node --icu-data-dir=./foo --require ./bar.js script.js --version
```

`process.execArgv` 的结果：

```json
["--icu-data-dir=./foo", "--require", "./bar.js"]
```

还有 `process.argv`：

```json
["/usr/local/bin/node", "script.js", "--version"]
```

参考 [`Worker` constructor][]，工人用这个属性线线的详细行为。

## `process.execPath`

* 类型：{string}

`process.execPath` 属性返回启动 Node.js 进程的可执行文件的绝对路径名。如果有符号链接，则予以解决。

```json
"/usr/local/bin/node"
```

## `process.execve(file[, args[, env]])`

> 稳定性等级 1（实验性功能）

* `file` {string} 要运行的可执行文件的名称或路径。
* `args` {string\[]} 列表字符串实参列表互联网文件馆的存檔，存档日期 2014-09-02.  没有实参可以包含一个无字节(`\u0000`)。
* `env` {Object} 环境键值对。 任何键或值都无法包含一个无字节( `\u0000` )。** 默认：** `process.env`。

以新进程取代当前进程。

这通过使用 `execve` POSIX 函数来实现，因此除了标准输入，标准输出和标准错误文件描述符之外，没有保存当前进程的内存或其他资源。

所有其他资源在流程互换时被系统丢弃，没有触发任何退出或关闭事件，也没有运行任何清理处理器。

除非发生错误，此函数将永远无法返回。

此函数不可用于 Windows 或 IBM i。

## `process.exit([code])`

* `code` {integer|string|null|undefined} 出站代码。  对于字符串类型，只允许整数字符串 (如'1')。 ** 默认值：** `0`。

`process.exit()` 方法指示 Node.js 同步终止该流程，退出状态为 `code`.  如果省略 `code`，退出时使用“成功”代码 `0`，如果已经设定，则使用 `process.exitCode` 的值。Node.js 在调用所有 [`'exit'`][] 事件听众之前不会终止。

要用“ 失败” 代码退出：

```mjs
import { exit } from 'node:process';

exit(1);
```

```cjs
const { exit } = require('node:process');

exit(1);
```

执行 Node.js 的 shell 应将退出代码视为 `1`。

呼叫 `process.exit()` 将迫使进程尽快退出，即使还有尚未完全完成的同步行动，包括 I/O 行动至 `process.stdout` 和 `process.stderr`。

在大多数情况下，实际上不需要明确拨打 `process.exit()`.  Node.js 进程将自行退出_如果事件循环中没有额外的工作待完成_。  `process.exitCode` 属性可以设定为在进程优雅地退出时告诉要使用哪个退出代码的过程。

例如，以下例子说明 `process.exit()` 方法中一个_ misuse_，它可能导致打印到 stdout 的数据被截断和丢失：

```mjs
import { exit } from 'node:process';

// This is an example of what *not* to do:
if (someConditionNotMet()) {
  printUsageToStdout();
  exit(1);
}
```

> 代码注释译文　举个例子，说明“不”做什么：

```cjs
const { exit } = require('node:process');

// This is an example of what *not* to do:
if (someConditionNotMet()) {
  printUsageToStdout();
  exit(1);
}
```

> 代码注释译文　举个例子，说明“不”做什么：

之所以出现问题，是因为写到 Node.js 中的 `process.stdout` 有时是_a 同步_，可能发生在 Node.js 事件循环的多个勾点上。 使用 `process.exit()`，强制退出程序，然后再将这些附加的文字写到 `stdout`。

代码_should_ 设置 `process.exitCode`，而不是直接调用 `process.exit()`，并允许进程自然退出，避免为事件循环安排任何额外工作：

```mjs
import process from 'node:process';

// How to properly set the exit code while letting
// the process exit gracefully.
if (someConditionNotMet()) {
  printUsageToStdout();
  process.exitCode = 1;
}
```

> 代码注释译文　如何在放行时正确设置退出代码 ｜ 过程优雅地退出。

```cjs
// How to properly set the exit code while letting
// the process exit gracefully.
if (someConditionNotMet()) {
  printUsageToStdout();
  process.exitCode = 1;
}
```

> 代码注释译文　如何在放行时正确设置退出代码 ｜ 过程优雅地退出。

如果由于错误条件而有必要终止 Node.js 进程，抛出_uncaught_错误并允许该进程相应终止，则比拨打 `process.exit()`..。安全。

在 [`Worker`][] 线程中，这个函数会停止当前线程而不是当前进程。

## `process.exitCode`

* 类型：{integer|string|null|undefined} 出站代码。  对于字符串类型，只允许整数字符串 (如'1')。 ** 默认值：** `undefined`。

当进程优雅地退出，或者通过 [`process.exit()`][] 退出而不指定代码时，该数字将成为进程退出代码。

`process.exitCode` 的值可以通过给 `process.exitCode` 分配一个值或者将实参传递到 [`process.exit()`][] 来更新：

```console
$ node -e 'process.exitCode = 9'; echo $?
9
$ node -e 'process.exit(42)'; echo $?
42
$ node -e 'process.exitCode = 9; process.exit(42)'; echo $?
42
```

当出现无法恢复的错误(例如遇到未解决的顶级等待)时，该值也可以被 Node.js 暗含地设定。  然而，对退出守则的明确操纵总是优先于隐含的：

```console
$ node --input-type=module -e 'await new Promise(() => {})'; echo $?
13
$ node --input-type=module -e 'process.exitCode = 9; await new Promise(() => {})'; echo $?
9
```

## `process.features.cached_builtins`

* 类型：{boolean}

如果当前 Node.js 构造是缓存内置模块，则布尔值值为 `true`。

## `process.features.debug`

* 类型：{boolean}

如果当前 Node.js 构建为调试构建，则布尔值值为 `true`。

## `process.features.inspector`

* 类型：{boolean}

如果当前 Node.js 的建筑包括检查员，则布尔值值为 `true`。

## `process.features.ipv6`

> 稳定：0 - 贬值。  属性总是真实的，任何基于它的检查都是
> 冗余。

* 类型：{boolean}

如果当前 Node.js 构建包含对 IPv6 的支持，则布尔值值为 `true`。

由于所有 Node.js 建築都有 IPv6 支持，因此这个值总是 `true`。

## `process.features.require_module`

* 类型：{boolean}

如果当前 Node.js 构建支持 [loading ECMAScript modules using `require()`][]，则布尔值值为 `true`。

## `process.features.tls`

* 类型：{boolean}

如果当前 Node.js 构建包含对 TLS 的支持，则布尔值值为 `true`。

## `process.features.tls_alpn`

> 稳定：0 - 贬值。 换用 `process.features.tls`。

* 类型：{boolean}

如果当前 Node.js 构建包含 TLS 中 ALPN 的支持，则布尔值值为 `true`。

在 Node.js 11.0.0 和后来的版本中，OpenSSL 依赖性具有无条件的 ALPN 支持的特征。  因此，这一数值与 `process.features.tls` 相同。

## `process.features.tls_ocsp`

> 稳定：0 - 贬值。 换用 `process.features.tls`。

* 类型：{boolean}

如果当前 Node.js 构建包含 TLS 中 OCSP 的支持，则布尔值值为 `true`。

在 Node.js 11.0.0 和后来的版本中，OpenSSL 依赖性具有无条件的 OCSP 支持的特征。  因此，这一数值与 `process.features.tls` 相同。

## `process.features.tls_sni`

> 稳定：0 - 贬值。 换用 `process.features.tls`。

* 类型：{boolean}

如果当前 Node.js 构建包含 TLS 中 SNI 的支持，则布尔值值为 `true`。

在 Node.js 11.0.0 和后来的版本中，OpenSSL 依赖性具有无条件的 SNI 支持的特征。  因此，这一数值与 `process.features.tls` 相同。

## `process.features.typescript`

> 稳定性：1.2- 释放候选人

* 类型：{boolean|string}

默认值为 `"strip"`，如果 Node.js 与 `--experimental-transform-types` 运行，则为 `"transform"`，如果 Node.js 与 `--no-strip-types` 运行，则为 `false`。

## `process.features.uv`

> 稳定：0 - 贬值。  属性总是真实的，任何基于它的检查都是
> 冗余。

* 类型：{boolean}

如果当前 Node.js 构建包含对 libuv 的支持，则布尔值值为 `true`。

由于没有 libuv 是无法构建 Node.js 的，所以这个值总是 `true`。

## `process.finalization.register(ref, callback)`

> 稳定性：1.2- 释放候选人

* `ref` {Object | Function} 正在追踪的资源参考。
* `callback` {Function} 资源定稿时将调用回调函数函数。
* `ref` {Object | Function} 正在追踪的资源参考。
* `event` {string} 引发最终敲定的事件。 默认为"exit"。
* 返回：调用时删除此注册的 {Function} A 函数。

此函数注册一个回调函数，如果 `ref` 对象不是收集到的垃圾，当进程释放 `exit` 事件时，则该名称将被调用。如果 `exit` 事件出炉前收集到 `ref` 对象的垃圾，则回调函数将从最终的注册中移除，不会调用进程退出。

在回调函数内部，你可以释放 `ref` 对象所分配的资源。要注意 `beforeExit` 事件的所有限制也都适用于 `callback` 函数，这意味着回调函数有可能不会在特殊情况下被调用。

此函数的构想是帮助你在启动进程退出时释放资源，但也让对象被收集起来，如果它不再被使用的话。

例如：你可以注册一个包含缓冲器的对象，你想要在进程退出时确保缓冲器被释放，但如果该对象是进程退出前收集的垃圾，我们不再需要释放缓冲器，因此在这种情况下，我们只是从最终注册中移除回调函数。

```cjs
const { finalization } = require('node:process');

// Please make sure that the function passed to finalization.register()
// does not create a closure around unnecessary objects.
function onFinalize(obj, event) {
  // You can do whatever you want with the object
  obj.dispose();
}

function setup() {
  // This object can be safely garbage collected,
  // and the resulting shutdown function will not be called.
  // There are no leaks.
  const myDisposableObject = {
    dispose() {
      // Free your resources synchronously
    },
  };

  finalization.register(myDisposableObject, onFinalize);
}

setup();
```

> 代码注释译文　请确保函数获得通过以最终确定。 register() ｜ 并不导致不必要的对象周围的关闭。 ｜ 随你便，随你便 ｜ 这个对象可以安全收集到垃圾， ｜ 并且由此导致的关闭函数将不会被调用。 ｜ 亦无漏漏。 ｜ 同步释放资源

```mjs
import { finalization } from 'node:process';

// Please make sure that the function passed to finalization.register()
// does not create a closure around unnecessary objects.
function onFinalize(obj, event) {
  // You can do whatever you want with the object
  obj.dispose();
}

function setup() {
  // This object can be safely garbage collected,
  // and the resulting shutdown function will not be called.
  // There are no leaks.
  const myDisposableObject = {
    dispose() {
      // Free your resources synchronously
    },
  };

  finalization.register(myDisposableObject, onFinalize);
}

setup();
```

> 代码注释译文　请确保函数获得通过以最终确定。 register() ｜ 并不导致不必要的对象周围的关闭。 ｜ 随你便，随你便 ｜ 这个对象可以安全收集到垃圾， ｜ 并且由此导致的关闭函数将不会被调用。 ｜ 亦无漏漏。 ｜ 同步释放资源

以上代码依据以下假设：1。

* 箭头函数被避免
* 建议将经常函数纳入全球范围(根)

常规函数 _ 可以_ 引用 `obj` 所生活的背景，使 `obj` 无法收集垃圾。

箭头函数将持有上下文。考虑，例如：

```js
class Test {
  constructor() {
    finalization.register(this, (ref) => ref.dispose());

    // Even something like this is highly discouraged
    // finalization.register(this, () => this.dispose());
  }
  dispose() {}
}
```

> 代码注释译文　即使是这种事情也非常不情愿

极不可能(并非不可能)将这个对象收集成垃圾，但如果收集成垃圾，则在调用 `process.exit` 时会调用 `dispose`。

注意避免依赖这一特性处置关键资源，因为无法保证回调函数在一切情况下都会被调用。

返回的函数只取消了这一注册，而其他注册则保留了相同的 `ref`. 不止一次地叫它没有效果它没有强烈提及 `ref`。

```js
const unregister = finalization.register(myDisposableObject, onFinalize);

// Later, once the resource has been released manually:
unregister();
```

> 代码注释译文　后来，一旦资源被手动释放：

## `process.finalization.registerBeforeExit(ref, callback)`

> 稳定性：1.2- 释放候选人

* `ref` {Object | Function} 正在追踪的资源参考。
* `callback` {Function} 资源定稿时将调用回调函数函数。
* `ref` {Object | Function} 正在追踪的资源参考。
* `event` {string} 引发最终敲定的事件。 默认为 beforeExit。
* 返回：调用时删除此注册的 {Function} A 函数。

这个函数行为与 `register` 完全相同，只是如果 `ref` 对象没有收集垃圾，当过程发出 `beforeExit` 事件时，回调函数会被调用。

要注意 `beforeExit` 事件的所有限制也都适用于 `callback` 函数，这意味着回调函数有可能不会在特殊情况下被调用。

## `process.finalization.unregister(ref)`

> 稳定性：1.2- 释放候选人

* `ref` {Object | Function} 之前注册的资源的引用。

这个函数从最终的注册中移除对象的注册，因此回调函数将不再被调用。

```cjs
const { finalization } = require('node:process');

// Please make sure that the function passed to finalization.register()
// does not create a closure around unnecessary objects.
function onFinalize(obj, event) {
  // You can do whatever you want with the object
  obj.dispose();
}

function setup() {
  // This object can be safely garbage collected,
  // and the resulting shutdown function will not be called.
  // There are no leaks.
  const myDisposableObject = {
    dispose() {
      // Free your resources synchronously
    },
  };

  finalization.register(myDisposableObject, onFinalize);

  // Do something

  myDisposableObject.dispose();
  finalization.unregister(myDisposableObject);
}

setup();
```

> 代码注释译文　请确保函数获得通过以最终确定。 register() ｜ 并不导致不必要的对象周围的关闭。 ｜ 随你便，随你便 ｜ 这个对象可以安全收集到垃圾， ｜ 并且由此导致的关闭函数将不会被调用。 ｜ 亦无漏漏。 ｜ 同步释放资源 ｜ 做点什么吧

```mjs
import { finalization } from 'node:process';

// Please make sure that the function passed to finalization.register()
// does not create a closure around unnecessary objects.
function onFinalize(obj, event) {
  // You can do whatever you want with the object
  obj.dispose();
}

function setup() {
  // This object can be safely garbage collected,
  // and the resulting shutdown function will not be called.
  // There are no leaks.
  const myDisposableObject = {
    dispose() {
      // Free your resources synchronously
    },
  };

  // Please make sure that the function passed to finalization.register()
  // does not create a closure around unnecessary objects.
  function onFinalize(obj, event) {
    // You can do whatever you want with the object
    obj.dispose();
  }

  finalization.register(myDisposableObject, onFinalize);

  // Do something

  myDisposableObject.dispose();
  finalization.unregister(myDisposableObject);
}

setup();
```

> 代码注释译文　请确保函数获得通过以最终确定。 register() ｜ 并不导致不必要的对象周围的关闭。 ｜ 随你便，随你便 ｜ 这个对象可以安全收集到垃圾， ｜ 并且由此导致的关闭函数将不会被调用。 ｜ 亦无漏漏。 ｜ 同步释放资源 ｜ 做点什么吧

## `process.getActiveResourcesInfo()`

* 回返：{string\[]}

`process.getActiveResourcesInfo()` 方法返回一个字符串的数组，包含目前保持事件循环生命的类型活动资源。

```mjs
import { getActiveResourcesInfo } from 'node:process';
import { setTimeout } from 'node:timers';

console.log('Before:', getActiveResourcesInfo());
setTimeout(() => {}, 1000);
console.log('After:', getActiveResourcesInfo());
// Prints:
//   Before: [ 'CloseReq', 'TTYWrap', 'TTYWrap', 'TTYWrap' ]
//   After: [ 'CloseReq', 'TTYWrap', 'TTYWrap', 'TTYWrap', 'Timeout' ]
```

```cjs
const { getActiveResourcesInfo } = require('node:process');
const { setTimeout } = require('node:timers');

console.log('Before:', getActiveResourcesInfo());
setTimeout(() => {}, 1000);
console.log('After:', getActiveResourcesInfo());
// Prints:
//   Before: [ 'TTYWrap', 'TTYWrap', 'TTYWrap' ]
//   After: [ 'TTYWrap', 'TTYWrap', 'TTYWrap', 'Timeout' ]
```

## `process.getBuiltinModule(id)`

* 请求内置模块的 `id` {string} ID。
* 回返：{Object|undefined}

`process.getBuiltinModule(id)` 提供了一种在全球可用的函数中加载内置模块的方法。ES 模块需要支持其他环境的，可以在 Node.js 运行时有条件地加载 Node.js 内置，而不必处理 `import` 在非 Node.js 环境中可以抛出的解析错误，或使用动态 `import()`，或者将模块变成同步模块，或者将同步 API 变成同步模块。

```mjs
if (globalThis.process?.getBuiltinModule) {
  // Run in Node.js, use the Node.js fs module.
  const fs = globalThis.process.getBuiltinModule('fs');
  // If `require()` is needed to load user-modules, use createRequire()
  const module = globalThis.process.getBuiltinModule('module');
  const require = module.createRequire(import.meta.url);
  const foo = require('foo');
}
```

> 代码注释译文　在 Node.js 运行，使用 Node.js fs 模块。 ｜ 如果需要 `require()` 来装入用户- 模块，请使用 createRequire()

如果 `id` 指定了当前 Node.js 过程中可用的内置模块，`process.getBuiltinModule(id)` 方法返回相应的内置模块。  如果 `id` 与任何内置模块不符，则返回 `undefined`。

`process.getBuiltinModule(id)` 接受由 [`module.isBuiltin(id)`][] 所识别的内置模块 ID.  一些内置的模块必须加载 `node:` 前缀，参见 [built-in modules with mandatory `node:` prefix][].  `process.getBuiltinModule(id)` 返回的引用总是指代对应 `id` 的内置模块，即使用户修改 [`require.cache`][]，使 `require(id)` 返回其他东西。

## `process.getegid()`

`process.getegid()` 方法返回 Node.js 过程的数值有效组身份。(见 geegid (2).)

```mjs
import process from 'node:process';

if (process.getegid) {
  console.log(`Current gid: ${process.getegid()}`);
}
```

```cjs
if (process.getegid) {
  console.log(`Current gid: ${process.getegid()}`);
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。

## `process.geteuid()`

* 回返：{Object}

`process.geteuid()` 方法返回进程的数字有效用户身份。(参见 geeuid (2).)

```mjs
import process from 'node:process';

if (process.geteuid) {
  console.log(`Current uid: ${process.geteuid()}`);
}
```

```cjs
if (process.geteuid) {
  console.log(`Current uid: ${process.geteuid()}`);
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。

## `process.getgid()`

* 回返：{Object}

`process.getgid()` 方法返回进程的数字组身份。(见 geogid (2).)

```mjs
import process from 'node:process';

if (process.getgid) {
  console.log(`Current gid: ${process.getgid()}`);
}
```

```cjs
if (process.getgid) {
  console.log(`Current gid: ${process.getgid()}`);
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。

## `process.getgroups()`

* 回返：{integer\[]}

`process.getgroups()` 方法返回一个带有补充组 ID 的数组。POSIX 如果包含有效组 ID，则未指明，但 Node.js 保证它总是如此。

```mjs
import process from 'node:process';

if (process.getgroups) {
  console.log(process.getgroups()); // [ 16, 21, 297 ]
}
```

```cjs
if (process.getgroups) {
  console.log(process.getgroups()); // [ 16, 21, 297 ]
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。

## `process.getuid()`

* 回返：{integer}

`process.getuid()` 方法返回进程的数字用户身份。(参见 geuid (2).)

```mjs
import process from 'node:process';

if (process.getuid) {
  console.log(`Current uid: ${process.getuid()}`);
}
```

```cjs
if (process.getuid) {
  console.log(`Current uid: ${process.getuid()}`);
}
```

此函数在 Windows 上无法获取。

## `process.hasUncaughtExceptionCaptureCallback()`

* 回返：{boolean}

说明是否使用 [`process.setUncaughtExceptionCaptureCallback()`][] 设置了回调函数。

## `process.hrtime([time])`

> 稳定：3——传承。 换用 [`process.hrtime.bigint()`][]。

* `time` {integer\[]} 先前给 `process.hrtime()` 的电话的结果
* 回返：{integer\[]}

这是 `bigint` 在 JavaScript 引入前的 [`process.hrtime.bigint()`][] 的遗存版本。

`process.hrtime()` 方法在 `[seconds, nanoseconds]` 元组 `Array` 中返回当前高分辨率的实时，其中 `nanoseconds` 是无法以第二精度表示的剩余实时部分。

`time` 是可选的参数，必须来自之前的 `process.hrtime()` 调用，以当前时间进行 diff.  如果传入的参数不是元组 `Array`，则会抛出 `TypeError`. 以用户定义的数组而不是之前呼叫 `process.hrtime()` 的结果传递会导致未定义的行为。

这些时间相对过去一个任意的时间，与日时无关，因此不受时钟漂移的影响。  主要用途是测量间隔之间的性能：

```mjs
import { hrtime } from 'node:process';

const NS_PER_SEC = 1e9;
const time = hrtime();
// [ 1800216, 25 ]

setTimeout(() => {
  const diff = hrtime(time);
  // [ 1, 552 ]

  console.log(`Benchmark took ${diff[0] * NS_PER_SEC + diff[1]} nanoseconds`);
  // Benchmark took 1000000552 nanoseconds
}, 1000);
```

> 代码注释译文　基准用 1000000552 纳秒

```cjs
const { hrtime } = require('node:process');

const NS_PER_SEC = 1e9;
const time = hrtime();
// [ 1800216, 25 ]

setTimeout(() => {
  const diff = hrtime(time);
  // [ 1, 552 ]

  console.log(`Benchmark took ${diff[0] * NS_PER_SEC + diff[1]} nanoseconds`);
  // Benchmark took 1000000552 nanoseconds
}, 1000);
```

> 代码注释译文　基准用 1000000552 纳秒

## `process.hrtime.bigint()`

* 回返：{bigint}

[`process.hrtime()`][] 方法的 `bigint` 版本以纳秒计还原了当前高分辨率实时的 `bigint`。

与 [`process.hrtime()`][] 不同，它不支持额外的 `time` 实参，因为差异只能通过两个 `bigint` s 的减法直接计算。

```mjs
import { hrtime } from 'node:process';

const start = hrtime.bigint();
// 191051479007711n

setTimeout(() => {
  const end = hrtime.bigint();
  // 191052633396993n

  console.log(`Benchmark took ${end - start} nanoseconds`);
  // Benchmark took 1154389282 nanoseconds
}, 1000);
```

> 代码注释译文　基准用 1154389282 纳秒

```cjs
const { hrtime } = require('node:process');

const start = hrtime.bigint();
// 191051479007711n

setTimeout(() => {
  const end = hrtime.bigint();
  // 191052633396993n

  console.log(`Benchmark took ${end - start} nanoseconds`);
  // Benchmark took 1154389282 nanoseconds
}, 1000);
```

> 代码注释译文　基准用 1154389282 纳秒

## `process.initgroups(user, extraGroup)`

* `user` {string|number} 用户名或数字标识符。
* `extraGroup` {string|number} 组合名称或数字标识符。

`process.initgroups()` 方法读取 `/etc/group` 文件并初始化了组访问列表，使用用户为成员的所有组。  这是一个特殊操作，要求 Node.js 进程要么具有 `root` 访问权限，要么具有 `CAP_SETGID` 能力。

放弃权限时使用注意：

```mjs
import { getgroups, initgroups, setgid } from 'node:process';

console.log(getgroups());         // [ 0 ]
initgroups('nodeuser', 1000);     // switch user
console.log(getgroups());         // [ 27, 30, 46, 1000, 0 ]
setgid(1000);                     // drop root gid
console.log(getgroups());         // [ 27, 30, 46, 1000 ]
```

> 代码注释译文　切换用户 ｜ 滴根基基头

```cjs
const { getgroups, initgroups, setgid } = require('node:process');

console.log(getgroups());         // [ 0 ]
initgroups('nodeuser', 1000);     // switch user
console.log(getgroups());         // [ 27, 30, 46, 1000, 0 ]
setgid(1000);                     // drop root gid
console.log(getgroups());         // [ 27, 30, 46, 1000 ]
```

> 代码注释译文　切换用户 ｜ 滴根基基头

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.kill(pid[, signal])`

* `pid` {number} A 进程 ID
* `signal` {string|number} 以字符串或编号发送的信号。** 默认：** `'SIGTERM'`。

`process.kill()` 方法将 `signal` 发送到 `pid` 所确定的过程。

信号名称为字符串，如 `'SIGINT'` 或 `'SIGHUP'`. 更多信息请参见 [Signal Events][] 和 Kill(2)。

如果目标 `pid` 不存在，此方法将丢出一个错误。作为特例，`0` 的信号可以用来测试一个过程的存在。  如果使用 `pid` 来杀死一个进程组，Windows 平台会丢出一个错误。

尽管这个函数的名称是 `process.kill()`，但它其实只是信号发送器，就像 `kill` 系统调用。 发送的信号除了杀死目标过程之外，可能还做其他事。

```mjs
import process, { kill } from 'node:process';

process.on('SIGHUP', () => {
  console.log('Got SIGHUP signal.');
});

setTimeout(() => {
  console.log('Exiting.');
  process.exit(0);
}, 100);

kill(process.pid, 'SIGHUP');
```

```cjs
process.on('SIGHUP', () => {
  console.log('Got SIGHUP signal.');
});

setTimeout(() => {
  console.log('Exiting.');
  process.exit(0);
}, 100);

process.kill(process.pid, 'SIGHUP');
```

当 `SIGUSR1` 被一个 Node.js 进程接收时，Node.js 会启动调试器。  见 [Signal Events][]。

## `process.loadEnvFile(path)`

* `path` {string | URL | Buffer | undefined} 失败：** `'./.env'`

将 `.env` 文件装入 `process.env`。`.env` 文件中 `NODE_OPTIONS` 的使用不会对 Node.js 有任何影响。

```cjs
const { loadEnvFile } = require('node:process');
loadEnvFile();
```

```mjs
import { loadEnvFile } from 'node:process';
loadEnvFile();
```

## `process.mainModule`

> 稳定性：0 - 贬值：使用 [`require.main`][] 代替。

* 类型：{Object}

`process.mainModule` 属性提供了一种可选择的检索 [`require.main`][] 的方法。 不同之处在于，如果运行时的模块主变换，[`require.main`][] 仍然可能指在变化发生前需要的模块的原模块主变换。 一般来说，可以认为两者是指相同的模块。

和 [`require.main`][] 一样，如果没有条目脚本，`process.mainModule` 将是 `undefined`。

## `process.memoryUsage()`

* 回返：{Object}
* `rss` {integer}
* `heapTotal` {integer}
* `heapUsed` {integer}
* `external` {integer}
* `arrayBuffers` {integer}

返回一个描述以字节测量的 Node.js 进程内存使用量的对象。

```mjs
import { memoryUsage } from 'node:process';

console.log(memoryUsage());
// Prints:
// {
//  rss: 4935680,
//  heapTotal: 1826816,
//  heapUsed: 650472,
//  external: 49879,
//  arrayBuffers: 9386
// }
```

```cjs
const { memoryUsage } = require('node:process');

console.log(memoryUsage());
// Prints:
// {
//  rss: 4935680,
//  heapTotal: 1826816,
//  heapUsed: 650472,
//  external: 49879,
//  arrayBuffers: 9386
// }
```

* `heapTotal` 和 `heapUsed` 指的是 V8 的内存使用。
* `external` 是指由 V8 管理，绑定在 JavaScript 对象上的 C++对象的内存使用。
* `rss`，居民设定大小，是主要内存设备(即总分配内存的一个子集)中占用的空间量，用于该过程，包括所有 C++和 JavaScript 对象和代码。
* `arrayBuffers` 是指为 `ArrayBuffer` s 和 `SharedArrayBuffer` s 分配的内存，包括所有 Node.js [`Buffer`][] s.  这也包含在 `external` 值中。  当 Node.js 被用作嵌入式库时，这个值可能是 `0`，因为在这种情况下对 `ArrayBuffer` s 的分配可能没有跟踪。

当使用 [`Worker`][] 线程时，`rss` 将成为整个过程有效的值，而其他字段则只指当前线程。

`process.memoryUsage()` 方法在每个页面上重复收集可能因程序内存分配而缓慢的内存使用信息。

### 关于程序 memoryUsage 的说明

在 Linux 或其他常用 glibc 的系统中，一个应用程序尽管由于 glibc `malloc` 执行导致的破碎，但尽管 `heapTotal` 稳定，但可能还是维持了 `rss` 的增长。  见 [nodejs/node#21973][]，如何转向替代的 `malloc` 执行，以解决性能问题。

## `process.memoryUsage.rss()`

* 回返：{integer}

`process.memoryUsage.rss()` 方法返回一个代表居民设置大小( RSS) 的整数，以字节表示。

居民集大小，是主要内存设备(即分配的内存总量的子集)中占用的空间量，包括所有 C++和 JavaScript 对象和代码。

这与 `process.memoryUsage()` 提供的 `rss` 属性值相同，但 `process.memoryUsage.rss()` 更快。

```mjs
import { memoryUsage } from 'node:process';

console.log(memoryUsage.rss());
// 35655680
```

```cjs
const { memoryUsage } = require('node:process');

console.log(memoryUsage.rss());
// 35655680
```

## `process.nextTick(callback[, ...args])`

> 稳定：3 - 遗产：用 [`queueMicrotask()`][] 代替。

* `callback` {Function}
* `...args` {any} 引用 `callback` 时需要通过的额外参数

`process.nextTick()` 在"下一个勾选队列"中添加了 `callback`.  此队列在 JavaScript 堆栈上的当前操作运行到完成后，并在事件循环允许继续之前被完全排尽。  如果一个人要递归到 `process.nextTick()`，可以创建无限循环。 更多背景请参见 [Event Loop][] 指南。

```mjs
import { nextTick } from 'node:process';

console.log('start');
nextTick(() => {
  console.log('nextTick callback');
});
console.log('scheduled');
// Output:
// start
// scheduled
// nextTick callback
```

> 代码注释译文　nextTick 回调函数

```cjs
const { nextTick } = require('node:process');

console.log('start');
nextTick(() => {
  console.log('nextTick callback');
});
console.log('scheduled');
// Output:
// start
// scheduled
// nextTick callback
```

> 代码注释译文　nextTick 回调函数

这对于开发 APIs 很重要，因为要让用户有机会指定事件处理器_after_一个对象已经构造，但在任何 I/O 发生之前：

```mjs
import { nextTick } from 'node:process';

function MyThing(options) {
  this.setupOptions(options);

  nextTick(() => {
    this.startDoingStuff();
  });
}

const thing = new MyThing();
thing.getReadyForStuff();

// thing.startDoingStuff() gets called now, not before.
```

> 代码注释译文　东西。startDoingStuff () 被调用，不是在之前。

```cjs
const { nextTick } = require('node:process');

function MyThing(options) {
  this.setupOptions(options);

  nextTick(() => {
    this.startDoingStuff();
  });
}

const thing = new MyThing();
thing.getReadyForStuff();

// thing.startDoingStuff() gets called now, not before.
```

> 代码注释译文　东西。startDoingStuff () 被调用，不是在之前。

APIs 要么是 100%同步，要么是 100%同步，这一点非常重要。举个例子：

```js
// WARNING!  DO NOT USE!  BAD UNSAFE HAZARD!
function maybeSync(arg, cb) {
  if (arg) {
    cb();
    return;
  }

  fs.stat('file', cb);
}
```

> 代码注释译文　WARNING！DO NOT USE！BAD UNSAFE HAZARD！

API 型危险，因为以下情况：

```js
const maybeTrue = Math.random() > 0.5;

maybeSync(maybeTrue, () => {
  foo();
});

bar();
```

尚不清楚是 `foo()` 还是 `bar()` 会先被调用。

下述办法要好得多：

```mjs
import { nextTick } from 'node:process';

function definitelyAsync(arg, cb) {
  if (arg) {
    nextTick(cb);
    return;
  }

  fs.stat('file', cb);
}
```

```cjs
const { nextTick } = require('node:process');

function definitelyAsync(arg, cb) {
  if (arg) {
    nextTick(cb);
    return;
  }

  fs.stat('file', cb);
}
```

### 何时使用 `queueMicrotask()` vs. `process.nextTick()`

[`queueMicrotask()`][] API 是 `process.nextTick()` 的替代，它不用"下个勾选队列"来推迟执行一个函数，使用用于执行当时，抓取，最后处理解析的 Promise 的相同微任务队列。

Node.js 内部，每次"下一勾选队列"排水时，微任务队列都会在之后立即排水。

因此在 CJS 模块 `process.nextTick()` 回调函数中，总是在 `queueMicrotask()` 的前面运行。  然而由于 ESM 模块已经作为微任务队列的一部分处理，因此由于 Node.js 已经进入排水过程，所以 `queueMicrotask()` 回调函数总是在 `process.nextTick()` 前执行。

```mjs
import { nextTick } from 'node:process';

Promise.resolve().then(() => console.log('resolve'));
queueMicrotask(() => console.log('microtask'));
nextTick(() => console.log('nextTick'));
// Output:
// resolve
// microtask
// nextTick
```

```cjs
const { nextTick } = require('node:process');

Promise.resolve().then(() => console.log('resolve'));
queueMicrotask(() => console.log('microtask'));
nextTick(() => console.log('nextTick'));
// Output:
// nextTick
// resolve
// microtask
```

对于_大多数_用户区使用案例，`queueMicrotask()` API 提供了一种可移植的可靠机制，用于延缓执行，它的工作跨越多个 JavaScript 平台环境，应当优于 `process.nextTick()`.  在简单的情况下，`queueMicrotask()` 可以是 `process.nextTick()` 的滴入式替换。

```js
console.log('start');
queueMicrotask(() => {
  console.log('microtask callback');
});
console.log('scheduled');
// Output:
// start
// scheduled
// microtask callback
```

> 代码注释译文　微任务回调函数

两个 APIs 之间的一个值得注意的区别是，`process.nextTick()` 允许指定额外的值，当调用时，这些值会作为实参传递给被推迟的函数。 与 `queueMicrotask()` 实现相同的结果，需要使用关闭或绑定的函数：

```js
function deferred(a, b) {
  console.log('microtask', a + b);
}

console.log('start');
queueMicrotask(deferred.bind(undefined, 1, 2));
console.log('scheduled');
// Output:
// start
// scheduled
// microtask 3
```

> 代码注释译文　微任务 3

下一条勾选队列和微任务队列中的错误处理方式有细微差异。在队列中的微任务回调函数中抛出的错误，应尽可能在队列的回调函数中处理。  如果不是，则可以使用 `process.on('uncaughtException')` 事件处理器来捕捉和处理错误。

在怀疑中，除非需要 `process.nextTick()` 的特定能力，否则使用 `queueMicrotask()`。

## `process.noDeprecation`

* 类型：{boolean}

`process.noDeprecation` 属性表示 `--no-deprecation` 旗是否设定在目前的 Node.js 进程上。 有关此旗行为的更多信息，请参见 [`'warning'` 事件][process_warning] 和 [`emitWarning()` 方法][process_emit_warning] 的文档。

## `process.permission`

* 类型：{Object}

这个 API 通过 [`--permission`][] 或 [`--permission-audit`][] 旗可以使用。

`process.permission` 是一个对象，其方法被用于管理当前进程的权限。 可在 [Permission Model][] 号表格中查阅其他文件。

### `process.permission.has(scope[, reference])`

* `scope` {string}
* `reference` {string}
* 回返：{boolean}

验证该过程是否能够访问给定的作用域和引用。如果没有提供引用，则假设一个全局作用域，例如，`process.permission.has('fs.read')` 将检查该进程是否有 ALL 文件系统读取权限。

在审计模式([`--permission-audit`][])中，这个方法仍然返回实际许可状态，但被拒绝的操作不会丢掉 `ERR_ACCESS_DENIED`。

参考文献基于提供的作用域具有意义。  例如，作用域是文件系统时的引用，是指文件和文件夹。

现有范围包括：

* `fs` - 所有文件系统
* `fs.read` - 文件系统读取操作
* `fs.write` - 文件系统写入操作
* `child` - 儿童过程产卵操作
* `openssl.store` - 通过 OpenSSL STORE 装载器装入密钥
* `worker` - 工人线程产卵操作

```js
// Check if the process has permission to read the README file
process.permission.has('fs.read', './README.md');
// Check if the process has read permission operations
process.permission.has('fs.read');
```

> 代码注释译文　检查进程是否允许读取 README 文件 ｜ 检查进程是否已读取权限操作

### `process.permission.drop(scope[, reference])`

> 稳定：1.1 - 积极发展

* `scope` {string}
* `reference` {string}

从当前进程丢弃指定的权限。这一操作是**不可逆的**——一旦放弃许可，它就不能通过任何 Node.js API 恢复。

在审计模式([`--permission-audit`][])中，放弃许可生效，但由于被拒绝的操作不会抛出，影响仅限于改变 `permission.has()` 的返回值。

如果没有提供参考文献，则整个作用域就被删除。  例如，`process.permission.drop('fs.read')` 会取消 ALL 文件系统读取权限。

当提供参考时，只放弃对该特定资源的许可。例如，`process.permission.drop('fs.read', '/etc/myapp')` 将取消该目录的读取权限，同时保留其他读取权限不变。

** 重要：** 你只能放弃明确授予的确切资源。转至 `drop()` 的参考必须与原赠款相符：

* 如果使用通配符(`*`)，如 `--allow-fs-read=*`，获得许可，单个路径不能被丢弃——只能丢弃整个作用域(通过拨打 `drop()` 而不使用引用)。
* 如果一个目录被授予(例如：`--allow-fs-read=/my/folder`)，你不能放弃对其中单个文件的访问权限。  你必须放弃与所授予的目录相同的目录。任何剩余的赠款继续适用。

现有范围与 [`process.permission.has()`][] 相同：

* `fs` - 所有文件系统( 既读又写)
* `fs.read` - 文件系统读取操作
* `fs.write` - 文件系统写入操作
* `child` - 儿童过程产卵操作
* `openssl.store` - 通过 OpenSSL STORE 装载器装入密钥
* `worker` - 工人线程产卵操作
* `inspector` - 检查员的业务
* `wasi` - WASI 操作
* `addon` - 原生加物操作

```js
const fs = require('node:fs');

// Read configuration during startup
const config = fs.readFileSync('/etc/myapp/config.json', 'utf8');

// Drop read access to the config directory after initialization
process.permission.drop('fs.read', '/etc/myapp');

// This will now throw ERR_ACCESS_DENIED
fs.readFileSync('/etc/myapp/config.json');
```

> 代码注释译文　启动时读取配置 ｜ 初始化后将读取权限降为配置目录 ｜ 这将丢出错误_ ACCESS_ DENID

## `process.pid`

* 类型：{integer}

`process.pid` 属性返回过程的 PID。

```mjs
import { pid } from 'node:process';

console.log(`This process is pid ${pid}`);
```

```cjs
const { pid } = require('node:process');

console.log(`This process is pid ${pid}`);
```

## `process.platform`

* 类型：{string}

`process.platform` 属性返回一个字符串，识别 Node.js 二进制的操作系统平台。

目前可能的价值是：

* `'aix'`
* `'darwin'`
* `'freebsd'`
* `'linux'`
* `'openbsd'`
* `'sunos'`
* `'win32'`

```mjs
import { platform } from 'node:process';

console.log(`This platform is ${platform}`);
```

```cjs
const { platform } = require('node:process');

console.log(`This platform is ${platform}`);
```

如果 Node.js 建立在 Android 操作系统上，则 `'android'` 的值也可能被还原。  然而，Android 支持在 Node.js [实验性][Android building] 中。

## `process.ppid`

* 类型：{integer}

`process.ppid` 属性返回当前进程父程序的 PID。

```mjs
import { ppid } from 'node:process';

console.log(`The parent process is pid ${ppid}`);
```

```cjs
const { ppid } = require('node:process');

console.log(`The parent process is pid ${ppid}`);
```

## `process.ref(maybeRefable)`

* `maybeRefable` {any} 可能为"可逆"的对象。

如果一个对象执行 Node.js"可参考协议"，则该对象为"可逆"。具体来说，这意味着对象执行 `Symbol.for('nodejs.ref')` 和 `Symbol.for('nodejs.unref')` 方法。 "Ref'd"对象会使 Node.js 事件循环保持生命，而"unref'd"对象则不会。历史上，这是通过直接在对象上使用 `ref()` 和 `unref()` 方法来完成的。然而，这种模式正在被贬值，以有利于"可参考协议"，以便更好地支持其 APIs 不能修改为添加 `ref()` 和 `unref()` 方法的 Web 平台 API 类型，但仍然需要支持这种行为。

## `process.release`

* 类型：{Object}

`process.release` 属性返回一个包含与当前发布相关的元数据的 `Object`，包括源 tarball 的 URL 和只包含头的 tarball。

`process.release` 包含以下属性：

* `name` {string} A 值将永远为 `'node'`。
* `sourceUrl` {string} 绝对 URL 指向一个包含当前发行的源代码的_ `.tar.gz`_文件。
* `headersUrl` {string} 绝对 URL 指的是一个只包含当前发布时的源头文件的_ `.tar.gz`_文件。  此文件比完整源文件小很多，可用于编译 Node.js 本土添加。
* `libUrl` {string|undefined} 绝对 URL 指向一个符合当前发行的架构和版本的_ `node.lib`_文件。  此文件用于编译 Node.js 本地添加。_ This 属性只在 Node.js 的 Windows 架构上显示，其它所有平台都将丢失。_
* `lts` {string|undefined} a 字符串标签，表示此发行的 [LTS][] 标签。  此属性仅用于 LTS 释放，且是 `undefined` 用于所有其他释放类型，包括_ Current_ 释放。 有效值包括 LTS 释放代码(包括不再支持的代码)。
* `'Fermium'` 为 14.x LTS 线的首发车次为 14.15.0 次。
* `'Gallium'` 16x 号机 LTS 线条起始于 16. 13. 0。
* `'Hydrogen'` 为 18.x LTS 线的首发车次为 18.12.0 次。  其他 LTS 发布代码参见 [Node.js 更改日志存档](https://github.com/nodejs/node/blob/HEAD/doc/changelogs/CHANGELOG_ARCHIVE.md)

```json
{
  "name": "node",
  "lts": "Hydrogen",
  "sourceUrl": "https://nodejs.org/download/release/v18.12.0/node-v18.12.0.tar.gz",
  "headersUrl": "https://nodejs.org/download/release/v18.12.0/node-v18.12.0-headers.tar.gz",
  "libUrl": "https://nodejs.org/download/release/v18.12.0/win-x64/node.lib"
}
```

在自定义构建中，从源树的非释放版本中，可能只有 `name` 属性存在。 不应依赖附加的属性存在。

## `process.report`

* 类型：{Object}

`process.report` 是一个对象，它的方法被用于生成当前过程的诊断报告。 可在 [report documentation][] 号表格中查阅其他文件。

### `process.report.compact`

* 类型：{boolean}

以紧凑格式写报告，单行 JSON，比为人类消费设计的默认多行格式更容易通过日志处理系统消耗。

```mjs
import { report } from 'node:process';

console.log(`Reports are compact? ${report.compact}`);
```

```cjs
const { report } = require('node:process');

console.log(`Reports are compact? ${report.compact}`);
```

### `process.report.directory`

* 类型：{string}

报告撰写地目录。默认值是空的字符串，表示报告是写到当前 Node.js 进程的工作目录。

```mjs
import { report } from 'node:process';

console.log(`Report directory is ${report.directory}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report directory is ${report.directory}`);
```

### `process.report.filename`

* 类型：{string}

报告撰写地的文件名。如果设置为空的字符串，输出文件名将包含一个时间戳、 PID 和序列号。默认值为空的字符串。

如果 `process.report.filename` 的值被设定为 `'stdout'` 或 `'stderr'`，则报告将分别写给该过程的 stdout 或 stderr。

```mjs
import { report } from 'node:process';

console.log(`Report filename is ${report.filename}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report filename is ${report.filename}`);
```

### `process.report.getReport([err])`

* `err` {Error} 用于报告 JavaScript 堆栈的自定义错误。
* 回返：{Object}

返回运行过程中诊断报告的一个 JavaScript 对象表示。报告 JavaScript 堆积的追踪来自 `err`，如果在场的话。

```mjs
import { report } from 'node:process';
import util from 'node:util';

const data = report.getReport();
console.log(data.header.nodejsVersion);

// Similar to process.report.writeReport()
import fs from 'node:fs';
fs.writeFileSync('my-report.log', util.inspect(data), 'utf8');
```

> 代码注释译文　类似进程，报告。writeReport ()

```cjs
const { report } = require('node:process');
const util = require('node:util');

const data = report.getReport();
console.log(data.header.nodejsVersion);

// Similar to process.report.writeReport()
const fs = require('node:fs');
fs.writeFileSync('my-report.log', util.inspect(data), 'utf8');
```

> 代码注释译文　类似进程，报告。writeReport ()

可在 [report documentation][] 号表格中查阅其他文件。

### `process.report.reportOnFatalError`

* 类型：{boolean}

如果 `true`，则生成关于致命错误的诊断报告，如内存出错或 C++ 断言失败。

```mjs
import { report } from 'node:process';

console.log(`Report on fatal error: ${report.reportOnFatalError}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report on fatal error: ${report.reportOnFatalError}`);
```

### `process.report.reportOnSignal`

* 类型：{boolean}

如果 `true`，当过程收到 `process.report.signal` 指定的信号时，生成诊断报告。

```mjs
import { report } from 'node:process';

console.log(`Report on signal: ${report.reportOnSignal}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report on signal: ${report.reportOnSignal}`);
```

### `process.report.reportOnUncaughtException`

* 类型：{boolean}

如果 `true`，则生成关于未发现例外的诊断报告。

```mjs
import { report } from 'node:process';

console.log(`Report on exception: ${report.reportOnUncaughtException}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report on exception: ${report.reportOnUncaughtException}`);
```

### `process.report.excludeEnv`

* 类型：{boolean}

如果 `true`，则生成一个诊断报告，而无需环境变量。

### `process.report.signal`

* 类型：{string}

用来触发诊断报告生成的信号。 默认为 `'SIGUSR2'`。

```mjs
import { report } from 'node:process';

console.log(`Report signal: ${report.signal}`);
```

```cjs
const { report } = require('node:process');

console.log(`Report signal: ${report.signal}`);
```

### `process.report.writeReport([filename][, err])`

* `filename` {string} 编写报告的文件名称。这应该是一条相对路径，如果未指明，则会附在 `process.report.directory` 指定的目录上，或者 Node.js 进程当前工作目录上。

* `err` {Error} 用于报告 JavaScript 堆栈的自定义错误。

* 返回：{string} 返回生成报告的文件名。

将诊断报告写成文件。如果不提供 `filename`，默认文件名包括日期、时间、PID 和序列号。报告 JavaScript 堆积的痕迹来自 `err`，如果在场的话。

如果 `filename` 的值被设定为 `'stdout'` 或 `'stderr'`，则报告将分别写给该过程的 stdout 或 stderr。

```mjs
import { report } from 'node:process';

report.writeReport();
```

```cjs
const { report } = require('node:process');

report.writeReport();
```

可在 [report documentation][] 号表格中查阅其他文件。

## `process.resourceUsage()`

* 返回：{Object} 当前进程的资源使用。所有这些值都来自返回一个 [`uv_rusage_t` 结构][uv_rusage_t] 的 `uv_getrusage` 调用。
* `userCPUTime` {integer} 映射到 `ru_utime` 以微秒计算。其值与 [`process.cpuUsage().user`][process.cpuUsage] 相同。
* `systemCPUTime` {integer} 映射到 `ru_stime` 以微秒计算。其值与 [`process.cpuUsage().system`][process.cpuUsage] 相同。
* `maxRSS` {integer} 映射到 `ru_maxrss`，这是 kibibytes(1024 字节)中使用的最大居民设置大小。
* `sharedMemorySize` {integer} 地图到 `ru_ixrss`，但没有任何平台支持。
* `unsharedDataSize` {integer} 地图到 `ru_idrss`，但没有任何平台支持。
* `unsharedStackSize` {integer} 地图到 `ru_isrss`，但没有任何平台支持。
* `minorPageFault` {integer} 地图到 `ru_minflt`，是此过程的次要页断层数，参见 [本文中详细介绍][wikipedia_minor_fault]。
* `majorPageFault` {integer} 地图到 `ru_majflt`，是此过程的主要页断层数，参见 [本文中详细介绍][wikipedia_major_fault]。  此字段在 Windows 上不支持。
* `swappedOut` {integer} 地图到 `ru_nswap`，但没有任何平台支持。
* `fsRead` {integer} 映射到 `ru_inblock`，即文件系统必须进行输入的次数。
* `fsWrite` {integer} 映射到 `ru_oublock`，即文件系统必须完成输出的次数。
* `ipcSent` {integer} 地图到 `ru_msgsnd`，但没有任何平台支持。
* `ipcReceived` {integer} 地图到 `ru_msgrcv`，但没有任何平台支持。
* `signalsCount` {integer} 地图到 `ru_nsignals`，但没有任何平台支持。
* `voluntaryContextSwitches` {integer} 地图到 `ru_nvcsw`，这是 CPU 上下文切换的次数，这是由于处理器在时间切片完成前(通常等待资源可用)主动放弃了处理器的过程。  此字段在 Windows 上不支持。
* `involuntaryContextSwitches` {integer} 映射到 `ru_nivcsw`，即由于优先级较高的程序变得可运行或当前程序超过其时间切片，CPU 上下文切换器的次数。此字段在 Windows 上不支持。

```mjs
import { resourceUsage } from 'node:process';

console.log(resourceUsage());
/*
  Will output:
  {
    userCPUTime: 82872,
    systemCPUTime: 4143,
    maxRSS: 33164,
    sharedMemorySize: 0,
    unsharedDataSize: 0,
    unsharedStackSize: 0,
    minorPageFault: 2469,
    majorPageFault: 0,
    swappedOut: 0,
    fsRead: 0,
    fsWrite: 8,
    ipcSent: 0,
    ipcReceived: 0,
    signalsCount: 0,
    voluntaryContextSwitches: 79,
    involuntaryContextSwitches: 1
  }
*/
```

```cjs
const { resourceUsage } = require('node:process');

console.log(resourceUsage());
/*
  Will output:
  {
    userCPUTime: 82872,
    systemCPUTime: 4143,
    maxRSS: 33164,
    sharedMemorySize: 0,
    unsharedDataSize: 0,
    unsharedStackSize: 0,
    minorPageFault: 2469,
    majorPageFault: 0,
    swappedOut: 0,
    fsRead: 0,
    fsWrite: 8,
    ipcSent: 0,
    ipcReceived: 0,
    signalsCount: 0,
    voluntaryContextSwitches: 79,
    involuntaryContextSwitches: 1
  }
*/
```

## `process.send(message[, sendHandle[, options]][, callback])`

* `message` {Object}
* `sendHandle` {net.Server|net.Socket}
* `options` {Object} 用于参数化发送某些类型的手柄。  `options` 支持以下属性：
* `keepOpen` {boolean} A 值，可以在 `net.Socket` 的通过实例时使用。  `true` 时，套接字在发送过程中保持打开。** 默认：** `false`。
* `callback` {Function}
* 回返：{boolean}

如果 Node.js 与 IPC 通道产卵，则 `process.send()` 方法可用于向母进程发送消息。 消息将作为 [`'message'`][] 事件在父方的 [`ChildProcess`][] 对象上收到。

如果 Node.js 没有与 IPC 通道产卵，`process.send` 将是 `undefined`。

消息通过序列化和剖析。 由此产生的信息可能与最初发送的信息不同。

## `process.setegid(id)`

* `id` {string|number} 组合名称或 ID

`process.setegid()` 方法设置了进程的有效组身份(参见 setegid (2).) `id` 可以作为数字 ID 或组名字符串来传递。  如果指定了组名称，则在解析关联数字 ID 时，此方法块。

```mjs
import process from 'node:process';

if (process.getegid && process.setegid) {
  console.log(`Current gid: ${process.getegid()}`);
  try {
    process.setegid(501);
    console.log(`New gid: ${process.getegid()}`);
  } catch (err) {
    console.error(`Failed to set gid: ${err}`);
  }
}
```

```cjs
if (process.getegid && process.setegid) {
  console.log(`Current gid: ${process.getegid()}`);
  try {
    process.setegid(501);
    console.log(`New gid: ${process.getegid()}`);
  } catch (err) {
    console.error(`Failed to set gid: ${err}`);
  }
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.seteuid(id)`

* `id` {string|number} 用户名或 ID

`process.seteuid()` 方法设置了进程的有效用户身份(参见 seteuid(2).) `id` 可以作为数字 ID 或用户名字符串来传递。  如果指定了用户名，则在解析关联数字 ID 时，使用方法块。

```mjs
import process from 'node:process';

if (process.geteuid && process.seteuid) {
  console.log(`Current uid: ${process.geteuid()}`);
  try {
    process.seteuid(501);
    console.log(`New uid: ${process.geteuid()}`);
  } catch (err) {
    console.error(`Failed to set uid: ${err}`);
  }
}
```

```cjs
if (process.geteuid && process.seteuid) {
  console.log(`Current uid: ${process.geteuid()}`);
  try {
    process.seteuid(501);
    console.log(`New uid: ${process.geteuid()}`);
  } catch (err) {
    console.error(`Failed to set uid: ${err}`);
  }
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.setgid(id)`

* `id` {string|number} 组合名称或 ID

`process.setgid()` 方法设置了进程的组身份(参见 setgid(2).) `id` 可以作为数字 ID 或组名字符串来传递。  如果指定了组名称，则在解析关联数字 ID 时，此方法块。

```mjs
import process from 'node:process';

if (process.getgid && process.setgid) {
  console.log(`Current gid: ${process.getgid()}`);
  try {
    process.setgid(501);
    console.log(`New gid: ${process.getgid()}`);
  } catch (err) {
    console.error(`Failed to set gid: ${err}`);
  }
}
```

```cjs
if (process.getgid && process.setgid) {
  console.log(`Current gid: ${process.getgid()}`);
  try {
    process.setgid(501);
    console.log(`New gid: ${process.getgid()}`);
  } catch (err) {
    console.error(`Failed to set gid: ${err}`);
  }
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.setgroups(groups)`

* `groups` {integer\[]}

`process.setgroups()` 方法为 Node.js 进程设置了补充组 ID.  这是一个特殊操作，需要 Node.js 进程具有 `root` 或 `CAP_SETGID` 能力。

`groups` 数组可以包含数字组 ID，组名，也可以同时包含两个名称。

```mjs
import process from 'node:process';

if (process.getgroups && process.setgroups) {
  try {
    process.setgroups([501]);
    console.log(process.getgroups()); // new groups
  } catch (err) {
    console.error(`Failed to set groups: ${err}`);
  }
}
```

> 代码注释译文　新组

```cjs
if (process.getgroups && process.setgroups) {
  try {
    process.setgroups([501]);
    console.log(process.getgroups()); // new groups
  } catch (err) {
    console.error(`Failed to set groups: ${err}`);
  }
}
```

> 代码注释译文　新组

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.setuid(id)`

* `id` {integer | string}

`process.setuid(id)` 方法设置了进程的用户身份(参见 setuid(2).) `id` 可以作为数字 ID 或用户名字符串来传递。  如果指定了用户名，则在解析关联数字 ID 时，使用方法块。

```mjs
import process from 'node:process';

if (process.getuid && process.setuid) {
  console.log(`Current uid: ${process.getuid()}`);
  try {
    process.setuid(501);
    console.log(`New uid: ${process.getuid()}`);
  } catch (err) {
    console.error(`Failed to set uid: ${err}`);
  }
}
```

```cjs
if (process.getuid && process.setuid) {
  console.log(`Current uid: ${process.getuid()}`);
  try {
    process.setuid(501);
    console.log(`New uid: ${process.getuid()}`);
  } catch (err) {
    console.error(`Failed to set uid: ${err}`);
  }
}
```

这个函数只在 POSIX 平台上提供(即不使用 Windows 或 Android)。  [`Worker`][] 线程中不提供此特性。

## `process.setSourceMapsEnabled(val)`

> 稳定性：1 - 实验性：使用 [`module.setSourceMapsSupport()`][] 代替。

* `val` {boolean}

此函数启用或禁用用于堆栈跟踪的 [Source Map][] 支持。

它提供与以命令行选项 `--enable-source-maps` 启动 Node.js 进程相同的特性。

只有 JavaScript 文件中的源地图在源地图启用后加载，才会被解析和加载。

这意味着用 `{ nodeModules: true, generatedCode: true }` 选项给 `module.setSourceMapsSupport()` 打电话。

## `process.setUncaughtExceptionCaptureCallback(fn)`

* `fn` {Function|null}

`process.setUncaughtExceptionCaptureCallback()` 函数设定了在未发现例外发生时将引用的函数，它会作为第一个实参得到例外值本身。

如果设置了这样的函数，[`'uncaughtException'`][] 事件将不会被释放。如果 `--abort-on-uncaught-exception` 是从命令行传出或设置到 [`v8.setFlagsFromString()`][]，则过程不会中止。 用于报告生成等例外情形的行动也会受到影响。

要取消捕获函数，可以使用 `process.setUncaughtExceptionCaptureCallback(null)`。使用非 `null` 实参调用此方法，而另一个捕获函数设置时会丢出一个错误。

使用这个函数与使用已贬值的 [`domain`][] 内置模块是相互排斥的。

## `process.sourceMapsEnabled`

> 稳定性：1 - 实验性：使用 [`module.getSourceMapsSupport()`][] 代替。

* 类型：{boolean}

`process.sourceMapsEnabled` 属性返回是否启用了堆栈痕迹的 [Source Map][] 支持。

## `process.stderr`

* 类型：{Stream}

`process.stderr` 属性返回连接到 `stderr`(fd `2` )的流。  它是 [`net.Socket`][](即 [Duplex][] 流)，除非 fd `2` 提到一个文件，在这种情况下它是 [Writable][] 流。

`process.stderr` 在重要方面与其他 Node.js 流不同。 更多信息请参见 [note on process I/O][]。

### `process.stderr.fd`

* 类型：{number}

此属性是指 `process.stderr` 中基础文件描述符的值。 数值固定在 `2`。在 [`Worker`][] 线程中，此字段不存在。

## `process.stdin`

* 类型：{Stream}

`process.stdin` 属性返回连接到 `stdin`(fd `0` )的流。  它是 [`net.Socket`][](即 [Duplex][] 流)，除非 fd `0` 提到一个文件，在这种情况下它是 [Readable][] 流。

如何从 `stdin` 读取的细节，见 [`readable.read()`][]。

作为 [Duplex][] 流，`process.stdin` 也可以使用与 v0.10 前为 Node.js 编写的脚本兼容的"旧"模式。 更多信息见 [Stream compatibility][]。

在"旧"流模式中，`stdin` 流默认暂停，所以人们必须拨打 `process.stdin.resume()` 才能从中读取。 注意，调用 `process.stdin.resume()` 本身会将流切换为"旧"模式。

### `process.stdin.fd`

* 类型：{number}

此属性是指 `process.stdin` 中基础文件描述符的值。 数值固定在 `0`。在 [`Worker`][] 线程中，此字段不存在。

## `process.stdout`

* 类型：{Stream}

`process.stdout` 属性返回连接到 `stdout`(fd `1` )的流。  它是 [`net.Socket`][](即 [Duplex][] 流)，除非 fd `1` 提到一个文件，在这种情况下它是 [Writable][] 流。

例如，将 `process.stdin` 复制到 `process.stdout`：

```mjs
import { stdin, stdout } from 'node:process';

stdin.pipe(stdout);
```

```cjs
const { stdin, stdout } = require('node:process');

stdin.pipe(stdout);
```

`process.stdout` 在重要方面与其他 Node.js 流不同。 更多信息请参见 [note on process I/O][]。

### `process.stdout.fd`

* 类型：{number}

此属性是指 `process.stdout` 中基础文件描述符的值。 数值固定在 `1`。在 [`Worker`][] 线程中，此字段不存在。

### 关于进程一/O 的说明

`process.stdout` 和 `process.stderr` 与其他 Node.js 流在重要方面有所不同：

1. 由 [`console.log()`][] 和 [`console.error()`][] 内部使用，
分别是：
2. 视溪流连接到什么，写作可能同步
，以及系统是 Windows 还是 POSIX：
* 文件：在 Windows 和 POSIX 上为 _同步_
* TTYs (Terminals)：_同步_在 Windows 上，_同步_在 POSIX 上
* 管道(和套接字)：_同步_在 Windows 上，_同步_在 POSIX 上

这些行为部分是出于历史原因，因为改变它们会产生后向不兼容，但也为一些用户所期望。

Synchronous 写法避免了输出时写入的 `console.log()` 或 `console.error()` 被意外地互换出的问题，或者如果在同步写法完成之前 `process.exit()` 被调用，则完全不写。 更多信息请参见 [`process.exit()`][]。

QQWARING：Synchronous 写到完成前，屏蔽事件循环。这在输出到文件的情况下可以接近瞬间，但在高系统负载，接收端没有被读取的管道，或者使用慢终端或文件系统，事件循环的阻塞时间可能经常足够长，从而造成严重的不良性能影响。在向交互式终端会议写信时，这可能不成问题，但在对流程输出流进行生产记录时，要特别小心。

要检查溪流是否连接到 [TTY][] 上下文，请检查 `isTTY` 属性。

例如：

```console
$ node -p "Boolean(process.stdin.isTTY)"
true
$ echo "foo" | node -p "Boolean(process.stdin.isTTY)"
false
$ node -p "Boolean(process.stdout.isTTY)"
true
$ node -p "Boolean(process.stdout.isTTY)" | cat
false
```

更多信息见 [TTY][] 文档。

## `process.throwDeprecation`

* 类型：{boolean}

`process.throwDeprecation` 的初始值表示 `--throw-deprecation` 旗是否设定在目前的 Node.js 进程上。  `process.throwDeprecation` 是可变的，因此，是否贬值警告导致错误，在运行时时可能会被更改。 更多信息见 [`'warning'` 事件][process_warning] 和 [`emitWarning()` 方法][process_emit_warning] 的文件。

```console
$ node --throw-deprecation -p "process.throwDeprecation"
true
$ node -p "process.throwDeprecation"
undefined
$ node
> process.emitWarning('test', 'DeprecationWarning');
undefined
> (node:26598) DeprecationWarning: test
> process.throwDeprecation = true;
true
> process.emitWarning('test', 'DeprecationWarning');
Thrown:
[DeprecationWarning: test] { name: 'DeprecationWarning' }
```

## `process.threadCpuUsage([previousValue])`

* `previousValue` {Object} 调用 `process.threadCpuUsage()` 的上一个返回值
* 回返：{Object}
* `user` {integer}
* `system` {integer}

`process.threadCpuUsage()` 方法返回当前工人线程的用户和系统 CPU 时间使用，在一个带有属性 `user` 和 `system` 的对象中，其值为微秒值(百万之十秒)。

先前调用 `process.threadCpuUsage()` 的结果可以作为实参传入函数，以获得 diff 读数。

## `process.title`

* 类型：{string}

`process.title` 属性返回当前进程标题(即返回 `ps` 的当前值)。将新值指定为 `process.title` 修改了 `ps` 的当前值。

当指定新值时，不同的平台会对标题施加不同的最大长度限制。通常，这种限制是相当有限的。例如，在 Linux 和 macOS 上，`process.title` 仅限于二进制名称的大小加上命令行实参的长度，因为设置 `process.title` 会覆盖过程的 `argv` 内存。Node.js 0.8 允许延长过程标题字符串，方法是同时覆盖 `environ` 内存，但在某些(而不是模糊)案件中，这有可能不安全和令人困惑。

向 `process.title` 分配一个值可能不会在流程管理器应用程序(如 macOS 活动监视器或 Windows 服务管理器)中产生准确的标签。

## `process.traceDeprecation`

* 类型：{boolean}

`process.traceDeprecation` 属性表示 `--trace-deprecation` 旗是否设定在目前的 Node.js 进程上。 有关此旗行为的更多信息，请参见 [`'warning'` 事件][process_warning] 和 [`emitWarning()` 方法][process_emit_warning] 的文档。

## `process.traceProcessWarnings`

* {boolean}

`process.traceProcessWarnings` 属性表示 `--trace-warnings` 旗是否设定在目前的 Node.js 进程上。  属性允许对追踪警告进行程序控制，使运行时的警告能够或无法堆栈跟踪。

```js
// Enable trace warnings
process.traceProcessWarnings = true;

// Emit a warning with a stack trace
process.emitWarning('Warning with stack trace');

// Disable trace warnings
process.traceProcessWarnings = false;
```

> 代码注释译文　启用跟踪警告 ｜ 发出警告并留下堆栈追踪 ｜ 禁用微量警告

## `process.umask()`

> 稳定：0 - 贬值。 呼叫 `process.umask()` 没有实参原因
> 整个过程的 mask 要写两次。这引入了种族条件
> 并且是潜在的安全弱点。没有什么安全，
> 跨平台的替代 API。

`process.umask()` 返回 Node.js 进程的文件模式创建掩码。 子进程从父进程继承面具。

## `process.umask(mask)`

* `mask` {string|integer}

`process.umask(mask)` 设置了 Node.js 进程的文件模式创建掩码。 子进程从父进程继承面具。 返回上一个掩码。

```mjs
import { umask } from 'node:process';

const newmask = 0o022;
const oldmask = umask(newmask);
console.log(
  `Changed umask from ${oldmask.toString(8)} to ${newmask.toString(8)}`,
);
```

```cjs
const { umask } = require('node:process');

const newmask = 0o022;
const oldmask = umask(newmask);
console.log(
  `Changed umask from ${oldmask.toString(8)} to ${newmask.toString(8)}`,
);
```

在 [`Worker`][] 线程中，`process.umask(mask)` 会抛出一个例外。

## `process.unref(maybeRefable)`

* `maybeRefable` {any} 可能为"unref'd"的天体。

如果对象执行 Node.js 的"可参考协议"，则对象为"不可逆"。具体来说，这意味着对象执行 `Symbol.for('nodejs.ref')` 和 `Symbol.for('nodejs.unref')` 方法。 "Ref'd"对象会使 Node.js 事件循环保持生命，而"unref'd"对象则不会。历史上，这是通过直接在对象上使用 `ref()` 和 `unref()` 方法来完成的。然而，这种模式正在被贬值，以有利于"可参考协议"，以便更好地支持其 APIs 不能修改为添加 `ref()` 和 `unref()` 方法的 Web 平台 API 类型，但仍然需要支持这种行为。

## `process.uptime()`

* 回返：{number}

`process.uptime()` 方法返回当前 Node.js 进程运行的秒数。

返回值包括秒的分数。使用 `Math.floor()` 获取整秒。

## `process.version`

* 类型：{string}

`process.version` 属性包含 Node.js 版本的字符串。

```mjs
import { version } from 'node:process';

console.log(`Version: ${version}`);
// Version: v14.8.0
```

```cjs
const { version } = require('node:process');

console.log(`Version: ${version}`);
// Version: v14.8.0
```

要获得没有预留的字符串版本_v_，使用 `process.versions.node`。

## `process.versions`

* 类型：{Object}

`process.versions` 属性返回一个对象，列出 Node.js 的字符串版本及其依赖性。  `process.versions.modules` 表示当前 ABI 版本，每当 C++ API 改变时，就会增加。  Node.js 将拒绝装入针对不同模块 ABI 版本编译的模块。

```mjs
import { versions } from 'node:process';

console.log(versions);
```

```cjs
const { versions } = require('node:process');

console.log(versions);
```

生成一个类似于：

```console
{ node: '26.0.0-pre',
  acorn: '8.15.0',
  ada: '3.4.1',
  amaro: '1.1.5',
  ares: '1.34.6',
  brotli: '1.2.0',
  merve: '1.0.0',
  cldr: '48.0',
  icu: '78.2',
  llhttp: '9.3.0',
  modules: '144',
  napi: '10',
  nbytes: '0.1.1',
  ncrypto: '0.0.1',
  nghttp2: '1.68.0',
  nghttp3: '',
  ngtcp2: '',
  openssl: '3.5.4',
  simdjson: '4.2.4',
  simdutf: '7.3.3',
  sqlite: '3.51.2',
  tz: '2025c',
  undici: '7.18.2',
  unicode: '17.0',
  uv: '1.51.0',
  uvwasi: '0.0.23',
  v8: '14.3.127.18-node.10',
  zlib: '1.3.1-e00f703',
  zstd: '1.5.7' }
```

## 退出代码

Node.js 通常会在不再等待 Aync 操作时使用 `0` 状态代码退出。 其它情况下使用下列状态代码：

* `1` **未发现致命例外**：曾存在未发现的例外，且没有被域或 [`'uncaughtException'`][] 事件处理器处理。
* `2`：未使用(Bash 因内置滥用而保留)
* `3` ** 内部 JavaScript 解析错误 **：Node.js 元组过程中的 JavaScript 源代码内部导致解析错误。  这极罕见，一般只能在 Node.js 本身开发期间发生。
* `4` **Internal JavaScript 评价失败**：Node.js 靴形过程中的 JavaScript 源代码内部在评价时未能返回一个函数值。  这极罕见，一般只能在 Node.js 本身开发期间发生。
* `5` ** 致命错误**：在 V8 中发生了致命的不可恢复错误。 通常，一个消息会用前缀 `FATAL ERROR` 打印到 stderr。
* `6` ** Non-函数内部例外处理器**：曾有过未被发现的例外，但内部致命例外处理器函数却不知何故被设定为非函数，无法调用。
* `7` ** 内部例外处理器运行时失败**：存在未发现的例外，内部致命例外处理器函数本身在试图处理时抛出一个错误。  例如，如果一个 [`'uncaughtException'`][] 或 `domain.on('error')` 处理器扔出一个错误，这种情况就可能发生。
* `8`：未使用。  在以前的 Node.js 版本中，退出代码 8 有时表示未被抓住的例外。
* `9` **无效实参 **：要么指定了未知的选项，要么提供了需要值的选项，但没有值。
* `10` ** Internal JavaScript 运行时失败**：Node.js 元组过程中的 JavaScript 源代码内部在调用元组函数时抛出了一个错误。  这极罕见，一般只能在 Node.js 本身开发期间发生。
* `12` **无效调试实参 **：`--inspect` 和/或 `--inspect-brk` 选项已经设置，但所选端口数字无效或无法使用。
* `13` **未安顿的顶级等待**：`await` 在顶级代码的函数之外使用，但经过的 `Promise` 从未安顿。
* `14` **Snapshot 失败**：Node.js 开始构建一个 V8 启动快照，由于不符合应用程序状态的某些要求而失败。
* `>128` ** 信号退出**：如果 Node.js 收到 `SIGKILL` 或 `SIGHUP` 等致命信号，那么其退出代码将是 `128` 加上信号代码的值。这是标准的 POSIX 惯例，因为退出代码被定义为 7 位整数，信号退出设置高序位，然后包含信号代码的值。例如，信号 `SIGABRT` 有值 `6`，所以预期的退出代码将是 `128` + `6`，即 `134`。

[Advanced serialization for `child_process`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#advanced-serialization
[Android building]: https://github.com/nodejs/node/blob/HEAD/BUILDING.md#android
[Child Process]: https://nodejs.org/docs/latest-v24.x/api/child_process.html
[Cluster]: https://nodejs.org/docs/latest-v24.x/api/cluster.html
[Duplex]: https://nodejs.org/docs/latest-v24.x/api/stream.html#duplex-and-transform-streams
[Event Loop]: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick#understanding-processnexttick
[LTS]: https://github.com/nodejs/Release
[Permission Model]: https://nodejs.org/docs/latest-v24.x/api/permissions.html#permission-model
[Readable]: https://nodejs.org/docs/latest-v24.x/api/stream.html#readable-streams
[Signal Events]: https://nodejs.org/docs/latest-v24.x/api/process.html#signal-events
[Source Map]: https://tc39.es/ecma426/
[Stream compatibility]: https://nodejs.org/docs/latest-v24.x/api/stream.html#compatibility-with-older-nodejs-versions
[TTY]: https://nodejs.org/docs/latest-v24.x/api/tty.html#tty
[Writable]: https://nodejs.org/docs/latest-v24.x/api/stream.html#writable-streams
[`'exit'`]: https://nodejs.org/docs/latest-v24.x/api/process.html#event-exit
[`'message'`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#event-message
[`'uncaughtException'`]: https://nodejs.org/docs/latest-v24.x/api/process.html#event-uncaughtexception
[`--no-deprecation`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--no-deprecation
[`--permission-audit`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--permission-audit
[`--permission`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--permission
[`--unhandled-rejections`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--unhandled-rejectionsmode
[`Buffer`]: https://nodejs.org/docs/latest-v24.x/api/buffer.html
[`ChildProcess.disconnect()`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#subprocessdisconnect
[`ChildProcess.send()`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#subprocesssendmessage-sendhandle-options-callback
[`ChildProcess`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#class-childprocess
[`Error`]: https://nodejs.org/docs/latest-v24.x/api/errors.html#class-error
[`EventEmitter`]: https://nodejs.org/docs/latest-v24.x/api/events.html#class-eventemitter
[`NODE_OPTIONS`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#node_optionsoptions
[`Promise.race()`]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race
[`Worker`]: https://nodejs.org/docs/latest-v24.x/api/worker_threads.html#class-worker
[`Worker` constructor]: https://nodejs.org/docs/latest-v24.x/api/worker_threads.html#new-workerfilename-options
[`console.error()`]: https://nodejs.org/docs/latest-v24.x/api/console.html#consoleerrordata-args
[`console.log()`]: https://nodejs.org/docs/latest-v24.x/api/console.html#consolelogdata-args
[`domain`]: https://nodejs.org/docs/latest-v24.x/api/domain.html
[`module.getSourceMapsSupport()`]: https://nodejs.org/docs/latest-v24.x/api/module.html#modulegetsourcemapssupport
[`module.isBuiltin(id)`]: https://nodejs.org/docs/latest-v24.x/api/module.html#moduleisbuiltinmodulename
[`module.setSourceMapsSupport()`]: https://nodejs.org/docs/latest-v24.x/api/module.html#modulesetsourcemapssupportenabled-options
[`net.Server`]: https://nodejs.org/docs/latest-v24.x/api/net.html#class-netserver
[`net.Socket`]: https://nodejs.org/docs/latest-v24.x/api/net.html#class-netsocket
[`os.constants.dlopen`]: https://nodejs.org/docs/latest-v24.x/api/os.html#dlopen-constants
[`postMessageToThread()`]: https://nodejs.org/docs/latest-v24.x/api/worker_threads.html#worker_threadspostmessagetothreadthreadid-value-transferlist-timeout
[`process.argv`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processargv
[`process.config`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processconfig
[`process.execPath`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processexecpath
[`process.exit()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processexitcode
[`process.exitCode`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processexitcode_1
[`process.hrtime()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processhrtimetime
[`process.hrtime.bigint()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processhrtimebigint
[`process.kill()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processkillpid-signal
[`process.permission.has()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processpermissionhasscope-reference
[`process.setUncaughtExceptionCaptureCallback()`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processsetuncaughtexceptioncapturecallbackfn
[`promise.catch()`]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch
[`queueMicrotask()`]: https://nodejs.org/docs/latest-v24.x/api/globals.html#queuemicrotaskcallback
[`readable.read()`]: https://nodejs.org/docs/latest-v24.x/api/stream.html#readablereadsize
[`require()`]: https://nodejs.org/docs/latest-v24.x/api/globals.html#require
[`require.cache`]: https://nodejs.org/docs/latest-v24.x/api/modules.html#requirecache
[`require.main`]: https://nodejs.org/docs/latest-v24.x/api/modules.html#accessing-the-main-module
[`subprocess.kill()`]: https://nodejs.org/docs/latest-v24.x/api/child_process.html#subprocesskillsignal
[`v8.setFlagsFromString()`]: https://nodejs.org/docs/latest-v24.x/api/v8.html#v8setflagsfromstringflags
[built-in modules with mandatory `node:` prefix]: https://nodejs.org/docs/latest-v24.x/api/modules.html#built-in-modules-with-mandatory-node-prefix
[debugger]: https://nodejs.org/docs/latest-v24.x/api/debugger.html
[deprecation code]: https://nodejs.org/docs/latest-v24.x/api/deprecations.html
[loading ECMAScript modules using `require()`]: https://nodejs.org/docs/latest-v24.x/api/modules.html#loading-ecmascript-modules-using-require
[nodejs/node#21973]: https://github.com/nodejs/node/issues/21973
[note on process I/O]: https://nodejs.org/docs/latest-v24.x/api/process.html#a-note-on-process-io
[process.cpuUsage]: https://nodejs.org/docs/latest-v24.x/api/process.html#processcpuusagepreviousvalue
[process_emit_warning]: https://nodejs.org/docs/latest-v24.x/api/process.html#processemitwarningwarning-type-code-ctor
[process_warning]: https://nodejs.org/docs/latest-v24.x/api/process.html#event-warning
[program entry point]: https://nodejs.org/api/cli.html#program-entry-point
[report documentation]: https://nodejs.org/docs/latest-v24.x/api/report.html
[terminal raw mode]: https://nodejs.org/docs/latest-v24.x/api/tty.html#readstreamsetrawmodemode
[uv_get_available_memory]: https://docs.libuv.org/en/v1.x/misc.html#c.uv_get_available_memory
[uv_get_constrained_memory]: https://docs.libuv.org/en/v1.x/misc.html#c.uv_get_constrained_memory
[uv_rusage_t]: https://docs.libuv.org/en/v1.x/misc.html#c.uv_rusage_t
[wikipedia_major_fault]: https://en.wikipedia.org/wiki/Page_fault#Major
[wikipedia_minor_fault]: https://en.wikipedia.org/wiki/Page_fault#Minor

## 版本变更记录

- [v12.0.0、v10.17.0](https://github.com/nodejs/node/pull/26599)　加入了 `origin` 实参。
- [v7.0.0](https://github.com/nodejs/node/pull/8217)　不处理 `Promise` 拒绝则贬值。
- [v6.6.0](https://github.com/nodejs/node/pull/8223)　未处理的 `Promise` 拒绝将发出进程警告。
- [v24.0.0](https://github.com/nodejs/node/pull/57765)　将此特性的稳定性指数从实验性改为稳定性。
- [v14.0.0](https://github.com/nodejs/node/pull/30165)　该天体不再意外暴露原生 C++绑定物。
- [v19.0.0](https://github.com/nodejs/node/pull/43627)　`process.config` 对象现在被冻结。
- [v16.0.0](https://github.com/nodejs/node/pull/36902)　正在修改进程。配置已被贬值。
- [v24.0.0](https://github.com/nodejs/node/pull/57765)　将此特性的稳定性指数从实验性改为稳定性。
- [v22.0.0、v20.13.0](https://github.com/nodejs/node/pull/52039)　与 `uv_get_constrained_memory` 对齐返回值。
- [v9.0.0](https://github.com/nodejs/node/pull/12794)　增加了对 `flags` 实参的支持。
- [v11.14.0](https://github.com/nodejs/node/pull/26544)　工人线程现在默认使用母线程的 `process.env` 的复制，通过 `Worker` 构造函数的 `env` 选项可配置。
- [v10.0.0](https://github.com/nodejs/node/pull/18990)　变量值的隐性转换为字符串值被贬值。
- [v20.0.0](https://github.com/nodejs/node/pull/43716)　只接受类型数字的代码，或者如果类型字符串代表整数的话。
- [v20.0.0](https://github.com/nodejs/node/pull/43716)　只接受类型数字的代码，或者如果类型字符串代表整数的话。
- [v24.12.0](https://github.com/nodejs/node/pull/60600)　类型剥离现在稳定。
- [v24.23.0](https://github.com/nodejs/node/pull/66482)　返回一个删除注册的函数。
- [v24.23.0](https://github.com/nodejs/node/pull/66436)　标为释种者。
- [v24.23.0](https://github.com/nodejs/node/pull/66482)　返回一个删除注册的函数。
- [v24.23.0](https://github.com/nodejs/node/pull/66436)　标为释种者。
- [v24.23.0](https://github.com/nodejs/node/pull/66436)　标为释种者。
- [v24.0.0](https://github.com/nodejs/node/pull/57765)　将此特性的稳定性指数从实验性改为稳定性。
- [v24.10.0](https://github.com/nodejs/node/pull/59925)　这 API 已经不是实验性了。
- [v13.9.0、v12.17.0](https://github.com/nodejs/node/pull/31550)　添加到返回对象的 `arrayBuffers`。
- [v7.2.0](https://github.com/nodejs/node/pull/9587)　添加到返回对象的 `external`。
- [v22.7.0、v20.18.0](https://github.com/nodejs/node/pull/51280)　将稳定性改为遗产。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v1.8.1](https://github.com/nodejs/node/pull/1077)　现在支持在 `callback` 之后添加实参。
- [v24.23.0](https://github.com/nodejs/node/pull/66213)　这 API 已经不是实验性了。
- [v4.2.0](https://github.com/nodejs/node/pull/3212)　现时支持 `lts` 属性。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v15.0.0、v14.17.0](https://github.com/nodejs/node/pull/35654)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v13.12.0、v12.17.0](https://github.com/nodejs/node/pull/32242)　这 API 已经不是实验性了。
- [v14.0.0、v12.19.0](https://github.com/nodejs/node/pull/32499)　呼叫 `process.umask()`，没有实参，则贬值。
- [v24.23.0](https://github.com/nodejs/node/pull/66213)　这 API 已经不是实验性了。
- [v9.0.0](https://github.com/nodejs/node/pull/15785)　`v8` 属性现在包括一个 Node.js 特定的后缀。
- [v4.2.0](https://github.com/nodejs/node/pull/3102)　现时支持 `icu` 属性。
