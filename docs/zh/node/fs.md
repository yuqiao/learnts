# Node.js 24.x · 文件系统

Node.js contributors · [许可](../../original/node/LICENSE) · [英文原文](../../original/node/fs.md) · [译文目录](../README.md)

> 稳定性等级 2（稳定）

`node:fs` 模块提供了一组与标准 POSIX 函数相似的接口，用来操作文件系统。

使用基于 Promise 的 API 时按以下方式导入。

```mjs
import * as fs from 'node:fs/promises';
```

```cjs
const fs = require('node:fs/promises');
```

使用回调和同步 API 时按以下方式导入。

```mjs
import * as fs from 'node:fs';
```

```cjs
const fs = require('node:fs');
```

所有文件系统操作都具有同步，回调函数，和 Promise 的基于表单，并且既使用 CommonJS 语法，又使用 ES6 模块(ESM)两种方法都可以访问。

## Promise 示例

Promise - 基于操作返回一个在同步操作完成时完成的 Promise。

```mjs
import { unlink } from 'node:fs/promises';

try {
  await unlink('/tmp/hello');
  console.log('successfully deleted /tmp/hello');
} catch (error) {
  console.error('there was an error:', error.message);
}
```

```cjs
const { unlink } = require('node:fs/promises');

(async function(path) {
  try {
    await unlink(path);
    console.log(`successfully deleted ${path}`);
  } catch (error) {
    console.error('there was an error:', error.message);
  }
})('/tmp/hello');
```

## 回调示例

回调函数形式采用完成回调函数函数作为最后的实参，并同步引用操作。实参传到完成的回调函数依赖于方法，但第一个实参总是保留一个例外。如果操作成功完成，那么第一个实参就是 `null` 或 `undefined`。

```mjs
import { unlink } from 'node:fs';

unlink('/tmp/hello', (err) => {
  if (err) throw err;
  console.log('successfully deleted /tmp/hello');
});
```

```cjs
const { unlink } = require('node:fs');

unlink('/tmp/hello', (err) => {
  if (err) throw err;
  console.log('successfully deleted /tmp/hello');
});
```

回调函数-基于 `node:fs` 模块 APIs 的版本比 Promise APIs 在需要最大性能(无论是执行时间还是内存分配)时使用更为可取。

## 同步示例

同步 APIs 阻断了 Node.js 事件循环，进一步 JavaScript 执行，直到操作完成。 例外立即抛出，可以使用 `try…catch` 处理，也可以允许气泡升起。

```mjs
import { unlinkSync } from 'node:fs';

try {
  unlinkSync('/tmp/hello');
  console.log('successfully deleted /tmp/hello');
} catch (err) {
  // handle the error
}
```

> 代码注释译文　处理错误

```cjs
const { unlinkSync } = require('node:fs');

try {
  unlinkSync('/tmp/hello');
  console.log('successfully deleted /tmp/hello');
} catch (err) {
  // handle the error
}
```

> 代码注释译文　处理错误

## Promise API

`fs/promises` API 提供了返回 Promise 的同步文件系统方法。

Promise APIs 使用基础 Node.js 线程池执行事件循环线程外的文件系统操作。  这些操作不同步或线程安全。  在对同一文件进行多次同时修改时必须谨慎行事，或者可能发生数据腐败。

### 类：`FileHandle`

{FileHandle} 对象是一个数字文件描述符的对象包装器。

{FileHandle} 对象的实例由 `fsPromises.open()` 方法创建。

所有 {FileHandle} 对象均为 {EventEmitter} s。

如果一个 {FileHandle} 没有使用 `filehandle.close()` 方法关闭，它将尝试自动关闭文件描述符并发出一个过程警告，帮助防止内存泄漏。请不要依赖这种行为，因为它可能不可靠，文件可能不会关闭。相反，总是明确关闭 {FileHandle} s。Node.js 可能在未来改变这种行为。

#### 事件：`'close'`

{FileHandle} 关闭后 `'close'` 事件即已释放，不能再使用。

#### `filehandle.appendFile(data[, options])`

* `data` {string|Buffer|TypedArray|DataView|AsyncIterable|Iterable}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `signal` {AbortSignal|undefined} 允许中止一个在建的 writeFile。** 默认：** `undefined`
* 返回：{Promise} 成功时与 `undefined` 的交替。

异类 [`filehandle.writeFile()`][]。

在文件手柄上操作时，模式不能从设定到 [`fsPromises.open()`][] 的设定。  因此，这相当于 [`filehandle.writeFile()`][]。

#### `filehandle.chmod(mode)`

* `mode` {integer} 文件模式位掩码。
* 返回：{Promise} 成功时与 `undefined` 的交替。

修改文件上的权限。见 chmod(2)。

#### `filehandle.chown(uid, gid)`

* `uid` {integer} 该文件的新所有者用户代码。
* `gid` {integer} 该文件的新组的组名 ID。
* 返回：{Promise} 成功时与 `undefined` 的交替。

更改文件的所有权。青衣包装(2)。

#### `filehandle.close()`

* 返回：{Promise} 成功时与 `undefined` 的交替。

在等待手柄上的任何待决操作完成后关闭文件处理器。

```mjs
import { open } from 'node:fs/promises';

let filehandle;
try {
  filehandle = await open('thefile.txt', 'r');
} finally {
  await filehandle?.close();
}
```

#### `filehandle.createReadStream([options])`

* `options` {Object}
* `encoding` {string} ** 过失：** `null`
* `autoClose` {boolean} ** 过失：** `true`
* `emitClose` {boolean} ** 过失：** `true`
* `start` {integer}
* `end` {integer} ** 过失：** `Infinity`
* `highWaterMark` {integer} ** 过失：** `64 * 1024`
* `signal` {AbortSignal|undefined} ** 过失：** `undefined`
* 回返：{fs.ReadStream}

`options` 可以包含 `start` 和 `end` 值，从文件中读取一系列字节，而不是整个文件。`start` 和 `end` 都是包容性的，开始计数为 0，允许值在\ [0, [`Number.MAX_SAFE_INTEGER`][]]范围内。如果 `start` 被省略或 `undefined`，`filehandle.createReadStream()` 会从当前文件位置依次读取。`encoding` 可以是 {Buffer} 接受的任意一种。

如果 `FileHandle` 指向一个只支持屏蔽读取的字符设备(如键盘或音卡)，读取操作直到数据可用后才完成。  这可以防止过程的退出，使流流自然关闭。

默认情况下，流会在 `'close'` 事件被破坏后释放出来。 将 `emitClose` 选项设置为 `false` 以改变此行为。

```mjs
import { open } from 'node:fs/promises';

const fd = await open('/dev/input/event0');
// Create a stream from some character device.
const stream = fd.createReadStream();
setTimeout(() => {
  stream.close(); // This may not close the stream.
  // Artificially marking end-of-stream, as if the underlying resource had
  // indicated end-of-file by itself, allows the stream to close.
  // This does not cancel pending read operations, and if there is such an
  // operation, the process may still not be able to exit successfully
  // until it finishes.
  stream.push(null);
  stream.read(0);
}, 100);
```

> 代码注释译文　从某个字符设备创建流。 ｜ 这也许不会关闭溪流。 ｜ 人为地标记了流程的尽头，似乎其基本资源已经存在 ｜ 自行标明文件的末尾，允许关闭流。 ｜ 此项不会取消待读操作，如果有此操作 ｜ 操作，此进程可能仍无法成功退出 ｜ 直至它结束。

如果 `autoClose` 是虚假的，那么文件描述符就不会关闭，即使有错误。 关闭它，确保文件描述符没有泄漏是应用程序的责任。  如果 `autoClose` 设置为真(默认行为)，则在 `'error'` 或 `'end'` 上，文件描述符将自动关闭。

读取文件的最后一个 10 字节的示例，其长度为 100 字节：

```mjs
import { open } from 'node:fs/promises';

const fd = await open('sample.txt');
fd.createReadStream({ start: 90, end: 99 });
```

#### `filehandle.createWriteStream([options])`

* `options` {Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `autoClose` {boolean} ** 过失：** `true`
* `emitClose` {boolean} ** 过失：** `true`
* `start` {integer}
* `highWaterMark` {number} ** 过失：** 见 [`stream.getDefaultHighWaterMark()`][]。
* `flush` {boolean} 如果 `true`，则在关闭前将底部的文件描述符冲洗。** 默认：** `false`。
* 回返：{fs.WriteStream}

`options` 也可能包括一个 `start` 选项，允许在文件开头的某个位置写入数据，允许的值在\ [0, [`Number.MAX_SAFE_INTEGER`][]]范围内。 修改文件而不是替换文件，可能需要将 `flags` `open` 选项设置为 `r+` 而不是默认的 `r`。`encoding` 可以是 {Buffer} 接受的任意一种。

如果 `autoClose` 被设定为 `'error'` 或 `'finish'` 上的真(默认行为)，文件描述符将自动关闭。  如果 `autoClose` 是虚假的，那么文件描述符就不会关闭，即使有错误。 关闭它，确保文件描述符没有泄漏是应用程序的责任。

默认情况下，流会在 `'close'` 事件被破坏后释放出来。 将 `emitClose` 选项设置为 `false` 以改变此行为。

#### `filehandle.datasync()`

* 返回：{Promise} 成功时与 `undefined` 的交替。

将当前与文件相关的 I/O 操作全部排队到操作系统的同步 I/O 完成状态。 详情请参考 POSIX fdatasync(2)文档。

与 `filehandle.sync` 不同，此方法不冲洗修改后的元数据。

#### `filehandle.fd`

* 类型：{number} 由 {FileHandle} 对象管理的数字文件描述符。

#### `filehandle.pull([...transforms][, options])`

> 稳定性等级 1（实验性功能）

* `...transforms` {Function|Object} 可选变换通过 [`stream/iter pull()`][] 应用。
* `options` {Object}
* `signal` {AbortSignal}
* `autoClose` {boolean} 当流结束时关闭文件控点。 ** 默认：** `false`。
* `start` {number} 字节偏移开始读取。 指定时，读取使用明确的定位( `pread` 语义)。** 默认：** 当前的文件位置。
* `limit` {number} 在结束执行器前读取的最大字节数。当 `limit` 字节已发送或 EOF 已到达时读取停止，以先到者为准。** Default：** read until EOF。
* `chunkSize` {number} 大小，以为每个读操作分配的缓冲字节表示。** 默认：** `131072`( 128 KB )。
* 返回：{AsyncIterable} 其块与 {Uint8Array\[]} 相匹配

使用 [`node:stream/iter`][] 牵引模型返回文件内容作为 Aync superable。读取以 `chunkSize` - 字节块进行( 默认 128 KB )。如果提供变换，则通过 [`stream/iter pull()`][] 应用。

文件手柄在重复完成时，即发生错误或消费者中断时，被锁住，同时可移动性被消耗和解锁。

此函数仅在 `--experimental-stream-iter` 旗启用时才可用。

```mjs
import { open } from 'node:fs/promises';
import { text } from 'node:stream/iter';
import { compressGzip } from 'node:zlib/iter';

const fh = await open('input.txt', 'r');

// Read as text
console.log(await text(fh.pull({ autoClose: true })));

// Read 1 KB starting at byte 100
const fh2 = await open('input.txt', 'r');
console.log(await text(fh2.pull({ start: 100, limit: 1024, autoClose: true })));

// Read with compression
const fh3 = await open('input.txt', 'r');
const compressed = fh3.pull(compressGzip(), { autoClose: true });
```

> 代码注释译文　读作文本 ｜ 读 1 KB 起始字节 100 ｜ 压缩读取

```cjs
const { open } = require('node:fs/promises');
const { text } = require('node:stream/iter');
const { compressGzip } = require('node:zlib/iter');

async function run() {
  const fh = await open('input.txt', 'r');

  // Read as text
  console.log(await text(fh.pull({ autoClose: true })));

  // Read 1 KB starting at byte 100
  const fh2 = await open('input.txt', 'r');
  console.log(await text(fh2.pull({ start: 100, limit: 1024, autoClose: true })));

  // Read with compression
  const fh3 = await open('input.txt', 'r');
  const compressed = fh3.pull(compressGzip(), { autoClose: true });
}

run().catch(console.error);
```

> 代码注释译文　读作文本 ｜ 读 1 KB 起始字节 100 ｜ 压缩读取

#### `filehandle.pullSync([...transforms][, options])`

> 稳定性等级 1（实验性功能）

* `...transforms` {Function|Object} 可选变换通过 [`stream/iter pullSync()`][] 应用。
* `options` {Object}
* `autoClose` {boolean} 当流结束时关闭文件控点。 ** 默认：** `false`。
* `start` {number} 字节偏移开始读取。 指定时，读取使用明确的定位。** 默认：** 当前的文件位置。
* `limit` {number} 在结束执行器前读取的最大字节数。** 默认：** 读取到 EOF。
* `chunkSize` {number} 大小，以为每个读操作分配的缓冲字节表示。** 默认：** `131072`( 128 KB )。
* 返回：{Iterable} 块返回 {Uint8Array\[]}

[`filehandle.pull()`][] 同步对应。 返回一个同步的可移动性，以读取主线程上的同步 I/ O。读取以 `chunkSize` - 字节块进行( 默认 128 KB )。

文件控件在消耗可移动性时被锁定。与 Aync `pull()` 不同，这个方法不支持 `AbortSignal`，因为所有操作都是同步的。

此函数仅在 `--experimental-stream-iter` 旗启用时才可用。

```mjs
import { open } from 'node:fs/promises';
import { textSync, pipeToSync } from 'node:stream/iter';
import { compressGzipSync, decompressGzipSync } from 'node:zlib/iter';

const fh = await open('input.txt', 'r');

// Read as text (sync)
console.log(textSync(fh.pullSync({ autoClose: true })));

// Sync compress pipeline: file -> gzip -> file
const src = await open('input.txt', 'r');
const dst = await open('output.gz', 'w');
pipeToSync(src.pullSync(compressGzipSync(), { autoClose: true }), dst.writer({ autoClose: true }));
```

> 代码注释译文　读作文本( 同步) ｜ 同步压缩管道：文件 - > gzip - > 文件

```cjs
const { open } = require('node:fs/promises');
const { textSync, pipeToSync } = require('node:stream/iter');
const { compressGzipSync, decompressGzipSync } = require('node:zlib/iter');

async function run() {
  const fh = await open('input.txt', 'r');

  // Read as text (sync)
  console.log(textSync(fh.pullSync({ autoClose: true })));

  // Sync compress pipeline: file -> gzip -> file
  const src = await open('input.txt', 'r');
  const dst = await open('output.gz', 'w');
  pipeToSync(
    src.pullSync(compressGzipSync(), { autoClose: true }),
    dst.writer({ autoClose: true }),
  );
}

run().catch(console.error);
```

> 代码注释译文　读作文本( 同步) ｜ 同步压缩管道：文件 - > gzip - > 文件

#### `filehandle.read(buffer, offset, length, position)`

* `buffer` {Buffer|TypedArray|DataView} 将填充读取的文件数据的缓冲器。
* `offset` {integer} 开始填充的缓冲器位置。** 默认：** `0`
* `length` {integer} 字节数可读。** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint|null} 从文件开始读取数据的位置。  如果 `null` 或 `-1`，则数据将从当前文件位置读取，并更新该位置。  如果 `position` 是非负整数，当前的文件位置将保持不变。** Default：** `null`
* 返回：{Promise} 成功时用两个属性对象完成：
* `bytesRead` {integer} 字节数已读
* `buffer` {Buffer|TypedArray|DataView} 参考 `buffer` 实参中通过的内容。

从文件中读取数据，并存储在给定的缓冲器中。

如果文件不同时修改，则在读取的字节数为零时，文件的结尾即达到。

#### `filehandle.read([options])`

* `options` {Object}
* `buffer` {Buffer|TypedArray|DataView} 将填充文件数据的缓冲器。** 默认：** `Buffer.alloc(16384)`
* `offset` {integer} 开始填充的缓冲器位置。** 默认：** `0`
* `length` {integer} 字节数可读。** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint|null} 从文件开始读取数据的位置。  如果 `null` 或 `-1`，则数据将从当前文件位置读取，并更新该位置。  如果 `position` 是非负整数，当前的文件位置将保持不变。** 默认：**：`null`
* 返回：{Promise} 成功时用两个属性对象完成：
* `bytesRead` {integer} 字节数已读
* `buffer` {Buffer|TypedArray|DataView} 参考 `buffer` 实参中通过的内容。

从文件中读取数据，并存储在给定的缓冲器中。

如果文件不同时修改，则在读取的字节数为零时，文件的结尾即达到。

#### `filehandle.read(buffer[, options])`

* `buffer` {Buffer|TypedArray|DataView} 将填充读取的文件数据的缓冲器。
* `options` {Object}
* `offset` {integer} 开始填充的缓冲器位置。** 默认：** `0`
* `length` {integer} 字节数可读。** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint|null} 从文件开始读取数据的位置。  如果 `null` 或 `-1`，则数据将从当前文件位置读取，并更新该位置。  如果 `position` 是非负整数，当前的文件位置将保持不变。** 默认：**：`null`
* 返回：{Promise} 成功时用两个属性对象完成：
* `bytesRead` {integer} 字节数已读
* `buffer` {Buffer|TypedArray|DataView} 参考 `buffer` 实参中通过的内容。

从文件中读取数据，并存储在给定的缓冲器中。

如果文件不同时修改，则在读取的字节数为零时，文件的结尾即达到。

#### `filehandle.readableWebStream([options])`

* `options` {Object}
* `autoClose` {boolean} 当真实时，会导致 {FileHandle} 关闭时该流关闭。** 默认：** `false`
* 回返：{ReadableStream}

返回一个可用于读取文件内容的字节方向 `ReadableStream`。

如果此方法被调用不止一次，或者在 `FileHandle` 关闭或关闭后调用，则会出现错误。

```mjs
import {
  open,
} from 'node:fs/promises';

const file = await open('./some/file/to/read');

for await (const chunk of file.readableWebStream())
  console.log(chunk);

await file.close();
```

```cjs
const {
  open,
} = require('node:fs/promises');

(async () => {
  const file = await open('./some/file/to/read');

  for await (const chunk of file.readableWebStream())
    console.log(chunk);

  await file.close();
})();
```

虽然 `ReadableStream` 会读取文件完成，但不会自动关闭 `FileHandle`. 用户代码必须仍然叫 `fileHandle.close()` 方法。

#### `filehandle.readFile(options)`

* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `null`
* `signal` {AbortSignal} 允许中止一个在建工程 readFile
* `buffer` {Buffer|TypedArray|DataView|Function} 读取的缓冲器，或用返回缓冲器的文件大小调用的函数。
* 返回：{Promise} 随文件内容一起读取成功时的 Fulfils。如果没有指定编码(使用 `options.encoding`)，数据作为 {Buffer} 对象返回。  否则，数据将是字符串。

同步读取文件的全部内容。

如果 `options` 是字符串，则指定 `encoding`。

如果提供了 `buffer`，但没有指定编码，返回的 {Buffer} 就是仅包含读取的字节的所提供缓冲器的视图。  如果提供的缓冲器太小，无法包含整个文件，操作将失败。

{FileHandle} 必须支持阅读。

如果在文件控件上打了一个或一个以上的 `filehandle.read()` 电话，然后打了一个 `filehandle.readFile()` 电话，数据将从当前位置读取到文件的结尾。 并非总从文件的开头读到。

使用预分配缓冲的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { open } from 'node:fs/promises';

const file = await open('./some/file/to/read');
try {
  const buf = Buffer.alloc(16384);
  const contents = await file.readFile({ buffer: buf });
  console.log(contents); // A view over `buf` containing only the bytes read
} finally {
  await file.close();
}
```

> 代码注释译文　`buf` 上方的视图，仅包含字节已读

使用函数返回缓冲器的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { open } from 'node:fs/promises';

const file = await open('./some/file/to/read');
try {
  const contents = await file.readFile({
    buffer: (size) => Buffer.alloc(size),
  });
  console.log(contents);
} finally {
  await file.close();
}
```

#### `filehandle.readLines([options])`

* `options` {Object}
* `encoding` {string} ** 过失：** `null`
* `autoClose` {boolean} ** 过失：** `true`
* `emitClose` {boolean} ** 过失：** `true`
* `start` {integer}
* `end` {integer} ** 过失：** `Infinity`
* `highWaterMark` {integer} ** 过失：** `64 * 1024`
* 回返：{readline.InterfaceConstructor}

方便方法创建 `readline` 接口，并在文件上流。 选项参见 [`filehandle.createReadStream()`][]。

```mjs
import { open } from 'node:fs/promises';

const file = await open('./some/file/to/read');

for await (const line of file.readLines()) {
  console.log(line);
}
```

```cjs
const { open } = require('node:fs/promises');

(async () => {
  const file = await open('./some/file/to/read');

  for await (const line of file.readLines()) {
    console.log(line);
  }
})();
```

#### `filehandle.readv(buffers[, position])`

* `buffers` {Buffer\[]|TypedArray\[]|DataView\[]}
* `position` {integer|null} 数据从文件开始读取时的冲抵。如果 `position` 不是 `number`，数据将从当前位置读取。** 默认：** `null`
* 返回：{Promise} 成功时的填充，包含两个属性的对象：
* `bytesRead` {integer} 字节数已读
* `buffers` {Buffer\[]|TypedArray\[]|DataView\[]} 属性包含一个参考 `buffers` 输入。

从文件中读取并写入 {ArrayBufferView} s 中的数组

#### `filehandle.stat([options])`

* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `signal` {AbortSignal} 中止信号以取消操作。** 默认：** `undefined`。
* 返回：{Promise} 以 {fs.Stats} 为文件的 Fulfils。

#### `filehandle.sync()`

* 返回：{Promise} 成功时与 `undefined` 的交替。

请求将打开的文件描述符的所有数据冲入存储设备。具体实施是操作系统和装置特定。 详见 POSIX fsync(2)文档。

#### `filehandle.truncate(len)`

* `len` {integer} ** 过失：** `0`
* 返回：{Promise} 成功时与 `undefined` 的交替。

截断文件。

如果文件大于 `len` 字节，则文件只保留第一个 `len` 字节。

以下示例只保留文件的前四个字节：

```mjs
import { open } from 'node:fs/promises';

let filehandle = null;
try {
  filehandle = await open('temp.txt', 'r+');
  await filehandle.truncate(4);
} finally {
  await filehandle?.close();
}
```

如果文件之前比 `len` 字节短，则扩展，扩展部分以无效字节填充(`'\0'`)：

如果 `len` 负数，则 `0` 将被使用。

#### `filehandle.utimes(atime, mtime)`

* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* 回返：{Promise}

更改 {FileHandle} 引用对象的文件系统时间戳，然后完成 Promise，成功时不执行实参。

#### `filehandle.write(buffer, offset[, length[, position]])`

* `buffer` {Buffer|TypedArray|DataView}
* `offset` {integer} 从数据开始写入的 `buffer` 内部开始位置。
* `length` {integer} 从 `buffer` 到写入的字节数。** 默认：** `buffer.byteLength - offset`
* `position` {integer|null} 从文件开头的偏移，其中应该写入 `buffer` 的数据。  如果 `position` 不是一个 `number`，则数据会写在当前位置。 详见 POSIX pwrite(2)文档。** 过失：** `null`
* 回返：{Promise}

将 `buffer` 写入文件。

Promise 由一个包含两个属性的天体实现：

* `bytesWritten` {integer} 写入字节数
* `buffer` {Buffer|TypedArray|DataView} 是参考写作的 `buffer`。

在同一个文件中多次使用 `filehandle.write()`，而不等待 Promise 实现(或被拒绝)，是不安全的。  对于这种情景，使用 [`filehandle.createWriteStream()`][]。

在 Linux 上，位置写入文件在附件模式下打开时不工作。内核忽略了位置实参，总是将数据附加到文件的结尾。

#### `filehandle.write(buffer[, options])`

* `buffer` {Buffer|TypedArray|DataView}
* `options` {Object}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|null} ** 过失：** `null`
* 回返：{Promise}

将 `buffer` 写入文件。

与上述 `filehandle.write` 函数类似，本版本取一个可选的 `options` 对象。  如果没有指定 `options` 对象，它将默认存在上述值。

#### `filehandle.write(string[, position[, encoding]])`

* `string` {string}
* `position` {integer|null} 从文件开头的偏移，其中应该写入 `string` 的数据。  如果 `position` 不是 `number`，数据会写在当前位置。详见 POSIX pwrite(2)文档。** 过失：** `null`
* `encoding` {string} 期望的字符串编码。** 默认：** `'utf8'`
* 回返：{Promise}

将 `string` 写入文件。如果 `string` 不是字符串，则 Promise 会被错误拒绝。

Promise 由一个包含两个属性的天体实现：

* `bytesWritten` {integer} 写入字节数
* `buffer` {string} 是参考写作的 `string`。

在同一个文件中多次使用 `filehandle.write()`，而不等待 Promise 实现(或被拒绝)，是不安全的。  对于这种情景，使用 [`filehandle.createWriteStream()`][]。

在 Linux 上，位置写入文件在附件模式下打开时不工作。内核忽略了位置实参，总是将数据附加到文件的结尾。

#### `filehandle.writeFile(data, options)`

* `data` {string|Buffer|TypedArray|DataView|AsyncIterable|Iterable}
* `options` {Object|string}
* `encoding` {string|null} `data` 是一个字符串时的预期字符编码。** 默认：** `'utf8'`
* `signal` {AbortSignal|undefined} 允许中止一个在建的 writeFile。** 默认：** `undefined`
* 回返：{Promise}

同步将数据写入文件，替换文件如果已经存在。`data` 可以是字符串，缓冲，{AsyncIterable}，也可以是 {Iterable} 对象。  Promise 在成功时没有实参的完成。

如果 `options` 是字符串，则指定 `encoding`。

{FileHandle} 必须支持写作。

在同一个文件中多次使用 `filehandle.writeFile()`，而不等待 Promise 实现(或被拒绝)，是不安全的。

如果在文件控件上打了一个或一个以上的 `filehandle.write()` 电话，然后打了一个 `filehandle.writeFile()` 电话，数据将从当前位置写入到文件结束。 并非总从文件开头写起。

#### `filehandle.writev(buffers[, position])`

* `buffers` {Buffer\[]|TypedArray\[]|DataView\[]}
* `position` {integer|null} 从文件开头的偏移，其中应该写入 `buffers` 的数据。  如果 `position` 不是一个 `number`，则数据会写在当前位置。** 默认：** `null`
* 回返：{Promise}

将 {ArrayBufferView} s 中的数组写入文件。

Promise 由一个包含两个属性的对象实现：

* `bytesWritten` {integer} 写入字节数
* `buffers` {Buffer\[]|TypedArray\[]|DataView\[]} 是参考 `buffers` 输入法。

在同一个文件中多次拨打 `writev()` 是不可靠的，而不需要等待 Promise 实现(或被拒绝)。

在 Linux 上，位置写入在文件以附件模式打开时不起作用。 内核忽略了位置实参，总是将数据附加到文件的结尾。

#### `filehandle.writer([options])`

> 稳定性等级 1（实验性功能）

* `options` {Object}
* `autoClose` {boolean} 当写入器结束或失败时关闭文件控件。 ** Default：** `false`。
* `start` {number} 字节偏移以开始写入。指定时，写出明确的定位。** 默认：** 当前的文件位置。
* `limit` {number} 作者将接受的最大字节数。Async 写( `write()`，`writev()` )，将会与 `ERR_OUT_OF_RANGE` 超越极限拒绝。同步写入 (`writeSync()`，`writevSync()`) 返回 `false`。** 默认：** 无限制。
* `chunkSize` {number} 同步写入操作的最大块大小以字节表示。写出大于这个阈值的回落到 Aync I/O. 设定此选项以匹配阅读器的 `chunkSize`，以达到 `pipeTo()` 的最佳性能。** 默认：** `131072` (128 KB )。
* 回返：{Object}
* `write(chunk[, options])` {Function} 返回 {Promise}。接受 `Uint8Array`，`Buffer`，或字符串(UTF-8 编码)。
* `chunk` {Buffer|TypedArray|DataView|string}
* `options` {Object}
* `signal` {AbortSignal} 如果信号已经中止，则写作会用 `AbortError` 拒绝，而不执行 I/O。
* `writev(chunks[, options])` {Function} 返回 {Promise}。通过一个 `writev()` syscall 使用散射/加热 I/O。接受混合 `Uint8Array` / 字符串数组。
* `chunks` {Buffer\[]|TypedArray\[]|DataView\[]|string\[]}
* `options` {Object}
* `signal` {AbortSignal} 如果信号已经中止，则写作会用 `AbortError` 拒绝，而不执行 I/O。
* `writeSync(chunk)` {Function} 返回 {boolean}。尝试同步写入。回返情况 `true`  如果写得成功 `false`  如果呼叫者返回到 Async `write()`。  当：刻录器关闭/ 刻录，正在飞行中，块超过 `chunkSize`，或写入将超过 `limit` 时返回 `false`。
* `chunk` {Buffer|TypedArray|DataView|string}
* `writevSync(chunks)` {Function} 返回 {boolean}。同步批量写入。和 `writeSync()` 一样的倒背语义学。
* `chunks` {Buffer\[]|TypedArray\[]|DataView\[]|string\[]}
* `end([options])` {Function} 返回 {Promise}，以写入的字节总数完成。  同上：如果已经关闭，返回 `totalBytesWritten`，如果已经关闭，返回待关闭的 Promise。如果作者处于错误状态，则拒绝。
* `options` {Object}
* `signal` {AbortSignal} 如果信号已经中止，`end()` 会用 `AbortError` 拒绝，写入器仍然开放。
* `endSync()` {Function} 返回写在成功上的总字节的 {number|number}，如果写入错误或 Async 操作在飞行中，则 `-1`. 已关闭时有权力。
* `fail(reason)` {Function} 将写入器设置为终端错误状态。 同步 compressorous.  如果写手已经关闭或错误，则此为不操作。如果 `autoClose` 属实，则会同步关闭文件处理。

返回一个由此文件控件支持的 [`node:stream/iter`][] 写入器。

编剧支持 `Symbol.asyncDispose` 和 `Symbol.dispose` 两种：

* `await using w = fh.writer()`——如果编剧仍然开放(没有 `end()` 呼叫)，`asyncDispose` 呼叫 `fail()`.  `end()` 待决时，则待补。
* `using w = fh.writer()`——无条件拨打 `fail()`。

`writeSync()` 和 `writevSync()` 方法启用了 [`stream/iter pipeTo()`][] 使用的尝试同步快速路径。  当读者的块大小与作者的 `chunkSize` 匹配时，所有写入 `pipeTo()` 管道时，都与零 Promise 的俯冲完全同步。

此函数仅在 `--experimental-stream-iter` 旗启用时才可用。

```mjs
import { open } from 'node:fs/promises';
import { from, pipeTo } from 'node:stream/iter';
import { compressGzip } from 'node:zlib/iter';

// Async pipeline
const fh = await open('output.gz', 'w');
await pipeTo(from('Hello!'), compressGzip(), fh.writer({ autoClose: true }));

// Sync pipeline with limit
const src = await open('input.txt', 'r');
const dst = await open('output.txt', 'w');
const w = dst.writer({ limit: 1024 * 1024 }); // Max 1 MB
await pipeTo(src.pull({ autoClose: true }), w);
await w.end();
await dst.close();
```

> 代码注释译文　Async 管道 ｜ 以限制同步管道 ｜ 最大值 1 MB 个

```cjs
const { open } = require('node:fs/promises');
const { from, pipeTo } = require('node:stream/iter');
const { compressGzip } = require('node:zlib/iter');

async function run() {
  // Async pipeline
  const fh = await open('output.gz', 'w');
  await pipeTo(from('Hello!'), compressGzip(), fh.writer({ autoClose: true }));

  // Sync pipeline with limit
  const src = await open('input.txt', 'r');
  const dst = await open('output.txt', 'w');
  const w = dst.writer({ limit: 1024 * 1024 }); // Max 1 MB
  await pipeTo(src.pull({ autoClose: true }), w);
  await w.end();
  await dst.close();
}

run().catch(console.error);
```

> 代码注释译文　Async 管道 ｜ 以限制同步管道 ｜ 最大值 1 MB 个

#### `filehandle[Symbol.asyncDispose]()`

* 回返：{Promise}

呼叫 `filehandle.close()`，并返回文件处理关闭时要完成的 Promise。

这个方法可以让文件处理器与 [`await using`][] 一起使用，作用域退出时会自动关闭文件。 更多信息见 [`using` 发言的 MDN 文件][`using`]。

### `fsPromises.access(path[, mode])`

* `path` {string|Buffer|URL}
* `mode` {integer} ** 过失：** `fs.constants.F_OK`
* 返回：{Promise} 成功时与 `undefined` 的交替。

测试用户对 `path` 指定文件或目录的权限。  `mode` 实参是可选的整数，它指定了要执行的无障碍检查。  `mode` 应该是 `fs.constants.F_OK` 值，或者由 `fs.constants.R_OK`，`fs.constants.W_OK` 中任何一个的位元 OR 和 `fs.constants.X_OK`(例如。 `fs.constants.W_OK | fs.constants.R_OK` )。  请检查 [File access constants][] 可能值为 `mode`。

如果访问权限检查成功，则 Promise 就无值实现。  如果任何访问权限检查失败，则 Promise 会用 {Error} 对象拒绝。  以下示例检查文件 `/etc/passwd` 是否可以被当前进程读写。

```mjs
import { access, constants } from 'node:fs/promises';

try {
  await access('/etc/passwd', constants.R_OK | constants.W_OK);
  console.log('can access');
} catch {
  console.error('cannot access');
}
```

使用 `fsPromises.access()` 在调用 `fsPromises.open()` 之前检查文件的可访问性不推荐。这样做会引入一个赛车条件，因为其他过程可能会改变文件在两次呼叫之间的状态。  相反，用户代码应该直接打开/读/写文件，如果文件无法访问，则处理提出的错误。

### `fsPromises.appendFile(path, data[, options])`

* `path` {string|Buffer|URL|FileHandle} 文件名或 {FileHandle}
* `data` {string|Buffer|TypedArray|DataView|AsyncIterable|Iterable}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'a'`。
* `flush` {boolean} 如果 `true`，则在关闭前将底部的文件描述符冲洗。** 默认：** `false`。
* 返回：{Promise} 成功时与 `undefined` 的交替。

同步将数据附加到文件中，如果尚未生成 `data`，则创建文件可以是字符串，缓冲器，{AsyncIterable}，或者 {Iterable} 对象。

如果 `options` 是字符串，则指定 `encoding`。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

`path` 可以指定为已打开供附加的 {FileHandle}(使用 `fsPromises.open()`)。

### `fsPromises.chmod(path, mode)`

* `path` {string|Buffer|URL}
* `mode` {string|integer}
* 返回：{Promise} 成功时与 `undefined` 的交替。

更改文件的权限。

### `fsPromises.chown(path, uid, gid)`

* `path` {string|Buffer|URL}
* `uid` {integer}
* `gid` {integer}
* 返回：{Promise} 成功时与 `undefined` 的交替。

更改文件的所有权。

### `fsPromises.copyFile(src, dest[, mode])`

* 要复制的 `src` {string|Buffer|URL} 源文件名
* 复制操作的 `dest` {string|Buffer|URL} 目标文件名
* `mode` {integer} 指定复制操作行为可选的修饰符。  可以创建一个由两个或两个以上值的位元 OR 组成的遮罩(例如。  `fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE`) ** 过失：** `0`。
* `fs.constants.COPYFILE_EXCL`：如果 `dest` 已经存在，复制操作将失败。
* `fs.constants.COPYFILE_FICLONE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，则使用倒置复制机制。
* `fs.constants.COPYFILE_FICLONE_FORCE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，那么操作将失败。
* 返回：{Promise} 成功时与 `undefined` 的交替。

同步复制 `src` 到 `dest`. 默认情况下，如果 `dest` 已经存在，则会被覆盖。

符号链接被后面。如果 `src` 是一个符号链接，则目标文件会被复制。  如果 `dest` 是一个符号链接，则目标文件会被覆盖，除非 `mode` 包含 `fs.constants.COPYFILE_EXCL`。

复制操作的原子性没有保证。  如果在打开目的文件进行写入后发生错误，将尝试删除目的。

```mjs
import { copyFile, constants } from 'node:fs/promises';

try {
  await copyFile('source.txt', 'destination.txt');
  console.log('source.txt was copied to destination.txt');
} catch {
  console.error('The file could not be copied');
}

// By using COPYFILE_EXCL, the operation will fail if destination.txt exists.
try {
  await copyFile('source.txt', 'destination.txt', constants.COPYFILE_EXCL);
  console.log('source.txt was copied to destination.txt');
} catch {
  console.error('The file could not be copied');
}
```

> 代码注释译文　通过使用 COPYFILE_EXCL，如果 goin.txt 存在，操作将失败。

### `fsPromises.cp(src, dest[, options])`

* `src` {string|URL} 源路径复制。
* `dest` {string|URL} 目标路径复制到。
* `options` {Object}
* `dereference` {boolean} 调试符号链接。 ** 过失：** `false`。
* `force` 为 `false` 时的 `errorOnExist` {boolean}，且目的地存在，丢出一个错误。 ** 默认：** `false`。
* `filter` {Function} 函数用来过滤复制的文件/目录。 返回 `true` 复制项目，`false` 忽略。  当忽略目录时，其全部内容也会被跳过。也可以返回一个解析到 `true` 或 `false` 的 `Promise`。** 默认：** `undefined`。
* `src` {string} 源路径复制。
* `dest` {string} 目标路径复制到。
* 返回：{boolean|Promise} 具有可强制作用的值为 `boolean` 或具有此功能的 `Promise`。
* `force` {boolean} 覆盖已有的文件或目录。  如果你设置为错误，且目标存在，复制操作会忽略错误。使用 `errorOnExist` 选项来改变此行为。** 默认：** `true`。
* `mode` {integer} 用于复制操作的修改器。** 默认：** `0`。见 [`fsPromises.copyFile()`][] 旗的 `mode` 旗。
* `preserveTimestamps` {boolean} 当 `src` 的 `true` 倍贴图会保存下来时。 ** default：** `false`。
* `recursive` {boolean} 复制目录递归 ** 默认：** `false`
* `verbatimSymlinks` {boolean} 当 `true` 时，符号链接的路径解析会跳过。** 默认：** `false`
* 返回：{Promise} 成功时与 `undefined` 的交替。

同步复制整个目录结构从 `src` 到 `dest`，包括子目录和文件。

当将一个目录复制到另一个目录时，globs 不支持，行为类似于 `cp dir1/ dir2/`。

### `fsPromises.glob(pattern[, options])`

* `pattern` {string|string\[]}
* `options` {Object}
* `cwd` {string|URL} 当前的工作目录。** 默认：** `process.cwd()`
* `exclude` {Function|string\[]} 函数用来过滤文件/目录或要排除的 glob 模式列表。如果提供了函数，则返回 `true` 以排除该物品，`false` 以包括该物品。** 过失：** `undefined`。如果提供了字符串数组，则每个字符串应该是一个指定排除路径的光彩图案。注：不支持忽略模式(例如“！foo.js” )。
* `followSymlinks` {boolean} 当 `true` 时，在扩展 `**` 模式时会遵循目录的符号链接。 ** Default：** `false`。
* `withFileTypes` {boolean} `true` 如果 glob 返回路径为 Dirents，`false` 则另作别处。** 默认：** `false`。
* 返回：{AsyncIterator} 自动同步器，它输出匹配模式的文件的路径。

`followSymlinks` 启用时，检测到的符号链接周期不会递归性地穿行。

```mjs
import { glob } from 'node:fs/promises';

for await (const entry of glob('**/*.js'))
  console.log(entry);
```

```cjs
const { glob } = require('node:fs/promises');

(async () => {
  for await (const entry of glob('**/*.js'))
    console.log(entry);
})();
```

### `fsPromises.lchmod(path, mode)`

> 稳定：0 - 贬值

* `path` {string|Buffer|URL}
* `mode` {integer}
* 返回：{Promise} 成功时与 `undefined` 的交替。

更改符号链接上的权限。

此方法只在 macOS 上执行。

### `fsPromises.lchown(path, uid, gid)`

* `path` {string|Buffer|URL}
* `uid` {integer}
* `gid` {integer}
* 返回：{Promise} 成功时与 `undefined` 的交替。

改变符号链接上的所有权。

### `fsPromises.lutimes(path, atime, mtime)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* 返回：{Promise} 成功时与 `undefined` 的交替。

以与 [`fsPromises.utimes()`][] 相同的方式更改一个文件的存取和修改时间，区别在于如果路径指的是符号链接，那么链接就不会被贬低：相反，符号链接本身的时间戳会被更改。

### `fsPromises.link(existingPath, newPath)`

* `existingPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}
* 返回：{Promise} 成功时与 `undefined` 的交替。

从 `existingPath` 到 `newPath` 创建新链接。详见 POSIX 链接(2)文档。

### `fsPromises.lstat(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* 返回：{Promise} 与 {fs.Stats} 对象一起为给定的符号链接 `path`。

除非 `path` 指符号链接，否则等同于 [`fsPromises.stat()`][]，在这种情况下，链接本身是 stat-ed，而不是它所指的文件。 详见 POSIX LSTAT(2)文件。

### `fsPromises.mkdir(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object|integer}
* `recursive` {boolean} ** 过失：** `false`
* `mode` {string|integer} 不支持在 Windows 上使用。 详情见 [File modes][]。** 过失：** `0o777`。
* 返回时间：{Promise} 成功后，就以 `undefined`  如果出现 `recursive` 谓 `false`，或创建的第一个目录路径，如果 `recursive` 谓 `true`。

同步创建目录。

可选的 `options` 实参可以是指定 `mode`(permission and sticky bits)的整数，也可以是带有 `mode` 属性和 `recursive` 属性的对象，表示是否应该创建母目录。  当 `path` 是一个存在目录时，调用 `fsPromises.mkdir()` 时，只有在 `recursive` 是假的时才导致拒绝。

```mjs
import { mkdir } from 'node:fs/promises';

try {
  const projectFolder = new URL('./test/project/', import.meta.url);
  const createDir = await mkdir(projectFolder, { recursive: true });

  console.log(`created ${createDir}`);
} catch (err) {
  console.error(err.message);
}
```

```cjs
const { mkdir } = require('node:fs/promises');
const { join } = require('node:path');

async function makeDirectory() {
  const projectFolder = join(__dirname, 'test', 'project');
  const dirCreation = await mkdir(projectFolder, { recursive: true });

  console.log(dirCreation);
  return dirCreation;
}

makeDirectory().catch(console.error);
```

### `fsPromises.mkdtemp(prefix[, options])`

* `prefix` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{Promise} 与创建目录路径的 Fulls。如果 `encoding` 是 `'buffer'`，则生成的目录路径会作为 {Buffer} 返回。否则，路径会使用指定的编码作为 {string} 返回。

创建一个独特的临时目录。一个独特的目录名称是通过将六个随机字符附加到提供的 `prefix` 的结尾来生成的。由于平台不一致，避免在 `prefix` 中跟踪 `X` 字符。一些平台，特别是 BSD 可以返回超过六个随机字符，用随机字符替换 `prefix` 中跟踪的 `X` 字符。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定要使用的字符编码的 `encoding` 属性的对象。

```mjs
import { mkdtemp } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

try {
  await mkdtemp(join(tmpdir(), 'foo-'));
} catch (err) {
  console.error(err);
}
```

`fsPromises.mkdtemp()` 方法将直接将随机选择的六个字符附加到 `prefix` 字符串上。  例如，给定目录 `/tmp`，如果其意图是创建临时目录_在_内部 `/tmp`，则 `prefix` 最终必须使用一个跟踪平台的路径分隔符( `require('node:path').sep` )。

### `fsPromises.mkdtempDisposable(prefix[, options])`

* `prefix` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{Promise} 具有 Promise 的可同步处理对象的填充：
* `path` {string|Buffer} 创建目录的路径。
* `remove` {AsyncFunction} A 函数取消了创建的目录。
* `[Symbol.asyncDispose]` {AsyncFunction} 与 `remove` 相同。

由此产生的 Promise 持有一个可同步处理的对象，其 `path` 属性持有创建的目录路径。如果 `encoding` 是 `'buffer'`，`path` 也会是 {Buffer}，否则是 {string}。当对象被处理时，如果目录及其内容仍然存在，则会同步删除。如果目录无法删除，处理会丢出错误。对象有 Async `remove()` 方法，它会执行同样的任务。

此函数和生成对象上的处理函数都是 Aync，因此应该像 `await using dir = await fsPromises.mkdtempDisposable('prefix')` 一样与 `await`+[`await using`][] 一起使用。

关于明确资源管理的更多信息，请参见 [`using` 发言的 MDN 文件][`using`]。

详情见 [`fsPromises.mkdtemp()`][] 号文件。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定要使用的字符编码的 `encoding` 属性的对象。

### `fsPromises.open(path, flags[, mode])`

* `path` {string|Buffer|URL}
* `flags` {string|number} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `mode` {string|integer} 如果文件创建，则设置文件模式(permission and sticky bits)。 详情请见 [File modes][]。** 过失：** `0o666`(可读和可写)
* 返回：{Promise} 带有 {FileHandle} 对象的 Fulfils。

打开一个 {FileHandle}。

详见 POSIX 开放(2)文件。

一些字符(`< > : " / \ | ? *`)在 Windows 下保留，由 [Naming Files, Paths, and Namespaces][] 记录。  NTFS 下，如果文件名包含一个冒号，Node.js 会打开一个文件系统流，如 [此 MSDN 页][MSDN-Using-Streams] 描述的那样。

### `fsPromises.opendir(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `bufferSize` {number} 从目录读取时内部缓冲的目录条目数。 更高的值可以提高性能，但内存使用率更高。** 默认：** `32`
* `recursive` {boolean} 解析 `Dir` 将是一个包含所有子文件和目录的 {AsyncIterable}。** Default：** `false`
* 返回：{Promise} 带 {fs.Dir} 的 Fulfels。

同步打开一个目录进行迭代扫描。详见 POSIX 开源代码(3)文档。

创建一个 {fs.Dir}，其中包含所有进一步的函数，用于从目录读取和清理目录。

`encoding` 选项在打开目录和随后的读操作时设置了 `path` 的编码。

使用同步迭代的示例：

```mjs
import { opendir } from 'node:fs/promises';

try {
  const dir = await opendir('./');
  for await (const dirent of dir)
    console.log(dirent.name);
} catch (err) {
  console.error(err);
}
```

在使用 Aync interator 时，{fs.Dir} 对象在 exator 退出后会自动关闭。

### `fsPromises.readdir(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `withFileTypes` {boolean} ** 过失：** `false`
* `recursive` {boolean} 如果 `true`，则以递归方式读取目录的内容。  在递归模式下，它将列出所有文件，子文件和目录。 ** Default：** `false`。
* 返回：{Promise} 包含目录中文件名称的数组的 Fulfels，不包括 `'.'` 和 `'..'`。

读取目录的内容。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于文件名的字符编码的 `encoding` 属性的对象。  如果 `encoding` 被设定为 `'buffer'`，则返回的文件名将作为 {Buffer} 对象传递。

如果 `options.withFileTypes` 被设定为 `true`，返回的数组将包含 {fs.Dirent} 对象。

```mjs
import { readdir } from 'node:fs/promises';

try {
  const files = await readdir(path);
  for (const file of files)
    console.log(file);
} catch (err) {
  console.error(err);
}
```

### `fsPromises.readFile(path[, options])`

* `path` {string|Buffer|URL|FileHandle} 文件名或 `FileHandle`
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `null`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `signal` {AbortSignal} 允许中止一个在建工程 readFile
* `buffer` {Buffer|TypedArray|DataView|Function} 读取的缓冲器，或用返回缓冲器的文件大小调用的函数。
* 返回：带有文件内容的 {Promise} 任务。

同步读取文件的全部内容。

如果没有指定编码(使用 `options.encoding`)，数据作为 {Buffer} 对象返回。  否则，数据将是字符串。

如果 `options` 是字符串，则它指定编码。

如果提供了 `buffer`，但没有指定编码，返回的 {Buffer} 就是仅包含读取的字节的所提供缓冲器的视图。  如果提供的缓冲器太小，无法包含整个文件，则 Promise 会被拒绝。

当 `path` 是一个目录时，`fsPromises.readFile()` 的行为是平台特有的。  在 macOS，Linux，和 Windows 上，Promise 会以错误被否决。  在 FreeBSD 上，将返回目录内容的表示。

读取位于运行代码的同一目录中的 `package.json` 文件的例子：

```mjs
import { readFile } from 'node:fs/promises';
try {
  const filePath = new URL('./package.json', import.meta.url);
  const contents = await readFile(filePath, { encoding: 'utf8' });
  console.log(contents);
} catch (err) {
  console.error(err.message);
}
```

```cjs
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');
async function logFile() {
  try {
    const filePath = resolve('./package.json');
    const contents = await readFile(filePath, { encoding: 'utf8' });
    console.log(contents);
  } catch (err) {
    console.error(err.message);
  }
}
logFile();
```

使用 {AbortSignal} 终止一个正在运行的 `readFile`。如果请求中止，Promise 返回的 `AbortError` 将被拒绝：

```mjs
import { readFile } from 'node:fs/promises';

try {
  const controller = new AbortController();
  const { signal } = controller;
  const promise = readFile(fileName, { signal });

  // Abort the request before the promise settles.
  controller.abort();

  await promise;
} catch (err) {
  // When a request is aborted - err is an AbortError
  console.error(err);
}
```

> 代码注释译文　在 Promise 解决前中止请求。 ｜ 当请求被中止时 - 中止错误

中止一个正在进行的请求不会中止单个操作系统的请求，而是中止内部缓冲 `fs.readFile` 的实现。

任何指定的 {FileHandle} 都需支持读取。

使用预分配缓冲的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';

const buf = Buffer.alloc(16384);
const contents = await readFile('/path/to/file', { buffer: buf });
console.log(contents); // A view over `buf` containing only the bytes read
```

> 代码注释译文　`buf` 上方的视图，仅包含字节已读

使用函数返回缓冲器的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';

const contents = await readFile('/path/to/file', {
  buffer: (size) => Buffer.alloc(size),
});
console.log(contents);
```

### `fsPromises.readlink(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{Promise} 成功时随 `linkString` 一起完成。

读取 `path` 提到的符号链接的内容。详见 POSIX 读 link(2)文档。  Promise 在成功时与 `linkString` 相配。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于返回的链接路径的字符编码的 `encoding` 属性的对象。  如果 `encoding` 被设定为 `'buffer'`，则返回的链接路径将作为 {Buffer} 对象传递。

### `fsPromises.realpath(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{Promise} 成功时完成已解析的路径。

使用与 `fs.realpath.native()` 函数相同的语义确定 `path` 的实际位置。

仅支持可转换为 UTF8 字符串的路径。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于路径的字符编码的 `encoding` 属性的对象。  如果 `encoding` 设置为 `'buffer'`，返回的路径将作为 {Buffer} 对象传递。

在 Linux 上，当 Node.js 与 musl libc 连接时，procfs 文件系统必须挂载在 `/proc` 上，才能使这个函数工作。 Glibc 没有这个限制。

### `fsPromises.rename(oldPath, newPath)`

* `oldPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}
* 返回：{Promise} 成功时与 `undefined` 的交替。

将 `oldPath` 重命名为 `newPath`。

### `fsPromises.rmdir(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 在每次尝试时都会用 `retryDelay` 毫秒更长的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归目录删除。  在递归模式下，操作在失败时进行重试。** 默认：** `false`。 ** 已折旧。**
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。
* 返回：{Promise} 成功时与 `undefined` 的交替。

删除 `path` 所识别的目录。

使用文件上的 `fsPromises.rmdir()`(不是目录)，结果 Promise 被拒绝，Windows 上的错误为 `ENOENT`，POSIX 上的错误为 `ENOTDIR`。

要获得类似 `rm -rf` Unix 命令的行为，使用 [`fsPromises.rm()`][] 与选项 `{ recursive: true, force: true }`。

### `fsPromises.rm(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `force` {boolean} 当 `true` 时，如果 `path` 不存在，则例外会被忽略。 ** 过失：** `false`。
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 会在每次尝试时用一个较长的 `retryDelay` 毫秒的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归目录删除。  在递归模式操作中，在失败时进行重试。 ** 默认：** `false`。
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。
* 返回：{Promise} 成功时与 `undefined` 的交替。

删除文件和目录(以标准 POSIX `rm` 工具模式)。

### `fsPromises.stat(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `throwIfNoEntry` {boolean} 如果没有文件系统条目，是否将丢弃例外，而不是返回 `undefined`。** 默认：** `true`。
* 返回：{Promise} 与给定的 `path` 对象的 {fs.Stats} 相交的 Fulfels。

### `fsPromises.statfs(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.StatFs} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* 返回：{Promise} 与给定的 `path` 对象的 {fs.StatFs} 相交的 Fulfels。

### `fsPromises.symlink(target, path[, type])`

* `target` {string|Buffer|URL}
* `path` {string|Buffer|URL}
* `type` {string|null} ** 过失：** `null`
* 返回：{Promise} 成功时与 `undefined` 的交替。

创建符号链接。

`type` 实参只用于 Windows 平台，可以是 `'dir'`，`'file'`，或 `'junction'` 的其中之一。如果 `type` 实参是 `null`，Node.js 会自动检测 `target` 类型，并使用 `'file'` 或 `'dir'`。如果 `target` 不存在，则 `'file'` 会被使用。Windows 交叉点要求目的地路径是绝对的。在使用 `'junction'` 时，`target` 实参会自动正常化为绝对路径。NTFS 卷上的交汇点只能指目录。

### `fsPromises.truncate(path[, len])`

* `path` {string|Buffer|URL}
* `len` {integer} ** 过失：** `0`
* 返回：{Promise} 成功时与 `undefined` 的交替。

`path` 到 `len` 字节时，内容的短径(短径或延长长度)。

### `fsPromises.unlink(path)`

* `path` {string|Buffer|URL}
* 返回：{Promise} 成功时与 `undefined` 的交替。

如果 `path` 指符号链接，那么链接会被删除，而不影响该链接所指的文件或目录。  如果 `path` 指的是一个不是符号链接的文件路径，则文件会被删除。 详见 POSIX unlink(2)文档。

### `fsPromises.utimes(path, atime, mtime)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* 返回：{Promise} 成功时与 `undefined` 的交替。

更改 `path` 引用对象的文件系统时间戳。

`atime` 和 `mtime` 实参遵循这些规则：

* 值可以是代表 Unix 时代时间的数值，`Date` s，也可以是像 `'123456789.0'` 一样的数值字符串。
* 如果该值不能转换成数字，或者是 `NaN`，`Infinity`，或者 `-Infinity`，则会抛出一个 `Error`。

### `fsPromises.watch(filename[, options])`

* `filename` {string|Buffer|URL}
* `options` {string|Object}
* `persistent` {boolean} 表示进程是否应该继续运行，只要文件被监视。** 默认：** `true`。
* `recursive` {boolean} 表示是否应当监视所有子目录，还是只监视当前目录。  这适用于指定目录时，并且只在支持的平台上使用(见 [caveats][])。 ** Default：** `false`。
* `encoding` {string} 指定要用于文件名传递给听者的文件名的字符编码。** Default：** `'utf8'`。
* `signal` {AbortSignal} An {AbortSignal} 用于信号观察者何时应该停止。
* `maxQueue` {number} 指定在 {AsyncIterator} 重复符之间要排队的事件数。** Default：** `2048`。
* `overflow` {string} 当需要排队的事件比 `maxQueue` 允许的多时，要么 `'ignore'`，要么 `'error'`.  `'ignore'` 意味着溢出事件被放弃，发出警告，而 `'error'` 则意味着放弃例外。** 过失：** `'ignore'`。
* `ignore` {string|RegExp|Function|Array} 模式可以忽略。字符串是 glob 模式(使用 [`minimatch`][])，RegExp 模式会对照文件名进行测试，函数接收文件名并返回 `true` 以忽略。** Default：** `undefined`。
* 返回：属性对象的 {AsyncIterator}：
* `eventType` {string} 变化的类型变化
* `filename` {string|Buffer|null} 更改文件名称。

返回一个监视 `filename` 上变化的同步执行器，其中 `filename` 是文件还是目录。

```js
const { watch } = require('node:fs/promises');

const ac = new AbortController();
const { signal } = ac;
setTimeout(() => ac.abort(), 10000);

(async () => {
  try {
    const watcher = watch(__filename, { signal });
    for await (const event of watcher)
      console.log(event);
  } catch (err) {
    if (err.name === 'AbortError')
      return;
    throw err;
  }
})();
```

在大多数平台上，每当目录中出现或消失文件名时，`'rename'` 都会被释放。

`fs.watch()` 的所有 [caveats][] 也适用于 `fsPromises.watch()`。

### `fsPromises.writeFile(file, data[, options])`

* `file` {string|Buffer|URL|FileHandle} 文件名或 `FileHandle`
* `data` {string|Buffer|TypedArray|DataView|AsyncIterable|Iterable}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'w'`。
* `flush` {boolean} 如果所有数据都成功写入文件，而 `flush` 是 `true`，`filehandle.sync()` 用于冲洗数据。 ** Default：** `false`。
* `signal` {AbortSignal} 允许中止一个在建工程 writeFile
* 返回：{Promise} 成功时与 `undefined` 的交替。

同步将数据写入文件，替换文件如果已经存在。`data` 可以是字符串，缓冲，{AsyncIterable}，也可以是 {Iterable} 对象。

如果 `data` 是缓冲器，则忽略 `encoding` 选项。

如果 `options` 是字符串，则它指定编码。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

任何指定的 {FileHandle} 都需支持写入。

在同一个文件中多次使用 `fsPromises.writeFile()` 而不等待 Promise 的解析，是不安全的。

与 `fsPromises.readFile` - `fsPromises.writeFile` 类似，是一种方便方法，它执行多个 `write` 内调，以写入传递给它的缓冲器。  对于性能敏感码，考虑使用 [`fs.createWriteStream()`][] 或 [`filehandle.createWriteStream()`][]。

可以用 {AbortSignal} 来取消 `fsPromises.writeFile()`。取消是"最佳努力"，一些数据很可能仍然有待写作。

```mjs
import { writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

try {
  const controller = new AbortController();
  const { signal } = controller;
  const data = new Uint8Array(Buffer.from('Hello Node.js'));
  const promise = writeFile('message.txt', data, { signal });

  // Abort the request before the promise settles.
  controller.abort();

  await promise;
} catch (err) {
  // When a request is aborted - err is an AbortError
  console.error(err);
}
```

> 代码注释译文　在 Promise 解决前中止请求。 ｜ 当请求被中止时 - 中止错误

中止一个正在进行的请求不会中止单个操作系统的请求，而是中止内部缓冲 `fs.writeFile` 的实现。

### `fsPromises.constants`

* 类型：{Object}

返回包含用于文件系统操作的常用常数的对象。该天体与 `fs.constants` 相同。 详见 [FS constants][]。

## 回调 API

回调函数 APIs 在不阻塞事件循环的情况下同步执行所有操作，然后在完成或错误时引用回调函数函数。

回调函数 APIs 使用基础 Node.js 线程池执行事件循环线程外的文件系统操作。  这些操作不同步或线程安全。  在对同一文件进行多次同时修改时必须谨慎行事，或者可能发生数据腐败。

### `fs.access(path[, mode], callback)`

* `path` {string|Buffer|URL}
* `mode` {integer} ** 过失：** `fs.constants.F_OK`
* `callback` {Function}
* `err` {Error}

测试用户对 `path` 指定文件或目录的权限。  `mode` 实参是可选的整数，它指定了要执行的无障碍检查。  `mode` 应该是 `fs.constants.F_OK` 值，或者由 `fs.constants.R_OK`，`fs.constants.W_OK` 中任何一个的位元 OR 和 `fs.constants.X_OK`(例如。 `fs.constants.W_OK | fs.constants.R_OK` )。  请检查 [File access constants][] 可能值为 `mode`。

最终实参，`callback`，是一款回调函数函数，引用时可能存在错误实参。  如果任何访问权限检查失败，则错误实参将成为 `Error` 对象。  以下示例检查 `package.json` 是否存在，以及是否可读或可写。

```mjs
import { access, constants } from 'node:fs';

const file = 'package.json';

// Check if the file exists in the current directory.
access(file, constants.F_OK, (err) => {
  console.log(`${file} ${err ? 'does not exist' : 'exists'}`);
});

// Check if the file is readable.
access(file, constants.R_OK, (err) => {
  console.log(`${file} ${err ? 'is not readable' : 'is readable'}`);
});

// Check if the file is writable.
access(file, constants.W_OK, (err) => {
  console.log(`${file} ${err ? 'is not writable' : 'is writable'}`);
});

// Check if the file is readable and writable.
access(file, constants.R_OK | constants.W_OK, (err) => {
  console.log(`${file} ${err ? 'is not' : 'is'} readable and writable`);
});
```

> 代码注释译文　检查当前目录中是否存在文件。 ｜ 检查文件是否可读。 ｜ 检查文件是否可写。 ｜ 检查文件是否可读和可写。

在拨打 `fs.open()`，`fs.readFile()`，或 `fs.writeFile()` 之前，不要使用 `fs.access()` 来检查文件的可访问性。这样做会引入一个赛车条件，因为其他过程可能会改变文件在两次呼叫之间的状态。  相反，用户代码应该直接打开/读/写文件，如果文件无法访问，则处理提出的错误。

** 写 (NOT RECOMMENDED) **

```mjs
import { access, open, close } from 'node:fs';

access('myfile', (err) => {
  if (!err) {
    console.error('myfile already exists');
    return;
  }

  open('myfile', 'wx', (err, fd) => {
    if (err) throw err;

    try {
      writeMyData(fd);
    } finally {
      close(fd, (err) => {
        if (err) throw err;
      });
    }
  });
});
```

** 写 (RECOMMENDED) **

```mjs
import { open, close } from 'node:fs';

open('myfile', 'wx', (err, fd) => {
  if (err) {
    if (err.code === 'EEXIST') {
      console.error('myfile already exists');
      return;
    }

    throw err;
  }

  try {
    writeMyData(fd);
  } finally {
    close(fd, (err) => {
      if (err) throw err;
    });
  }
});
```

** 读 (NOT RECOMMENDED) **

```mjs
import { access, open, close } from 'node:fs';
access('myfile', (err) => {
  if (err) {
    if (err.code === 'ENOENT') {
      console.error('myfile does not exist');
      return;
    }

    throw err;
  }

  open('myfile', 'r', (err, fd) => {
    if (err) throw err;

    try {
      readMyData(fd);
    } finally {
      close(fd, (err) => {
        if (err) throw err;
      });
    }
  });
});
```

** 读 (RECOMMENDED) **

```mjs
import { open, close } from 'node:fs';

open('myfile', 'r', (err, fd) => {
  if (err) {
    if (err.code === 'ENOENT') {
      console.error('myfile does not exist');
      return;
    }

    throw err;
  }

  try {
    readMyData(fd);
  } finally {
    close(fd, (err) => {
      if (err) throw err;
    });
  }
});
```

上面的"不推荐"例子检查是否可访问，然后使用文件;"推荐"的例子更好，因为它们直接使用文件，处理错误，如果有的话。

一般来说，只有在文件不会直接使用的情况下，例如当其访问是另一个过程的信号时，才检查文件的可访问性。

在 Windows 上，目录上的访问控制政策(ACLs)可能会限制对文件或目录的访问。  然而 `fs.access()` 函数并不检查 ACL，因此可以报告一条路径是可访问的，即使 ACL 限制用户阅读或写给它。

### `fs.appendFile(path, data[, options], callback)`

* `path` {string|Buffer|URL|number} 文件名或文件描述符
* `data` {string|Buffer}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'a'`。
* `flush` {boolean} 如果 `true`，则在关闭前将底部的文件描述符冲洗。** 默认：** `false`。
* `callback` {Function}
* `err` {Error}

同步将数据附加到文件，如果文件不存在，则创建文件。`data` 可以是字符串或 {Buffer}。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

```mjs
import { appendFile } from 'node:fs';

appendFile('message.txt', 'data to append', (err) => {
  if (err) throw err;
  console.log('The "data to append" was appended to file!');
});
```

如果 `options` 是字符串，则指定编码：

```mjs
import { appendFile } from 'node:fs';

appendFile('message.txt', 'data to append', 'utf8', callback);
```

`path` 可以被指定为一个已经打开用于附加的文件描述符数字(使用 `fs.open()` 或 `fs.openSync()` )。  文件描述符不会自动关闭。

```mjs
import { open, close, appendFile } from 'node:fs';

function closeFd(fd) {
  close(fd, (err) => {
    if (err) throw err;
  });
}

open('message.txt', 'a', (err, fd) => {
  if (err) throw err;

  try {
    appendFile(fd, 'data to append', 'utf8', (err) => {
      closeFd(fd);
      if (err) throw err;
    });
  } catch (err) {
    closeFd(fd);
    throw err;
  }
});
```

### `fs.chmod(path, mode, callback)`

* `path` {string|Buffer|URL}
* `mode` {string|integer}
* `callback` {Function}
* `err` {Error}

同步更改文件的权限。除可能的例外外，回调函数的完成没有实参。

详见 POSIX chmod(2)文档。

```mjs
import { chmod } from 'node:fs';

chmod('my_file.txt', 0o775, (err) => {
  if (err) throw err;
  console.log('The permissions for file "my_file.txt" have been changed!');
});
```

#### 文件模式

`fs.chmod()` 和 `fs.chmodSync()` 方法中使用的 `mode` 参数是一个使用下列常数的逻辑 OR 创建的数值位图：

 | 常数 | 八角形 | 说明 | 
| ---------------------- | ------- | ------------------------ |
 | `fs.constants.S_IRUSR` | `0o400` | 由所有者读取 | 
 | `fs.constants.S_IWUSR` | `0o200` | 由所有者写入 | 
 | `fs.constants.S_IXUSR` | `0o100` | 执行/搜索由所有者执行/搜索 | 
 | `fs.constants.S_IRGRP` | `0o40` | 按组读取 | 
 | `fs.constants.S_IWGRP` | `0o20` | 按组写 | 
 | `fs.constants.S_IXGRP` | `0o10` | 按组执行/搜索 | 
 | `fs.constants.S_IROTH` | `0o4` | 由他人阅读 | 
 | `fs.constants.S_IWOTH` | `0o2` | 由他人撰写 | 
 | `fs.constants.S_IXOTH` | `0o1` | 由他人执行/搜索 | 

构造 `mode` 的较简单的方法是使用三个八进制位数的序列(例如。`765` )。左最位数(例中的 `7`)，指定文件所有者的权限。中间数字(例中的 `6`)，指定了组的权限。右最位数(例中的 `5`)，指定了对他人的许可。

 | 数字 | 说明 | 
| ------ | ------------------------ |
 | `7` | 读、写和执行 | 
 | `6` | 读写 | 
 | `5` | 读取并执行 | 
 | `4` | 只读 | 
 | `3` | 写和执行 | 
 | `2` | 只写 | 
 | `1` | 仅执行 | 
 | `0` | 不允许 | 

例如，八进制值 `0o765` 表示：

* 所有人可以阅读，写作，执行文件。
* 组可以读写文件。
* 其他人可以读取和执行文件。

在使用文件模式预期的原始数字时，任何大于 `0o777` 的值都可能导致平台特定的行为得不到支持以一致工作。  因此，`S_ISVTX`，`S_ISGID`，或 `S_ISUID` 等常数在 `fs.constants` 中不暴露。

caveats：在 Windows 上，只有写权限才能更改，对组，所有者或其他人的权限的区分没有执行。

### `fs.chown(path, uid, gid, callback)`

* `path` {string|Buffer|URL}
* `uid` {integer}
* `gid` {integer}
* `callback` {Function}
* `err` {Error}

同步更改文件的拥有者和组。除可能的例外外，回调函数的完成没有实参。

详见 POSIX 色素(2)文献。

### `fs.close(fd[, callback])`

* `fd` {integer}
* `callback` {Function}
* `err` {Error}

关闭文件描述符。除可能的例外外，回调函数的完成没有实参。

在目前通过其他任何 `fs` 操作使用的任何文件描述符(`fd`)上调用 `fs.close()`，可能导致未定义的行为。

详见 POSIX Close(2)文档。

### `fs.copyFile(src, dest[, mode], callback)`

* 要复制的 `src` {string|Buffer|URL} 源文件名
* 复制操作的 `dest` {string|Buffer|URL} 目标文件名
* `mode` {integer} 用于复制操作的修改器。** 默认：** `0`。
* `callback` {Function}
* `err` {Error}

同步复制 `src` 到 `dest`。默认情况下，如果 `dest` 已经存在，则会被覆盖。回调函数函数除可能例外外，没有其他实参。Node.js 对复制操作的原子性没有保证。如果在打开目的文件进行写入后发生错误，Node.js 将尝试删除目的。

符号链接被后面。如果 `src` 是一个符号链接，则目标文件会被复制。  如果 `dest` 是一个符号链接，则目标文件会被覆盖，除非 `mode` 包含 `fs.constants.COPYFILE_EXCL`。

`mode` 是指定复制操作行为的一种可选整数。  可以创建一个由两个或两个以上值的位元 OR 组成的掩码(例如。 `fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE` )。

* `fs.constants.COPYFILE_EXCL`：如果 `dest` 已经存在，复制操作将失败。
* `fs.constants.COPYFILE_FICLONE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，则使用倒置复制机制。
* `fs.constants.COPYFILE_FICLONE_FORCE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，那么操作将失败。

```mjs
import { copyFile, constants } from 'node:fs';

function callback(err) {
  if (err) throw err;
  console.log('source.txt was copied to destination.txt');
}

// destination.txt will be created or overwritten by default.
copyFile('source.txt', 'destination.txt', callback);

// By using COPYFILE_EXCL, the operation will fail if destination.txt exists.
copyFile('source.txt', 'destination.txt', constants.COPYFILE_EXCL, callback);
```

> 代码注释译文　目的地.txt 默认将创建或覆盖。 ｜ 通过使用 COPYFILE_EXCL，如果 goin.txt 存在，操作将失败。

### `fs.cp(src, dest[, options], callback)`

* `src` {string|URL} 源路径复制。
* `dest` {string|URL} 目标路径复制到。
* `options` {Object}
* `dereference` {boolean} 调试符号链接。 ** 过失：** `false`。
* `force` 为 `false` 时的 `errorOnExist` {boolean}，且目的地存在，丢出一个错误。 ** 默认：** `false`。
* `filter` {Function} 函数用来过滤复制的文件/目录。 返回 `true` 复制项目，`false` 忽略。  当忽略目录时，其全部内容也会被跳过。也可以返回一个与 `true` 或 `false` 相匹配的 `Promise`。** 默认：** `undefined`。
* `src` {string} 源路径复制。
* `dest` {string} 目标路径复制到。
* 返回：{boolean|Promise} 具有可强制作用的值为 `boolean` 或具有此功能的 `Promise`。
* `force` {boolean} 覆盖已有的文件或目录。  如果你设置为错误，且目标存在，复制操作会忽略错误。使用 `errorOnExist` 选项来改变此行为。** 默认：** `true`。
* `mode` {integer} 用于复制操作的修改器。** 默认：** `0`。见 [`fs.copyFile()`][] 旗的 `mode` 旗。
* `preserveTimestamps` {boolean} 当 `src` 的 `true` 倍贴图会保存下来时。 ** default：** `false`。
* `recursive` {boolean} 复制目录递归 ** 默认：** `false`
* `verbatimSymlinks` {boolean} 当 `true` 时，符号链接的路径解析会跳过。** 默认：** `false`
* `callback` {Function}
* `err` {Error}

同步复制整个目录结构从 `src` 到 `dest`，包括子目录和文件。

当将一个目录复制到另一个目录时，globs 不支持，行为类似于 `cp dir1/ dir2/`。

### `fs.createReadStream(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `flags` {string} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `encoding` {string} ** 过失：** `null`
* `fd` {integer|FileHandle} ** 过失：** `null`
* `mode` {integer} ** 过失：** `0o666`
* `autoClose` {boolean} ** 过失：** `true`
* `emitClose` {boolean} ** 过失：** `true`
* `start` {integer}
* `end` {integer} ** 过失：** `Infinity`
* `highWaterMark` {integer} ** 过失：** `64 * 1024`
* `fs` {Object|null} ** 过失：** `null`
* `signal` {AbortSignal|null} ** 过失：** `null`
* `windowsHandle` {bigint} A 原始 Win32 `HANDLE` 值读取，以代替 `fd`。 仅限 Windows。** 默认：** `null`
* 回返：{fs.ReadStream}

`options` 可以包含 `start` 和 `end` 值，从文件中读取一系列字节，而不是整个文件。`start` 和 `end` 都是包容性的，开始计数为 0，允许值在\ [0, [`Number.MAX_SAFE_INTEGER`][]]范围内。如果指定 `fd`，`start` 则省略或 `undefined`，`fs.createReadStream()` 则从当前文件位置依次读取。`encoding` 可以是 {Buffer} 接受的任意一种。

如果指定 `fd`，`ReadStream` 会忽略 `path` 实参，使用指定的文件描述符。  这意味着不会释放 `'open'` 事件。  `fd` 应该被封堵;非封堵的 `fd` s 应该传递给 {net.Socket}。

如果 `fd` 指向一个只支持屏蔽读取的字符设备(如键盘或音卡)，读取操作直到数据可用后才完成。  这可以防止过程的退出，使流流自然关闭。

在 Windows 上，一个在 `fd` 中传出的值被解释为一个 CRT 文件描述符。要使用生的 Win32 `HANDLE` 代替，例如从另一个过程获得的继承的匿名管柄，通过它作为 `windowsHandle`。手柄包裹在溪流拥有和关闭的文件描述符中。`windowsHandle` 选项投放非 Windows 平台，无法与 `fs` 选项结合。

默认情况下，流会在 `'close'` 事件被破坏后释放出来。 将 `emitClose` 选项设置为 `false` 以改变此行为。

通过提供 `fs` 选项，可以推翻 `open`，`read`，和 `close` 的相应 `fs` 执行。  在提供 `fs` 选项时，需要为 `read` 设置一个覆写。  如果没有提供 `fd`，则还需要 `open` 的覆写。  如果 `autoClose` 是 `true`，则还需要 `close` 的覆盖。

```mjs
import { createReadStream } from 'node:fs';

// Create a stream from some character device.
const stream = createReadStream('/dev/input/event0');
setTimeout(() => {
  stream.close(); // This may not close the stream.
  // Artificially marking end-of-stream, as if the underlying resource had
  // indicated end-of-file by itself, allows the stream to close.
  // This does not cancel pending read operations, and if there is such an
  // operation, the process may still not be able to exit successfully
  // until it finishes.
  stream.push(null);
  stream.read(0);
}, 100);
```

> 代码注释译文　从某个字符设备创建流。 ｜ 这也许不会关闭溪流。 ｜ 人为地标记了流程的尽头，似乎其基本资源已经存在 ｜ 自行标明文件的末尾，允许关闭流。 ｜ 此项不会取消待读操作，如果有此操作 ｜ 操作，此进程可能仍无法成功退出 ｜ 直至它结束。

如果 `autoClose` 是虚假的，那么文件描述符就不会关闭，即使有错误。 关闭它，确保文件描述符没有泄漏是应用程序的责任。  如果 `autoClose` 设置为真(默认行为)，则在 `'error'` 或 `'end'` 上，文件描述符将自动关闭。

`mode` 设置文件模式(permission and sticky bits)，但只有在文件创建时才使用。

读取文件的最后一个 10 字节的示例，其长度为 100 字节：

```mjs
import { createReadStream } from 'node:fs';

createReadStream('sample.txt', { start: 90, end: 99 });
```

如果 `options` 是字符串，则它指定编码。

### `fs.createWriteStream(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `flags` {string} 见 [support of file system `flags`][] ** 过失：** `'w'`。
* `encoding` {string} ** 过失：** `'utf8'`
* `fd` {integer|FileHandle} ** 过失：** `null`
* `mode` {integer} ** 过失：** `0o666`
* `autoClose` {boolean} ** 过失：** `true`
* `emitClose` {boolean} ** 过失：** `true`
* `start` {integer}
* `fs` {Object|null} ** 过失：** `null`
* `signal` {AbortSignal|null} ** 过失：** `null`
* `highWaterMark` {number} ** 过失：** 见 [`stream.getDefaultHighWaterMark()`][]。
* `flush` {boolean} 如果 `true`，则在关闭前将底部的文件描述符冲洗。** 默认：** `false`。
* `windowsHandle` {bigint} A 原始 Win32 `HANDLE` 值可写入，以代替 `fd`。 仅限 Windows。** 默认：** `null`
* 回返：{fs.WriteStream}

`options` 也可能包括一个 `start` 选项，允许在文件开头的某个位置写入数据，允许的值在\ [0, [`Number.MAX_SAFE_INTEGER`][]]范围内。 修改文件而不是替换文件，可能要求将 `flags` 选项设置为 `r+` 而非默认的 `w`。`encoding` 可以是 {Buffer} 接受的任意一种。

如果 `autoClose` 被设定为 `'error'` 或 `'finish'` 上的真(默认行为)，文件描述符将自动关闭。  如果 `autoClose` 是虚假的，那么文件描述符就不会关闭，即使有错误。 关闭它，确保文件描述符没有泄漏是应用程序的责任。

在 Windows 上，一个在 `fd` 中传出的值被解释为一个 CRT 文件描述符。要使用生的 Win32 `HANDLE` 代替，例如从另一个过程获得的继承的匿名管柄，通过它作为 `windowsHandle`。手柄包裹在溪流拥有和关闭的文件描述符中。`windowsHandle` 选项投放非 Windows 平台，无法与 `fs` 选项结合。

默认情况下，流会在 `'close'` 事件被破坏后释放出来。 将 `emitClose` 选项设置为 `false` 以改变此行为。

通过提供 `fs` 选项，可以覆盖 `open`，`write`，`writev`，和 `close` 的相应 `fs` 执行。覆盖没有 `writev()` 的 `write()` 可以降低性能，因为一些优化(`_writev()`)将被禁用。在提供 `fs` 选项时，需要至少对 `write` 和 `writev` 中的其中一个进行覆盖。如果没有提供 `fd` 选项，则还需要 `open` 的覆写。如果 `autoClose` 是 `true`，则还需要 `close` 的覆盖。

和 {fs.ReadStream} 一样，如果指定 `fd`，{fs.WriteStream} 会忽略 `path` 实参，使用指定的文件描述符。  这意味着不会释放 `'open'` 事件。  `fd` 应该被封堵;非封堵的 `fd` s 应该传递给 {net.Socket}。

如果 `options` 是字符串，则它指定编码。

### `fs.exists(path, callback)`

> 稳定性：0 - 贬值：用 [`fs.stat()`][] 或 [`fs.access()`][] 代替。

* `path` {string|Buffer|URL}
* `callback` {Function}
* `exists` {boolean}

通过检查文件系统，测试给定的 `path` 上的元素是否存在。  然后用真假拨打 `callback` 实参：

```mjs
import { exists } from 'node:fs';

exists('/etc/passwd', (e) => {
  console.log(e ? 'it exists' : 'no passwd!');
});
```

**此回调函数的参数与其他 Node.js 回调函数不相符合**通常情况下，第一个参数到一个 Node.js 回调函数是 `err` 参数，可选的后面是其他参数。  `fs.exists()` 回调函数只有 1 个布尔值参数。  这是建议 `fs.access()` 而不是 `fs.exists()` 的一个原因。

如果 `path` 是一个符号链接，则遵循。  因此，如果 `path` 存在，但指不存在元素，回调函数将获得 `false` 的值。

使用 `fs.exists()` 在调用 `fs.open()`，`fs.readFile()`，或 `fs.writeFile()` 前检查文件是否存在是不推荐的。这样做会引入一个赛车条件，因为其他过程可能会改变文件在两次呼叫之间的状态。相反，用户代码应该直接打开/读/写文件，如果文件不存在，则处理提出的错误。

** 写 (NOT RECOMMENDED) **

```mjs
import { exists, open, close } from 'node:fs';

exists('myfile', (e) => {
  if (e) {
    console.error('myfile already exists');
  } else {
    open('myfile', 'wx', (err, fd) => {
      if (err) throw err;

      try {
        writeMyData(fd);
      } finally {
        close(fd, (err) => {
          if (err) throw err;
        });
      }
    });
  }
});
```

** 写 (RECOMMENDED) **

```mjs
import { open, close } from 'node:fs';
open('myfile', 'wx', (err, fd) => {
  if (err) {
    if (err.code === 'EEXIST') {
      console.error('myfile already exists');
      return;
    }

    throw err;
  }

  try {
    writeMyData(fd);
  } finally {
    close(fd, (err) => {
      if (err) throw err;
    });
  }
});
```

** 读 (NOT RECOMMENDED) **

```mjs
import { open, close, exists } from 'node:fs';

exists('myfile', (e) => {
  if (e) {
    open('myfile', 'r', (err, fd) => {
      if (err) throw err;

      try {
        readMyData(fd);
      } finally {
        close(fd, (err) => {
          if (err) throw err;
        });
      }
    });
  } else {
    console.error('myfile does not exist');
  }
});
```

** 读 (RECOMMENDED) **

```mjs
import { open, close } from 'node:fs';

open('myfile', 'r', (err, fd) => {
  if (err) {
    if (err.code === 'ENOENT') {
      console.error('myfile does not exist');
      return;
    }

    throw err;
  }

  try {
    readMyData(fd);
  } finally {
    close(fd, (err) => {
      if (err) throw err;
    });
  }
});
```

上面的"不推荐"例子检查是否存在，然后使用文件;"推荐"的例子更好，因为它们直接使用文件，处理错误，如果有的话。

一般来说，只有在文件不会被直接使用时，例如当其存在是另一个过程的信号时，才检查文件的存在。

### `fs.fchmod(fd, mode, callback)`

* `fd` {integer}
* `mode` {string|integer}
* `callback` {Function}
* `err` {Error}

设置文件的权限。除可能的例外外，回调函数的完成没有实参。

详见 POSIX fchmod(2)文档。

### `fs.fchown(fd, uid, gid, callback)`

* `fd` {integer}
* `uid` {integer}
* `gid` {integer}
* `callback` {Function}
* `err` {Error}

设置文件的拥有者。除可能的例外外，回调函数的完成没有实参。

详见 POSIX fchown(2)文档。

### `fs.fdatasync(fd, callback)`

* `fd` {integer}
* `callback` {Function}
* `err` {Error}

将当前与文件相关的 I/O 操作全部排队到操作系统的同步 I/O 完成状态。 详情请参考 POSIX fdatasync(2)文档。  除可能的例外外，回调函数的完成没有实参。

### `fs.fstat(fd[, options], callback)`

* `fd` {integer}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `callback` {Function}
* `err` {Error}
* `stats` {fs.Stats}

将回调函数与 {fs.Stats} 一起用于文件描述符。

详见 POSIX fstat(2)文档。

### `fs.fsync(fd, callback)`

* `fd` {integer}
* `callback` {Function}
* `err` {Error}

请求将打开的文件描述符的所有数据冲入存储设备。具体实施是操作系统和装置特定。 详见 POSIX fsync(2)文档。  除可能的例外外，回调函数的完成没有实参。

### `fs.ftruncate(fd[, len], callback)`

* `fd` {integer}
* `len` {integer} ** 过失：** `0`
* `callback` {Function}
* `err` {Error}

截断文件描述符除可能的例外外，回调函数的完成没有实参。

详见 POSIX ftruncate(2)文档。

如果文件描述符提到的文件大于 `len` 字节，则文件只保留第一个 `len` 字节。

例如，以下程序只保留文件的前四个字节：

```mjs
import { open, close, ftruncate } from 'node:fs';

function closeFd(fd) {
  close(fd, (err) => {
    if (err) throw err;
  });
}

open('temp.txt', 'r+', (err, fd) => {
  if (err) throw err;

  try {
    ftruncate(fd, 4, (err) => {
      closeFd(fd);
      if (err) throw err;
    });
  } catch (err) {
    closeFd(fd);
    if (err) throw err;
  }
});
```

如果文件之前比 `len` 字节短，则扩展，扩展部分以无效字节填充(`'\0'`)：

如果 `len` 负数，则 `0` 将被使用。

### `fs.futimes(fd, atime, mtime, callback)`

* `fd` {integer}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* `callback` {Function}
* `err` {Error}

更改所提供文件描述符引用对象的文件系统时间戳。见 [`fs.utimes()`][]。

### `fs.glob(pattern[, options], callback)`

* `pattern` {string|string\[]}

* `options` {Object}
* `cwd` {string|URL} 当前的工作目录。** 默认：** `process.cwd()`
* `exclude` {Function|string\[]} 函数用来过滤文件/目录或要排除的 glob 模式列表。  如果提供了函数，则返回 `true` 以排除该物品，`false` 以包括该物品。** 过失：** `undefined`。
* `followSymlinks` {boolean} 当 `true` 时，在扩展 `**` 模式时会遵循目录的符号链接。 ** Default：** `false`。
* `withFileTypes` {boolean} `true` 如果 glob 返回路径为 Dirents，`false` 则另作别处。** 默认：** `false`。

* `callback` {Function}
* `err` {Error}

* 获取匹配指定模式的文件。

`followSymlinks` 启用时，检测到的符号链接周期不会递归性地穿行。

```mjs
import { glob } from 'node:fs';

glob('**/*.js', (err, matches) => {
  if (err) throw err;
  console.log(matches);
});
```

```cjs
const { glob } = require('node:fs');

glob('**/*.js', (err, matches) => {
  if (err) throw err;
  console.log(matches);
});
```

### `fs.lchmod(path, mode, callback)`

> 稳定：0 - 贬值

* `path` {string|Buffer|URL}
* `mode` {integer}
* `callback` {Function}
* `err` {Error|AggregateError}

更改符号链接上的权限。除可能的例外外，回调函数的完成没有实参。

此方法只在 macOS 上执行。

详见 POSIX lchmod(2)文档。

### `fs.lchown(path, uid, gid, callback)`

* `path` {string|Buffer|URL}
* `uid` {integer}
* `gid` {integer}
* `callback` {Function}
* `err` {Error}

设置符号链接的拥有者。除可能的例外外，回调函数的完成没有实参。

详见 POSIX lchown(2)文档。

### `fs.lutimes(path, atime, mtime, callback)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* `callback` {Function}
* `err` {Error}

以与 [`fs.utimes()`][] 相同的方式更改一个文件的存取和修改时间，区别在于如果路径指的是符号链接，那么链接就不会被贬低：相反，符号链接本身的时间戳会被更改。

除可能的例外外，回调函数的完成没有实参。

### `fs.link(existingPath, newPath, callback)`

* `existingPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}
* `callback` {Function}
* `err` {Error}

从 `existingPath` 到 `newPath` 创建新链接。详见 POSIX 链接(2)文档。  除可能的例外外，回调函数的完成没有实参。

### `fs.lstat(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `callback` {Function}
* `err` {Error}
* `stats` {fs.Stats}

获取 {fs.Stats} 用于路径中提及的符号链接。  回调函数得到两个实参 `(err, stats)`，其中 `stats` 是 {fs.Stats} 对象。  `lstat()` 与 `stat()` 相同，只是如果 `path` 是一个符号链接，那么链接本身是 stat-ed 的，而不是它提到的文件。

详见 POSIX lstat(2)文档。

### `fs.mkdir(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object|integer}
* `recursive` {boolean} ** 过失：** `false`
* `mode` {string|integer} 不支持在 Windows 上使用。 详情见 [File modes][]。** 过失：** `0o777`。
* `callback` {Function}
* `err` {Error}
* `path` {string|undefined} 仅在创建目录时，`recursive` 设置为 `true` 时才显示。

同步创建目录。

回调函数被赋予了可能的例外，如果 `recursive` 是 `true`，则创建的第一个目录路径 `(err[, path])`.  `path` 在 `recursive` 是 `true` 时仍然可以成为 `undefined`，如果没有创建目录(例如，如果它以前是创建的)。

可选的 `options` 实参可以是指定 `mode`(permission and sticky bits)的整数，也可以是带有 `mode` 属性和 `recursive` 属性的对象，表示是否应该创建母目录。当 `path` 是一个存在目录时，调用 `fs.mkdir()` 只会在 `recursive` 是假的时产生错误。如果 `recursive` 是假的，而且目录存在，则会出现 `EEXIST` 错误。

```mjs
import { mkdir } from 'node:fs';

// Create ./tmp/a/apple, regardless of whether ./tmp and ./tmp/a exist.
mkdir('./tmp/a/apple', { recursive: true }, (err) => {
  if (err) throw err;
});
```

> 代码注释译文　创建./tmp/a/apple，无论./tmp 和./tmp/a 是否存在./tmp/a。

在 Windows 上，使用根目录上的 `fs.mkdir()`，即使有复发，也会造成错误：

```mjs
import { mkdir } from 'node:fs';

mkdir('/', { recursive: true }, (err) => {
  // => [Error: EPERM: operation not permitted, mkdir 'C:\']
});
```

详见 POSIX mkdir(2)文档。

### `fs.mkdtemp(prefix[, options], callback)`

* `prefix` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `callback` {Function}
* `err` {Error}
* `directory` {string|Buffer}

创建一个独特的临时目录。

生成六个随机字符，以附加在需要的 `prefix` 后面，以创建一个独特的临时目录。由于平台不一致，避免在 `prefix` 中跟踪 `X` 字符。一些平台，特别是 BSD 可以返回超过六个随机字符，用随机字符替换 `prefix` 中跟踪的 `X` 字符。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定要使用的字符编码的 `encoding` 属性的对象。

创建的目录路径被传递到回调函数的第二个参数。如果 `encoding` 是 `'buffer'`，那么产生的目录路径会作为 {Buffer} 传递。  否则，路径会使用指定的编码作为 {string} 传递。

```mjs
import { mkdtemp } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

mkdtemp(join(tmpdir(), 'foo-'), (err, directory) => {
  if (err) throw err;
  console.log(directory);
  // Prints: /tmp/foo-itXde2 or C:\Users\...\AppData\Local\Temp\foo-itXde2
});
```

> 代码注释译文　打印：/tmp/ foo- itXde2 或 C：\ Users\...\ AppData\ Local\ Temp\ foo- itXde2。

`fs.mkdtemp()` 方法将直接将随机选择的六个字符附加到 `prefix` 字符串上。  例如，给定目录 `/tmp`，如果其意图是创建临时目录_在_内部 `/tmp`，则 `prefix` 最终必须使用一个跟踪平台的路径分隔符( `require('node:path').sep` )。

```mjs
import { tmpdir } from 'node:os';
import { mkdtemp } from 'node:fs';

// The parent directory for the new temporary directory
const tmpDir = tmpdir();

// This method is *INCORRECT*:
mkdtemp(tmpDir, (err, directory) => {
  if (err) throw err;
  console.log(directory);
  // Will print something similar to `/tmpabc123`.
  // A new temporary directory is created at the file system root
  // rather than *within* the /tmp directory.
});

// This method is *CORRECT*:
import { sep } from 'node:path';
mkdtemp(`${tmpDir}${sep}`, (err, directory) => {
  if (err) throw err;
  console.log(directory);
  // Will print something similar to `/tmp/abc123`.
  // A new temporary directory is created within
  // the /tmp directory.
});
```

> 代码注释译文　新临时目录的父目录 ｜ 此方法是 * INCORRECT *： ｜ 将会打印出类似 `/tmpabc123` 的东西。 ｜ 文件系统根创建了新的临时目录 ｜ 而不是 * 在/tmp 目录中。 ｜ 此方法是 * CORRECT *： ｜ 将会打印出类似 `/tmp/abc123` 的东西。 ｜ 内部创建了新的临时目录 ｜ /tmp 目录。

### `fs.open(path[, flags[, mode]], callback)`

* `path` {string|Buffer|URL}
* `flags` {string|number} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `mode` {string|integer} ** 默认：** `0o666`(可读和可写)
* `callback` {Function}
* `err` {Error}
* `fd` {integer}

同步文件打开。详见 POSIX 开放(2)文档。

`mode` 设置文件模式(permission and sticky bits)，但只有在文件创建时才使用。  在 Windows 上，只有写权限可以被操纵;参见 [`fs.chmod()`][]。

回调函数得到两个实参 `(err, fd)`。

一些字符(`< > : " / \ | ? *`)在 Windows 下保留，由 [Naming Files, Paths, and Namespaces][] 记录。  NTFS 下，如果文件名包含一个冒号，Node.js 会打开一个文件系统流，如 [此 MSDN 页][MSDN-Using-Streams] 描述的那样。

基于 `fs.open()` 的函数也展现了这种行为：`fs.writeFile()`，`fs.readFile()` 等。

### `fs.openAsBlob(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `type` {string} 双胞胎的可选 mime 类型。
* 返回：{Promise} 成功时带有 {Blob} 的功能。

返回一个 {Blob}，其数据由给定文件支持。

{Blob} 创建后，文件不得修改。任何修改都会使 {Blob} 数据读取失败，导致 `DOMException` 错误。  `Blob` 创建时同步文件上的 stat 操作，在每次读取前，以便检测文件数据是否在磁盘上修改过。

```mjs
import { openAsBlob } from 'node:fs';

const blob = await openAsBlob('the.file.txt');
const ab = await blob.arrayBuffer();
blob.stream();
```

```cjs
const { openAsBlob } = require('node:fs');

(async () => {
  const blob = await openAsBlob('the.file.txt');
  const ab = await blob.arrayBuffer();
  blob.stream();
})();
```

### `fs.opendir(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `bufferSize` {number} 从目录读取时内部缓冲的目录条目数。 更高的值可以提高性能，但内存使用率更高。** 默认：** `32`
* `recursive` {boolean} ** 过失：** `false`
* `callback` {Function}
* `err` {Error}
* `dir` {fs.Dir}

同步打开目录。详见 POSIX 开源目录(3)文档。

创建一个 {fs.Dir}，其中包含所有进一步的函数，用于从目录读取和清理目录。

`encoding` 选项在打开目录和随后的读操作时设置了 `path` 的编码。

### `fs.read(fd, buffer, offset, length, position, callback)`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView} 数据将被写入的缓冲器。
* `offset` {integer} `buffer` 中的位置，用于写入数据。
* `length` {integer} 读取的字节数。
* `position` {integer|bigint|null} 指定从文件中读取的开始位置。如果 `position` 是 `null` 或 `-1 `，则数据会从当前文件位置读取，文件位置会更新。  如果 `position` 是非负整数，则文件位置不变。
* `callback` {Function}
* `err` {Error}
* `bytesRead` {integer}
* `buffer` {Buffer}

从 `fd` 指定的文件中读取数据。

回调函数是三张实参，`(err, bytesRead, buffer)` 的

如果文件不同时修改，则在读取的字节数为零时，文件的结尾即达到。

如果这个方法被引用为它的 [`util.promisify()`][] ed 版本，它会返回一个带有 `bytesRead` 和 `buffer` 属性的 `Object` 的许诺。

`fs.read()` 方法读取文件描述符(`fd` )指定文件中的数据。  `length` 实参表示 Node.js 将尝试从内核读取的最大字节数。  然而，由于各种原因，实际字节数读(`bytesRead`)可能低于指定的 `length`。

例如：

* 如果文件短于指定的 `length`，`bytesRead` 将被设定为已读字节的实际数。
* 如果文件在缓冲器可以填充之前遇到 EOF(文件的结尾)，Node.js 会读取所有可用的字节直到遇到 EOF，回调函数中的 `bytesRead` 参数会表示实际读取的字节数，可能少于指定的 `length`。
* 如果文件位于一个慢网络 `filesystem` 上或在读取过程中遇到任何其他问题，`bytesRead` 可以低于指定的 `length`。

因此，在使用 `fs.read()` 时，必须检查 `bytesRead` 值，以确定从文件中实际读取的字节数。  根据应用程序逻辑，你可能需要处理 `bytesRead` 低于指定的 `length` 的大小写，例如，如果你需要最小的字节，则将读取的调用包成循环。

这种行为与 POSIX `preadv2` 函数类似。

### `fs.read(fd[, options], callback)`

* `fd` {integer}
* `options` {Object}
* `buffer` {Buffer|TypedArray|DataView} ** 过失：** `Buffer.alloc(16384)`
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesRead` {integer}
* `buffer` {Buffer}

与 [`fs.read()`][] 函数类似，本版本取一个可选的 `options` 对象。  如果没有指定 `options` 对象，它将默认存在上述值。

### `fs.read(fd, buffer[, options], callback)`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView} 数据将被写入的缓冲器。
* `options` {Object}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesRead` {integer}
* `buffer` {Buffer}

与 [`fs.read()`][] 函数类似，本版本取一个可选的 `options` 对象。  如果没有指定 `options` 对象，它将默认存在上述值。

### `fs.readdir(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `withFileTypes` {boolean} ** 过失：** `false`
* `recursive` {boolean} 如果 `true`，则以递归方式读取目录的内容。  在递归模式下，它会列出所有文件，子文件和目录。 ** Default：** `false`。
* `callback` {Function}
* `err` {Error}
* `files` {string\[]|Buffer\[]|fs.Dirent\[]}

读取目录的内容。回调函数得到两个实参 `(err, files)`，其中 `files` 是目录中文件名称的数组，不包括 `'.'` 和 `'..'`。

详见 POSIX readdir(3)文档。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定编码的 `encoding` 属性的对象，指定了用于传递到回调函数的文件名的字符编码。  如果 `encoding` 被设定为 `'buffer'`，则返回的文件名将作为 {Buffer} 对象传递。

如果 `options.withFileTypes` 被设定为 `true`，`files` 数组将包含 {fs.Dirent} 对象。

### `fs.readFile(path[, options], callback)`

* `path` {string|Buffer|URL|integer} 文件名或文件描述符
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `null`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `signal` {AbortSignal} 允许中止一个在建工程 readFile
* `buffer` {Buffer|TypedArray|DataView|Function} 读取的缓冲器，或用返回缓冲器的文件大小调用的函数。
* `callback` {Function}
* `err` {Error|AggregateError}
* `data` {string|Buffer}

同步读取文件的全部内容。

```mjs
import { readFile } from 'node:fs';

readFile('/etc/passwd', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

回调函数通过两个实参 `(err, data)`，其中 `data` 是文件的内容。

如果没有指定编码，则返回原始缓冲。

如果提供了 `buffer`，但没有指定编码，返回的 {Buffer} 就是仅包含读取的字节的所提供缓冲器的视图。  如果提供的缓冲器太小，无法包含整个文件，则回调函数被调用时会出现错误。

如果 `options` 是字符串，则指定编码：

```mjs
import { readFile } from 'node:fs';

readFile('/etc/passwd', 'utf8', callback);
```

当路径是一个目录时，`fs.readFile()` 和 [`fs.readFileSync()`][] 的行为是平台特有的。  在 macOS，Linux，和 Windows 上，将返回一个错误。在 FreeBSD 上，将返回目录内容的表示。

```mjs
import { readFile } from 'node:fs';

// macOS, Linux, and Windows
readFile('<directory>', (err, data) => {
  // => [Error: EISDIR: illegal operation on a directory, read <directory>]
});

//  FreeBSD
readFile('<directory>', (err, data) => {
  // => null, <data>
});
```

> 代码注释译文　macOS，Linux，和 Windows 数据

使用 `AbortSignal` 中止正在处理的请求是可能的。如果请求被中止，回调函数将使用 `AbortError` 调用：

```mjs
import { readFile } from 'node:fs';

const controller = new AbortController();
const signal = controller.signal;
readFile(fileInfo[0].name, { signal }, (err, buf) => {
  // ...
});
// When you want to abort the request
controller.abort();
```

> 代码注释译文　想要中止请求时

`fs.readFile()` 函数缓冲整个文件。 尽可能降低内存成本，可能时更喜欢通过 `fs.createReadStream()` 流线化。

中止一个正在进行的请求不会中止单个操作系统的请求，而是中止内部缓冲 `fs.readFile` 的实现。

使用预分配缓冲的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs';

const buf = Buffer.alloc(16384);
readFile('/path/to/file', { buffer: buf }, (err, data) => {
  if (err) throw err;
  console.log(data); // A view over `buf` containing only the bytes read
});
```

> 代码注释译文　`buf` 上方的视图，仅包含字节已读

使用函数返回缓冲器的 `buffer` 选项的例子：

```mjs
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs';

readFile('/path/to/file', {
  buffer: (size) => Buffer.alloc(size),
}, (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

#### 文件描述符

1. 任何指定的文件描述符都需支持读取。
2. 如果文件描述符被指定为 `path`，则不会关闭
自动。
3. 读取将从当前位置开始。  例如，如果文件
已经用文件描述符读到 `'Hello World'` 和 6 字节，使用相同的文件描述符调用 `fs.readFile()`，将给出 `'World'`，而不是 `'Hello World'`。

#### 业绩考量

`fs.readFile()` 方法同步读取文件内容为内存一次一个块，使事件循环可以在每个块之间转动。这使得读取操作对可能使用基础的 libuv 线程池的其他活动影响较小，但意味着读取完整文件进入内存需要更长的时间。

附加读取的间接费用在不同系统上可以有很大差异，取决于是否读取文件的类型。如果文件类型不是常规文件(例如管道)，Node.js 无法确定实际文件大小，则每个读取操作都会加载到 64 KiB 的数据上。将正则文件改为将处理 512 KiB 的数据。

对于需要快速读取文件内容的应用程序，最好直接使用 `fs.read()`，并用于应用代码，以管理读取文件本身的全部内容。

Node.js GitHub issue [#25741][] 提供了更多信息和 `fs.readFile()` 对于不同 Node.js 版本的多个文件大小的性能的详细分析。

### `fs.readlink(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `callback` {Function}
* `err` {Error}
* `linkString` {string|Buffer}

读取 `path` 提到的符号链接的内容。回调函数得到两个实参 `(err, linkString)`。

详见 POSIX 读 link(2)文档。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定编码的 `encoding` 属性的对象，指定了传递到回调函数的链接路径所使用的字符编码。  如果 `encoding` 被设定为 `'buffer'`，则返回的链接路径将作为 {Buffer} 对象传递。

### `fs.readv(fd, buffers[, position], callback)`

* `fd` {integer}
* `buffers` {ArrayBufferView\[]}
* `position` {integer|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesRead` {integer}
* `buffers` {ArrayBufferView\[]}

从 `fd` 指定的文件中读取，并使用 `readv()` 写入 `ArrayBufferView` s 中的数组。

`position` 是文件开头的冲抵，从该文件中读取数据。如果 `typeof position !== 'number'`，则数据将从当前位置读取。

回调函数将获得三个实参：`err`，`bytesRead`，和 `buffers`.  `bytesRead` 是从文件中读取到多少字节。

如果这个方法被引用为它的 [`util.promisify()`][] ed 版本，它会返回一个带有 `bytesRead` 和 `buffers` 属性的 `Object` 的许诺。

### `fs.realpath(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `callback` {Function}
* `err` {Error}
* `resolvedPath` {string|Buffer}

通过解析 `.`，`..`，以及符号链接，同步计算犬科路径名。

犬形路径名不一定是独一无二的。 硬链接和绑定挂载可以通过许多路径名来暴露一个文件系统实体。

这个函数的行为类似 realpath(3)，但有一些例外：

1. 在对案件不敏感的文件系统中没有进行案件转换。

2. 符号链接的最大数量是平台独立和一般
(much) 高于本土现实主义(3)执行支持的。

`callback` 得到两个实参 `(err, resolvedPath)`. 可能使用 `process.cwd` 来解决相对路径。

仅支持可转换为 UTF8 字符串的路径。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定编码的 `encoding` 属性的对象，指定了传递到回调函数的路径所使用的字符编码。  如果 `encoding` 设置为 `'buffer'`，返回的路径将作为 {Buffer} 对象传递。

如果 `path` 解析为套接字或管道，函数将返回该对象的系统依赖名称。

不存在的路径导致 ENOENT 错误。`error.path` 是绝对文件路径。

### `fs.realpath.native(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `callback` {Function}
* `err` {Error}
* `resolvedPath` {string|Buffer}

同步现实路径(3)。

`callback` 得到两个实参 `(err, resolvedPath)`。

仅支持可转换为 UTF8 字符串的路径。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定编码的 `encoding` 属性的对象，指定了传递到回调函数的路径所使用的字符编码。  如果 `encoding` 设置为 `'buffer'`，返回的路径将作为 {Buffer} 对象传递。

在 Linux 上，当 Node.js 与 musl libc 连接时，procfs 文件系统必须挂载在 `/proc` 上，才能使这个函数工作。 Glibc 没有这个限制。

### `fs.rename(oldPath, newPath, callback)`

* `oldPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}
* `callback` {Function}
* `err` {Error}

`oldPath` 同步重命名文件为 `newPath` 提供的路径名。如果 `newPath` 已经存在，则会被覆盖。如果 `newPath` 存在目录，则会错误被提出。除可能的例外外，回调函数的完成没有实参。

另见：重命名(2)。

```mjs
import { rename } from 'node:fs';

rename('oldFile.txt', 'newFile.txt', (err) => {
  if (err) throw err;
  console.log('Rename complete!');
});
```

### `fs.rmdir(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 在每次尝试时都会用 `retryDelay` 毫秒更长的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归目录删除。  在递归模式下，操作在失败时进行重试。** 默认：** `false`。 ** 已折旧。**
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。
* `callback` {Function}
* `err` {Error}

同步 Rmdir(2)。 星洲网。  除可能的例外外，回调函数的完成没有实参。

使用文件上的 `fs.rmdir()`(不是目录)导致 Windows 上 `ENOENT` 错误和 POSIX 上 `ENOTDIR` 错误。

要获得类似 `rm -rf` Unix 命令的行为，使用 [`fs.rm()`][] 与选项 `{ recursive: true, force: true }`。

### `fs.rm(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `force` {boolean} 当 `true` 时，如果 `path` 不存在，则例外会被忽略。 ** 过失：** `false`。
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 会在每次尝试时用一个较长的 `retryDelay` 毫秒的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归除去。  在递归模式操作中，在失败时进行重试。 ** 默认：** `false`。
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。
* `callback` {Function}
* `err` {Error}

同步删除文件和目录(以标准 POSIX `rm` 工具模式)。  除可能的例外外，回调函数的完成没有实参。

### `fs.stat(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `throwIfNoEntry` {boolean} 如果没有文件系统条目，是否将丢弃例外，而不是返回 `undefined`。** 默认：** `true`。
* `callback` {Function}
* `err` {Error}
* `stats` {fs.Stats}

同步调制(2)。  回调函数得到两个实参 `(err, stats)`，其中 `stats` 是 {fs.Stats} 对象。

如果出现错误，`err.code` 将是 [Common System Errors][] 之一。

[`fs.stat()`][] 跟随符号链接。 使用 [`fs.lstat()`][] 来查看链接本身。

使用 `fs.stat()` 在调用 `fs.open()`，`fs.readFile()`，或 `fs.writeFile()` 前检查文件是否存在是不推荐的。  相反，用户代码应该直接打开/读/写文件，如果文件不可用，则处理提出的错误。

要检查文件是否存在，之后不操纵它，建议使用 [`fs.access()`][]。

例如，考虑到以下目录结构：

```text
- txtDir
-- file.txt
- app.js
```

下一个程序将检查给定路径的状态：

```mjs
import { stat } from 'node:fs';

const pathsToCheck = ['./txtDir', './txtDir/file.txt'];

for (let i = 0; i < pathsToCheck.length; i++) {
  stat(pathsToCheck[i], (err, stats) => {
    console.log(stats.isDirectory());
    console.log(stats);
  });
}
```

由此得出的产出将类似于：

```console
true
Stats {
  dev: 16777220,
  mode: 16877,
  nlink: 3,
  uid: 501,
  gid: 20,
  rdev: 0,
  blksize: 4096,
  ino: 14214262,
  size: 96,
  blocks: 0,
  atimeMs: 1561174653071.963,
  mtimeMs: 1561174614583.3518,
  ctimeMs: 1561174626623.5366,
  birthtimeMs: 1561174126937.2893,
  atime: 2019-06-22T03:37:33.072Z,
  mtime: 2019-06-22T03:36:54.583Z,
  ctime: 2019-06-22T03:37:06.624Z,
  birthtime: 2019-06-22T03:28:46.937Z
}
false
Stats {
  dev: 16777220,
  mode: 33188,
  nlink: 1,
  uid: 501,
  gid: 20,
  rdev: 0,
  blksize: 4096,
  ino: 14214074,
  size: 8,
  blocks: 8,
  atimeMs: 1561174616618.8555,
  mtimeMs: 1561174614584,
  ctimeMs: 1561174614583.8145,
  birthtimeMs: 1561174007710.7478,
  atime: 2019-06-22T03:36:56.619Z,
  mtime: 2019-06-22T03:36:54.584Z,
  ctime: 2019-06-22T03:36:54.584Z,
  birthtime: 2019-06-22T03:26:47.711Z
}
```

### `fs.statfs(path[, options], callback)`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.StatFs} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `callback` {Function}
* `err` {Error}
* `stats` {fs.StatFs}

同步统计图(2)。 返回包含 `path` 的挂载文件系统的信息。回调函数得到两个实参 `(err, stats)`，其中 `stats` 是 {fs.StatFs} 对象。

如果出现错误，`err.code` 将是 [Common System Errors][] 之一。

### `fs.symlink(target, path[, type], callback)`

* `target` {string|Buffer|URL}
* `path` {string|Buffer|URL}
* `type` {string|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}

创建名为 `path` 的链接，指向 `target`。除可能的例外外，回调函数的完成没有实参。

详见 POSIX 符号链接(2)号文件。

`type` 实参只可在 Windows 上使用，在其他平台上被忽略。它可以设置为 `'dir'`，`'file'`，或 `'junction'`。如果 `type` 实参是 `null`，Node.js 会自动检测 `target` 类型，并使用 `'file'` 或 `'dir'`。如果 `target` 不存在，则 `'file'` 会被使用。Windows 交叉点要求目的地路径是绝对的。在使用 `'junction'` 时，`target` 实参会自动正常化为绝对路径。NTFS 卷上的交汇点只能指目录。

相对目标与链接的母目录相对。

```mjs
import { symlink } from 'node:fs';

symlink('./mew', './mewtwo', callback);
```

上述例子创建了一个符号链接 `mewtwo`，它指向同一目录中的 `mew`：

```bash
$ tree .
.
├── mew
└── mewtwo -> ./mew
```

### `fs.truncate(path[, len], callback)`

* `path` {string|Buffer|URL}
* `len` {integer} ** 过失：** `0`
* `callback` {Function}
* `err` {Error|AggregateError}

截断文件。除可能的例外外，回调函数的完成没有实参。  文件描述符也可以作为第一个实参通过。  在这种情况下，`fs.ftruncate()` 被叫作。

```mjs
import { truncate } from 'node:fs';
// Assuming that 'path/file.txt' is a regular file.
truncate('path/file.txt', (err) => {
  if (err) throw err;
  console.log('path/file.txt was truncated');
});
```

> 代码注释译文　假设“ path/ file.txt” 是普通文件。

```cjs
const { truncate } = require('node:fs');
// Assuming that 'path/file.txt' is a regular file.
truncate('path/file.txt', (err) => {
  if (err) throw err;
  console.log('path/file.txt was truncated');
});
```

> 代码注释译文　假设“ path/ file.txt” 是普通文件。

过文件描述符会贬值，并可能导致未来抛出错误。

详见 POSIX 短调(2)文档。

### `fs.unlink(path, callback)`

* `path` {string|Buffer|URL}
* `callback` {Function}
* `err` {Error}

同步删除一个文件或符号链接。  除可能的例外外，回调函数的完成没有实参。

```mjs
import { unlink } from 'node:fs';
// Assuming that 'path/file.txt' is a regular file.
unlink('path/file.txt', (err) => {
  if (err) throw err;
  console.log('path/file.txt was deleted');
});
```

> 代码注释译文　假设“ path/ file.txt” 是普通文件。

`fs.unlink()` 将无法在目录上工作，无论是空的还是其它的。要删除目录，请使用 [`fs.rmdir()`][]。

详见 POSIX unlink(2)文档。

### `fs.unwatchFile(filename[, listener])`

* `filename` {string|Buffer|URL}
* `listener` {Function} 选择，一个以前使用 `fs.watchFile()` 附加的听器

停止监视 `filename` 上的更改。如果指定 `listener`，则只删除特定的听众。  否则，_所有_听众被移除，有效停止观看 `filename`。

使用文件名调用 `fs.unwatchFile()` 是一个不监视，而不是错误。

使用 [`fs.watch()`][] 比 `fs.watchFile()` 和 `fs.unwatchFile()` 效率更高。 在可能的情况下，应使用 `fs.watch()`，而不是 `fs.watchFile()` 和 `fs.unwatchFile()`。

### `fs.utimes(path, atime, mtime, callback)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* `callback` {Function}
* `err` {Error}

更改 `path` 引用对象的文件系统时间戳。

`atime` 和 `mtime` 实参遵循这些规则：

* 值可以是代表以秒，`Date` s 为单位的 Unix 时间的数值，也可以是像 `'123456789.0'` 一样的数值字符串。
* 如果该值不能转换成数字，或者是 `NaN`，`Infinity`，或者 `-Infinity`，则会抛出一个 `Error`。

### `fs.watch(filename[, options][, listener])`

* `filename` {string|Buffer|URL}
* `options` {string|Object}
* `persistent` {boolean} 表示进程是否应该继续运行，只要文件被监视。** 默认：** `true`。
* `recursive` {boolean} 表示是否应当监视所有子目录，还是只监视当前目录。  这适用于指定目录时，并且只在支持的平台上使用(见 [caveats][])。 ** Default：** `false`。
* `encoding` {string} 指定要用于文件名传递给听者的文件名的字符编码。** Default：** `'utf8'`。
* `signal` {AbortSignal} 允许关闭以中止 Signal 的监视器。
* `throwIfNoEntry` {boolean} 表示当路径不存在时是否应当抛出例外。** 默认：** `true`。
* `ignore` {string|RegExp|Function|Array} 模式可以忽略。字符串是 glob 模式(使用 [`minimatch`][])，RegExp 模式会对照文件名进行测试，函数接收文件名并返回 `true` 以忽略。** Default：** `undefined`。
* `listener` {Function|undefined} ** 过失：** `undefined`
* `eventType` {string}
* `filename` {string|Buffer|null}
* 回返：{fs.FSWatcher}

监视 `filename` 上的更改，其中 `filename` 是文件或目录。

第二实参是可选的。  如果 `options` 是以字符串提供，则指定 `encoding`。否则 `options` 应作为对象传。

收听者回调函数获得两个实参 `(eventType, filename)`.  `eventType` 是 `'rename'` 或 `'change'`，`filename` 是触发事件的文件名称。

在大多数平台上，每当目录中出现或消失文件名时，`'rename'` 都会被释放。

收听者回调函数附着在 {fs.FSWatcher} 发射的 `'change'` 事件上，但与 `eventType` 的 `'change'` 值不同。

如果 `signal` 被通过，中止相应的终止控制器将关闭返回的 {fs.FSWatcher}。

#### 洞穴洞穴

`fs.watch` API 平台之间并非 100%一致，在某些情况下无法使用。

在 Windows 上，如果被监视目录被移动或重新命名，则不会释放任何事件。 被监视目录删除时报告一个 `EPERM` 错误。

`fs.watch` API 对文件系统中的恶意行为不提供任何保护。  例如，在 Windows 上，它通过监测目录相对于特定文件的更改来实施。  这样可以替换文件，并且使用相同的文件名在新文件中报告更改的 fs。

##### 可用性

这个特性取决于基础操作系统提供了一种通知文件系统变化的方法。

* 在 Linux 系统中，这使用了 [`inotify(7)`][]。
* 在 BSD 系统上，这使用了 [`kqueue(2)`][]。
* 在 macOS 上，此选项用于文件的 [`kqueue(2)`][]，而目录的 [`FSEvents`][]。
* 在 SunOS 系统(包括 Solaris 和 SmartOS)上，这使用了 [`event ports`][]。
* 在 Windows 系统中，这个功能依赖于 [`ReadDirectoryChangesW`][]。
* 在 AIX 系统中，这个功能依赖于 [`AHAFS`][]，必须启用。
* 在 IBM i 系统中，此特性不支持。

如果由于某种原因基础功能无法提供，那么 `fs.watch()` 将无法达到函数，并可能抛出例外。例如，在网络文件系统(NFS，SMB 等)或主机文件系统上，在使用 Vagrant 或 Docker 等虚拟化软件时，观看文件或目录可能不可靠，在某些情况下也是不可能的。

仍然可以使用 `fs.watchFile()`，使用 stat 投票，但这个方法比较慢，可靠性较低。

##### inodes 代码

在 Linux 和 macOS 系统中，`fs.watch()` 解决了一条 [inode][] 的路径，并观看了 inode.  如果被监视路径被删除并重现，则被分配到一个新的 inode. 手表会发出删除事件，但会继续观看_原创_inode.  新模式的事件将不会被公布。这是预期的行为。

AIX 文件在文件的寿命上保留了相同的 inode. 保存和关闭 AIX 上一个被监视的文件将产生两个通知(一个用于添加新内容，一个用于截断)。

##### 文件名实参

回调函数中提供 `filename` 实参只在 Linux，macOS，Windows 和 AIX 上支持。 即使在支持的平台上，`filename` 也并不总是保证能够提供。  因此，不要假设回调函数中总是提供 `filename` 实参，如果是 `null`，则具有一定的倒置逻辑。

```mjs
import { watch } from 'node:fs';
watch('somedir', (eventType, filename) => {
  console.log(`event type is: ${eventType}`);
  if (filename) {
    console.log(`filename provided: ${filename}`);
  } else {
    console.log('filename not provided');
  }
});
```

### `fs.watchFile(filename[, options], listener)`

* `filename` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} ** 过失：** `false`
* `persistent` {boolean} ** 过失：** `true`
* `interval` {integer} ** 过失：** `5007`
* `listener` {Function}
* `current` {fs.Stats}
* `previous` {fs.Stats}
* 回返：{fs.StatWatcher}

注意 `filename` 上的更改。  每次访问文件时，回调函数 `listener` 都会被调用。

`options` 实参可以省略。  如果提供，它应该是对象。`options` 对象可能包含一个名为 `persistent` 的布尔值，表示进程是否应该随着文件的监视而继续运行。  `options` 对象可能指定一个 `interval` 属性，说明该目标应该以毫秒计的授精次数。

`listener` 得到两个实参，当前 stat 对象和上一个 stat 对象：

```mjs
import { watchFile } from 'node:fs';

watchFile('message.text', (curr, prev) => {
  console.log(`the current mtime is: ${curr.mtime}`);
  console.log(`the previous mtime was: ${prev.mtime}`);
});
```

这些统计对象为 `fs.Stat` 实例。如果 `bigint` 选项是 `true`，则这些对象中的数值被指定为 `BigInt` s。

要在文件修改时被通知，而不仅仅是访问，必须比较 `curr.mtimeMs` 和 `prev.mtimeMs`。

当 `fs.watchFile` 操作导致 `ENOENT` 错误时，它会一次引用听器，所有字段都零(或，对于日期，Unix Epoch)。  如果文件是稍后创建的，则会再次调用该听众，并带有最新的 stat 对象。  这是自 v0.10 以来功能的变化。

使用 [`fs.watch()`][] 比 `fs.watchFile` 和 `fs.unwatchFile` 效率更高。 在可能的情况下，应使用 `fs.watch`，而不是 `fs.watchFile` 和 `fs.unwatchFile`。

当 `fs.watchFile()` 所观看的文件消失和重新出现时，那么在第二次回调函数事件(文件的重新出现)中 `previous` 的内容将会与第一次回调函数事件(其消失)中 `previous` 的内容相同。

发生于：

* 删除文件，然后恢复
* 文件被重新命名，然后第二次重新命名为原名

### `fs.write(fd, buffer, offset[, length[, position]], callback)`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesWritten` {integer}
* `buffer` {Buffer|TypedArray|DataView}

将 `buffer` 写入 `fd` 指定的文件。

`offset` 确定要写入的缓冲部分，`length` 是一个指定要写入的字节数的整数。

`position` 是指从文件开头的抵消，该数据应当写到文件。  如果 `typeof position !== 'number'`，则数据会写在当前位置。  见 pwrite(2)。

回调函数将获得三个实参 `(err, bytesWritten, buffer)`，其中 `bytesWritten` 指定了从 `buffer` 写出多少_字节_。

如果这个方法被引用为它的 [`util.promisify()`][] ed 版本，它会返回一个带有 `bytesWritten` 和 `buffer` 属性的 `Object` 的许诺。

在同一个文件中多次使用 `fs.write()` 而不等待回调函数，是不安全的。 就此设想建议采用 [`fs.createWriteStream()`][]。

在 Linux 上，位置写入在文件以附件模式打开时不起作用。 内核忽略了位置实参，总是将数据附加到文件的结尾。

### `fs.write(fd, buffer[, options], callback)`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `options` {Object}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesWritten` {integer}
* `buffer` {Buffer|TypedArray|DataView}

将 `buffer` 写入 `fd` 指定的文件。

与上述 `fs.write` 函数类似，本版本取一个可选的 `options` 对象。  如果没有指定 `options` 对象，它将默认存在上述值。

### `fs.write(fd, string[, position[, encoding]], callback)`

* `fd` {integer}
* `string` {string}
* `position` {integer|null} ** 过失：** `null`
* `encoding` {string} ** 过失：** `'utf8'`
* `callback` {Function}
* `err` {Error}
* `written` {integer}
* `string` {string}

将 `string` 写入 `fd` 指定的文件。如果 `string` 不是字符串，则丢弃例外。

`position` 是指从文件开头的抵消，该数据应当写到文件。  `typeof position !== 'number'` 数据将在当前位置写入。见 pwrite(2)。

`encoding` 是预期的字符串编码。

回调函数将接收 `written` 指定需要写出多少_字节_通过字符串的实参 `(err, written, string)`. 已写入的字节不一定与所写入的字符串字符相同。  见 [`Buffer.byteLength`][]。

在同一个文件中多次使用 `fs.write()` 而不等待回调函数，是不安全的。 就此设想建议采用 [`fs.createWriteStream()`][]。

在 Linux 上，位置写入在文件以附件模式打开时不起作用。 内核忽略了位置实参，总是将数据附加到文件的结尾。

在 Windows 上，如果文件描述符连接到控制台(例如。`fd == 1` 或 `stdout`)，一个包含非 ASCII 字符的字符串默认不会被正确渲染，无论所使用的编码。可以通过使用 `chcp 65001` 命令更改活动代码页来配置控制台以正确渲染 UTF-8。详见 [chcp][] 文件。

### `fs.writeFile(file, data[, options], callback)`

* `file` {string|Buffer|URL|integer} 文件名或文件描述符
* `data` {string|Buffer|TypedArray|DataView}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'w'`。
* `flush` {boolean} 如果所有数据都成功写入文件，而 `flush` 是 `true`，`fs.fsync()` 用于冲洗数据。 ** Default：** `false`。
* `signal` {AbortSignal} 允许中止一个在建工程 writeFile
* `callback` {Function}
* `err` {Error|AggregateError}

`file` 是一个文件名时，将数据同步写入文件，如果文件已经存在，则替换它。`data` 可以是字符串或缓冲器。

当 `file` 是文件描述符时，行为类似于直接调用 `fs.write()`(建议使用)。 见下文关于使用文件描述符的说明。

如果 `data` 是缓冲器，则忽略 `encoding` 选项。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

```mjs
import { writeFile } from 'node:fs';
import { Buffer } from 'node:buffer';

const data = new Uint8Array(Buffer.from('Hello Node.js'));
writeFile('message.txt', data, (err) => {
  if (err) throw err;
  console.log('The file has been saved!');
});
```

如果 `options` 是字符串，则指定编码：

```mjs
import { writeFile } from 'node:fs';

writeFile('message.txt', 'Hello Node.js', 'utf8', callback);
```

在同一个文件中多次使用 `fs.writeFile()` 而不等待回调函数，是不安全的。 就此设想建议采用 [`fs.createWriteStream()`][]。

与 `fs.readFile` - `fs.writeFile` 类似，是一种方便方法，它执行多个 `write` 内调，以写入传递给它的缓冲器。  对于性能敏感码，考虑使用 [`fs.createWriteStream()`][]。

可以用 {AbortSignal} 来取消 `fs.writeFile()`。取消是"最佳努力"，一些数据很可能仍然有待写作。

```mjs
import { writeFile } from 'node:fs';
import { Buffer } from 'node:buffer';

const controller = new AbortController();
const { signal } = controller;
const data = new Uint8Array(Buffer.from('Hello Node.js'));
writeFile('message.txt', data, { signal }, (err) => {
  // When a request is aborted - the callback is called with an AbortError
});
// When the request should be aborted
controller.abort();
```

> 代码注释译文　当请求被中止时 - 回调函数被调用中止错误 ｜ 请求何时中止

中止一个正在进行的请求不会中止单个操作系统的请求，而是中止内部缓冲 `fs.writeFile` 的实现。

#### 使用 `fs.writeFile()` 与文件描述符组合

`file` 是文件描述符时，行为几乎与直接调用 `fs.write()` 相同，如：

```mjs
import { write } from 'node:fs';
import { Buffer } from 'node:buffer';

write(fd, Buffer.from(data, options.encoding), callback);
```

直接拨打 `fs.write()` 的区别在于，在某些不寻常的条件下，`fs.write()` 可能只写部分缓冲，需要重新测试才能写入剩余数据，而 `fs.writeFile()` 则在数据完全写入(或发生错误)之前重复。

由此而来的影响是造成混乱的一个共同根源。文件描述符案，文件没有被替换！数据不一定写到文件的开头，文件的原始数据可能保留在新写数据之前和(或)之后。

例如，如果 `fs.writeFile()` 连续两次被调用，首先写字符串 `'Hello'`，然后写字符串 `', World'`，文件将包含 `'Hello, World'`，可能包含一些文件的原始数据(取决于原始文件的大小，以及文件描述符的位置)。如果使用文件名而不是描述符，文件将保证只包含 `', World'`。

### `fs.writev(fd, buffers[, position], callback)`

* `fd` {integer}
* `buffers` {ArrayBufferView\[]}
* `position` {integer|null} ** 过失：** `null`
* `callback` {Function}
* `err` {Error}
* `bytesWritten` {integer}
* `buffers` {ArrayBufferView\[]}

使用 `writev()` 将 `ArrayBufferView` s 中的数组写入 `fd` 指定的文件。

`position` 是该数据应当写入的文件开头的偏移。  如果 `typeof position !== 'number'`，则数据会写在当前位置。

回调函数将获得三个实参：`err`，`bytesWritten`，和 `buffers`.  `bytesWritten` 是多少字节是写自 `buffers` 的。

如果此方法是 [`util.promisify()`][] ed，它返回一个 Promise 的 `Object`，并带有 `bytesWritten` 和 `buffers` 属性。

在同一个文件中多次使用 `fs.writev()` 而不等待回调函数，是不安全的。  对于这种情景，使用 [`fs.createWriteStream()`][]。

在 Linux 上，位置写入在文件以附件模式打开时不起作用。 内核忽略了位置实参，总是将数据附加到文件的结尾。

## 同步 API

同步 APIs 同步执行所有操作，阻断事件循环，直到操作完成或失败。

### `fs.accessSync(path[, mode])`

* `path` {string|Buffer|URL}
* `mode` {integer} ** 过失：** `fs.constants.F_OK`

同步测试用户对 `path` 指定文件或目录的权限。`mode` 实参是可选的整数，它指定了要执行的无障碍检查。`mode` 应该是 `fs.constants.F_OK` 值，或者由 `fs.constants.R_OK`，`fs.constants.W_OK` 中任何一个的位元 OR 和 `fs.constants.X_OK`(例如。`fs.constants.W_OK | fs.constants.R_OK` )。请检查 [File access constants][] 可能值为 `mode`。

如果任何访问权限检查失败，就会扔出一个 `Error`.  否则，方法会返回 `undefined`。

```mjs
import { accessSync, constants } from 'node:fs';

try {
  accessSync('etc/passwd', constants.R_OK | constants.W_OK);
  console.log('can read/write');
} catch (err) {
  console.error('no access!');
}
```

### `fs.appendFileSync(path, data[, options])`

* `path` {string|Buffer|URL|number} 文件名或文件描述符
* `data` {string|Buffer}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'a'`。
* `flush` {boolean} 如果 `true`，则在关闭前将底部的文件描述符冲洗。** 默认：** `false`。

同步将数据附加到文件，如果文件不存在，则创建它。`data` 可以是字符串或 {Buffer}。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

```mjs
import { appendFileSync } from 'node:fs';

try {
  appendFileSync('message.txt', 'data to append');
  console.log('The "data to append" was appended to file!');
} catch (err) {
  /* Handle the error */
}
```

如果 `options` 是字符串，则指定编码：

```mjs
import { appendFileSync } from 'node:fs';

appendFileSync('message.txt', 'data to append', 'utf8');
```

`path` 可以被指定为一个已经打开用于附加的文件描述符数字(使用 `fs.open()` 或 `fs.openSync()` )。  文件描述符不会自动关闭。

```mjs
import { openSync, closeSync, appendFileSync } from 'node:fs';

let fd;

try {
  fd = openSync('message.txt', 'a');
  appendFileSync(fd, 'data to append', 'utf8');
} catch (err) {
  /* Handle the error */
} finally {
  if (fd !== undefined)
    closeSync(fd);
}
```

### `fs.chmodSync(path, mode)`

* `path` {string|Buffer|URL}
* `mode` {string|integer}

详细信息请参见此 API：[`fs.chmod()`][] 同步版本的文档。

详见 POSIX chmod(2)文档。

### `fs.chownSync(path, uid, gid)`

* `path` {string|Buffer|URL}
* `uid` {integer}
* `gid` {integer}

同步更改文件的拥有者和组。返回 `undefined` 时。这是 [`fs.chown()`][] 的同步版本。

详见 POSIX 色素(2)文献。

### `fs.closeSync(fd)`

* `fd` {integer}

关闭文件描述符。返回 `undefined` 时。

在目前通过其他任何 `fs` 操作使用的任何文件描述符(`fd`)上调用 `fs.closeSync()`，可能导致未定义的行为。

详见 POSIX Close(2)文档。

### `fs.copyFileSync(src, dest[, mode])`

* 要复制的 `src` {string|Buffer|URL} 源文件名
* 复制操作的 `dest` {string|Buffer|URL} 目标文件名
* `mode` {integer} 用于复制操作的修改器。** 默认：** `0`。

同步复制 `src` 到 `dest`。默认情况下，如果 `dest` 已经存在，则会被覆盖。返回 `undefined` 时。Node.js 对复制操作的原子性没有保证。  如果在打开目的文件进行写入后发生错误，Node.js 将尝试删除目的。

符号链接被后面。如果 `src` 是一个符号链接，则目标文件会被复制。  如果 `dest` 是一个符号链接，则目标文件会被覆盖，除非 `mode` 包含 `fs.constants.COPYFILE_EXCL`。

`mode` 是指定复制操作行为的一种可选整数。  可以创建一个由两个或两个以上值的位元 OR 组成的掩码(例如。 `fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE` )。

* `fs.constants.COPYFILE_EXCL`：如果 `dest` 已经存在，复制操作将失败。
* `fs.constants.COPYFILE_FICLONE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，则使用倒置复制机制。
* `fs.constants.COPYFILE_FICLONE_FORCE`：复制操作将尝试创建复制-在写 reflink.  如果平台不支持复制-在写，那么操作将失败。

```mjs
import { copyFileSync, constants } from 'node:fs';

// destination.txt will be created or overwritten by default.
copyFileSync('source.txt', 'destination.txt');
console.log('source.txt was copied to destination.txt');

// By using COPYFILE_EXCL, the operation will fail if destination.txt exists.
copyFileSync('source.txt', 'destination.txt', constants.COPYFILE_EXCL);
```

> 代码注释译文　目的地.txt 默认将创建或覆盖。 ｜ 通过使用 COPYFILE_EXCL，如果 goin.txt 存在，操作将失败。

### `fs.cpSync(src, dest[, options])`

* `src` {string|URL} 源路径复制。
* `dest` {string|URL} 目标路径复制到。
* `options` {Object}
* `dereference` {boolean} 调试符号链接。 ** 过失：** `false`。
* `force` 为 `false` 时的 `errorOnExist` {boolean}，且目的地存在，丢出一个错误。 ** 默认：** `false`。
* `filter` {Function} 函数用来过滤复制的文件/目录。 返回 `true` 复制项目，`false` 忽略。  当忽略目录时，其全部内容也会被跳过。** 默认：** `undefined`
* `src` {string} 源路径复制。
* `dest` {string} 目标路径复制到。
* 返回：{boolean} 任何非 `Promise` 值，对 `boolean` 具有强制性。
* `force` {boolean} 覆盖已有的文件或目录。  如果你设置为错误，且目标存在，复制操作会忽略错误。使用 `errorOnExist` 选项来改变此行为。** 默认：** `true`。
* `mode` {integer} 用于复制操作的修改器。** 默认：** `0`。见 [`fs.copyFileSync()`][] 旗的 `mode` 旗。
* `preserveTimestamps` {boolean} 当 `src` 的 `true` 倍贴图会保存下来时。 ** default：** `false`。
* `recursive` {boolean} 复制目录递归 ** 默认：** `false`
* `verbatimSymlinks` {boolean} 当 `true` 时，符号链接的路径解析会跳过。** 默认：** `false`

同步复制整个目录结构从 `src` 到 `dest`，包括子目录和文件。

当将一个目录复制到另一个目录时，globs 不支持，行为类似于 `cp dir1/ dir2/`。

### `fs.existsSync(path)`

* `path` {string|Buffer|URL}
* 回返：{boolean}

如果路径存在，则返回 `true`，否则返回 `false`。

详细信息请参见此 API：[`fs.exists()`][] 同步版本的文档。

`fs.exists()` 被贬值，但 `fs.existsSync()` 没有。  `callback` 参数至 `fs.exists()` 接受与其他 Node.js 回调函数不一致的参数。  `fs.existsSync()` 不使用回调函数。

```mjs
import { existsSync } from 'node:fs';

if (existsSync('/etc/passwd'))
  console.log('The path exists.');
```

### `fs.fchmodSync(fd, mode)`

* `fd` {integer}
* `mode` {string|integer}

设置文件的权限。返回 `undefined` 时。

详见 POSIX fchmod(2)文档。

### `fs.fchownSync(fd, uid, gid)`

* `fd` {integer}
* `uid` {integer} 该文件的新所有者用户代码。
* `gid` {integer} 该文件的新组的组名 ID。

设置文件的拥有者。返回 `undefined` 时。

详见 POSIX fchown(2)文档。

### `fs.fdatasyncSync(fd)`

* `fd` {integer}

将当前与文件相关的 I/O 操作全部排队到操作系统的同步 I/O 完成状态。 详情请参考 POSIX fdatasync(2)文档。 返回 `undefined` 时。

### `fs.fstatSync(fd[, options])`

* `fd` {integer}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* 回返：{fs.Stats}

获取 {fs.Stats} 为文件描述符。

详见 POSIX fstat(2)文档。

### `fs.fsyncSync(fd)`

* `fd` {integer}

请求将打开的文件描述符的所有数据冲入存储设备。具体实施是操作系统和装置特定。 详见 POSIX fsync(2)文档。 返回 `undefined` 时。

### `fs.ftruncateSync(fd[, len])`

* `fd` {integer}
* `len` {integer} ** 过失：** `0`

截断文件描述符返回 `undefined` 时。

详细信息请参见此 API：[`fs.ftruncate()`][] 同步版本的文档。

### `fs.futimesSync(fd, atime, mtime)`

* `fd` {integer}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}

[`fs.futimes()`][] 的同步版本。返回 `undefined` 时。

### `fs.globSync(pattern[, options])`

* `pattern` {string|string\[]}
* `options` {Object}
* `cwd` {string|URL} 当前的工作目录。** 默认：** `process.cwd()`
* `exclude` {Function|string\[]} 函数用来过滤文件/目录或要排除的 glob 模式列表。  如果提供了函数，则返回 `true` 以排除该物品，`false` 以包括该物品。** 过失：** `undefined`。
* `followSymlinks` {boolean} 当 `true` 时，在扩展 `**` 模式时会遵循目录的符号链接。 ** Default：** `false`。
* `withFileTypes` {boolean} `true` 如果 glob 返回路径为 Dirents，`false` 则另作别处。** 默认：** `false`。
* 返回：匹配模式的文件的 {string\[]} 路径。

`followSymlinks` 启用时，检测到的符号链接周期不会递归性地穿行。

```mjs
import { globSync } from 'node:fs';

console.log(globSync('**/*.js'));
```

```cjs
const { globSync } = require('node:fs');

console.log(globSync('**/*.js'));
```

### `fs.lchmodSync(path, mode)`

> 稳定：0 - 贬值

* `path` {string|Buffer|URL}
* `mode` {integer}

更改符号链接上的权限。返回 `undefined` 时。

此方法只在 macOS 上执行。

详见 POSIX lchmod(2)文档。

### `fs.lchownSync(path, uid, gid)`

* `path` {string|Buffer|URL}
* `uid` {integer} 该文件的新所有者用户代码。
* `gid` {integer} 该文件的新组的组名 ID。

设所有者为路径。 返回 `undefined` 时。

详见 POSIX lchown(2)文档。

### `fs.lutimesSync(path, atime, mtime)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}

更改 `path` 引用的符号链接的文件系统时间戳。返回 `undefined`，或者在参数不正确或操作失败时丢弃例外。这是 [`fs.lutimes()`][] 的同步版本。

### `fs.linkSync(existingPath, newPath)`

* `existingPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}

从 `existingPath` 到 `newPath` 创建新链接。详见 POSIX 链接(2)文档。 返回 `undefined` 时。

### `fs.lstatSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `throwIfNoEntry` {boolean} 如果没有文件系统条目，是否将丢弃例外，而不是返回 `undefined`。** 默认：** `true`。
* 回返：{fs.Stats}

获取 `path` 提到的符号链接的 {fs.Stats}。

详见 POSIX lstat(2)文档。

### `fs.mkdirSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object|integer}
* `recursive` {boolean} ** 过失：** `false`
* `mode` {string|integer} 不支持在 Windows 上。 ** 默认：** `0o777`。
* 回返：{string|undefined}

同步创建目录。返回 `undefined`，或者如果 `recursive` 是 `true`，那么第一个创建的目录路径。  这是 [`fs.mkdir()`][] 的同步版本。

详见 POSIX mkdir(2)文档。

### `fs.mkdtempSync(prefix[, options])`

* `prefix` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 回返：{string|Buffer}

返回创建的目录路径。如果 `encoding` 是 `'buffer'`，则生成的目录路径会作为 {Buffer} 返回。否则，路径会使用指定的编码作为 {string} 返回。

详细信息请参见此 API：[`fs.mkdtemp()`][] 同步版本的文档。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定要使用的字符编码的 `encoding` 属性的对象。

### `fs.mkdtempDisposableSync(prefix[, options])`

* `prefix` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{Object} 一个可支配对象：
* `path` {string|Buffer} 创建目录的路径。
* `remove` {Function} A 函数取消了创建的目录。
* `[Symbol.dispose]` {Function} 与 `remove` 相同。

返回 `path` 属性持有创建目录路径的可支配对象。如果 `encoding` 是 `'buffer'`，则 `path` 将是 {Buffer}。当对象被处理时，如果目录及其内容仍然存在，则会将其删除。如果目录无法删除，处理会丢出错误。对象有 `remove()` 方法，它会执行同样的任务。

关于明确资源管理的更多信息，请参见 [`using` 发言的 MDN 文件][`using`]。

详情见 [`fs.mkdtemp()`][] 号文件。

这个 API 没有基于回调函数的版本，因为它是设计用于与 [`using`][] 语法的。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定要使用的字符编码的 `encoding` 属性的对象。

### `fs.opendirSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `bufferSize` {number} 从目录读取时内部缓冲的目录条目数。 更高的值可以提高性能，但内存使用率更高。** 默认：** `32`
* `recursive` {boolean} ** 过失：** `false`
* 回返：{fs.Dir}

同步打开目录。见 Opendir(3)。

创建一个 {fs.Dir}，其中包含所有进一步的函数，用于从目录读取和清理目录。

`encoding` 选项在打开目录和随后的读操作时设置了 `path` 的编码。

### `fs.openSync(path[, flags[, mode]])`

* `path` {string|Buffer|URL}
* `flags` {string|number} ** 过失：** `'r'`.  见 [support of file system `flags`][]。
* `mode` {string|integer} ** 过失：** `0o666`
* 回返：{number}

返回代表文件描述符的整数。

详细信息请参见此 API：[`fs.open()`][] 同步版本的文档。

### `fs.readdirSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* `withFileTypes` {boolean} ** 过失：** `false`
* `recursive` {boolean} 如果 `true`，则以递归方式读取目录的内容。  在递归模式下，它将列出所有文件，子文件和目录。 ** Default：** `false`。
* 回返：{string\[]|Buffer\[]|fs.Dirent\[]}

读取目录的内容。

详见 POSIX readdir(3)文档。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于返回的文件名的字符编码的 `encoding` 属性对象。  如果 `encoding` 被设定为 `'buffer'`，则返回的文件名将作为 {Buffer} 对象传递。

如果 `options.withFileTypes` 被设定为 `true`，结果将包含 {fs.Dirent} 对象。

### `fs.readFileSync(path[, options])`

* `path` {string|Buffer|URL|integer} 文件名或文件描述符
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `null`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'r'`。
* `buffer` {Buffer|TypedArray|DataView|Function} 读取的缓冲器，或用返回缓冲器的文件大小调用的函数。
* 回返：{string|Buffer}

返回 `path` 的内容。

详细信息请参见此 API：[`fs.readFile()`][] 同步版本的文档。

如果指定了 `encoding` 选项，则此函数返回一个字符串。否则它会返回缓冲器。

如果提供了 `buffer`，但没有指定编码，返回的 {Buffer} 就是仅包含读取的字节的所提供缓冲器的视图。  如果所提供缓冲器太小，无法包含整个文件，则会出现错误。

与 [`fs.readFile()`][] 类似，当路径是目录时，`fs.readFileSync()` 的行为是平台特异性的。

```mjs
import { readFileSync } from 'node:fs';

// macOS, Linux, and Windows
readFileSync('<directory>');
// => [Error: EISDIR: illegal operation on a directory, read <directory>]

//  FreeBSD
readFileSync('<directory>'); // => <data>
```

> 代码注释译文　macOS，Linux，和 Windows 数据

### `fs.readlinkSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 回返：{string|Buffer}

返回符号链接的字符串值。

详见 POSIX 读 link(2)文档。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于返回的链接路径的字符编码的 `encoding` 属性的对象。  如果 `encoding` 被设定为 `'buffer'`，则返回的链接路径将作为 {Buffer} 对象传递。

### `fs.readSync(fd, buffer, offset, length[, position])`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `offset` {integer}
* `length` {integer}
* `position` {integer|bigint|null} ** 过失：** `null`
* 回返：{number}

返回 `bytesRead` 的编号。

详细信息请参见此 API：[`fs.read()`][] 同步版本的文档。

### `fs.readSync(fd, buffer[, options])`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `options` {Object}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|bigint|null} ** 过失：** `null`
* 回返：{number}

返回 `bytesRead` 的编号。

与上述 `fs.readSync` 函数类似，本版本取一个可选的 `options` 对象。  如果没有指定 `options` 对象，它将默认存在上述值。

详细信息请参见此 API：[`fs.read()`][] 同步版本的文档。

### `fs.readvSync(fd, buffers[, position])`

* `fd` {integer}
* `buffers` {ArrayBufferView\[]}
* `position` {integer|null} ** 过失：** `null`
* 返回：{number} 已读字节数。

详细信息请参见此 API：[`fs.readv()`][] 同步版本的文档。

### `fs.realpathSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 回返：{string|Buffer}

返回已解析的路径名。

详细信息请参见此 API：[`fs.realpath()`][] 同步版本的文档。

### `fs.realpathSync.native(path[, options])`

* `path` {string|Buffer|URL}
* `options` {string|Object}
* `encoding` {string} ** 过失：** `'utf8'`
* 回返：{string|Buffer}

同步现实论(3)。

仅支持可转换为 UTF8 字符串的路径。

可选的 `options` 实参可以是指定编码的字符串，也可以是指定用于返回路径的字符编码的 `encoding` 属性的对象。  如果 `encoding` 设置为 `'buffer'`，返回的路径将作为 {Buffer} 对象传递。

在 Linux 上，当 Node.js 与 musl libc 连接时，procfs 文件系统必须挂载在 `/proc` 上，才能使这个函数工作。 Glibc 没有这个限制。

### `fs.renameSync(oldPath, newPath)`

* `oldPath` {string|Buffer|URL}
* `newPath` {string|Buffer|URL}

从 `oldPath` 重命名文件为 `newPath`。返回 `undefined` 时。

详见 POSIX 重命名(2)文档。

### `fs.rmdirSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 在每次尝试时都会用 `retryDelay` 毫秒更长的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归目录删除。  在递归模式下，操作在失败时进行重试。** 默认：** `false`。 ** 已折旧。**
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。

同步 Rmdir(2)。 爱奇艺。 返回 `undefined` 时。

使用文件上的 `fs.rmdirSync()`(不是目录)导致 Windows 上 `ENOENT` 错误和 POSIX 上 `ENOTDIR` 错误。

要获得类似 `rm -rf` Unix 命令的行为，使用 [`fs.rmSync()`][] 与选项 `{ recursive: true, force: true }`。

### `fs.rmSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `force` {boolean} 当 `true` 时，如果 `path` 不存在，则例外会被忽略。 ** 过失：** `false`。
* `maxRetries` {integer} 如果遇到 `EBUSY`，`EMFILE`，`ENFILE`，`ENOTEMPTY`，或 `EPERM` 错误，Node.js 会在每次尝试时用一个较长的 `retryDelay` 毫秒的线性反向等待来重试操作。  此选项代表复试次数。如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `0`。
* `recursive` {boolean} 如果 `true`，则执行递归目录删除。  在递归模式操作中，在失败时进行重试。 ** 默认：** `false`。
* `retryDelay` {integer} 复试之间等待的时间以毫秒计。  如果 `recursive` 选项不是 `true`，则忽略此选项。** 默认：** `100`。

同步删除文件和目录(以标准 POSIX `rm` 工具模式)。 返回 `undefined` 时。

### `fs.statSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.Stats} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* `throwIfNoEntry` {boolean} 如果没有文件系统条目，是否将丢弃例外，而不是返回 `undefined`。** 默认：** `true`。
* 回返：{fs.Stats}

获取 {fs.Stats} 路径。

### `fs.statfsSync(path[, options])`

* `path` {string|Buffer|URL}
* `options` {Object}
* `bigint` {boolean} 返回的 {fs.StatFs} 对象中的数值是否应该是 `bigint`。** 默认：** `false`。
* 回返：{fs.StatFs}

同步统计(2)。 返回包含 `path` 的挂载文件系统的信息。

如果出现错误，`err.code` 将是 [Common System Errors][] 之一。

### `fs.symlinkSync(target, path[, type])`

* `target` {string|Buffer|URL}
* `path` {string|Buffer|URL}
* `type` {string|null} ** 过失：** `null`
* 返回：`undefined`。

详细信息请参见此 API：[`fs.symlink()`][] 同步版本的文档。

### `fs.truncateSync(path[, len])`

* `path` {string|Buffer|URL}
* `len` {integer} ** 过失：** `0`

截断文件。返回 `undefined` 时。文件描述符也可以作为第一个实参通过。  在这种情况下，`fs.ftruncateSync()` 被叫作。

过文件描述符会贬值，并可能导致未来抛出错误。

### `fs.unlinkSync(path)`

* `path` {string|Buffer|URL}

同步解链接(2)。 返回 `undefined` 时。

### `fs.utimesSync(path, atime, mtime)`

* `path` {string|Buffer|URL}
* `atime` {number|string|Date}
* `mtime` {number|string|Date}
* 返回：`undefined`。

详细信息请参见此 API：[`fs.utimes()`][] 同步版本的文档。

### `fs.writeFileSync(file, data[, options])`

* `file` {string|Buffer|URL|integer} 文件名或文件描述符
* `data` {string|Buffer|TypedArray|DataView}
* `options` {Object|string}
* `encoding` {string|null} ** 过失：** `'utf8'`
* `mode` {integer} ** 过失：** `0o666`
* `flag` {string} 见 [support of file system `flags`][] ** 过失：** `'w'`。
* `flush` {boolean} 如果所有数据都成功写入文件，而 `flush` 是 `true`，则 `fs.fsyncSync()` 用于冲洗数据。
* 返回：`undefined`。

`mode` 选项只影响新建的文件。详见 [`fs.open()`][]。

详细信息请参见此 API：[`fs.writeFile()`][] 同步版本的文档。

### `fs.writeSync(fd, buffer, offset[, length[, position]])`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|null} ** 过失：** `null`
* 返回：{number} 写入字节的数目。

详细信息请参见此 API：[`fs.write(fd, buffer...)`][] 同步版本的文档。

### `fs.writeSync(fd, buffer[, options])`

* `fd` {integer}
* `buffer` {Buffer|TypedArray|DataView}
* `options` {Object}
* `offset` {integer} ** 过失：** `0`
* `length` {integer} ** 过失：** `buffer.byteLength - offset`
* `position` {integer|null} ** 过失：** `null`
* 返回：{number} 写入字节的数目。

详细信息请参见此 API：[`fs.write(fd, buffer...)`][] 同步版本的文档。

### `fs.writeSync(fd, string[, position[, encoding]])`

* `fd` {integer}
* `string` {string}
* `position` {integer|null} ** 过失：** `null`
* `encoding` {string} ** 过失：** `'utf8'`
* 返回：{number} 写入字节的数目。

详细信息请参见此 API：[`fs.write(fd, string...)`][] 同步版本的文档。

### `fs.writevSync(fd, buffers[, position])`

* `fd` {integer}
* `buffers` {ArrayBufferView\[]}
* `position` {integer|null} ** 过失：** `null`
* 返回：{number} 写入字节的数目。

详细信息请参见此 API：[`fs.writev()`][] 同步版本的文档。

## 共同对象

常见对象由所有文件系统 API 变体(Promise，回调函数，和同步)共享。

### 类：`fs.Dir`

一个类代表目录流。

由 [`fs.opendir()`][]，[`fs.opendirSync()`][]，或 [`fsPromises.opendir()`][] 创建。

```mjs
import { opendir } from 'node:fs/promises';

try {
  const dir = await opendir('./');
  for await (const dirent of dir)
    console.log(dirent.name);
} catch (err) {
  console.error(err);
}
```

在使用 Aync interator 时，{fs.Dir} 对象在 exator 退出后会自动关闭。

#### `dir.close()`

* 回返：{Promise}

同步关闭目录的基础资源控件。 之后读会产生错误。

资源关闭后将返回的 Promise。

#### `dir.close(callback)`

* `callback` {Function}
* `err` {Error}

同步关闭目录的基础资源控件。 之后读会产生错误。

`callback` 在资源控件关闭后将调用。

#### `dir.closeSync()`

同步关闭目录的内置资源控件。 之后读会产生错误。

#### `dir.path`

* 类型：{string}

此目录的只读路径被提供给 [`fs.opendir()`][]，[`fs.opendirSync()`][] 或 [`fsPromises.opendir()`][]。

#### `dir.read()`

* 返回：{Promise} 带 {fs.Dirent|null} 的填充

通过 readdir(3) 同步读取下一个目录条目为 {fs.Dirent}。

返回一个以 {fs.Dirent} 实现的许诺，或者如果目录条目不再读取，则返回 `null`。

对于由本地文件系统处理的目录读取，此函数返回的目录条目没有按照操作系统的基本目录机制提供的特定顺序排列。  在目录上延展时添加或删除的条目可能不包含在迭代结果中。

#### `dir.read(callback)`

* `callback` {Function}
* `err` {Error}
* `dirent` {fs.Dirent|null}

通过 readdir(3) 同步读取下一个目录条目为 {fs.Dirent}。

读完后，`callback` 会用 {fs.Dirent} 调用，或者如果没有更多的目录条目需要读取，则使用 `null` 调用。

此函数返回的目录条目没有操作系统的基本目录机制提供的特定的顺序。  在目录上延展时添加或删除的条目可能不包含在迭代结果中。

#### `dir.readSync()`

* 回返：{fs.Dirent|null}

同步读取下一个目录条目为 {fs.Dirent}。详见 POSIX readdir(3)文档。

如果目录条目没有更多要读，则将返回 `null`。

此函数返回的目录条目没有操作系统的基本目录机制提供的特定的顺序。  在目录上延展时添加或删除的条目可能不包含在迭代结果中。

#### `dir[Symbol.asyncIterator]()`

* 返回：{AsyncIterator} 自动同步 {fs.Dirent}

同步地在目录上进行排列，直到所有条目被读取为止。详见 POSIX 读 dir(3)文档。

由同步执行器返回的条目总是 {fs.Dirent}。`dir.read()` 的 `null` 案件由内部处理。

例见 {fs.Dir}。

此执行器返回的目录条目没有操作系统的基本目录机制所提供的特定顺序。  在目录上延展时添加或删除的条目可能不包含在迭代结果中。

#### `dir[Symbol.asyncDispose]()`

* 回返：{Promise}

如果目录控件打开，则呼叫 `dir.close()`，并返回一个在处置完成时完成的 Promise。

这个方法使目录能够与 [`await using`][] 一起使用，当作用域退出时，它将自动关闭目录。更多信息见 [`using` 发言的 MDN 文件][`using`]。

#### `dir[Symbol.dispose]()`

如果目录控件打开，则呼叫 `dir.closeSync()`，返回 `undefined`。

这个方法使目录能够与 [`using`][] 一起使用，当作用域退出时，它将自动关闭目录。更多信息见 [`using` 发言的 MDN 文件][`using`]。

### 类：`fs.Dirent`

表示目录条目，可以是目录内的文件或子目录，通过读取 {fs.Dir} 返回。  目录条目是文件名称与文件类型对的组合。

此外，当 [`fs.readdir()`][] 或 [`fs.readdirSync()`][] 被调用 `withFileTypes` 选项设置为 `true` 时，产生的数组被填充 {fs.Dirent} 对象，而不是字符串或 {Buffer} s。

当读取一个目录时，比如用 [`fs.readdir()`][] 或 [`fs.opendir()`][] 读取，每个条目的文件类型就是操作系统报告的类型，并且可能依赖于文件系统;例如，一些文件系统可能报告一个类型，它与 [`fs.lstat()`][] 返回的是什么不同。Node.js 仅在报告类型未知时才给 [`fs.lstat()`][] 打电话。当需要准确的文件类型时使用 [`fs.lstat()`][]。

#### `dirent.isBlockDevice()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个块设备，则返回 `true`。

#### `dirent.isCharacterDevice()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个字符设备，则返回 `true`。

#### `dirent.isDirectory()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个文件系统目录，则返回 `true`。

#### `dirent.isFIFO()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述先出( FIFO) 管道，则返回 `true`。

#### `dirent.isFile()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个正则文件，则返回 `true`。

#### `dirent.isSocket()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个套接字，则返回 `true`。

#### `dirent.isSymbolicLink()`

* 回返：{boolean}

如果 {fs.Dirent} 对象描述一个符号链接，则返回 `true`。

#### `dirent.name`

* 类型：{string|Buffer}

此 {fs.Dirent} 对象所指的文件名。此值的类型由 `options.encoding` 传递到 [`fs.readdir()`][] 或 [`fs.readdirSync()`][] 确定。

#### `dirent.parentPath`

* 类型：{string}

此 {fs.Dirent} 对象所引用的文件的父目录的路径。

### 类：`fs.FSWatcher`

* 扩展 {EventEmitter}

成功呼叫 [`fs.watch()`][] 方法将返回一个新的 {fs.FSWatcher} 对象。

所有 {fs.FSWatcher} 对象每次修改特定监视文件时都会发出 `'change'` 事件。

#### 事件：`'change'`

* `eventType` {string} 已发生的变化事件的类型
* `filename` {string|Buffer} 更改的文件名( 如果相关/ 可用)

当被监视的目录或文件有变化时，通知。详见 [`fs.watch()`][]。

`filename` 实参可能不提供，取决于操作系统支持。  如果提供 `filename`，如果 `fs.watch()` 的 `encoding` 选项被设定为 `'buffer'`，则它将作为 {Buffer} 提供，否则 `filename` 将是 UTF-8 字符串。

```mjs
import { watch } from 'node:fs';
// Example when handled through fs.watch() listener
watch('./tmp', { encoding: 'buffer' }, (eventType, filename) => {
  if (filename) {
    console.log(filename);
    // Prints: <Buffer ...>
  }
});
```

> 代码注释译文　通过 fs. watch () 收听器处理时的示例 ｜ 打印：<Buffer ...> 打印

#### 事件：`'close'`

观察者停止观察时发出消息，以等待变化。 关闭的 {fs.FSWatcher} 对象在事件处理器中不再可用。

#### 事件：`'error'`

* `error` {Error}

查看文件时发生错误时发信。错误的 {fs.FSWatcher} 对象在事件处理器中已不再可用。

#### `watcher.close()`

停止监视给定的 {fs.FSWatcher} 上的更改。{fs.FSWatcher} 对象一旦停止，就不再可用。

#### `watcher.ref()`

* 回返：{fs.FSWatcher}

调用时，请求 Node.js 事件循环_不_只要 {fs.FSWatcher} 活动即可退出。 拨打 `watcher.ref()` 多次不会产生任何效果。

默认情况下，所有 {fs.FSWatcher} 对象都是"ref'ed"，因此通常不需要拨打 `watcher.ref()`，除非 `watcher.unref()` 之前被调用。

#### `watcher.unref()`

* 回返：{fs.FSWatcher}

当被调用时，活动 {fs.FSWatcher} 对象将不需要 Node.js 事件循环保持活动。  如果没有其他活动保持事件循环运行，则在 {fs.FSWatcher} 对象的回调函数被引用前，进程可以退出。 多次呼叫 `watcher.unref()` 不会产生任何效果。

### 类：`fs.StatWatcher`

* 扩展 {EventEmitter}

成功呼叫 `fs.watchFile()` 方法将返回一个新的 {fs.StatWatcher} 对象。

#### `watcher.ref()`

* 回返：{fs.StatWatcher}

调用时，请求 Node.js 事件循环_不_只要 {fs.StatWatcher} 活动即可退出。 拨打 `watcher.ref()` 多次不会产生任何效果。

默认情况下，所有 {fs.StatWatcher} 对象都是"ref'ed"，因此通常不需要拨打 `watcher.ref()`，除非 `watcher.unref()` 之前被调用。

#### `watcher.unref()`

* 回返：{fs.StatWatcher}

当被调用时，活动 {fs.StatWatcher} 对象将不需要 Node.js 事件循环保持活动。  如果没有其他活动保持事件循环运行，则在 {fs.StatWatcher} 对象的回调函数被引用前，进程可以退出。 多次呼叫 `watcher.unref()` 不会产生任何效果。

### 类：`fs.ReadStream`

* 扩展：{stream.Readable}

{fs.ReadStream} 的实例无法直接构建。它们使用 [`fs.createReadStream()`][] 函数创建并返回。

#### 事件：`'close'`

{fs.ReadStream} 的底部文件描述符关闭时被放出。

#### 事件：`'open'`

* {fs.ReadStream} 型机车使用的 `fd` {integer} 整数文件描述符型机车。

{fs.ReadStream} 的文件描述符打开时被发送。

#### 事件：`'ready'`

{fs.ReadStream} 型机车准备使用时即发出。

`'open'` 之后立即开火。

#### `readStream.bytesRead`

* 类型：{number}

至今已读取的字节数。

#### `readStream.path`

* 类型：{string|Buffer}

文件的路径是读取从第一个实参到 `fs.createReadStream()` 指定的内容。如果 `path` 作为字符串通过，那么 `readStream.path` 将是一个字符串。  如果 `path` 作为 {Buffer} 通过，那么 `readStream.path` 将是一个 {Buffer}.  如果指定 `fd`，则 `readStream.path` 将是 `undefined`。

#### `readStream.pending`

* 类型：{boolean}

如果基础文件尚未打开，即 `'ready'` 事件释放之前，此属性是 `true`。

### 类：`fs.Stats`

{fs.Stats} 对象提供文件信息。

从 [`fs.stat()`][]，[`fs.lstat()`][]，[`fs.fstat()`][] 返回的对象，及其同步对等物都是这个类型的。如果 `options` 中的 `bigint` 被传递到这些方法中是真实的，则数字值将是 `bigint` 而不是 `number`，对象将包含附加的纳米秒精度属性后缀与 `Ns`。`Stat` 对象不会直接使用 `new` 关键字创建。

```console
Stats {
  dev: 2114,
  ino: 48064969,
  mode: 33188,
  nlink: 1,
  uid: 85,
  gid: 100,
  rdev: 0,
  size: 527,
  blksize: 4096,
  blocks: 8,
  atimeMs: 1318289051000.1,
  mtimeMs: 1318289051000.1,
  ctimeMs: 1318289051000.1,
  birthtimeMs: 1318289051000.1,
  atime: Mon, 10 Oct 2011 23:24:11 GMT,
  mtime: Mon, 10 Oct 2011 23:24:11 GMT,
  ctime: Mon, 10 Oct 2011 23:24:11 GMT,
  birthtime: Mon, 10 Oct 2011 23:24:11 GMT }
```

`bigint` 版本：

```console
BigIntStats {
  dev: 2114n,
  ino: 48064969n,
  mode: 33188n,
  nlink: 1n,
  uid: 85n,
  gid: 100n,
  rdev: 0n,
  size: 527n,
  blksize: 4096n,
  blocks: 8n,
  atimeMs: 1318289051000n,
  mtimeMs: 1318289051000n,
  ctimeMs: 1318289051000n,
  birthtimeMs: 1318289051000n,
  atimeNs: 1318289051000000000n,
  mtimeNs: 1318289051000000000n,
  ctimeNs: 1318289051000000000n,
  birthtimeNs: 1318289051000000000n,
  atime: Mon, 10 Oct 2011 23:24:11 GMT,
  mtime: Mon, 10 Oct 2011 23:24:11 GMT,
  ctime: Mon, 10 Oct 2011 23:24:11 GMT,
  birthtime: Mon, 10 Oct 2011 23:24:11 GMT }
```

#### `stats.isBlockDevice()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个块设备，则返回 `true`。

#### `stats.isCharacterDevice()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个字符设备，则返回 `true`。

#### `stats.isDirectory()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个文件系统目录，则返回 `true`。

如果 {fs.Stats} 对象是从一个符号链接上调用 [`fs.lstat()`][] 而获得，而这个符号链接将解析到目录，则这个方法将返回 `false`。这是因为 [`fs.lstat()`][] 返回了有关符号链接本身的信息，而不是它决心走的路径。

#### `stats.isFIFO()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述先出( FIFO) 管道，则返回 `true`。

#### `stats.isFile()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个正则文件，则返回 `true`。

#### `stats.isSocket()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个套接字，则返回 `true`。

#### `stats.isSymbolicLink()`

* 回返：{boolean}

如果 {fs.Stats} 对象描述一个符号链接，则返回 `true`。

此方法只在使用 [`fs.lstat()`][] 时才有效。

#### `stats.dev`

* 类型：{number|bigint}

包含文件的设备的数值标识符。

#### `stats.ino`

* 类型：{number|bigint}

文件系统为文件所指定的"Inode"编号。

#### `stats.mode`

* 类型：{number|bigint}

一个描述文件类型和模式的位域。

#### `stats.nlink`

* 类型：{number|bigint}

文件中存在的硬链接数。

#### `stats.uid`

* 类型：{number|bigint}

拥有文件的用户的数值用户标识符(POSIX)。

#### `stats.gid`

* 类型：{number|bigint}

拥有文件的组的数值组标识符 (POSIX)。

#### `stats.rdev`

* 类型：{number|bigint}

如果文件代表一个设备，则使用数字设备标识符。

#### `stats.size`

* 类型：{number|bigint}

以字节表示的文件大小。

如果基础文件系统不支持获取文件大小，则此文件将是 `0`。

#### `stats.blksize`

* 类型：{number|bigint}

i/o 操作的文件系统块大小。

#### `stats.blocks`

* 类型：{number|bigint}

为此文件分配的块数。

#### `stats.atimeMs`

* 类型：{number|bigint}

表示此文件自 POSIX Epoch 以来最后一次访问的时间戳以毫秒表示。

#### `stats.mtimeMs`

* 类型：{number|bigint}

表示此文件最后一次修改的时间戳自 POSIX Epoch 以来以毫秒表示。

#### `stats.ctimeMs`

* 类型：{number|bigint}

表示文件状态最后一次的时标自 POSIX Epoch 以来以毫秒表示。

#### `stats.birthtimeMs`

* 类型：{number|bigint}

表示此文件自 POSIX Epoch 以来以毫秒表示的创建时间的时标。

#### `stats.atimeNs`

* 类型：{bigint}

只有在 `bigint: true` 传递到生成对象的方法时才会存在。 表示此文件自 POSIX Epoch 以来最后一次访问的时间戳以纳米秒表示。

#### `stats.mtimeNs`

* 类型：{bigint}

只有在 `bigint: true` 传递到生成对象的方法时才会存在。 表示此文件最后一次修改的时间戳自 POSIX Epoch 以来以纳米秒表示。

#### `stats.ctimeNs`

* 类型：{bigint}

只有在 `bigint: true` 传递到生成对象的方法时才会存在。 表示文件状态自 POSIX Epoch 以来最后一次变化的时间戳以纳秒表示。

#### `stats.birthtimeNs`

* 类型：{bigint}

只有在 `bigint: true` 传递到生成对象的方法时才会存在。 表示此文件自 POSIX Epoch 以来以纳秒表示的创建时间的时标。

#### `stats.atime`

* 类型：{Date}

显示此文件最后一次访问的时间戳。

#### `stats.mtime`

* 类型：{Date}

显示此文件最后一次修改的时间戳。

#### `stats.ctime`

* 类型：{Date}

显示文件状态最后一次更改的时间戳。

#### `stats.birthtime`

* 类型：{Date}

显示此文件创建时间的时间戳。

#### 静态时间值

`atimeMs`，`mtimeMs`，`ctimeMs`，`birthtimeMs` 属性是数值，以毫秒计持相应时间。  他们的精度是月台特异性的。  当 `bigint: true` 传递到生成该对象的方法时，属性将是 [bigints][]，否则它们就是 [数字][MDN-Number]。

`atimeNs`，`mtimeNs`，`ctimeNs`，`birthtimeNs` 属性是 [bigints][]，以纳秒为单位持有相应的时间。  它们只有在 `bigint: true` 传递到生成对象的方法时才存在。  他们的精度是月台特异性的。

`atime`，`mtime`，`ctime`，和 `birthtime` 是不同时代的 [`Date`][MDN-Date] 对象的交替表示。  `Date` 和数字值没有连接。 指定新的数字值，或变换 `Date` 值，将不会在相应的替代表示中反映出来。

STAT 天体中的时数有以下语义：

* `atime`"访问时间"：上次访问文件数据的时间。 由 mknod(2)，utimes(2)，读取(2)系统调用而改变。
* `mtime`"修改时间"：文件数据最后一次修改的时间。 由 mknod(2)，utimes(2)，以及写(2)系统调用而改变。
* `ctime`"更改时间"：文件状态最后一次更改的时间(inode 数据修改)。 由 chmod(2)，chown(2)，link(2)，mknod(2)，重命名(2)，unlink(2)，utimes(2)，读(2)，以及写(2)系统调用而改变。
* `birthtime`"出生时间"：文件创建时间。设定一次文件创建时。在没有出生时间的文件系统中，这个字段可能相反地持有 `ctime` 或 `1970-01-01T00:00Z`(i，Unix 时间戳 `0` )。此值可能大于 `atime` 或 `mtime`。在达尔文和其他 FreeBSD 变体上，如果使用 utimes(2)系统调用，`atime` 被明确设定为比当前 `birthtime` 更早的值，也会设定。

在 Node.js 0.12 之前，`ctime` 在 Windows 系统上持有 `birthtime`.  截至 0.12，`ctime` 不是"创作时间"，在 Unix 系统上，它从来没有。

### 类：`fs.StatFs`

提供挂载文件系统的信息。

从 [`fs.statfs()`][] 及其同步对应器返回的对象就是这个类型的。  如果 `options` 中的 `bigint` 传递给这些方法是 `true`，则数字值将是 `bigint` 而不是 `number`。

```console
StatFs {
  type: 1397114950,
  bsize: 4096,
  frsize: 4096,
  blocks: 121938943,
  bfree: 61058895,
  bavail: 61058895,
  files: 999,
  ffree: 1000000
}
```

`bigint` 版本：

```console
StatFs {
  type: 1397114950n,
  bsize: 4096n,
  frsize: 4096n,
  blocks: 121938943n,
  bfree: 61058895n,
  bavail: 61058895n,
  files: 999n,
  ffree: 1000000n
}
```

#### `statfs.bavail`

* 类型：{number|bigint}

免费块可供非特权用户使用。 乘以 [`statfs.bsize`][] 以获得可用的字节数。

```mjs
import { statfs } from 'node:fs/promises';

const stats = await statfs('/');
const availableBytes = stats.bsize * stats.bavail;
console.log(`Available space: ${availableBytes} bytes`);
```

```cjs
const { statfs } = require('node:fs/promises');

(async () => {
  const stats = await statfs('/');
  const availableBytes = stats.bsize * stats.bavail;
  console.log(`Available space: ${availableBytes} bytes`);
})();
```

#### `statfs.bfree`

* 类型：{number|bigint}

文件系统中的自由块。乘以 [`statfs.bsize`][] 以获得自由字节数。

```mjs
import { statfs } from 'node:fs/promises';

const stats = await statfs('/');
const freeBytes = stats.bsize * stats.bfree;
console.log(`Free space: ${freeBytes} bytes`);
```

```cjs
const { statfs } = require('node:fs/promises');

(async () => {
  const stats = await statfs('/');
  const freeBytes = stats.bsize * stats.bfree;
  console.log(`Free space: ${freeBytes} bytes`);
})();
```

#### `statfs.blocks`

* 类型：{number|bigint}

文件系统中的数据块总数。 乘以 [`statfs.bsize`][] 以获得以字节计的总大小。

```mjs
import { statfs } from 'node:fs/promises';

const stats = await statfs('/');
const totalBytes = stats.bsize * stats.blocks;
console.log(`Total space: ${totalBytes} bytes`);
```

```cjs
const { statfs } = require('node:fs/promises');

(async () => {
  const stats = await statfs('/');
  const totalBytes = stats.bsize * stats.blocks;
  console.log(`Total space: ${totalBytes} bytes`);
})();
```

#### `statfs.bsize`

* 类型：{number|bigint}

以字节表示的优化传输块大小。

#### `statfs.frsize`

* 类型：{number|bigint}

基本文件系统块大小。

#### `statfs.ffree`

* 类型：{number|bigint}

文件系统中的自由文件节点。

#### `statfs.files`

* 类型：{number|bigint}

文件系统中的文件节点总数。

#### `statfs.type`

* 类型：{number|bigint}

文件系统的类型。 用于文件系统的类型的平台专用数字标识符。  此值对应 `statfs(2)` 在 POSIX 系统中返回的 `f_type` 字段(例如，`0xEF53` 在 Linux 上为 ext4)。 其含义为 OS - 依赖性，不能保证跨平台的一致性。

### 类：`fs.Utf8Stream`

> 稳定性等级 1（实验性功能）

优化的 UTF-8 流写器，可以按需冲洗所有内部缓冲。  它正确处理 `EAGAIN` 错误，允许定制，例如如果磁盘忙时会降下内容。

#### 事件：`'close'`

`'close'` 事件在流完全关闭时会释放出来。

#### 事件：`'drain'`

`'drain'` 事件在内部缓冲液已足够排出，可以继续写作时释放出来。

#### 事件：`'drop'`

`'drop'` 事件在达到最大长度时会释放，数据将不会被写入。被丢弃的数据作为第一个实参被传递到事件处理器中。

#### 事件：`'error'`

`'error'` 事件在发生错误时会释放。

#### 事件：`'finish'`

`'finish'` 事件在流结束并全部数据被冲入基础文件时被释放。

#### 事件：`'ready'`

`'ready'` 事件在溪流准备接受写作时会释放。

#### 事件：`'write'`

`'write'` 事件在写入操作完成后会释放。写入的字节数作为第一个实参传递给事件处理器。

#### `new fs.Utf8Stream([options])`

* `options` {Object}
* `append`：{boolean} 附录写入解析文件而不是切换它。 ** Default**：`true`。
* `contentMode`：{string} 你可以发送到写入函数的类型数据，支持的值是 `'utf8'` 或 `'buffer'`。** Default**：`'utf8'`。
* `dest`：{string} 一条要写入的文件的路径(由附件选项控制模式)。
* `fd`：{number} A 文件描述符，由 `fs.open()` 或 `fs.openSync()` 返回的东西。
* `fs`：{Object} 与 `fs` 模块相同 API 的对象，可用于嘲笑，测试，或自定义溪流的行为。
* `fsync`：{boolean} 每次写完一个字母时都会表演一个 `fs.fsyncSync()`。
* `maxLength`：{number} 内缓冲的最大长度。  如果写入操作会导致缓冲器超过 `maxLength`，则写入的数据会被丢弃，并随投放的数据释放一个滴出事件
* `maxWrite`：{number} 可写入字节的最大数量; ** 默认**：`16384`
* `minLength`：{number} 冲刷前需要满载的内部缓冲器的最小长度。
* `mkdir`：{boolean} 保证 `dest` 文件的目录在真实时存在。 ** Default**：`false`。
* `mode`：{number|string} 指定创建文件模式(参见 `fs.open()`)。
* `periodicFlush`：{number} 调用每 `periodicFlush` 毫秒冲洗一次。
* `write()`，`writeSync()`，或 `flushSync()` 遇到 `EAGAIN` 或 `EBUSY` 错误时，将调用 `retryEAGAIN` {Function} A 函数。如果返回值为 `true`，操作会被重试，否则会泡出错误。`err` 是导致这个函数被调用的错误，`writeBufferLen` 是被写入的缓冲的长度，`remainingBufferLen` 是流没有尝试写入的剩余缓冲的长度。
* `err` {any} 一个错误或 `null`。
* `writeBufferLen` {number}
* `remainingBufferLen`：{number}
* `sync`：{boolean} 表演同步写法。

#### `utf8Stream.append`

* {boolean} 流是否在文件的附加或切换它。

#### `utf8Stream.contentMode`

* {string} 数据中的类型可以写入流。 支持的值为 `'utf8'` 或 `'buffer'`。** 默认**：`'utf8'`。

#### `utf8Stream.destroy()`

立即关闭溪流，不冲刷内部缓冲。

#### `utf8Stream.end()`

优雅地关闭溪流，在关闭前冲出内部缓冲器。

#### `utf8Stream.fd`

* {number} 正在写入的文件描述符。

#### `utf8Stream.file`

* {string} 正在写入的文件。

#### `utf8Stream.flush(callback)`

* `callback` {Function}
* `err` {Error|null} 如果冲洗失败，则出现错误，否则为 `null`。

将当前缓冲写入文件。回调函数在待写完成后被引用，除非启用 `fsync` 选项，否则数据与 `fs.fsync()` 同步后被引用。  `fsync` 错误表示文件描述符不支持同步(例如管道或 TTY)，则忽略。

#### `utf8Stream.flushSync()`

缓冲数据同步流出。 这是一项代价高昂的行动。

如果一个同步写入在 `flushSync()` 被调用时处于飞行中，则只保留其被调用后排队的数据，并且可以在飞行中写入数据之前到达文件。

#### `utf8Stream.fsync`

* {boolean} 每次写入操作后，该流是否正在执行一个 `fs.fsyncSync()`。

#### `utf8Stream.maxLength`

* {number} 内部缓冲的最大长度。  如果一个写入操作会导致缓冲器超过 `maxLength`，则写入的数据会被丢弃，并随投放的数据释放一个滴出事件。

#### `utf8Stream.minLength`

* {number} 冲刷前需要满载的内部缓冲器的最小长度。

#### `utf8Stream.mkdir`

* {boolean} 流是否应确保 `dest` 文件的目录存在。如果 `true`，它会创建目录，如果它不存在的话。** Default **：`false`。

#### `utf8Stream.mode`

* {number|string} 正在写入的文件模式。

#### `utf8Stream.periodicFlush`

* {number} 冲数之间的毫秒数。如果设置为 `0`，则不进行定期冲洗。

#### `utf8Stream.reopen(file)`

* `file`：{string|Buffer|URL} 一条要写入的文件的路径(由附件选项控制模式)。

重新打开文件，用于日志旋转。

#### `utf8Stream.sync`

* {boolean} 流是同步还是同步写入。

#### `utf8Stream.write(data)`

* `data` {string|Buffer|TypedArray|DataView} 要写入的数据。
* 回返 {boolean}

当 `options.contentMode` 设定为 `'utf8'` 时，当生成流时，`data` 实参必须是字符串。  如果 `contentMode` 被设定为 `'buffer'`，则 `data` 实参必须是 {Buffer}，{TypedArray}，或 {DataView}。

#### `utf8Stream.writing`

* {boolean} 流是否正在写入数据到文件。

#### `utf8Stream[Symbol.dispose]()`

呼叫 `utf8Stream.destroy()`，请回答

这个方法使流能与 [`using`][] 一起使用，在作用域退出时会自动破坏流。 更多信息见 [`using` 发言的 MDN 文件][`using`]。

### 类：`fs.WriteStream`

* 扩展 {stream.Writable}

{fs.WriteStream} 的实例无法直接构建。它们使用 [`fs.createWriteStream()`][] 函数创建并返回。

#### 事件：`'close'`

{fs.WriteStream} 的底部文件描述符关闭时被放出。

#### 事件：`'open'`

* {fs.WriteStream} 型机车使用的 `fd` {integer} 整数文件描述符型机车。

{fs.WriteStream} 的文件打开时被发送。

#### 事件：`'ready'`

{fs.WriteStream} 型机车准备使用时即发出。

`'open'` 之后立即开火。

#### `writeStream.bytesWritten`

至今所写字节数。 不包括仍然排队进行写入的数据。

#### `writeStream.close([callback])`

* `callback` {Function}
* `err` {Error}

关闭 `writeStream`。可选接受一个回调函数，在 `writeStream` 关闭后执行。

#### `writeStream.path`

文件的路径流是写入第一个实参到 [`fs.createWriteStream()`][] 指定的路径。如果 `path` 作为字符串通过，那么 `writeStream.path` 将是一个字符串。  如果 `path` 作为 {Buffer} 通过，那么 `writeStream.path` 将是一个 {Buffer}。

#### `writeStream.pending`

* 类型：{boolean}

如果基础文件尚未打开，即 `'ready'` 事件释放之前，此属性是 `true`。

### `fs.constants`

* 类型：{Object}

返回包含用于文件系统操作的常用常数的对象。

#### FS 常数

以下常数由 `fs.constants` 和 `fsPromises.constants` 导出。

并不是每个操作系统都有常数;这对 Windows 来说尤其重要，因为 Windows 没有很多 POSIX 具体定义。  对于便携式应用程序，建议在使用前先检查其存在。

要使用多个常数，请使用位元 OR `|` 运算符。

示例

```mjs
import { open, constants } from 'node:fs';

const {
  O_RDWR,
  O_CREAT,
  O_EXCL,
} = constants;

open('/path/to/my/file', O_RDWR | O_CREAT | O_EXCL, (err, fd) => {
  // ...
});
```

##### 文件访问常数

以下常数是指 `mode` 参数传递到 [`fsPromises.access()`][]，[`fs.access()`][]，和 [`fs.accessSync()`][] 的常数。

<table>
  <tr>
<th> 常数 </th> <th> 描述 </th>
  </tr>
  <tr>
<td> <code> F_OK </code> </td> <td> 旗表示文件可见于调用过程。  这对确定文件是否存在很有用，但对于 <code> rwx </code> 权限却不说。  如果没有指定模式，则默认。</td>
  </tr>
  <tr>
<td> <code> R_OK </code> </td> <td> 旗表示文件可以通过调用程序读取。 </td>
  </tr>
  <tr>
<td> <code> W_OK </code> </td> <td> 旗表示文件可以通过调用程序编写。 </td>
  </tr>
  <tr>
<td> <code> XQOK </code> </td> <td> 旗表示文件可以通过调用程序执行。  这对 Windows 没有影响(将表现为 <code> fs.constants.F_OK </code> )。 </td>
  </tr>
</table>

定义也可在 Windows 上查阅。

##### 文件复制常数

以下常数表示与 [`fs.copyFile()`][] 一起使用。

<table>
  <tr>
<th> 常数 </th> <th> 描述 </th>
  </tr>
  <tr>
<td> <code> COPYFILE_EXCL </code> </td> <td> 如果存在，如果目标路径已经存在，复制操作将失败，出错。 </td>
  </tr>
  <tr>
<td> <code> COPYFILE_FICLONE </code> </td> <td> 如果存在，复制操作将尝试创建复制-写回链接。  如果基础平台不支持复制-在写，那么就使用倒置复制机制。 </td>
  </tr>
  <tr>
<td> <code> COPYFILE_FICLONE_FORCE </code> </td> <td> 如果存在，复制操作将尝试创建复制-写回链接。  如果基础平台不支持复制-在写，那么操作就会因错误而失败。 </td>
  </tr>
</table>

定义也可在 Windows 上查阅。

##### 文件打开常数

以下常数表示与 `fs.open()` 一起使用。

<table>
  <tr>
<th> 常数 </th> <th> 描述 </th>
  </tr>
  <tr>
<td> <code> O_RDONLY </code> </td> <td> 旗表示打开文件只读访问。 </td>
  </tr>
  <tr>
<td> <code> O_WRONLY </code> </td> <td> 旗表示打开一个文件只用于写入访问。 </td>
  </tr>
  <tr>
<td> <code> O_RDWR </code> </td> <td> 旗表示打开一个文件用于读写访问。 </td>
  </tr>
  <tr>
<td> <code> O_CREAT </code> </td> <td> 旗表示如果文件不存在，则创建该文件。 </td>
  </tr>
  <tr>
<td> <code> O_EXCL </code> </td> <td> 旗表示，如果设置了 <code> O_CREAT </code> 旗，且文件已经存在，打开文件就应失败。 </td>
  </tr>
  <tr>
<td> <code> O_NOCTY </code> </td> <td> 旗标表示，如果路径识别一个终端设备，打开路径不应导致该终端成为该过程的控制终端(如果该过程还没有一个)。 </td>
  </tr>
  <tr>
<td> <code> O_TRUNC </code> </td> <td> 旗表示，如果文件存在且为正则文件，并且文件被成功打开用于写入访问，其长度应被切换为零。 </td>
  </tr>
  <tr>
<td> <code> O_APPEND </code> </td> <td> 旗表示数据将附在文件的末尾。 </td>
  </tr>
  <tr>
<td> <code> O_DIECTORY </code> </td> <td> 旗表示如果路径不是目录，打开时应该失败。 </td>
  </tr>
  <tr>
<td> <code> O_NOATIME </code> </td> <td> 旗表示阅读访问文件系统将不再导致更新 <code> 时 </code> 与文件相关的信息。  此旗舰仅可在 Linux 操作系统中使用。 </td>
  </tr>
  <tr>
<td> <code> O_NOFOLLOW </code> </td> <td> 旗表示如果路径是一个符号链接，打开时应当失败。 </td>
  </tr>
  <tr>
<td> <code> O_SYNC </code> </td> <td> 旗表示文件打开用于同步 I/O，同时写入操作等待文件完整性。 </td>
  </tr>
  <tr>
<td> <code> O_DSYNC </code> </td> <td> 旗表示文件打开用于同步 I/O，同时写入操作等待数据完整性。 </td>
  </tr>
  <tr>
<td> <code> O_SYMLINK </code> </td> <td> 旗表示打开符号链接本身，而不是它所指的资源。 </td>
  </tr>
  <tr>
<td> <code> O_DIRET </code> </td> <td> 设定时，将尝试将文件 I/O 的缓存效果最小化。 </td>
  </tr>
  <tr>
<td> <code> O_NONBLOCK </code> </td> <td> 旗表示，尽可能以非屏蔽模式打开文件。 </td>
  </tr>
  <tr>
<td> <code> UV_FS_O_FILEMAP </code> </td> <td> 设定时，使用内存文件映射来访问文件。  此旗帜仅可在 Windows 操作系统中使用。  在其它操作系统中，这个旗帜被忽略。 </td>
  </tr>
  <tr>
<td> <code> UV_FS_O_TEMPORARI </code> </td> <td> 设定时，文件在关闭最后一个手柄时会自动删除。  此旗帜仅可在 Windows 操作系统中使用。  在其它操作系统中，这个旗帜被忽略。 </td>
  </tr>
  <tr>
<td> <code> UV_FS_O_SHORT_LIVED </code> </td> <td> 提示文件寿命短，因此系统避免在可能时将其冲到磁盘中。  此旗帜仅可在 Windows 操作系统中使用。  在其它操作系统中，这个旗帜被忽略。 </td>
  </tr>
  <tr>
<td> <code> UV_FS_O_SEQUENTIAL </code> </td> <td> 提示从开始到结束，文件按顺序访问，以优化缓存。  此旗帜仅可在 Windows 操作系统中使用。  在其它操作系统中，这个旗帜被忽略。 </td>
  </tr>
  <tr>
<td> <code> UV_FS_O_RANDOM </code> </td> <td> 提示文件被随机访问，以优化缓存。  此旗帜仅可在 Windows 操作系统中使用。  在其它操作系统中，这个旗帜被忽略。 </td>
  </tr>
</table>

在 Windows 上，只有 `O_APPEND`，`O_CREAT`，`O_EXCL`，`O_RDONLY`，`O_RDWR`，`O_TRUNC`，`O_WRONLY`，`UV_FS_O_FILEMAP`，`UV_FS_O_TEMPORARY`，`UV_FS_O_SHORT_LIVED`，`UV_FS_O_SEQUENTIAL`，和 `UV_FS_O_RANDOM` 等版本可供使用。

##### 文件类型常数

以下常数是用于与 {fs.Stats} 对象的 `mode` 属性一起用于确定文件的类型。

<table>
  <tr>
<th> 常数 </th> <th> 描述 </th>
  </tr>
  <tr>
<td> <code> S_IFMT </code> </td> <td> Bit 遮罩用于提取文件类型代码。 </td>
  </tr>
  <tr>
<td> <code> S_IFREG </code> </td> <td> 文件类型常数用于常规文件。 </td>
  </tr>
  <tr>
<td> <code> S_IFIR </code> </td> <td> 文件类型常数用于目录。 </td>
  </tr>
  <tr>
<td> <code> S_IFCHR </code> </td> <td> 文件类型常数，用于面向字符的设备文件。 </td>
  </tr>
  <tr>
<td> <code> S_IFBLK </code> </td> <td> 文件类型常数，用于面向块的设备文件。 </td>
  </tr>
  <tr>
<td> <code> S_IFIFO </code> </td> <td> 文件类型常数，用于 FIFO/管。 </td>
  </tr>
  <tr>
<td> <code> S_IFLNK </code> </td> <td> 文件类型常数，用于符号链接。 </td>
  </tr>
  <tr>
<td> <code> S_IFSOCK </code> </td> <td> 文件类型恒定一个套接字。 </td>
  </tr>
</table>

在 Windows 上，只有 `S_IFCHR`，`S_IFDIR`，`S_IFLNK`，`S_IFMT`，和 `S_IFREG` 等版本可供使用。

##### 文件模式常数

以下常数是用于与 {fs.Stats} 对象的 `mode` 属性一起用于确定一个文件的访问权限。

<table>
  <tr>
<th> 常数 </th> <th> 描述 </th>
  </tr>
  <tr>
<td> <code> S_IRWXU </code> </td> <td> 文件模式显示可读，可写，并由所有者执行。 </td>
  </tr>
  <tr>
<td> <code> S_IRUSR </code> </td> <td> 文件模式表示所有者可读。 </td>
  </tr>
  <tr>
<td> <code> S_IWUSR </code> </td> <td> 文件模式表示所有者可写。 </td>
  </tr>
  <tr>
<td> <code> S_IXUSR </code> </td> <td> 文件模式，表示所有者可执行文件。 </td>
  </tr>
  <tr>
<td> <code> S_IRWXG </code> </td> <td> 文件模式显示可读，可写，可按组执行。 </td>
  </tr>
  <tr>
<td> <code> S_IRGRP </code> </td> <td> 文件模式显示可按组读取。 </td>
  </tr>
  <tr>
<td> <code> S_IWGRP </code> </td> <td> 文件模式，按组表示可写。 </td>
  </tr>
  <tr>
<td> <code> S_IXGRP </code> </td> <td> 文件模式，按组表示可执行性。 </td>
  </tr>
  <tr>
<td> <code> S_IRWXO </code> </td> <td> 文件模式显示可读，可写，可执行的由他人执行。 </td>
  </tr>
  <tr>
<td> <code> S_IROTH </code> </td> <td> 文件模式表示他人可读。 </td>
  </tr>
  <tr>
<td> <code> S_IWOTH </code> </td> <td> 文件模式表示他人可以写字。 </td>
  </tr>
  <tr>
<td> <code> S_IXOTH </code> </td> <td> 文件模式表示他人可执行文件。 </td>
  </tr>
</table>

在 Windows 上，只有 `S_IRUSR` 和 `S_IWUSR` 可供使用。

## 页：1

### 基于回调函数和 Promise 操作的订单

由于它们被同步执行在基础线程池旁，因此在使用回调函数或 Promise 基方法时，没有保证命令。

例如，以下操作容易出错，因为 `fs.stat()` 操作可能在 `fs.rename()` 操作前完成：。

```js
const fs = require('node:fs');

fs.rename('/tmp/hello', '/tmp/world', (err) => {
  if (err) throw err;
  console.log('renamed complete');
});
fs.stat('/tmp/world', (err, stats) => {
  if (err) throw err;
  console.log(`stats: ${JSON.stringify(stats)}`);
});
```

重要的是，在援引一项行动的结果之前，应先正确安排行动：

```mjs
import { rename, stat } from 'node:fs/promises';

const oldPath = '/tmp/hello';
const newPath = '/tmp/world';

try {
  await rename(oldPath, newPath);
  const stats = await stat(newPath);
  console.log(`stats: ${JSON.stringify(stats)}`);
} catch (error) {
  console.error('there was an error:', error.message);
}
```

```cjs
const { rename, stat } = require('node:fs/promises');

(async function(oldPath, newPath) {
  try {
    await rename(oldPath, newPath);
    const stats = await stat(newPath);
    console.log(`stats: ${JSON.stringify(stats)}`);
  } catch (error) {
    console.error('there was an error:', error.message);
  }
})('/tmp/hello', '/tmp/world');
```

或者，在使用回调函数 APIs 时，将 `fs.stat()` 调用移动到 `fs.rename()` 操作的回调函数中：

```mjs
import { rename, stat } from 'node:fs';

rename('/tmp/hello', '/tmp/world', (err) => {
  if (err) throw err;
  stat('/tmp/world', (err, stats) => {
    if (err) throw err;
    console.log(`stats: ${JSON.stringify(stats)}`);
  });
});
```

```cjs
const { rename, stat } = require('node:fs');

rename('/tmp/hello', '/tmp/world', (err) => {
  if (err) throw err;
  stat('/tmp/world', (err, stats) => {
    if (err) throw err;
    console.log(`stats: ${JSON.stringify(stats)}`);
  });
});
```

### 文件路径

大多数 `fs` 操作接受可能以字符串，{Buffer} 的形式指定的文件路径，或者使用 `file:` 协议的 {URL} 对象。

#### 字符串路径

字符串路径被解释为 UTF-8 字符序列，识别绝对或相对文件名。 相对路径将相对于通过调用 `process.cwd()` 确定的当前工作目录解决。

使用 POSIX 上的绝对路径示例：

```mjs
import { open } from 'node:fs/promises';

let fd;
try {
  fd = await open('/open/some/file.txt', 'r');
  // Do something with the file
} finally {
  await fd?.close();
}
```

> 代码注释译文　处理文件

使用 POSIX 上的相对路径( 相对 `process.cwd()` ) 示例：

```mjs
import { open } from 'node:fs/promises';

let fd;
try {
  fd = await open('file.txt', 'r');
  // Do something with the file
} finally {
  await fd?.close();
}
```

> 代码注释译文　处理文件

#### 文件 URL 路径

对于大多数 `node:fs` 模块函数，`path` 或 `filename` 实参可以使用 `file:` 协议作为 {URL} 对象传承。

```mjs
import { readFileSync } from 'node:fs';

readFileSync(new URL('file:///tmp/hello'));
```

`file:` URL 总是绝对路径。

##### 平台特定考虑因素

在 Windows 上，带有主机名的 `file:` {URL} s 转换为 UNC 路径，而带有驱动字母的 `file:` {URL} s 转换为本地绝对路径。  `file:` {URL} s 没有主机名称，没有驱动信件将会导致错误：

```mjs
import { readFileSync } from 'node:fs';
// On Windows :

// - WHATWG file URLs with hostname convert to UNC path
// file://hostname/p/a/t/h/file => \\hostname\p\a\t\h\file
readFileSync(new URL('file://hostname/p/a/t/h/file'));

// - WHATWG file URLs with drive letters convert to absolute path
// file:///C:/tmp/hello => C:\tmp\hello
readFileSync(new URL('file:///C:/tmp/hello'));

// - WHATWG file URLs without hostname must have a drive letters
readFileSync(new URL('file:///notdriveletter/p/a/t/h/file'));
readFileSync(new URL('file:///c/p/a/t/h/file'));
// TypeError [ERR_INVALID_FILE_URL_PATH]: File URL path must be absolute
```

> 代码注释译文　在 Windows 上： ｜ file：//hostname/p/a/t/h/file => \\hostname\p\a\t\h\file ｜ file：///C：/tmp/hello => C：\tmp\hello ｜ 类型错误 [ERR_INVALID_FILE_URL_PATH]：文件 URL 路径必须是绝对的

`file:` {URL} s 带有驱动信件的，必须在驱动信件刚过后使用 `:` 作为分隔符。 使用另一个分隔符会导致错误。

在所有其他平台上，拥有主机名的 `file:` {URL} s 是不支持的，将导致错误：

```mjs
import { readFileSync } from 'node:fs';
// On other platforms:

// - WHATWG file URLs with hostname are unsupported
// file://hostname/p/a/t/h/file => throw!
readFileSync(new URL('file://hostname/p/a/t/h/file'));
// TypeError [ERR_INVALID_FILE_URL_PATH]: must be absolute

// - WHATWG file URLs convert to absolute path
// file:///tmp/hello => /tmp/hello
readFileSync(new URL('file:///tmp/hello'));
```

> 代码注释译文　其它平台上： ｜ file：//hostname/p/a/t/h/file => throw！ ｜ 类型错误 [ERR_INVALID_FILE_URL_PATH]：必须是绝对的 ｜ file：///tmp/hello => /tmp/hello

`file:` {URL} 已编码的斜线字符将会导致所有平台出现错误：

```mjs
import { readFileSync } from 'node:fs';

// On Windows
readFileSync(new URL('file:///C:/p/a/t/h/%2F'));
readFileSync(new URL('file:///C:/p/a/t/h/%2f'));
/* TypeError [ERR_INVALID_FILE_URL_PATH]: File URL path must not include encoded
\ or / characters */

// On POSIX
readFileSync(new URL('file:///p/a/t/h/%2F'));
readFileSync(new URL('file:///p/a/t/h/%2f'));
/* TypeError [ERR_INVALID_FILE_URL_PATH]: File URL path must not include encoded
/ characters */
```

> 代码注释译文　在窗口上 ｜ 打开 POSIX

在 Windows 上，`file:` {URL} s 已经编码回斜器将导致错误：

```mjs
import { readFileSync } from 'node:fs';

// On Windows
readFileSync(new URL('file:///C:/path/%5C'));
readFileSync(new URL('file:///C:/path/%5c'));
/* TypeError [ERR_INVALID_FILE_URL_PATH]: File URL path must not include encoded
\ or / characters */
```

> 代码注释译文　在窗口上

#### 缓冲路径

使用 {Buffer} 指定的路径主要用于某些将文件路径作为不透明字节序列的 POSIX 操作系统。  在这样的系统中，一个单一的文件路径可以包含使用多个字符编码的子序列。 与字符串路径一样，{Buffer} 路径可能是相对的或绝对的：

使用 POSIX 上的绝对路径示例：

```mjs
import { open } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

let fd;
try {
  fd = await open(Buffer.from('/open/some/file.txt'), 'r');
  // Do something with the file
} finally {
  await fd?.close();
}
```

> 代码注释译文　处理文件

#### 视窗上每盘工作目录

在 Windows 上，Node.js 遵循了每盘工作目录的概念。 使用驱动路径时可以观察到这种行为，而无需反弹。  例如 `fs.readdirSync('C:\\')` 可以返回一个与 `fs.readdirSync('C:')` 不同的结果。 更多信息见 [此 MSDN 页][MSDN-Rel-Path]。

### 文件描述符

在 POSIX 系统中，每个进程，内核都维持一个目前打开的文件和资源的表。每个打开的文件都被指定一个简单的数字标识符，称为_file 描述符_。在系统层面，所有文件系统操作都使用这些文件描述符来识别和跟踪每个特定文件。Windows 系统使用不同但概念上相似的机制来跟踪资源。为简化用户的事物，Node.js 摘要消除了操作系统之间的差别，并指派所有打开的文件为数字文件描述符。

回调函数 - 基于 `fs.open()`，和同步 `fs.openSync()` 方法打开一个文件并分配一个新的文件描述符。分配后，文件描述符可用于读取文件的数据，写入数据，或请求有关文件的信息。

操作系统限制任何特定时间可能打开的文件描述符的数量，因此在操作完成后关闭描述符至关重要。  不这样做将导致内存泄漏，最终会导致应用程序崩溃。

```mjs
import { open, close, fstat } from 'node:fs';

function closeFd(fd) {
  close(fd, (err) => {
    if (err) throw err;
  });
}

open('/open/some/file.txt', 'r', (err, fd) => {
  if (err) throw err;
  try {
    fstat(fd, (err, stat) => {
      if (err) {
        closeFd(fd);
        throw err;
      }

      // use stat

      closeFd(fd);
    });
  } catch (err) {
    closeFd(fd);
    throw err;
  }
});
```

> 代码注释译文　使用统计数据

Promise - 基于 APIs 的 {FileHandle} 对象代替数字文件描述符。这些对象由系统更好地管理，以确保资源不被泄露。  然而，在行动完成后，仍需要关闭：

```mjs
import { open } from 'node:fs/promises';

let file;
try {
  file = await open('/open/some/file.txt', 'r');
  const stat = await file.stat();
  // use stat
} finally {
  await file.close();
}
```

> 代码注释译文　使用统计数据

### 线索池使用

所有回调函数和 Promise 基于 APIs 的文件系统(除了 `fs.FSWatcher()`)都使用 libuv 的线程池。  这对某些应用可能产生令人惊讶和负面的性能影响。 更多信息见 [`UV_THREADPOOL_SIZE`][] 文档。

### 文件系统旗

`flag` 选项使用字符串时，可用下列旗帜。

* `'a'`：打开文件以附加。  文件如果不存在，则创建。

* `'ax'`：类似 `'a'`，但如果路径存在则失败。

* `'a+'`：打开文件供读取和附加。  文件如果不存在，则创建。

* `'ax+'`：类似 `'a+'`，但如果路径存在则失败。

* `'as'`：打开文件，以同步模式附加。  文件如果不存在，则创建。

* `'as+'`：打开文件，以同步模式读取和附加。  文件如果不存在，则创建。

* `'r'`：打开文件读取。  如果文件不存在，则会出现例外。

* `'rs'`：打开文件，以同步模式阅读。  如果文件不存在，则会出现例外。

* `'r+'`：打开文件供读写。  如果文件不存在，则会出现例外。

* `'rs+'`：打开文件，以同步模式读写。 指示操作系统绕过本地文件系统缓存。

这主要用于打开 NFS 挂载上的文件，因为它允许跳过潜在的 stale 本地缓存。它对 I/O 性能有非常真实的影响，所以除非需要，否则不建议使用这面旗帜。

这不会将 `fs.open()` 或 `fsPromises.open()` 变成同步阻断呼叫。  如果需要同步操作，应该使用类似 `fs.openSync()` 的东西。

* `'w'`：打开文件进行写作。  文件是创建的(如果不存在)或截断的(如果存在)。

* `'wx'`：类似 `'w'`，但如果路径存在则失败。

* `'w+'`：打开文件供读写。  文件是创建的(如果不存在)或截断的(如果存在)。

* `'wx+'`：类似 `'w+'`，但如果路径存在则失败。

`flag` 也可以是开页(2)所记载的数字;常用常数可以从 `fs.constants` 中获取。  在 Windows 上，旗子在适用的情况下翻译为等同的旗子，例如。  `O_WRONLY` 至 `FILE_GENERIC_WRITE`，或 `O_EXCL|O_CREAT` 至 `CREATE_NEW`，为 `CreateFileW` 所接受。

独家旗 `'x'` (开页的 `O_EXCL` 旗) 导致操作返回一个错误，如果路径已经存在。  POSIX 上，如果路径是一个符号链接，使用 `O_EXCL` 返回一个错误，即使链接是去向不存在的路径。 独家旗可能与网络文件系统不相通。

在 Linux 上，位置写入在文件以附件模式打开时不起作用。 内核忽略了位置实参，总是将数据附加到文件的结尾。

修改文件而不是替换文件，可能要求将 `flag` 选项设置为 `'r+'` 而非默认的 `'w'`。

一些旗帜的行为是月台特有的。  因此，在 macOS 和 Linux 上打开一个带有 `'a+'` 旗的目录，如下例所示，将会返回一个错误。 相比之下，在 Windows 和 FreeBSD 上，一个文件描述符或一个 `FileHandle` 将会返回。

```js
// macOS and Linux
fs.open('<directory>', 'a+', (err, fd) => {
  // => [Error: EISDIR: illegal operation on a directory, open <directory>]
});

// Windows and FreeBSD
fs.open('<directory>', 'a+', (err, fd) => {
  // => null, <fd>
});
```

> 代码注释译文　macOS 和 Linux 键 ｜ 窗口和 FreeBSD

在 Windows 上，使用 `'w'` 旗打开一个已有的隐藏文件(通过 `fs.open()`，`fs.writeFile()`，或 `fsPromises.open()`)，将会与 `EPERM` 失败。 现有的隐藏文件可以打开，用 `'r+'` 旗书写。

呼叫 `fs.ftruncate()` 或 `filehandle.truncate()` 可以用来重置文件内容。

[#25741]: https://github.com/nodejs/node/issues/25741
[Common System Errors]: https://nodejs.org/docs/latest-v24.x/api/errors.html#common-system-errors
[FS constants]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fs-constants
[File access constants]: https://nodejs.org/docs/latest-v24.x/api/fs.html#file-access-constants
[File modes]: https://nodejs.org/docs/latest-v24.x/api/fs.html#file-modes
[MDN-Date]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
[MDN-Number]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#number_type
[MSDN-Rel-Path]: https://docs.microsoft.com/en-us/windows/desktop/FileIO/naming-a-file#fully-qualified-vs-relative-paths
[MSDN-Using-Streams]: https://docs.microsoft.com/en-us/windows/desktop/FileIO/using-streams
[Naming Files, Paths, and Namespaces]: https://docs.microsoft.com/en-us/windows/desktop/FileIO/naming-a-file
[`AHAFS`]: https://www.ibm.com/docs/en/aix/7.3.0?topic=management-aix-event-infrastructure-aix-aix-clusters-ahafs
[`Buffer.byteLength`]: https://nodejs.org/docs/latest-v24.x/api/buffer.html#static-method-bufferbytelengthstring-encoding
[`FSEvents`]: https://developer.apple.com/documentation/coreservices/file_system_events
[`Number.MAX_SAFE_INTEGER`]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER
[`ReadDirectoryChangesW`]: https://docs.microsoft.com/en-us/windows/desktop/api/winbase/nf-winbase-readdirectorychangesw
[`UV_THREADPOOL_SIZE`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#uv_threadpool_sizesize
[`await using`]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/await_using
[`event ports`]: https://illumos.org/man/port_create
[`filehandle.createReadStream()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#filehandlecreatereadstreamoptions
[`filehandle.createWriteStream()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#filehandlecreatewritestreamoptions
[`filehandle.pull()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#filehandlepulltransforms-options
[`filehandle.writeFile()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#filehandlewritefiledata-options
[`fs.access()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsaccesspath-mode-callback
[`fs.accessSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsaccesssyncpath-mode
[`fs.chmod()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fschmodpath-mode-callback
[`fs.chown()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fschownpath-uid-gid-callback
[`fs.copyFile()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fscopyfilesrc-dest-mode-callback
[`fs.copyFileSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fscopyfilesyncsrc-dest-mode
[`fs.createReadStream()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fscreatereadstreampath-options
[`fs.createWriteStream()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fscreatewritestreampath-options
[`fs.exists()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsexistspath-callback
[`fs.fstat()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsfstatfd-options-callback
[`fs.ftruncate()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsftruncatefd-len-callback
[`fs.futimes()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsfutimesfd-atime-mtime-callback
[`fs.lstat()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fslstatpath-options-callback
[`fs.lutimes()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fslutimespath-atime-mtime-callback
[`fs.mkdir()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsmkdirpath-options-callback
[`fs.mkdtemp()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsmkdtempprefix-options-callback
[`fs.open()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsopenpath-flags-mode-callback
[`fs.opendir()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsopendirpath-options-callback
[`fs.opendirSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsopendirsyncpath-options
[`fs.read()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfd-buffer-offset-length-position-callback
[`fs.readFile()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilepath-options-callback
[`fs.readFileSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadfilesyncpath-options
[`fs.readdir()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreaddirpath-options-callback
[`fs.readdirSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreaddirsyncpath-options
[`fs.readv()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsreadvfd-buffers-position-callback
[`fs.realpath()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrealpathpath-options-callback
[`fs.rm()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmpath-options-callback
[`fs.rmSync()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmsyncpath-options
[`fs.rmdir()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsrmdirpath-options-callback
[`fs.stat()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsstatpath-options-callback
[`fs.statfs()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsstatfspath-options-callback
[`fs.symlink()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fssymlinktarget-path-type-callback
[`fs.utimes()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fsutimespath-atime-mtime-callback
[`fs.watch()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fswatchfilename-options-listener
[`fs.write(fd, buffer...)`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritefd-buffer-offset-length-position-callback
[`fs.write(fd, string...)`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritefd-string-position-encoding-callback
[`fs.writeFile()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritefilefile-data-options-callback
[`fs.writev()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fswritevfd-buffers-position-callback
[`fsPromises.access()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesaccesspath-mode
[`fsPromises.copyFile()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisescopyfilesrc-dest-mode
[`fsPromises.mkdtemp()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesmkdtempprefix-options
[`fsPromises.open()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesopenpath-flags-mode
[`fsPromises.opendir()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesopendirpath-options
[`fsPromises.rm()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesrmpath-options
[`fsPromises.stat()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesstatpath-options
[`fsPromises.utimes()`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#fspromisesutimespath-atime-mtime
[`inotify(7)`]: https://man7.org/linux/man-pages/man7/inotify.7.html
[`kqueue(2)`]: https://www.freebsd.org/cgi/man.cgi?query=kqueue&sektion=2
[`minimatch`]: https://github.com/isaacs/minimatch
[`node:stream/iter`]: https://nodejs.org/docs/latest-v24.x/api/stream_iter.html
[`statfs.bsize`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#statfsbsize
[`stream.getDefaultHighWaterMark()`]: https://nodejs.org/docs/latest-v24.x/api/stream.html#streamgetdefaulthighwatermarkobjectmode
[`stream/iter pipeTo()`]: https://nodejs.org/docs/latest-v24.x/api/stream_iter.html#pipetosource-transforms-writer-options
[`stream/iter pull()`]: https://nodejs.org/docs/latest-v24.x/api/stream_iter.html#pullsource-transforms-options
[`stream/iter pullSync()`]: https://nodejs.org/docs/latest-v24.x/api/stream_iter.html#pullsyncsource-transforms
[`using`]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/using
[`util.promisify()`]: https://nodejs.org/docs/latest-v24.x/api/util.html#utilpromisifyoriginal
[bigints]: https://tc39.github.io/proposal-bigint
[caveats]: https://nodejs.org/docs/latest-v24.x/api/fs.html#caveats
[chcp]: https://ss64.com/nt/chcp.html
[inode]: https://en.wikipedia.org/wiki/Inode
[support of file system `flags`]: https://nodejs.org/docs/latest-v24.x/api/fs.html#file-system-flags

## 版本变更记录

- [v14.0.0](https://github.com/nodejs/node/pull/31553)　被曝光为 `require('fs/promises')`。
- [v11.14.0、v10.17.0](https://github.com/nodejs/node/pull/26581)　这 API 已经不是实验性了。
- [v10.1.0](https://github.com/nodejs/node/pull/20504)　API 只能通过 `require('fs').promises` 访问。
- [v21.1.0、v20.10.0](https://github.com/nodejs/node/pull/50095)　`flush` 选项现在已被支持。
- [v15.14.0、v14.18.0](https://github.com/nodejs/node/pull/37490)　`data` 实参支持 `AsyncIterable`，`Iterable`，和 `Stream`。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`data` 参数不再胁迫不支持的输入到字符串上。
- [v22.0.0](https://github.com/nodejs/node/pull/52037)　凸起默认 highWaterMark。
- [v21.0.0、v20.10.0](https://github.com/nodejs/node/pull/50093)　`flush` 选项现在已被支持。
- [v21.0.0](https://github.com/nodejs/node/pull/42835)　接受比值为 `position`。
- [v21.0.0](https://github.com/nodejs/node/pull/42835)　接受比值为 `position`。
- [v21.0.0](https://github.com/nodejs/node/pull/42835)　接受比值为 `position`。
- [v24.2.0](https://github.com/nodejs/node/pull/58548)　添加了 `autoClose` 选项。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v23.8.0、v22.15.0](https://github.com/nodejs/node/pull/55461)　删除创建“ 字节” 流的选项。流水现在总是"字节"流水。
- [v20.0.0、v18.17.0](https://github.com/nodejs/node/pull/46933)　添加选项以创建“ 字节” 流。
- [v24.19.0](https://github.com/nodejs/node/pull/63634)　添加了对 `buffer` 选项的支持。
- [v24.16.0](https://github.com/nodejs/node/pull/57775)　现在接受额外的 `signal` 属性，允许中止操作。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`buffer` 参数不再强制不支持的输入进行缓冲。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`string` 参数不再胁迫不支持的输入到字符串上。
- [v15.14.0、v14.18.0](https://github.com/nodejs/node/pull/37490)　`data` 实参支持 `AsyncIterable`，`Iterable`，和 `Stream`。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`data` 参数不再胁迫不支持的输入到字符串上。
- [v24.2.0](https://github.com/nodejs/node/pull/58467)　不再实验。
- [v21.1.0、v20.10.0](https://github.com/nodejs/node/pull/50095)　`flush` 选项现在已被支持。
- [v15.14.0、v14.18.0](https://github.com/nodejs/node/pull/37490)　`data` 实参支持 `AsyncIterable`，`Iterable`，和 `Stream`。
- [v14.0.0](https://github.com/nodejs/node/pull/27044)　将 `flags` 实参改为 `mode`，并强制进行更严格的类型验证。
- [v22.3.0](https://github.com/nodejs/node/pull/53127)　这 API 已经不是实验性了。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/47084)　接受额外的 `mode` 选项，指定复制行为为 `fs.copyFile()` 的 `mode` 实参。
- [v17.6.0、v16.15.0](https://github.com/nodejs/node/pull/41819)　接受一个额外的 `verbatimSymlinks` 选项，以指定是否为符号链接执行路径分辨率。
- [v24.16.0](https://github.com/nodejs/node/pull/62695)　添加对 `followSymlinks` 选项的支持。
- [v24.1.0](https://github.com/nodejs/node/pull/58182)　添加对 `cwd` 选项的 `URL` 实例的支持。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v23.7.0、v22.14.0](https://github.com/nodejs/node/pull/56489)　添加对 `exclude` 选项的支持以接受 glob 模式。
- [v22.2.0](https://github.com/nodejs/node/pull/52837)　添加对 `withFileTypes` 的支持作为选项。
- [v10.6.0](https://github.com/nodejs/node/pull/21498)　此 API 不再被贬值。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v20.6.0、v18.19.0](https://github.com/nodejs/node/pull/48828)　`prefix` 参数现在接受缓冲和 URL。
- [v16.5.0、v14.18.0](https://github.com/nodejs/node/pull/39028)　`prefix` 参数现在接受空的字符串。
- [v11.1.0](https://github.com/nodejs/node/pull/23767)　`flags` 实参现在可选，默认为 `'r'`。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v13.1.0、v12.16.0](https://github.com/nodejs/node/pull/30114)　引入了 `bufferSize` 选项。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v10.11.0](https://github.com/nodejs/node/pull/22020)　添加了新的 `withFileTypes` 选项。
- [v24.19.0](https://github.com/nodejs/node/pull/63634)　添加了对 `buffer` 选项的支持。
- [v15.2.0、v14.17.0](https://github.com/nodejs/node/pull/35911)　实参选项可能包括中止 Signal 以中止正在进行的 readFile 请求。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在 `path` 即文件上使用 `fsPromises.rmdir(path, { recursive: true })` 已经不允许，导致 Windows 上 `ENOENT` 错误和 POSIX 上 `ENOTDIR` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在不存在的 `path` 上使用 `fsPromises.rmdir(path, { recursive: true })` 已经不允许，并导致 `ENOENT` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37302)　`recursive` 选项被贬值，使用它触发了贬值警告。
- [v14.14.0](https://github.com/nodejs/node/pull/35579)　`recursive` 选项被贬值，改为使用 `fsPromises.rm`。
- [v13.3.0、v12.16.0](https://github.com/nodejs/node/pull/30644)　`maxBusyTries` 选项被重新命名为 `maxRetries`，其默认值为 0.  `emfileWait` 选项已被移除，`EMFILE` 错误使用与其他错误相同的重试逻辑。  `retryDelay` 选项现在已被支持。`ENFILE` 错误现在重新测试。
- [v12.10.0](https://github.com/nodejs/node/pull/29168)　`recursive`，`maxBusyTries`，和 `emfileWait` 选项现在都得到了支持。
- [v24.15.0](https://github.com/nodejs/node/pull/61178)　接受 `throwIfNoEntry` 选项，以指定如果条目不存在，是否应当丢弃例外。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v19.0.0](https://github.com/nodejs/node/pull/42894)　如果 `type` 实参是 `null` 或省略，Node.js 会自动检测 `target` 类型，并自动选择 `dir` 或 `file`。
- [v21.0.0、v20.10.0](https://github.com/nodejs/node/pull/50009)　`flush` 选项现在已被支持。
- [v15.14.0、v14.18.0](https://github.com/nodejs/node/pull/37490)　`data` 实参支持 `AsyncIterable`，`Iterable`，和 `Stream`。
- [v15.2.0、v14.17.0](https://github.com/nodejs/node/pull/35993)　实参选项可能包括中止 Signal 以中止正在进行的 writeFile 请求。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`data` 参数不再胁迫不支持的输入到字符串上。
- [v20.8.0](https://github.com/nodejs/node/pull/49683)　直接存在于 `fs` 上的 `fs.F_OK`，`fs.R_OK`，`fs.W_OK` 和 `fs.X_OK` 常数被折旧。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v6.3.0](https://github.com/nodejs/node/pull/6534)　直接存在于 `fs` 上的 `fs.R_OK` 等常数被移入 `fs.constants` 作为软腐。  因此对于 Node.js `< v6.3.0` 来说，使用 `fs` 来访问这些常数，或者做类似 `(fs.constants || fs).R_OK` 的东西来配合所有版本。
- [v21.1.0、v20.10.0](https://github.com/nodejs/node/pull/50095)　`flush` 选项现在已被支持。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v7.0.0](https://github.com/nodejs/node/pull/7831)　过往的 `options` 对象永远不会被修改。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`file` 参数现在可以成为文件描述符。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v15.9.0、v14.17.0](https://github.com/nodejs/node/pull/37174)　如果不提供，则现在使用默认回调函数。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v14.0.0](https://github.com/nodejs/node/pull/27044)　将 `flags` 实参改为 `mode`，并强制进行更严格的类型验证。
- [v22.3.0](https://github.com/nodejs/node/pull/53127)　这 API 已经不是实验性了。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/47084)　接受额外的 `mode` 选项，指定复制行为为 `fs.copyFile()` 的 `mode` 实参。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v17.6.0、v16.15.0](https://github.com/nodejs/node/pull/41819)　接受一个额外的 `verbatimSymlinks` 选项，以指定是否为符号链接执行路径分辨率。
- [v24.21.0](https://github.com/nodejs/node/pull/63851)　添加 `windowsHandle` 选项。
- [v16.10.0](https://github.com/nodejs/node/pull/40013)　如果提供了 `fd`，`fs` 选项不需要 `open` 方法。
- [v16.10.0](https://github.com/nodejs/node/pull/40013)　`fs` 选项不需要 `close` 方法，如果 `autoClose` 是 `false`。
- [v15.5.0](https://github.com/nodejs/node/pull/36431)　添加对 `AbortSignal` 的支持。
- [v15.4.0](https://github.com/nodejs/node/pull/35922)　`fd` 选项接受 FileHandle 实参。
- [v14.0.0](https://github.com/nodejs/node/pull/31408)　将 `emitClose` 默认值改为 `true`。
- [v13.6.0、v12.17.0](https://github.com/nodejs/node/pull/29083)　`fs` 选项允许压倒已使用的 `fs` 执行。
- [v12.10.0](https://github.com/nodejs/node/pull/29212)　启用 `emitClose` 选项。
- [v11.0.0](https://github.com/nodejs/node/pull/19898)　对 `start` 和 `end` 施加新的限制，在我们无法合理处理输入值时，会发出更适当的错误。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7831)　过往的 `options` 对象永远不会被修改。
- [v2.3.0](https://github.com/nodejs/node/pull/1845)　传出的 `options` 对象现在可以成为字符串。
- [v24.21.0](https://github.com/nodejs/node/pull/63851)　添加 `windowsHandle` 选项。
- [v22.0.0](https://github.com/nodejs/node/pull/52037)　凸起默认 highWaterMark。
- [v21.0.0、v20.10.0](https://github.com/nodejs/node/pull/50093)　`flush` 选项现在已被支持。
- [v16.10.0](https://github.com/nodejs/node/pull/40013)　如果提供了 `fd`，`fs` 选项不需要 `open` 方法。
- [v16.10.0](https://github.com/nodejs/node/pull/40013)　`fs` 选项不需要 `close` 方法，如果 `autoClose` 是 `false`。
- [v15.5.0](https://github.com/nodejs/node/pull/36431)　添加对 `AbortSignal` 的支持。
- [v15.4.0](https://github.com/nodejs/node/pull/35922)　`fd` 选项接受 FileHandle 实参。
- [v14.0.0](https://github.com/nodejs/node/pull/31408)　将 `emitClose` 默认值改为 `true`。
- [v13.6.0、v12.17.0](https://github.com/nodejs/node/pull/29083)　`fs` 选项允许压倒已使用的 `fs` 执行。
- [v12.10.0](https://github.com/nodejs/node/pull/29212)　启用 `emitClose` 选项。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7831)　过往的 `options` 对象永远不会被修改。
- [v5.5.0](https://github.com/nodejs/node/pull/3679)　`autoClose` 选项现在已被支持。
- [v2.3.0](https://github.com/nodejs/node/pull/1845)　传出的 `options` 对象现在可以成为字符串。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v4.1.0](https://github.com/nodejs/node/pull/2387)　数字字符串，`NaN`，和 `Infinity` 现在被允许时间描述符。
- [v24.16.0](https://github.com/nodejs/node/pull/62695)　添加对 `followSymlinks` 选项的支持。
- [v24.1.0](https://github.com/nodejs/node/pull/58182)　添加对 `cwd` 选项的 `URL` 实例的支持。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v23.7.0、v22.14.0](https://github.com/nodejs/node/pull/56489)　添加对 `exclude` 选项的支持以接受 glob 模式。
- [v22.2.0](https://github.com/nodejs/node/pull/52837)　添加对 `withFileTypes` 的支持作为选项。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v16.0.0](https://github.com/nodejs/node/pull/37460)　如果返回一个以上错误，返回的错误可能是 `AggregateError`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.6.0](https://github.com/nodejs/node/pull/21498)　此 API 不再被贬值。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- v0.4.7　唯文据贬。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`existingPath` 和 `newPath` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v13.11.0、v12.17.0](https://github.com/nodejs/node/pull/31530)　在 `recursive` 模式中，回调函数现在以实参的方式接收了第一个创建的路径。
- [v10.12.0](https://github.com/nodejs/node/pull/21875)　第二个实参现在可以是一个 `options` 对象，带有 `recursive` 和 `mode` 属性。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v20.6.0、v18.19.0](https://github.com/nodejs/node/pull/48828)　`prefix` 参数现在接受缓冲和 URL。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v16.5.0、v14.18.0](https://github.com/nodejs/node/pull/39028)　`prefix` 参数现在接受空的字符串。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v6.2.1](https://github.com/nodejs/node/pull/6828)　`callback` 参数现在可选。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v11.1.0](https://github.com/nodejs/node/pull/23767)　`flags` 实参现在可选，默认为 `'r'`。
- [v9.9.0](https://github.com/nodejs/node/pull/18801)　现在支持 `as` 和 `as+` 旗。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v13.1.0、v12.16.0](https://github.com/nodejs/node/pull/30114)　引入了 `bufferSize` 选项。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`buffer` 参数现在可以是任意的 `TypedArray`，也可以是 `DataView`。
- [v7.4.0](https://github.com/nodejs/node/pull/10382)　`buffer` 参数现在可以成为 `Uint8Array`。
- [v6.0.0](https://github.com/nodejs/node/pull/4518)　`length` 参数现在可以成为 `0`。
- [v13.11.0、v12.17.0](https://github.com/nodejs/node/pull/31402)　选项对象可以传递到其中，使缓冲，偏移，长度，位置可以选择。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.10.0](https://github.com/nodejs/node/pull/22020)　添加了新的 `withFileTypes` 选项。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v6.0.0](https://github.com/nodejs/node/pull/5616)　增加了 `options` 参数。
- [v24.19.0](https://github.com/nodejs/node/pull/63634)　添加了对 `buffer` 选项的支持。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v16.0.0](https://github.com/nodejs/node/pull/37460)　如果返回一个以上错误，返回的错误可能是 `AggregateError`。
- [v15.2.0、v14.17.0](https://github.com/nodejs/node/pull/35911)　实参选项可能包括中止 Signal 以中止正在进行的 readFile 请求。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v5.1.0](https://github.com/nodejs/node/pull/3740)　`callback` 在成功的情况下，将永远与 `null` 称为 `error` 参数。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`path` 参数现在可以成为文件描述符。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v8.0.0](https://github.com/nodejs/node/pull/13028)　增加了管道/索克特解析支持。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v6.4.0](https://github.com/nodejs/node/pull/7899)　呼叫 `realpath` 现在再次为 Windows 上的各种边缘案例工作。
- [v6.0.0](https://github.com/nodejs/node/pull/3594)　`cache` 参数型机车被移除。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`oldPath` 和 `newPath` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在 `path` 即文件上使用 `fs.rmdir(path, { recursive: true })` 已经不允许，导致 Windows 上 `ENOENT` 错误和 POSIX 上 `ENOTDIR` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在不存在的 `path` 上使用 `fs.rmdir(path, { recursive: true })` 已经不允许，并导致 `ENOENT` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37302)　`recursive` 选项被贬值，使用它触发了贬值警告。
- [v14.14.0](https://github.com/nodejs/node/pull/35579)　`recursive` 选项被贬值，改为使用 `fs.rm`。
- [v13.3.0、v12.16.0](https://github.com/nodejs/node/pull/30644)　`maxBusyTries` 选项被重新命名为 `maxRetries`，其默认值为 0.  `emfileWait` 选项已被移除，`EMFILE` 错误使用与其他错误相同的重试逻辑。  `retryDelay` 选项现在已被支持。`ENFILE` 错误现在重新测试。
- [v12.10.0](https://github.com/nodejs/node/pull/29168)　`recursive`，`maxBusyTries`，和 `emfileWait` 选项现在都得到了支持。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v17.3.0、v16.14.0](https://github.com/nodejs/node/pull/41132)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v24.15.0](https://github.com/nodejs/node/pull/61178)　接受 `throwIfNoEntry` 选项，以指定如果条目不存在，是否应当丢弃例外。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v12.0.0](https://github.com/nodejs/node/pull/23724)　如果 `type` 实参被保留未定义，节点会自动检测 `target` 类型，并自动选择 `dir` 或 `file`。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`target` 和 `path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v16.0.0](https://github.com/nodejs/node/pull/37460)　如果返回一个以上错误，返回的错误可能是 `AggregateError`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v8.0.0](https://github.com/nodejs/node/pull/11919)　`NaN`，`Infinity`，和 `-Infinity` 已经不再是有效的时间描述符。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v4.1.0](https://github.com/nodejs/node/pull/2387)　数字字符串，`NaN`，和 `Infinity` 现在被允许时间描述符。
- [v24.16.0](https://github.com/nodejs/node/pull/61870)　添加了 `throwIfNoEntry` 选项。
- [v19.1.0](https://github.com/nodejs/node/pull/45098)　添加了对 Linux，AIX 和 IBMI 的递归支持。
- [v15.9.0、v14.17.0](https://github.com/nodejs/node/pull/37190)　添加支持关闭显示器并中止 Signal。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`filename` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.0.0](https://github.com/nodejs/node/pull/7831)　过往的 `options` 对象永远不会被修改。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　`bigint` 选项现在已被支持。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`filename` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`buffer` 参数不再胁迫不支持的输入到字符串上。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`buffer` 参数现在可以是任意的 `TypedArray` 或 `DataView`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.4.0](https://github.com/nodejs/node/pull/10382)　`buffer` 参数现在可以成为 `Uint8Array`。
- [v7.2.0](https://github.com/nodejs/node/pull/7856)　`offset` 和 `length` 参数现在可选。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v19.0.0](https://github.com/nodejs/node/pull/42796)　传递到 `string` 参数上一个带有自己 `toString` 函数的天体不再被支持。
- [v17.8.0](https://github.com/nodejs/node/pull/42149)　传到 `string` 参数的对象带有自己的 `toString` 函数，则被折旧。
- [v14.12.0](https://github.com/nodejs/node/pull/34993)　`string` 参数将用一个明确的 `toString` 函数来字符串一个对象。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`string` 参数不再胁迫不支持的输入到字符串上。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.2.0](https://github.com/nodejs/node/pull/7856)　`position` 参数现在可选。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v21.0.0、v20.10.0](https://github.com/nodejs/node/pull/50009)　`flush` 选项现在已被支持。
- [v19.0.0](https://github.com/nodejs/node/pull/42796)　传递到 `string` 参数上一个带有自己 `toString` 函数的天体不再被支持。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v17.8.0](https://github.com/nodejs/node/pull/42149)　传到 `string` 参数的对象带有自己的 `toString` 函数，则被折旧。
- [v16.0.0](https://github.com/nodejs/node/pull/37460)　如果返回一个以上错误，返回的错误可能是 `AggregateError`。
- [v15.2.0、v14.17.0](https://github.com/nodejs/node/pull/35993)　实参选项可能包括中止 Signal 以中止正在进行的 writeFile 请求。
- [v14.12.0](https://github.com/nodejs/node/pull/34993)　`data` 参数将用一个明确的 `toString` 函数来字符串一个对象。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`data` 参数不再胁迫不支持的输入到字符串上。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`data` 参数现在可以是任意的 `TypedArray` 或 `DataView`。
- [v10.0.0](https://github.com/nodejs/node/pull/12562)　`callback` 参数型机车不再可选。  不通过它会扔一个 `TypeError` 在运行时。
- [v7.4.0](https://github.com/nodejs/node/pull/10382)　`data` 参数现在可以成为 `Uint8Array`。
- [v7.0.0](https://github.com/nodejs/node/pull/7897)　`callback` 参数型机车不再可选。 警告不会用 ID 来传达，DEP0013。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`file` 参数现在可以成为文件描述符。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v21.1.0、v20.10.0](https://github.com/nodejs/node/pull/50095)　`flush` 选项现在已被支持。
- [v7.0.0](https://github.com/nodejs/node/pull/7831)　过往的 `options` 对象永远不会被修改。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`file` 参数现在可以成为文件描述符。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v14.0.0](https://github.com/nodejs/node/pull/27044)　将 `flags` 实参改为 `mode`，并强制进行更严格的类型验证。
- [v22.3.0](https://github.com/nodejs/node/pull/53127)　这 API 已经不是实验性了。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/47084)　接受额外的 `mode` 选项，指定复制行为为 `fs.copyFile()` 的 `mode` 实参。
- [v17.6.0、v16.15.0](https://github.com/nodejs/node/pull/41819)　接受一个额外的 `verbatimSymlinks` 选项，以指定是否为符号链接执行路径分辨率。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v4.1.0](https://github.com/nodejs/node/pull/2387)　数字字符串，`NaN`，和 `Infinity` 现在被允许时间描述符。
- [v24.16.0](https://github.com/nodejs/node/pull/62695)　添加对 `followSymlinks` 选项的支持。
- [v24.1.0](https://github.com/nodejs/node/pull/58182)　添加对 `cwd` 选项的 `URL` 实例的支持。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v23.7.0、v22.14.0](https://github.com/nodejs/node/pull/56489)　添加对 `exclude` 选项的支持以接受 glob 模式。
- [v22.2.0](https://github.com/nodejs/node/pull/52837)　添加对 `withFileTypes` 的支持作为选项。
- [v10.6.0](https://github.com/nodejs/node/pull/21498)　此 API 不再被贬值。
- v0.4.7　唯文据贬。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`existingPath` 和 `newPath` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v15.3.0、v14.17.0](https://github.com/nodejs/node/pull/33716)　接受 `throwIfNoEntry` 选项，以指定如果条目不存在，是否应当丢弃例外。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v13.11.0、v12.17.0](https://github.com/nodejs/node/pull/31530)　`recursive` 模式下，现在返回第一个创建的路径。
- [v10.12.0](https://github.com/nodejs/node/pull/21875)　第二个实参现在可以是一个 `options` 对象，带有 `recursive` 和 `mode` 属性。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v20.6.0、v18.19.0](https://github.com/nodejs/node/pull/48828)　`prefix` 参数现在接受缓冲和 URL。
- [v16.5.0、v14.18.0](https://github.com/nodejs/node/pull/39028)　`prefix` 参数现在接受空的字符串。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v13.1.0、v12.16.0](https://github.com/nodejs/node/pull/30114)　引入了 `bufferSize` 选项。
- [v11.1.0](https://github.com/nodejs/node/pull/23767)　`flags` 实参现在可选，默认为 `'r'`。
- [v9.9.0](https://github.com/nodejs/node/pull/18801)　现在支持 `as` 和 `as+` 旗。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/41439)　添加了 `recursive` 选项。
- [v10.10.0](https://github.com/nodejs/node/pull/22020)　添加了新的 `withFileTypes` 选项。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v24.19.0](https://github.com/nodejs/node/pull/63634)　添加了对 `buffer` 选项的支持。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`path` 参数现在可以成为文件描述符。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`buffer` 参数现在可以是任意的 `TypedArray` 或 `DataView`。
- [v6.0.0](https://github.com/nodejs/node/pull/4518)　`length` 参数现在可以成为 `0`。
- [v13.13.0、v12.17.0](https://github.com/nodejs/node/pull/32460)　选项对象可以传递到其中，以让偏移，长度，位置可以选择。
- [v8.0.0](https://github.com/nodejs/node/pull/13028)　增加了管道/索克特解析支持。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v6.4.0](https://github.com/nodejs/node/pull/7899)　呼叫 `realpathSync` 现在再次为 Windows 上的各种边缘案例工作。
- [v6.0.0](https://github.com/nodejs/node/pull/3594)　`cache` 参数型机车被移除。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`oldPath` 和 `newPath` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在 `path` 即文件上使用 `fs.rmdirSync(path, { recursive: true })` 已经不允许，导致 Windows 上 `ENOENT` 错误和 POSIX 上 `ENOTDIR` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37216)　在不存在的 `path` 上使用 `fs.rmdirSync(path, { recursive: true })` 已经不允许，并导致 `ENOENT` 错误。
- [v16.0.0](https://github.com/nodejs/node/pull/37302)　`recursive` 选项被贬值，使用它触发了贬值警告。
- [v14.14.0](https://github.com/nodejs/node/pull/35579)　`recursive` 选项被贬值，改为使用 `fs.rmSync`。
- [v13.3.0、v12.16.0](https://github.com/nodejs/node/pull/30644)　`maxBusyTries` 选项被重新命名为 `maxRetries`，其默认值为 0.  `emfileWait` 选项已被移除，`EMFILE` 错误使用与其他错误相同的重试逻辑。  `retryDelay` 选项现在已被支持。`ENFILE` 错误现在重新测试。
- [v12.10.0](https://github.com/nodejs/node/pull/29168)　`recursive`，`maxBusyTries`，和 `emfileWait` 选项现在都得到了支持。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v17.3.0、v16.14.0](https://github.com/nodejs/node/pull/41132)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v15.3.0、v14.17.0](https://github.com/nodejs/node/pull/33716)　接受 `throwIfNoEntry` 选项，以指定如果条目不存在，是否应当丢弃例外。
- [v10.5.0](https://github.com/nodejs/node/pull/20220)　接受一个额外的 `options` 对象，以指定返回的数值是否为比值。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v12.0.0](https://github.com/nodejs/node/pull/23724)　如果 `type` 实参被保留未定义，节点会自动检测 `target` 类型，并自动选择 `dir` 或 `file`。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`target` 和 `path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。  目前支助仍然为* 实验性*。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v8.0.0](https://github.com/nodejs/node/pull/11919)　`NaN`，`Infinity`，和 `-Infinity` 已经不再是有效的时间描述符。
- [v7.6.0](https://github.com/nodejs/node/pull/10739)　`path` 参数可以使用 `file:` 协议成为 WHATWG `URL` 对象。
- [v4.1.0](https://github.com/nodejs/node/pull/2387)　数字字符串，`NaN`，和 `Infinity` 现在被允许时间描述符。
- [v21.0.0、v20.10.0](https://github.com/nodejs/node/pull/50009)　`flush` 选项现在已被支持。
- [v19.0.0](https://github.com/nodejs/node/pull/42796)　传递到 `data` 参数上一个带有自己 `toString` 函数的天体不再被支持。
- [v17.8.0](https://github.com/nodejs/node/pull/42149)　传到 `data` 参数的对象带有自己的 `toString` 函数，则被折旧。
- [v14.12.0](https://github.com/nodejs/node/pull/34993)　`data` 参数将用一个明确的 `toString` 函数来字符串一个对象。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`data` 参数不再胁迫不支持的输入到字符串上。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`data` 参数现在可以是任意的 `TypedArray` 或 `DataView`。
- [v7.4.0](https://github.com/nodejs/node/pull/10382)　`data` 参数现在可以成为 `Uint8Array`。
- [v5.0.0](https://github.com/nodejs/node/pull/3163)　`file` 参数现在可以成为文件描述符。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`buffer` 参数不再胁迫不支持的输入到字符串上。
- [v10.10.0](https://github.com/nodejs/node/pull/22150)　`buffer` 参数现在可以是任意的 `TypedArray` 或 `DataView`。
- [v7.4.0](https://github.com/nodejs/node/pull/10382)　`buffer` 参数现在可以成为 `Uint8Array`。
- [v7.2.0](https://github.com/nodejs/node/pull/7856)　`offset` 和 `length` 参数现在可选。
- [v14.0.0](https://github.com/nodejs/node/pull/31030)　`string` 参数不再胁迫不支持的输入到字符串上。
- [v7.2.0](https://github.com/nodejs/node/pull/7856)　`position` 参数现在可选。
- [v18.0.0](https://github.com/nodejs/node/pull/41678)　将无效的回调函数传递到 `callback` 实参现在将 `ERR_INVALID_ARG_TYPE` 而不是 `ERR_INVALID_CALLBACK`。
- [v24.2.0](https://github.com/nodejs/node/pull/58467)　不再实验。
- [v24.2.0](https://github.com/nodejs/node/pull/58467)　不再实验。
- [v24.0.0](https://github.com/nodejs/node/pull/57513)　标记 API 稳定。
- [v22.0.0、v20.13.0](https://github.com/nodejs/node/pull/51879)　公构造函数被贬。
- [v8.1.0](https://github.com/nodejs/node/pull/13173)　以数加乘。
