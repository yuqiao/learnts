# 结构化克隆算法

Mozilla Contributors · [英文原文](../../original/mdn/structured-clone.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [中文目录](../README.md)

**结构化克隆算法**用于复制复杂的 JavaScript 对象。在调用 [`structuredClone()`](https://developer.mozilla.org/zh-CN/docs/Web/API/WorkerGlobalScope/structuredClone)、通过 [`postMessage()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Worker/postMessage) 在 Worker 之间传递数据、向 IndexedDB 存储对象，或为[其他 API](#参见) 复制对象时，内部都会用到它。

算法会递归遍历输入对象，同时用一张映射表记录访问过的引用，以免遇到循环引用时无限递归。

## 无法克隆或无法保留的内容

- 无法复制 `Function` 对象。尝试复制会抛出 `DataCloneError` 异常。
- 克隆 DOM 节点同样会抛出 `DataCloneError` 异常。
- 以下对象特征不会保留。
  - `RegExp` 对象的 `lastIndex` 属性。
  - 属性描述符、setter、getter 等元数据。例如，如果用[属性描述符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor)把某个属性设为只读，副本中的这个属性会恢复默认的可读写状态。
  - 算法不会沿原型链遍历，也不会复制原型链。
  - 不会复制[类的私有元素](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_elements)，但有些内置类型的内部字段可能会复制。

## 支持的类型

### JavaScript 类型

- `Array`、`ArrayBuffer`、`Boolean`、`DataView`、`Date`
- `Error` 类型，具体限制见下文
- `Map`、`Number`
- `Object` 对象仅限普通对象，例如用对象字面量创建的对象
- 除 `symbol` 外的所有[原始类型](guide/data_structures/index.md)
- `RegExp`，但不会保留 `lastIndex`
- `Set`、`String`、`TypedArray`

#### 错误类型

对于 `Error` 对象，错误名必须是 `Error`、`EvalError`、`RangeError`、`ReferenceError`、`SyntaxError`、`TypeError` 或 `URIError` 之一。其他名称会被设为 `Error`。

浏览器必须序列化 `name` 和 `message` 属性。通常还应序列化 `stack`、`cause` 等有助于理解错误的属性。

规范预计会通过 [whatwg/html#5749](https://github.com/whatwg/html/pull/5749) 加入对 `AggregateError` 的支持。部分浏览器已经支持它。

### Web API 类型

- [`AudioData`](https://developer.mozilla.org/zh-CN/docs/Web/API/AudioData)
- [`Blob`](https://developer.mozilla.org/zh-CN/docs/Web/API/Blob)
- [`CropTarget`](https://developer.mozilla.org/zh-CN/docs/Web/API/CropTarget)
- [`CryptoKey`](https://developer.mozilla.org/zh-CN/docs/Web/API/CryptoKey)
- [`DOMException`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMException)。浏览器必须序列化 `name` 和 `message` 属性，也可以序列化或克隆其他属性。
- [`DOMMatrix`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMMatrix)
- [`DOMMatrixReadOnly`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMMatrixReadOnly)
- [`DOMPoint`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMPoint)
- [`DOMPointReadOnly`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMPointReadOnly)
- [`DOMQuad`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMQuad)
- [`DOMRect`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMRect)
- [`DOMRectReadOnly`](https://developer.mozilla.org/zh-CN/docs/Web/API/DOMRectReadOnly)
- [`EncodedAudioChunk`](https://developer.mozilla.org/zh-CN/docs/Web/API/EncodedAudioChunk)
- [`EncodedVideoChunk`](https://developer.mozilla.org/zh-CN/docs/Web/API/EncodedVideoChunk)
- [`FencedFrameConfig`](https://developer.mozilla.org/zh-CN/docs/Web/API/FencedFrameConfig)
- [`File`](https://developer.mozilla.org/zh-CN/docs/Web/API/File)
- [`FileList`](https://developer.mozilla.org/zh-CN/docs/Web/API/FileList)
- [`FileSystemDirectoryHandle`](https://developer.mozilla.org/zh-CN/docs/Web/API/FileSystemDirectoryHandle)
- [`FileSystemFileHandle`](https://developer.mozilla.org/zh-CN/docs/Web/API/FileSystemFileHandle)
- [`FileSystemHandle`](https://developer.mozilla.org/zh-CN/docs/Web/API/FileSystemHandle)
- [`GPUCompilationInfo`](https://developer.mozilla.org/zh-CN/docs/Web/API/GPUCompilationInfo)
- [`GPUCompilationMessage`](https://developer.mozilla.org/zh-CN/docs/Web/API/GPUCompilationMessage)
- [`GPUPipelineError`](https://developer.mozilla.org/zh-CN/docs/Web/API/GPUPipelineError)
- [`ImageBitmap`](https://developer.mozilla.org/zh-CN/docs/Web/API/ImageBitmap)
- [`ImageData`](https://developer.mozilla.org/zh-CN/docs/Web/API/ImageData)
- [`RTCCertificate`](https://developer.mozilla.org/zh-CN/docs/Web/API/RTCCertificate)
- [`RTCEncodedAudioFrame`](https://developer.mozilla.org/zh-CN/docs/Web/API/RTCEncodedAudioFrame)
- [`RTCEncodedVideoFrame`](https://developer.mozilla.org/zh-CN/docs/Web/API/RTCEncodedVideoFrame)
- [`VideoFrame`](https://developer.mozilla.org/zh-CN/docs/Web/API/VideoFrame)
- [`WebTransportError`](https://developer.mozilla.org/zh-CN/docs/Web/API/WebTransportError)


> 在 [Web IDL 文件](https://github.com/w3c/webref/tree/main/ed/idl)中，可序列化的对象带有 `[Serializable]` 标记。

## 参见

- [HTML 规范中的结构化数据安全传递](https://html.spec.whatwg.org/multipage/infrastructure.html#safe-passing-of-structured-data)
- [可转移对象](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)
- [`Window.structuredClone()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/structuredClone)
- [`WorkerGlobalScope.structuredClone()`](https://developer.mozilla.org/zh-CN/docs/Web/API/WorkerGlobalScope/structuredClone)
- [`window.postMessage()`](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/postMessage)
- [Web Workers](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)
- [IndexedDB](https://developer.mozilla.org/zh-CN/docs/Web/API/IndexedDB_API)
