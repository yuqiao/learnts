# Node.js 24.x · 按行读取

Node.js contributors · [许可](../../original/node/LICENSE) · [英文原文](../../original/node/readline.md) · [译文目录](../README.md)

> 稳定性等级 2（稳定）

`node:readline` 模块提供了接口用于一次读取 [Readable][] 流(如 [`process.stdin`][])一行的数据。

使用基于 Promise 的 API 时按以下方式导入。

```mjs
import * as readline from 'node:readline/promises';
```

```cjs
const readline = require('node:readline/promises');
```

使用回调和同步 API 时按以下方式导入。

```mjs
import * as readline from 'node:readline';
```

```cjs
const readline = require('node:readline');
```

以下简单的例子说明了 `node:readline` 模块的基本用途。

```mjs
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

const answer = await rl.question('What do you think of Node.js? ');

console.log(`Thank you for your valuable feedback: ${answer}`);

rl.close();
```

```cjs
const readline = require('node:readline');
const { stdin: input, stdout: output } = require('node:process');

const rl = readline.createInterface({ input, output });

rl.question('What do you think of Node.js? ', (answer) => {
  // TODO: Log the answer in a database
  console.log(`Thank you for your valuable feedback: ${answer}`);

  rl.close();
});
```

> 代码注释译文　TODO：将答案记录在数据库中

一旦引用了这个代码，Node.js 应用程序将不会终止，直到 `readline.Interface` 关闭，因为接口等待 `input` 流上的数据收到。

<a id='readline_class_interface'> </a>

## 类：`InterfaceConstructor`

* 扩展：{EventEmitter}

`InterfaceConstructor` 类的实例使用 `readlinePromises.createInterface()` 或 `readline.createInterface()` 方法来构建。  每个实例都与单 `input` [Readable][] 流和单 `output` [Writable][] 流相关。  `output` 流用于打印用户输入的提示，这些提示到达了 `input` 流，并从中读取。

### 事件：`'close'`

`'close'` 事件在以下情况之一时会释放：

* `rl.close()` 方法号被调用，`InterfaceConstructor` 号案例已经放弃了对 `input` 和 `output` 流的控制;。
* `input` 流收到其 `'end'` 事件;
* 电话 `input` 流源已接收 <kbd> 编译 </kbd> + <kbd> D </kbd> 以示终止发送( EOT );
* `input` 流接收 <kbd> Ctrl </kbd> + <kbd> C </kbd> 信号 `SIGINT`，`InterfaceConstructor` 实例上没有 `'SIGINT'` 事件听器注册。

收听器函数被调用，没有通过任何实参。

`'close'` 事件一出，`InterfaceConstructor` 实例就结束。

### 事件：`'error'`

`'error'` 事件在 `node:readline` `Interface` 相关的 `input` 流发生错误时会释放。

收听器函数的调用方式是用一个 `Error` 对象作为单实参的传动。

### 事件：`'line'`

`'line'` 事件在 `input` 流收到端端输入(`\n`，`\r`，或 `\r\n`)时都会被释放。  这通常发生在用户按 <kbd> 输入 </kbd> 或 <kbd> 返回 </kbd> 时。

`'line'` 事件也会被释放，如果从一个流读取了新数据，而该流结束时没有最终的线尾标记。

收听器函数的调用为包含接收输入单行的字符串。

```js
rl.on('line', (input) => {
  console.log(`Received: ${input}`);
});
```

### 事件：`'history'`

数组历史发生变化时，`'history'` 事件会被释放出来。

收听者函数的调用为包含历史数组的数组。 它将反映所有变化，增加线条和由于 `historySize` 和 `removeHistoryDuplicates` 而移除的线条。

首要目的是让听众坚持历史。听众也可以改变历史对象。  这可能有助于防止某些行被添加到历史中，比如代码。

```js
rl.on('history', (history) => {
  console.log(`Received: ${history}`);
});
```

### 事件：`'pause'`

`'pause'` 事件在以下情况之一时会释放：

* `input` 流暂停。
* `input` 流不暂停，并接收 `'SIGCONT'` 事件。 (见事件 [`'SIGTSTP'`][] 和 [`'SIGCONT'`][]。

收听器函数被调用，没有通过任何实参。

```js
rl.on('pause', () => {
  console.log('Readline paused.');
});
```

### 事件：`'resume'`

`input` 流恢复时，`'resume'` 事件会被释放出来。

收听器函数被调用，没有通过任何实参。

```js
rl.on('resume', () => {
  console.log('Readline resumed.');
});
```

### 事件：`'SIGCONT'`

`'SIGCONT'` 事件是在一个 Node.js 进程之前使用 <kbd> Ctrl </kbd> + <kbd> Z </kbd>(即。  `SIGTSTP` )然后用 fg(1p) 带回前台。

如果 `input` 流在 `SIGTSTP` 请求前被暂停，此事件将不会被释放。

收听器函数被引用时没有通过任何实参。

```js
rl.on('SIGCONT', () => {
  // `prompt` will automatically resume the stream
  rl.prompt();
});
```

`'SIGCONT'` 事件在 Windows 上支持_not_。

### 事件：`'SIGINT'`

`input` 流每次收到 <kbd> Ctrl+C </kbd> 输入，通常称为 `SIGINT`，则会释放 `'SIGINT'` 事件。  如果 `input` 流收到 `SIGINT` 时没有注册 `'SIGINT'` 事件听众，则 `'pause'` 事件将被释放。

收听器函数被引用时没有通过任何实参。

```js
rl.on('SIGINT', () => {
  rl.question('Are you sure you want to exit? ', (answer) => {
    if (answer.match(/^y(es)?$/i)) rl.pause();
  });
});
```

### 事件：`'SIGTSTP'`

`'SIGTSTP'` 事件在 `input` 流收到 <kbd> Ctrl </kbd> + <kbd> Z </kbd> 输入时被排放，一般称为 `SIGTSTP`.  如果在 `input` 流收到 `SIGTSTP` 时没有注册 `'SIGTSTP'` 事件听众，则 Node.js 进程会被发送到背景。

当程序恢复使用 fg( 1p) 时，`'pause'` 和 `'SIGCONT'` 事件会被释放。这些可以用来恢复 `input` 流。

如果 `input` 在进程发送到背景之前被暂停，`'pause'` 和 `'SIGCONT'` 事件将不会被释放。

收听器函数被引用时没有通过任何实参。

```js
rl.on('SIGTSTP', () => {
  // This will override SIGTSTP and prevent the program from going to the
  // background.
  console.log('Caught SIGTSTP.');
});
```

> 代码注释译文　这将覆盖 SIGTSTP 并阻止程序前往

`'SIGTSTP'` 事件在 Windows 上支持_not_。

### `rl.close()`

`rl.close()` 方法关闭了 `InterfaceConstructor` 实例，放弃了对 `input` 和 `output` 流的控制。  当呼叫时，`'close'` 事件将被发射。

呼叫 `rl.close()` 并不能立即阻止其他事件(包括 `'line'` ) 被 `InterfaceConstructor` 实例释放。

### `rl[Symbol.dispose]()`

换成 `rl.close()`

### `rl.pause()`

`rl.pause()` 方法暂停 `input` 流，必要时可以稍后恢复。

调用 `rl.pause()` 并不能立即暂停其他事件( 包括 `'line'` ) 被 `InterfaceConstructor` 实例释放。

### `rl.prompt([preserveCursor])`

* `preserveCursor` {boolean} 如果 `true`，则防止光标位置重置为 `0`。

`rl.prompt()` 方法将 `InterfaceConstructor` 实例写入 `output` 中配置的 `prompt` 为新行，以便给用户提供提供输入的新位置。

当调用时，`rl.prompt()` 会恢复 `input` 流，如果已经暂停。

如果 `InterfaceConstructor` 创建时将 `output` 设定为 `null` 或 `undefined`，则提示不写入。

### `rl.resume()`

`rl.resume()` 方法如果已经暂停，则恢复 `input` 流。

### `rl.setPrompt(prompt)`

* `prompt` {string}

`rl.setPrompt()` 方法设置了在每一次 `rl.prompt()` 调用时会写给 `output` 的提示。

### `rl.getPrompt()`

* 返回：{string} 当前提示字符串

`rl.getPrompt()` 方法返回 `rl.prompt()` 使用的当前提示。

### `rl.write(data[, key])`

* `data` {string}
* `key` {Object}
* `ctrl` {boolean} `true` 表示 <kbd> Ctrl </kbd> 键。
* `meta` {boolean} `true` 表示 <kbd> Meta </kbd> 键。
* `shift` {boolean} `true` 表示 <kbd> Shift </kbd> 键。
* `name` {string} 键的名称。

`rl.write()` 方法将写 `data` 或 `key` 识别的密钥序列写到 `output`.  `output` 是 [TTY][] 文本终端时，`key` 实参才会被支持。 关键组合列表参见 [TTY keybindings][]。

如果指定 `key`，则忽略 `data`。

当调用时，`rl.write()` 会恢复 `input` 流，如果已经暂停。

如果 `InterfaceConstructor` 是用 `output` 设定为 `null` 或 `undefined` 创建，则 `data` 和 `key` 不写入。

```js
rl.write('Delete this!');
// Simulate Ctrl+U to delete the line written previously
rl.write(null, { ctrl: true, name: 'u' });
```

> 代码注释译文　模拟 Ctrl+U 以删除先前写的行

`rl.write()` 方法将数据写入 `readline` `Interface` 的 `input`_仿佛由用户提供_。

### `rl[Symbol.asyncIterator]()`

* 回返：{AsyncIterator}

创建一个 `AsyncIterator` 对象，将输入流中的每一行都作为字符串进行重排。这个方法允许通过 `for await...of` 环同步重排 `InterfaceConstructor` 对象。

输入流中的错误不转发。

如果循环用 `break`，`throw`，或 `return` 终止，则 [`rl.close()`][] 将被调用。 换句话说，在 `InterfaceConstructor` 上游时总是会完全消耗输入流。

性能与传统的 `'line'` 事件 API 不相上下。 使用 `'line'` 代替来进行对性能敏感的应用。

```js
async function processLineByLine() {
  const rl = readline.createInterface({
    // ...
  });

  for await (const line of rl) {
    // Each line in the readline input will be successively available here as
    // `line`.
  }
}
```

> 代码注释译文　读行输入中的每行将在此相继提供，作为

`readline.createInterface()` 一旦被引用，将开始消耗输入流。  接口创建和同步迭代之间有同步操作，可能导致行缺失。

### `rl.line`

* 类型：{string}

当前输入数据正在由节点处理。

在从 TTY 流中收集输入时，它可以用来获取在 `line` 事件发布之前已经处理过的当前值。`line` 事件一经发射，此属性将成为空的字符串。

注意如果 `rl.cursor` 不受控制，在运行时实例中修改值可能会产生意想不到的后果。

** 如果输入时不使用 TTY 流，则使用 [`'line'`][] 事件。**

可能使用的一个案例如下：

```js
const values = ['lorem ipsum', 'dolor sit amet'];
const rl = readline.createInterface(process.stdin);
const showResults = debounce(() => {
  console.log(
    '\n',
    values.filter((val) => val.startsWith(rl.line)).join(' '),
  );
}, 300);
process.stdin.on('keypress', (c, k) => {
  showResults();
});
```

### `rl.cursor`

* 类型：{number|undefined}

光标相对于 `rl.line` 的位置。

这将在读取 TTY 流的输入时跟踪当前光标在输入字符串中降落的地方。光标的位置决定了输入字符串中将随着输入处理而修改的部分，以及将提供终端护栏的柱子。

### `rl.getCursorPos()`

* 回返：{Object}
* `rows` {number} 提示的行，光标目前降落在
* `cols` {number} 屏幕列，光标当前降落在

返回光标相对于输入提示 + 字符串的实际位置。长输入(raping)字符串，以及多行提示都包含在计算中。

## Promise API

### 类：`readlinePromises.Interface`

* 扩展：{readline.InterfaceConstructor}

`readlinePromises.Interface` 类的例是使用 `readlinePromises.createInterface()` 方法构造的。  每个实例都与单 `input` [Readable][] 流和单 `output` [Writable][] 流相关。  `output` 流用于打印用户输入的提示，这些提示到达并读自 `input` 流。

#### `rl.question(query[, options])`

* `query` {string} 向 `output` 写入的语句或查询，准备到提示。
* `options` {Object}
* `signal` {AbortSignal} 可选允许使用 `AbortSignal` 取消 `question()`。
* 返回：{Promise} A Promise，是用户响应 `query` 输入而实现的。

`rl.question()` 方法通过写给 `output` 来显示 `query`，等待用户输入在 `input` 上提供，然后引用 `callback` 函数通过提供的输入作为第一个实参。

当调用时，`rl.question()` 会恢复 `input` 流，如果已经暂停。

如果 `readlinePromises.Interface` 创建时将 `output` 设定为 `null` 或 `undefined`，`query` 则不写入。

如果问题在 `rl.close()` 之后被调用，则返回一个被拒绝的 Promise。

示例使用：

```mjs
const answer = await rl.question('What is your favorite food? ');
console.log(`Oh, so your favorite food is ${answer}`);
```

使用 `AbortSignal` 取消一个问题。

```mjs
const signal = AbortSignal.timeout(10_000);

signal.addEventListener('abort', () => {
  console.log('The food question timed out');
}, { once: true });

const answer = await rl.question('What is your favorite food? ', { signal });
console.log(`Oh, so your favorite food is ${answer}`);
```

### 类：`readlinePromises.Readline`

#### `new readlinePromises.Readline(stream[, options])`

* `stream` {stream.Writable} A [TTY][] 流传。
* `options` {Object}
* `autoCommit` {boolean} 如果 `true`，则无需拨打 `rl.commit()`。

#### `rl.clearLine(dir)`

* `dir` {integer}
* `-1`：从光标左侧
* `1`：从光标右侧
* `0`：全线
* 返回：此项

`rl.clearLine()` 方法在待决动作的内部列表中增加了一个动作，该动作清除了 `dir` 所指明的特定方向中关联的 `stream` 的当前行。 呼叫 `rl.commit()` 以查看这个方法的效果，除非 `autoCommit: true` 被传递到构造函数。

#### `rl.clearScreenDown()`

* 返回：此项

`rl.clearScreenDown()` 方法在待决动作的内部列表中添加了从光标当前位置下移的关联流清除的动作。 呼叫 `rl.commit()` 以查看这个方法的效果，除非 `autoCommit: true` 被传递到构造函数。

#### `rl.commit()`

* 回返：{Promise}

`rl.commit()` 方法将所有待决行动发送至关联的 `stream`，并清除了待决行动的内部清单。

#### `rl.cursorTo(x[, y])`

* `x` {integer}
* `y` {integer}
* 返回：此项

`rl.cursorTo()` 方法在待决动作的内部列表中添加了将光标移动到关联的 `stream` 中指定位置的动作。 呼叫 `rl.commit()` 以查看这个方法的效果，除非 `autoCommit: true` 被传递到构造函数。

#### `rl.moveCursor(dx, dy)`

* `dx` {integer}
* `dy` {integer}
* 返回：此项

`rl.moveCursor()` 方法在待决动作的内部列表中添加了将光标_相对_移动到相关 `stream` 中当前位置的动作。 呼叫 `rl.commit()` 以查看这个方法的效果，除非 `autoCommit: true` 被传递到构造函数。

#### `rl.rollback()`

* 返回：此项

`rl.rollback` 方法清除了内部待决动作列表，但没有发送给关联的 `stream`。

### `readlinePromises.createInterface(options)`

* `options` {Object}
* `input` {stream.Readable} 电话 [Readable][] 流来听。此选项为_ required_。
* `output` {stream.Writable} 将读行数据写入的 [Writable][] 流。
* `completer` {Function} 用于 Tab 自动补全的可选函数。
* `terminal` {boolean} `true` 如果 `input` 和 `output` 流应该像 TTY 一样对待，并有 ANSI/VT100 逃生代码写给它。 ** 过失：**在即时反应时检查 `isTTY` 在 `output` 流上。
* `history` {string\[]} 历史线的初步列表。  此选项只有在 `terminal` 被用户设定为 `true` 或者内部 `output` 检查时才有意义，否则历史缓存机制根本没有初始化。 ** Default：** `[]`。
* `historySize` {number} 保留的历史线最多。  要禁用历史设置此值为 `0`。只有当 `terminal` 被用户设定为 `true` 或内部 `output` 检查时，此选项才有意义，否则历史缓存机制根本不初始化。** Default：** `30`。
* `removeHistoryDuplicates` {boolean} 如果 `true`，当添加到历史列表中的新输入行重复一个旧的，则此从列表中删除旧的行。 ** Default：** `false`。
* `prompt` {string} 提示字符串使用。** 默认：** `'> '`。
* `crlfDelay` {number} 如果 `\r` 和 `\n` 之间的延迟超过 `crlfDelay` 毫秒，则 `\r` 和 `\n` 都将分别作为独立的端输入处理。`crlfDelay` 将被胁迫给不少于 `100` 的数字。可以设定为 `Infinity`，在这种情况下，`\r` 之后的 `\n` 将永远被认为是一条单新线(对于 [reading files][] 来说，这与 `\r\n` 线的划分器可能是合理的)。 ** Default：** `100`。
* `escapeCodeTimeout` {number} 持续时间 `readlinePromises` 将等待字符(当读取一个以毫秒秒为单位的模糊密钥序列时，既可以使用迄今为止读取的输入组成完整的密钥序列，也可以需要额外的输入来完成更长的密钥序列)。 ** Default：** `500`。
* `tabSize` {integer} 标签的空格数等于( 最少 1 个) ** 默认：** `8`。
* `signal` {AbortSignal} 允许使用 AntractingSignal 关闭接口。
* 回返：{readlinePromises.Interface}

`readlinePromises.createInterface()` 方法创建了一个新的 `readlinePromises.Interface` 实例。

```mjs
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
const rl = createInterface({
  input: stdin,
  output: stdout,
});
```

```cjs
const { createInterface } = require('node:readline/promises');
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});
```

`readlinePromises.Interface` 实例一旦创建，最常见的案例是聆听 `'line'` 事件：

```js
rl.on('line', (line) => {
  console.log(`Received: ${line}`);
});
```

如果 `terminal` 是 `true`，那么 `output` 流如果定义了 `output.columns` 属性，如果列发生改变或变换时会发出 `output` 上的 `'resize'` 事件，则会获得最佳的兼容性( [`process.stdout`][] 当是 TTY 时自动这样做)。

#### `completer` 函数的使用

`completer` 函数将用户输入的当前行作为实参，返回一个带有 2 个条目的 `Array`：

* 具有匹配条目的 `Array` 完成。
* 用于匹配的子字符串。

例如：`[[substr1, substr2, ...], originalsubstring]`。

```js
function completer(line) {
  const completions = '.help .error .exit .quit .q'.split(' ');
  const hits = completions.filter((c) => c.startsWith(line));
  // Show all completions if none found
  return [hits.length ? hits : completions, line];
}
```

> 代码注释译文　如果没有找到，则显示全部完成

`completer` 函数也可以返回一个 {Promise}，或者成为同步：

```js
async function completer(linePartial) {
  await someAsyncWork();
  return [['123'], linePartial];
}
```

## 回调 API

### 类：`readline.Interface`

* 扩展：{readline.InterfaceConstructor}

`readline.Interface` 类的例是使用 `readline.createInterface()` 方法构造的。  每个实例都与单 `input` [Readable][] 流和单 `output` [Writable][] 流相关。  `output` 流用于打印用户输入的提示，这些提示到达并读自 `input` 流。

#### `rl.question(query[, options], callback)`

* `query` {string} 向 `output` 写入的语句或查询，准备到提示。
* `options` {Object}
* `signal` {AbortSignal} 可选允许使用 `AbortController` 取消 `question()`。
* `callback` {Function} A 回调函数函数，是用户针对 `query` 输入而引用的。

`rl.question()` 方法通过写给 `output` 来显示 `query`，等待用户输入在 `input` 上提供，然后引用 `callback` 函数通过提供的输入作为第一个实参。

当调用时，`rl.question()` 会恢复 `input` 流，如果已经暂停。

如果 `readline.Interface` 创建时将 `output` 设定为 `null` 或 `undefined`，`query` 则不写入。

`callback` 函数传递到 `rl.question()` 上，并不遵循接受 `Error` 对象或 `null` 作为第一个实参的典型模式。  `callback` 与所提供的答案一起被调用为唯一的实参。

`rl.close()` 之后拨打 `rl.question()` 时，将会出现错误。

示例使用：

```js
rl.question('What is your favorite food? ', (answer) => {
  console.log(`Oh, so your favorite food is ${answer}`);
});
```

使用 `AbortController` 取消一个问题。

```js
const ac = new AbortController();
const signal = ac.signal;

rl.question('What is your favorite food? ', { signal }, (answer) => {
  console.log(`Oh, so your favorite food is ${answer}`);
});

signal.addEventListener('abort', () => {
  console.log('The food question timed out');
}, { once: true });

setTimeout(() => ac.abort(), 10000);
```

### `readline.clearLine(stream, dir[, callback])`

* `stream` {stream.Writable}
* `dir` {number}
* `-1`：从光标左侧
* `1`：从光标右侧
* `0`：全线
* `callback` {Function} 在操作完成后即被启动。
* 返回：{boolean} `false` 如果 `stream` 想要调用代码等待 `'drain'` 事件被释放后再继续写入额外数据; 否则 `true`。

`readline.clearLine()` 方法清除给定的 [TTY][] 流的当前线条，以 `dir` 确定的一个指定方向。

### `readline.clearScreenDown(stream[, callback])`

* `stream` {stream.Writable}
* `callback` {Function} 在操作完成后即被启动。
* 返回：{boolean} `false` 如果 `stream` 想要调用代码等待 `'drain'` 事件被释放后再继续写入额外数据; 否则 `true`。

`readline.clearScreenDown()` 方法从光标当前位置向下清除给定的 [TTY][] 流。

### `readline.createInterface(options)`

* `options` {Object}
* `input` {stream.Readable} 电话 [Readable][] 流来听。此选项为_ required_。
* `output` {stream.Writable} 将读行数据写入的 [Writable][] 流。
* `completer` {Function} 用于 Tab 自动补全的可选函数。
* `terminal` {boolean} `true` 如果 `input` 和 `output` 流应该像 TTY 一样对待，并有 ANSI/VT100 逃生代码写给它。 ** 过失：**在即时反应时检查 `isTTY` 在 `output` 流上。
* `history` {string\[]} 历史线的初步列表。  此选项只有在 `terminal` 被用户设定为 `true` 或者内部 `output` 检查时才有意义，否则历史缓存机制根本没有初始化。 ** Default：** `[]`。
* `historySize` {number} 保留的历史线最多。  要禁用历史设置此值为 `0`。只有当 `terminal` 被用户设定为 `true` 或内部 `output` 检查时，此选项才有意义，否则历史缓存机制根本不初始化。** Default：** `30`。
* `removeHistoryDuplicates` {boolean} 如果 `true`，当添加到历史列表中的新输入行重复一个旧的，则此从列表中删除旧的行。 ** Default：** `false`。
* `prompt` {string} 提示字符串使用。** 默认：** `'> '`。
* `crlfDelay` {number} 如果 `\r` 和 `\n` 之间的延迟超过 `crlfDelay` 毫秒，则 `\r` 和 `\n` 都将分别作为独立的端输入处理。`crlfDelay` 将被胁迫给不少于 `100` 的数字。可以设定为 `Infinity`，在这种情况下，`\r` 之后的 `\n` 将永远被认为是一条单新线(对于 [reading files][] 来说，这与 `\r\n` 线的划分器可能是合理的)。 ** Default：** `100`。
* `escapeCodeTimeout` {number} 持续时间 `readline` 将等待字符(当读取一个以毫秒秒为单位的模糊密钥序列时，既可以使用迄今为止读取的输入组成完整的密钥序列，也可以需要额外的输入来完成更长的密钥序列)。 ** Default：** `500`。
* `tabSize` {integer} 标签的空格数等于( 最少 1 个) ** 默认：** `8`。
* `signal` {AbortSignal} 允许使用 AntractingSignal 关闭接口。 中止信号将在接口上内部调用 `close`。
* 回返：{readline.Interface}

`readline.createInterface()` 方法创建了一个新的 `readline.Interface` 实例。

```mjs
import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';
const rl = createInterface({
  input: stdin,
  output: stdout,
});
```

```cjs
const { createInterface } = require('node:readline');
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});
```

`readline.Interface` 实例一旦创建，最常见的案例是聆听 `'line'` 事件：

```js
rl.on('line', (line) => {
  console.log(`Received: ${line}`);
});
```

如果 `terminal` 是 `true`，那么 `output` 流如果定义了 `output.columns` 属性，如果列发生改变或变换时会发出 `output` 上的 `'resize'` 事件，则会获得最佳的兼容性( [`process.stdout`][] 当是 TTY 时自动这样做)。

当使用 `stdin` 作为输入创建一个 `readline.Interface` 时，程序不会在其收到 [EOF character][] 之前终止。  要不等待用户输入就退出，请拨打 `process.stdin.unref()`。

#### `completer` 函数的使用

`completer` 函数将用户输入的当前行作为实参，返回一个带有 2 个条目的 `Array`：

* 具有匹配条目的 `Array` 完成。
* 用于匹配的子字符串。

例如：`[[substr1, substr2, ...], originalsubstring]`。

```js
function completer(line) {
  const completions = '.help .error .exit .quit .q'.split(' ');
  const hits = completions.filter((c) => c.startsWith(line));
  // Show all completions if none found
  return [hits.length ? hits : completions, line];
}
```

> 代码注释译文　如果没有找到，则显示全部完成

`completer` 函数如果接受两个实参，则可以同步称：

```js
function completer(linePartial, callback) {
  callback(null, [['123'], linePartial]);
}
```

### `readline.cursorTo(stream, x[, y][, callback])`

* `stream` {stream.Writable}
* `x` {number}
* `y` {number}
* `callback` {Function} 在操作完成后即被启动。
* 返回：{boolean} `false` 如果 `stream` 想要调用代码等待 `'drain'` 事件被释放后再继续写入额外数据; 否则 `true`。

`readline.cursorTo()` 方法将光标移动到给定的 [TTY][] `stream` 中指定的位置。

### `readline.moveCursor(stream, dx, dy[, callback])`

* `stream` {stream.Writable}
* `dx` {number}
* `dy` {number}
* `callback` {Function} 在操作完成后即被启动。
* 返回：{boolean} `false` 如果 `stream` 想要调用代码等待 `'drain'` 事件被释放后再继续写入额外数据; 否则 `true`。

`readline.moveCursor()` 方法将光标_相对_移动到给定的 [TTY][] `stream` 中它当前的位置。

## `readline.emitKeypressEvents(stream[, interface])`

* `stream` {stream.Readable}
* `interface` {readline.InterfaceConstructor}

`readline.emitKeypressEvents()` 方法使得给定的 [Readable][] 流开始排放对应收到输入的 `'keypress'` 事件。

可选的，`interface` 指定了一个 `readline.Interface` 的例子，在检测到复制版输入时，自动补全是被禁用的。

如果 `stream` 是 [TTY][]，那么它必须是原始模式。

如果 `input` 是终端，则在其 `input` 上的任何读行实例都会自动调用此选项。关闭 `readline` 实例并不能阻止 `input` 排放 `'keypress'` 事件。

```js
readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY)
  process.stdin.setRawMode(true);
```

## 示例：小 CLI 单倍径

以下例子说明 `readline.Interface` 类用于执行小命令行接口：

```mjs
import { createInterface } from 'node:readline';
import { exit, stdin, stdout } from 'node:process';
const rl = createInterface({
  input: stdin,
  output: stdout,
  prompt: 'OHAI> ',
});

rl.prompt();

rl.on('line', (line) => {
  switch (line.trim()) {
    case 'hello':
      console.log('world!');
      break;
    default:
      console.log(`Say what? I might have heard '${line.trim()}'`);
      break;
  }
  rl.prompt();
}).on('close', () => {
  console.log('Have a great day!');
  exit(0);
});
```

```cjs
const { createInterface } = require('node:readline');
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'OHAI> ',
});

rl.prompt();

rl.on('line', (line) => {
  switch (line.trim()) {
    case 'hello':
      console.log('world!');
      break;
    default:
      console.log(`Say what? I might have heard '${line.trim()}'`);
      break;
  }
  rl.prompt();
}).on('close', () => {
  console.log('Have a great day!');
  process.exit(0);
});
```

## 示例：逐行读取文件流

`readline` 常用的大小写是一次消耗一个输入文件一行。 使用 [`fs.ReadStream`][] API 以及 `for await...of` 循环最简单的方法是：

```mjs
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

async function processLineByLine() {
  const fileStream = createReadStream('input.txt');

  const rl = createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.

  for await (const line of rl) {
    // Each line in input.txt will be successively available here as `line`.
    console.log(`Line from file: ${line}`);
  }
}

processLineByLine();
```

> 代码注释译文　注意：我们使用 crlfDelay 选项来识别 CR LF 的所有实例 ｜ 输入.txt 中的每行将相继作为 `line` 提供在这里。

```cjs
const { createReadStream } = require('node:fs');
const { createInterface } = require('node:readline');

async function processLineByLine() {
  const fileStream = createReadStream('input.txt');

  const rl = createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.

  for await (const line of rl) {
    // Each line in input.txt will be successively available here as `line`.
    console.log(`Line from file: ${line}`);
  }
}

processLineByLine();
```

> 代码注释译文　注意：我们使用 crlfDelay 选项来识别 CR LF 的所有实例 ｜ 输入.txt 中的每行将相继作为 `line` 提供在这里。

另一种办法是，人们可以使用 [`'line'`][] 事件：

```mjs
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const rl = createInterface({
  input: createReadStream('sample.txt'),
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  console.log(`Line from file: ${line}`);
});
```

```cjs
const { createReadStream } = require('node:fs');
const { createInterface } = require('node:readline');

const rl = createInterface({
  input: createReadStream('sample.txt'),
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  console.log(`Line from file: ${line}`);
});
```

目前，`for await...of` 环路可以稍微慢一些。  如果 `async`/`await` 流和速度都至关重要，可以采用混合方法：

```mjs
import { once } from 'node:events';
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

(async function processLineByLine() {
  try {
    const rl = createInterface({
      input: createReadStream('big-file.txt'),
      crlfDelay: Infinity,
    });

    rl.on('line', (line) => {
      // Process the line.
    });

    await once(rl, 'close');

    console.log('File processed.');
  } catch (err) {
    console.error(err);
  }
})();
```

> 代码注释译文　处理线条。

```cjs
const { once } = require('node:events');
const { createReadStream } = require('node:fs');
const { createInterface } = require('node:readline');

(async function processLineByLine() {
  try {
    const rl = createInterface({
      input: createReadStream('big-file.txt'),
      crlfDelay: Infinity,
    });

    rl.on('line', (line) => {
      // Process the line.
    });

    await once(rl, 'close');

    console.log('File processed.');
  } catch (err) {
    console.error(err);
  }
})();
```

> 代码注释译文　处理线条。

## TTY 密钥绑定

<table>
  <tr>
<th> 键绑 </th> <th> 描述 </th> <th> 注解 </th>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> Shift </kbd> + <kbd> 后空格 </kbd> </td> <td> 删除左侧的 </td> <td> 线在 Linux，Mac 和 Windows </td> 上行不通
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> Shift </kbd> + <kbd> 删除 </kbd> </td> <td> 删去右行 </td> <td> 不适用于 Mac </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> C </kbd> </td> <td> 释放 <code> SIGINT </code> 或关闭读行实例 </td> <td> </td>。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> H </kbd> </td> <td> 删去左侧的 </td> <td> </td>。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> D </kbd> </td> <td> 右删除或关闭读行实例，以防当前行为空 / EOF </td> <td> 无法在 Windows </td> 上工作
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> U </kbd> </td> <td> 从目前位置删除到线路起始 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> K </kbd> </td> <td> 从目前位置删除到 </td> <td> </td> 行的末尾。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> Y </kbd> </td> <td> Yank(回忆) 先前删除的文本 </td> <td> 仅与 <kbd> Ctrl </kbd> + <kbd> U </kbd> 或 <kbd> Ctrl </kbd> + <kbd> K </kbd> </td> 删除的文本配合工作。
  </tr>
  <tr>
<td> <kbd> Meta </kbd> + <kbd> Y </kbd> </td> <td> 之前删除的文本中的循环 </td> <td> 只有在最后一个键盘键为 <kbd> Ctrl </kbd> + <kbd> Y </kbd> 或 <kbd> Meta </kbd> + <kbd> Y </kbd> </td> 时才可用。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> A </kbd> </td> <td> 前往 </td> <td> </td> 线首发。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> E </kbd> </td> <td> 进入 </td> <td> </td> 线的终点。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> B </kbd> </td> <td> 后一个字符 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> F </kbd> </td> <td> 前进 1 个字符 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> 编译 </kbd> + <kbd> L </kbd> </td> <td> 清除屏幕 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> N </kbd> </td> <td> 下个历史项目 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> P </kbd> </td> <td> 上个历史项目 </td> <td> </td>
  </tr>
  <tr>
<td> <kbd> 编译 </kbd> + <kbd> - </kbd> </td> <td> 撤消上一个更改 </td> <td> 任何键 <code> 0x1F </code> 将做这个动作。在许多终端，例如 <code> xterm </code>，此功能与 <kbd> Ctrl </kbd> + <kbd> - </kbd> 绑定。 </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> 6 </kbd> </td> <td> 重排前一个更改 </td> <td> 许多终端没有默认重排键盘键盘。  我们选择密钥代码 <code> 0x1E </code> 用于执行重做。在 <code> xterm </code> 中，默认它与 <kbd> Ctrl </kbd> + <kbd> 6 </kbd> 绑定。 </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> Z </kbd> </td> <td> 将运行过程移入背景。  类型 <code> fg </code> 按 <kbd> 输入 </kbd> 返回。  </td> <td> 无法在 Windows </td> 上工作
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> W </kbd> 或 <kbd> Ctrl </kbd> + <kbd> 后空格 </kbd> </td> <td> 将后空格删除为字边界 </td> <td> <kbd> Ctrl </kbd> + <kbd> 后空格 </kbd> 不适用于 Linux，Mac 和 Windows </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> 删去 </kbd> </td> <td> 删去前一个字边界 </td> <td> 不适用于 Mac </td>
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> 左箭 </kbd> 或 <kbd> Meta </kbd> + <kbd> B </kbd> </td> <td> 字号左箭 </td> <td> <kbd> Ctrl </kbd> + <kbd> 左箭 </kbd> 无法在 Mac </td> 上工作。
  </tr>
  <tr>
<td> <kbd> Ctrl </kbd> + <kbd> 右箭 </kbd> 或 <kbd> Meta </kbd> + <kbd> F </kbd> </td> <td> 右字 </td> <td> <kbd> Ctrl </kbd> + <kbd> 右箭 </kbd> 无法在 Mac </td> 上工作。
  </tr>
  <tr>
<td> <kbd> 元数据 </kbd> + <kbd> D </kbd> 或或时间 <kbd> 元数据 </kbd> + <kbd>  删除 </kbd> </td> <td>  删除右字 </td> <td> <kbd> 元数据 </kbd> + <kbd>  删除 </kbd> 窗户不起作用 </td>
  </tr>
  <tr>
<td> <kbd> Meta </kbd> + <kbd> 后空格 </kbd> </td> <td> 删除左侧的单词 </td> <td> 无法在 Mac </td> 上工作
  </tr>
</table>

[EOF character]: https://en.wikipedia.org/wiki/End-of-file#EOF_character
[Readable]: https://nodejs.org/docs/latest-v24.x/api/stream.html#readable-streams
[TTY]: https://nodejs.org/docs/latest-v24.x/api/tty.html
[TTY keybindings]: https://nodejs.org/docs/latest-v24.x/api/readline.html#tty-keybindings
[Writable]: https://nodejs.org/docs/latest-v24.x/api/stream.html#writable-streams
[`'SIGCONT'`]: https://nodejs.org/docs/latest-v24.x/api/readline.html#event-sigcont
[`'SIGTSTP'`]: https://nodejs.org/docs/latest-v24.x/api/readline.html#event-sigtstp
[`'line'`]: https://nodejs.org/docs/latest-v24.x/api/readline.html#event-line
[`fs.ReadStream`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#class-fsreadstream
[`process.stdin`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processstdin
[`process.stdout`]: https://nodejs.org/docs/latest-v24.x/api/process.html#processstdout
[`rl.close()`]: https://nodejs.org/docs/latest-v24.x/api/readline.html#rlclose
[reading files]: https://nodejs.org/docs/latest-v24.x/api/readline.html#example-read-file-stream-line-by-line

## 版本变更记录

- [v11.14.0、v10.17.0](https://github.com/nodejs/node/pull/26989)　符号  asyncIterator 支持不再为实验性。
- [v15.8.0、v14.18.0](https://github.com/nodejs/node/pull/33676)　值将永远是字符串，永远不能未定义。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v17.0.0](https://github.com/nodejs/node/pull/37947)　类 `readline.Interface` 现在继承了 `Interface`。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v12.7.0](https://github.com/nodejs/node/pull/28674)　流的写法( ) 回调函数和返回值被曝光。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v12.7.0](https://github.com/nodejs/node/pull/28641)　流的写法( ) 回调函数和返回值被曝光。
- [v15.14.0、v14.18.0](https://github.com/nodejs/node/pull/37932)　`signal` 选项现在已被支持。
- [v15.8.0、v14.18.0](https://github.com/nodejs/node/pull/33662)　`history` 选项现在已被支持。
- [v13.9.0](https://github.com/nodejs/node/pull/31318)　`tabSize` 选项现在已被支持。
- [v8.3.0、v6.11.4](https://github.com/nodejs/node/pull/13497)　删除 `crlfDelay` 选项的最大限制。
- [v6.6.0](https://github.com/nodejs/node/pull/8109)　`crlfDelay` 选项现在已被支持。
- [v6.3.0](https://github.com/nodejs/node/pull/7125)　`prompt` 选项现在已被支持。
- [v6.0.0](https://github.com/nodejs/node/pull/6352)　`historySize` 选项现在可以变成 `0`。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v12.7.0](https://github.com/nodejs/node/pull/28674)　流的写法( ) 回调函数和返回值被曝光。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v12.7.0](https://github.com/nodejs/node/pull/28674)　流的写法( ) 回调函数和返回值被曝光。
