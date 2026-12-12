# JavaScript 类型化数组

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/typed_arrays/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/typed_arrays/index.md)

JavaScript 键入的数组是数组——类似对象，在内存缓冲器中提供读写原始二进制数据的机制。

型号数组并不打算用于任何类型的功能替换数组。相反，它们为开发者提供熟悉的用于操纵二进制数据的接口。这在与平台功能互动时是有用的，例如音频和视频操纵，使用 [网络软件](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) 访问原始数据等。JavaScript 型数组中的每一条目都是一些支持格式之一的原始二进制值，从 8 位整数到 64 位浮点数。

所打的数组对象与数组有很多相同的方法和相似的语义相同。  然而，键入的数组是_not_与普通的数组混淆，因为一个键入的数组上调用 `Array.isArray()` 返回 `false`.  此外，并非所有可用于普通数组的方法都由打字的数组支持(如推和流行)。

为了实现最大的灵活性和效率，JavaScript 键入数组将执行分为_buffers_和_views_。缓冲器是一个代表一整块数据的对象;它没有可谈论的格式，也没有访问其内容的机制。要访问缓冲器中包含的内存，需要使用 [视图](#视图)。一个视图提供了_context_——即数据类型，起始偏移，和元素数量。

![A diagram showing how different typed arrays may be views of the same underlying buffer. Each one has a different element number and width.](../../../../original/mdn/guide/typed_arrays/typed_arrays.png)

## 缓冲

缓冲器有两个类型：`ArrayBuffer` 和 `SharedArrayBuffer`。两者都是记忆跨度的低层次表现。他们的名字有 " 数组 "，但与数组没有多大关系，你无法直接读写他们。相反，缓冲器是仅仅包含原始数据的泛型对象。要访问以缓冲器为代表的内存，需要使用视图。

缓冲器支持以下动作：

- _Allocate_：一创建新的缓冲器，就分配一个新的内存跨度，并初始化为 `0`。
- _Copy_：使用 `ArrayBuffer/slice` 方法，可以高效复制部分内存，而无需创建视图来手动复制每个字节。
- _ Transfer_：使用 `ArrayBuffer/transfer` 和 `ArrayBuffer/transferToFixedLength` 方法，可以将内存跨度的所有权转移给一个新的缓冲对象。这在不复制的情况下在不同执行背景之间传输数据时是有用的。转移后，原缓冲器不再可用。`SharedArrayBuffer` 无法转移( 因为缓冲已被所有执行上下文共享)。
- _Resize_：使用 `ArrayBuffer/resize` 方法，可以调整内存跨度(或者声称拥有更多的内存空间，只要它没有通过预设的 `ArrayBuffer/maxByteLength` 限制，或者释放一些内存空间)。  `SharedArrayBuffer` 只能是 [成长](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer/grow)，但不能缩水。

`ArrayBuffer` 和 `SharedArrayBuffer` 的区别在于前者总是由一次一个执行上下文拥有。如果你将 `ArrayBuffer` 传递到不同的执行上下文，则该上下文为 _ 已转移_，而原来的 `ArrayBuffer` 则无法使用。这保证了一次只有一个执行上下文可以访问内存。`SharedArrayBuffer` 在传递到不同的执行上下文时不会被转移，因此可以同时被多个执行上下文访问。这可能会在多个线程访问同一个内存跨度时引入种族条件，因此 `Atomics` 方法等操作变得有用。

## 视图

目前主要有两种观点：打入数组视图和 `DataView`. 键入的数组提供了 [工具方法设备](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray#instance_methods)，可以方便地转换二进制数据。  `DataView` 更低级，允许对数据如何访问进行颗粒控制。 使用两种观点读写数据的方法大不相同。

这两种观点都导致 `ArrayBuffer.isView()` 返回 `true`. 两者都有以下属性：1。

- `buffer`
- ：视图中提及的深层缓冲。
- `byteOffset`
- ：以字节表示的视图自其缓冲开始的偏移。
- `byteLength`
- ：长度，以字节表示，为视图。

构造函数都接受以上三个作为独立的实参，尽管打过数组构造函数接受 `length` 作为元素数量而不是字节数量。

### 类型化数组视图

已打入的数组视图有自描述性名称，并为所有常用的数值类型，如 `Int8`，`Uint32`，`Float64` 等提供视图。  有一个特殊的打字数组视图，`Uint8ClampedArray`，它夹住 `0` 和 `255` 之间的值。  例如，这对 [Canvas 数据处理](https://developer.mozilla.org/en-US/docs/Web/API/ImageData) 有用。

 | 类型 | 数值范围 | 大小，以字节计 | 网络 IDL 类型 | 
| ------------------------------- | ------------------------------------- | ------------- | --------------------- |
 | `Int8Array` | -128 至 127 年)，字号为"  "。 | 1 | `byte` | 
 | `Uint8Array` | 0 至 255 (中文(简体) )。 | 1 | `octet` | 
 | `Uint8ClampedArray` | 0 至 255 (中文(简体) )。 | 1 | `octet` | 
 | `Int16Array` | - 32768 至 32767) 车站列表 | 2 | `short` | 
 | `Uint16Array` | 0 至 65535 (中文(简体) )。 | 2 | `unsigned short` | 
 | `Int32Array` | -2147483648 - 2147483647 (英语)。 | 4 | `long` | 
 | `Uint32Array` | 0 至 4294967295 页面存档备份，存于互联网文件馆，2009 年 12 月 31 日 | 4 | `unsigned long` | 
 | `Float16Array` | `-65504` 到 `65504` 数据 | 2 | N/A | 
 | `Float32Array` | `-3.4e38` 到 `3.4e38` 数据 | 4 | `unrestricted float` | 
 | `Float64Array` | `-1.8e308` 到 `1.8e308` 数据 | 8 | `unrestricted double` | 
 | `BigInt64Array` | -2 <sup> 63 </sup> 至 2 <sup> 63 </sup>-1 | 8 | `bigint` | 
 | `BigUint64Array` | 0 至 2 <sup> 64 </sup>-1 导弹发射装置 | 8 | `bigint` | 

所有打入的数组视图都具有 `TypedArray` 类定义的方法和属性相同。  它们只在基础数据类型和字节大小上有所不同。  [价值编码和正常化](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray#value_encoding_and_normalization) 对此进行了更详细的讨论。

所打的数组原则上是固定长度，因此可能改变数组长度的数组方法是没有可用的。这包括 `pop`、`push`、`shift`、`splice` 和 `unshift`。此外，`flat` 也因没有嵌入式的数组而无法使用，而包括 `concat` 和 `flatMap` 在内的相关方法也无大用途案例，因此无法使用。`splice` 也无用，`toSpliced` 也无用。所有其他的数组方法则由 `Array` 和 `TypedArray` 共享。

另一方面，`TypedArray` 拥有额外的 `set` 和 `subarray` 方法，它们与多个键盘的数组一起优化工作，它们查看的是同一个缓冲器。`set()` 方法允许同时设置多个打入的数组指数，使用来自另一个数组的数据或打入的数组的数据。如果两个打入的数组共享相同的内存缓冲，由于是快速的内存移动，操作可能效率更高。`subarray()` 方法创建了新打法的数组视图，该视图引用的缓冲器与原打法的数组相同，但跨度较小。

直接改变一个打入的数组的长度，而不改变基本的缓冲器，是没有办法的。然而，当键入的数组查看一个可重塑缓冲器而没有固定的 `byteLength` 时，它是_长度-跟踪_，并将随着可重塑缓冲器的调整而自动调整大小以适应基础缓冲器。详情请参见 [查看可调整缓冲器时的行为](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray#behavior_when_viewing_a_resizable_buffer)。

与普通数组类似，可以使用 [括号表示](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors#bracket_notation) 访问打入的数组元素。基础缓冲中的相应字节被检索，并解释为一个数字。使用数字的任何属性访问(或数字的字符串表示，因为数字在访问属性时总是被转换为字符串)都会被打字的数组所代理——它们从不与对象本身发生相互作用。这意味着，例如：

- 出界指数访问总是返回 `undefined`，而不会实际访问对象上的属性。
- 任何试图写入这样的出界属性的尝试都没有效果：它不会抛出错误，但也不会改变缓冲或输入数组。
- 已键入的数组指数似乎可以配置和写作，但任何改变其属性的尝试都会失败。

```js
const uint8 = new Uint8Array([1, 2, 3]);
console.log(uint8[0]); // 1

// For illustrative purposes only. Not for production code.
uint8[-1] = 0;
uint8[2.5] = 0;
uint8[NaN] = 0;
console.log(Object.keys(uint8)); // ["0", "1", "2"]
console.log(uint8[NaN]); // undefined

// Non-numeric access still works
uint8[true] = 0;
console.log(uint8[true]); // 0

Object.freeze(uint8); // TypeError: Cannot freeze array buffer views with elements
```

> 代码注释译文　仅供参考。生产代码不在此限 ｜ 非数字访问仍然有效 ｜ 类型错误：无法将数组缓冲视图与元素冻结

### DataView

`DataView` 是低级的接口，它提供一个 getter/stetter API 来读写任意数据给缓冲器。例如，在处理不同的类型数据时，这一点就有用。键入的数组视图位于你的平台的原生字节顺序(参见 [内向性](https://developer.mozilla.org/en-US/docs/Glossary/Endianness))。使用 `DataView`，字节顺序可以控制。默认情况下，它是一个大端的——字节是从最显著到最小的顺序。这一点可以倒转，用 getter/stetter 方法命令从最小的字节到最显著的字节(小-endian)。

`DataView` 不需要对齐;多字节读写可以在任何指定的偏移时启动。 设置器方法工作方式相同。

以下示例使用 `DataView` 来获取任意数字的二进制表示：

```js
function toBinary(
  x,
  { type = "Float64", littleEndian = false, separator = " ", radix = 16 } = {},
) {
  const bytesNeeded = globalThis[`${type}Array`].BYTES_PER_ELEMENT;
  const dv = new DataView(new ArrayBuffer(bytesNeeded));
  dv[`set${type}`](0, x, littleEndian);
  const bytes = Array.from({ length: bytesNeeded }, (_, i) =>
    dv
      .getUint8(i)
      .toString(radix)
      .padStart(8 / Math.log2(radix), "0"),
  );
  return bytes.join(separator);
}

console.log(toBinary(1.1)); // 3f f1 99 99 99 99 99 9a
console.log(toBinary(1.1, { littleEndian: true })); // 9a 99 99 99 99 99 f1 3f
console.log(toBinary(20, { type: "Int8", radix: 2 })); // 00010100
```

## 使用类型化数组的 Web API

这些是 APIs 的一些例子，它们利用了打过的数组;还有一些，并且经常增加更多的。

- [`FileReader.prototype.readAsArrayBuffer()`](https://developer.mozilla.org/en-US/docs/Web/API/FileReader/readAsArrayBuffer)
- ：`FileReader.prototype.readAsArrayBuffer()` 方法开始读取指定的 [`Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob) 或 [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) 的内容。
- [`fetch()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch)
- ：[`body`](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#body) 的 `fetch()` 选项可以是打入的数组或 `ArrayBuffer`，使你能够将这些对象作为请求的有效载荷发送。
- [`ImageData.data`](https://developer.mozilla.org/en-US/docs/Web/API/ImageData)
- ：是代表一维数组的 `Uint8ClampedArray`，包含 RGBA 顺序的数据，整数值在 `0` 和 `255` 之间，包含。

## 示例

### 使用视图和缓冲

首先，我们需要建立一个缓冲器，在这里固定长度为 16 字节：

```js
const buffer = new ArrayBuffer(16);
```

此时，我们拥有一整块记忆，其字节全部被预先初始化为 0. 虽有不甚法。  例如，我们可以确认缓冲器的尺寸是合适的：

```js
if (buffer.byteLength === 16) {
  console.log("Yes, it's 16 bytes.");
} else {
  console.log("Oh no, it's the wrong size!");
}
```

在真正使用这个缓冲器之前，我们需要创建一个视图。  让我们创建一个视图，将缓冲器中的数据作为 32 位签名整数的数组：

```js
const int32View = new Int32Array(buffer);
```

现在我们可以像普通数组一样进入数组的球场：

```js
for (let i = 0; i < int32View.length; i++) {
  int32View[i] = i * 2;
}
```

此填充数组中的 4 个条目( 4 个条目，4 字节各为 16 个总字节)，其值为 `0`，`2`，`4` 和 `6`。

### 相同数据上的多个视图

当你认为你可以创建多个对同一数据的视图时，事情开始变得很有趣。例如，鉴于上面的代码，我们可以继续这样：

```js
const int16View = new Int16Array(buffer);

for (let i = 0; i < int16View.length; i++) {
  console.log(`Entry ${i}: ${int16View[i]}`);
}
```

在这里我们创建了一个 16 位整数视图，与现有的 32 位视图共享相同的缓冲，我们输出缓冲中的所有值为 16 位整数。  现在我们得到输出 `0`，`0`，`2`，`0`，`4`，`0`，`6`，`0`(假设小端编码)：

```plain
Int16Array  |   0  |  0   |   2  |  0   |   4  |  0   |   6  |  0   |
Int32Array  |      0      |      2      |      4      |      6      |
ArrayBuffer | 00 00 00 00 | 02 00 00 00 | 04 00 00 00 | 06 00 00 00 |
```

你还可以再走一步考虑一下：

```js
int16View[0] = 32;
console.log(`Entry 0 in the 32-bit array is now ${int32View[0]}`);
```

此输出为 `"Entry 0 in the 32-bit array is now 32"`。

换句话说，这两个数组确实被放在同一个数据缓冲器上看，把它当作不同的格式。

```plain
Int16Array  |  32  |  0   |   2  |  0   |   4  |  0   |   6  |  0   |
Int32Array  |     32      |      2      |      4      |      6      |
ArrayBuffer | 20 00 00 00 | 02 00 00 00 | 04 00 00 00 | 06 00 00 00 |
```

你可以用任意视图类型来做这个，尽管如果设置一个整数，然后读作浮点数，你可能会得到一个奇怪的结果，因为比特被不同的解释。

```js
const float32View = new Float32Array(buffer);
console.log(float32View[0]); // 4.484155085839415e-44
```

### 从缓冲读取文本

缓冲器并不总是代表数字。例如，读取一个文件可以给你一个文本数据缓冲器。  你可以使用一个打入的数组读取此数据。

以下使用 `TextDecoder` 网页 API 读取 UTF-8 文本：

```js
const buffer = new ArrayBuffer(8);
const uint8 = new Uint8Array(buffer);
// Data manually written here, but pretend it was already in the buffer
uint8.set([228, 189, 160, 229, 165, 189]);
const text = new TextDecoder().decode(uint8);
console.log(text); // "你好"
```

> 代码注释译文　数据手动写入此处，但假装它已经存在于缓冲器中

以下为使用 `String.fromCharCode()` 方法的 UTF-16 文本：

```js
const buffer = new ArrayBuffer(8);
const uint16 = new Uint16Array(buffer);
// Data manually written here, but pretend it was already in the buffer
uint16.set([0x4f60, 0x597d]);
const text = String.fromCharCode(...uint16);
console.log(text); // "你好"
```

> 代码注释译文　数据手动写入此处，但假装它已经存在于缓冲器中

### 使用复杂的数据结构

通过将单个缓冲器与不同类型的多个视图合并，从不同的偏移开始进入缓冲器，可以与包含多个数据类型的数据对象进行交互。  例如，这可以让你与来自 [网络 GL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) 或数据文件的复杂数据结构交互。

考虑这一 C 结构：

```c
struct someStruct {
    unsigned long id;
    char username[16];
    float amountDue;
};
```

你可以访问包含此格式数据的缓冲器：

```js
const buffer = new ArrayBuffer(24);

// … read the data into the buffer …

const idView = new Uint32Array(buffer, 0, 1);
const usernameView = new Uint8Array(buffer, 4, 16);
const amountDueView = new Float32Array(buffer, 20, 1);
```

之后你可以访问例如 `amountDueView[0]` 的到期金额。

> [！NOTE ]
> C 结构中的 [数据结构对齐](https://en.wikipedia.org/wiki/Data_structure_alignment) 是平台依赖的。 对这些铺垫差异采取预防措施和考虑。

### 转换为普通数组

在处理一个打字的数组后，为了从 `Array` 原型中受益，有时将其转换回普通的数组是有用的。 使用 `Array.from()` 即可做到这一点：

```js
const typedArray = new Uint8Array([1, 2, 3, 4]);
const normalArray = Array.from(typedArray);
```

以及 [展开语法](../../spread-syntax.md)：：

```js
const typedArray = new Uint8Array([1, 2, 3, 4]);
const normalArray = [...typedArray];
```

## 参见

- [使用数组键盘的 Canvas 像素操纵器](https://hacks.mozilla.org/2011/12/faster-canvas-pixel-manipulation-with-typed-arrays/) on hacks.mozila.org (2011 年) 互联网文件馆的存檔，存档日期 2011-04-02。
- [键入数组 - 浏览器中的二进制数据](https://web.dev/articles/webgl-typed-arrays) 在网络上。 dev(2012)
- [内向性](https://developer.mozilla.org/en-US/docs/Glossary/Endianness)
- `ArrayBuffer`
- `DataView`
- `TypedArray`
- `SharedArrayBuffer`
