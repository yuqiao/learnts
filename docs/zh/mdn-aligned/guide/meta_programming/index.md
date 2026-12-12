# 元编程

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/meta_programming/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/meta_programming/index.md)

`Proxy` 和 `Reflect` 对象允许你拦截和定义基本语言操作的自定义行为(例如属性检索，指派，点数，函数引用等)。  在这两个对象的帮助下，你可以编程到 JavaScript 的元关卡。

## 代理

`Proxy` 对象允许你拦截某些操作并执行自定义行为。

例如，在对象上获取一个属性：

```js
const handler = {
  get(target, name) {
    return name in target ? target[name] : 42;
  },
};

const p = new Proxy({}, handler);
p.a = 1;
console.log(p.a, p.b); // 1, 42
```

`Proxy` 对象定义了 `target`(这里是一个空对象)和一个 `handler` 对象，其中一个 `get`_trap_被执行。  在此，一个被代理的对象在获得未定义的属性时不会返回 `undefined`，而是会返回数字 `42`。

其他例子可在 `Proxy` 参考页上查阅。

### 术语

以下术语用于谈论代理的功能。

- `Proxy/Proxy`
- ：包含陷阱的占位符对象。
- 陷阱( T)
- ：提供属性访问的方法。(这类似于操作系统中的_taps_ 概念。)
- 目标
- ：代理服务器虚拟化的对象。它常被用作代理的存储后端。 与目标相对应，对对象不可扩展或不可配置的属性的变量(语义不变)进行核查。
- `invariant`
- ：在执行定制操作时保持不变的语义称为_invariants_。  如果你违反运算符的修改性，则会扔 `TypeError`。

## 处理器和陷阱

下表汇总了 `Proxy` 对象可用的陷阱。 详见 [参考页](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy) 解释和实例。

<table class="standard-table">
  <thead>
    <tr>
<th> 手提箱/陷阱 </th> <th> 拦截 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
`Proxy/Proxy/getPrototypeOf`
      </td>
      <td>
`Object.getPrototypeOf()` <br /> `Reflect.getPrototypeOf()` <br /> `Object/proto` <br /> `Object.prototype.isPrototypeOf()` <br /> `instanceof`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/setPrototypeOf`
      </td>
      <td>
`Object.setPrototypeOf()` <br /> `Reflect.setPrototypeOf()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/isExtensible`
      </td>
      <td>
`Object.isExtensible()` <br /> `Reflect.isExtensible()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/preventExtensions`
      </td>
      <td>
`Object.preventExtensions()` <br /> `Reflect.preventExtensions()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/getOwnPropertyDescriptor`
      </td>
      <td>
`Object.getOwnPropertyDescriptor()` <br /> `Reflect.getOwnPropertyDescriptor()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/defineProperty`
      </td>
      <td>
`Object.defineProperty()` <br /> `Reflect.defineProperty()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/has`
      </td>
      <td>
        <dl>
<dt> 属性查询 </dt> <dd> <code> foo 在代理 </code> </dd> <dt> 继承属性查询 </dt>
          <dd>
对象中的 <code> foo.create( <var> 代理 </var>) </code
> <br /> `Reflect.has()`
          </dd>
        </dl>
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/get`
      </td>
      <td>
        <dl>
<dt> 属性访问 </dt>
          <dd>
<code> <var> 代理 </var> [foo] </code> <br /> <code
> <var> 代理 </var>.bar </code
>
          </dd>
<dt> 继承的属性访问 </dt>
          <dd>
<code> 对象。 创建( <var> 代理 </var>) [foo] </code
> <br /> `Reflect.get()`
          </dd>
        </dl>
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/set`
      </td>
      <td>
        <dl>
<dt> 属性任务 </dt>
          <dd>
<code> <var> 代理 </var> [foo] = 栏 </code> <br /> < 代码
> <var> 代理 </var>.foo = bar </code(代码)
>
          </dd>
<dt> 继承的属性任务 </dt>
          <dd>
<code> Object.create(<var> 代理 </var>)[foo]=bar </code(英语：Bare) 页面存档备份，存于互联网文件馆，2015-09-09-02。
> <br /> `Reflect.set()`
          </dd>
        </dl>
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/deleteProperty`
      </td>
      <td>
        <dl>
<dt> 属性删除 </dt>
          <dd>
<code> 删除 <var> 代理 </var> [foo] </code> <br /> <code
>删除 <var> 代理 </var>.foo </code
> <br /> `Reflect.deleteProperty()`
          </dd>
        </dl>
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/ownKeys`
      </td>
      <td>
`Object.getOwnPropertyNames()` <br /> `Object.getOwnPropertySymbols()` <br /> `Object.keys()` <br /> `Reflect.ownKeys()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/apply`
      </td>
      <td>
<code> 代理(.args) </code
> <br /> `Function.prototype.apply()` 和 `Function.prototype.call()` <br /> `Reflect.apply()`
      </td>
    </tr>
    <tr>
      <td>
`Proxy/Proxy/construct`
      </td>
      <td>
<code> 新的代理(..。 args) </ code
> <br /> `Reflect.construct()`
      </td>
    </tr>
  </tbody>
</table>

## 可撤销的 `Proxy`

`Proxy.revocable()` 方法用于创建可撤销的 `Proxy` 对象。  这意味着可以通过函数 `revoke` 撤销代理，并关闭代理。

之后，代理机上的任何操作都会导致 `TypeError`。

```js
const revocable = Proxy.revocable(
  {},
  {
    get(target, name) {
      return `[[${name}]]`;
    },
  },
);
const proxy = revocable.proxy;
console.log(proxy.foo); // "[[foo]]"

revocable.revoke();

console.log(proxy.foo); // TypeError: Cannot perform 'get' on a proxy that has been revoked
proxy.foo = 1; // TypeError: Cannot perform 'set' on a proxy that has been revoked
delete proxy.foo; // TypeError: Cannot perform 'deleteProperty' on a proxy that has been revoked
console.log(typeof proxy); // "object", typeof doesn't trigger any trap
```

> 代码注释译文　类型错误：无法在已被取消的代理服务器上执行“ get”。 ｜ 类型错误：无法在已被取消的代理服务器上执行“ set ” ｜ 类型错误：无法在已被取消的代理服务器上执行 'deleteProperty'。

## 反射

`Reflect` 是一个内置对象，为可拦截的 JavaScript 操作提供方法。  方法与 [代理处理器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy) 相同。

`Reflect` 不是函数对象。

`Reflect` 帮助将默认操作从处理器转发到 `target`。

例如，用 `Reflect.has()` 来获取 [`in` 运算符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in) 的函数：

```js
Reflect.has(Object, "assign"); // true
```

### 更好的 `apply` 函数

在 `Reflect` 之前，通常使用 `Function.prototype.apply()` 方法调用一个具有给定的 `this` 值的函数，而 `arguments` 作为数组(或 [数组 - 类似对象](../indexed_collections/index.md))提供。

```js
Function.prototype.apply.call(Math.floor, undefined, [1.75]);
```

`Reflect.apply` 的动词变少了，也更容易理解：

```js
Reflect.apply(Math.floor, undefined, [1.75]);
// 1

Reflect.apply(String.fromCharCode, undefined, [104, 101, 108, 108, 111]);
// "hello"

Reflect.apply(RegExp.prototype.exec, /ab/, ["confabulation"]).index;
// 4

Reflect.apply("".charAt, "ponies", [3]);
// "i"
```

### 检查属性定义是否成功

`Object.defineProperty`，如果成功返回对象，或者另抛 `TypeError`，你会使用 `Statements/try...catch` 块来捕获定义属性时发生的任何错误。因为 `Reflect.defineProperty()` 返回一个布尔值成功状态，所以在这里可以只使用一个 `Statements/if...else` 块：

```js
if (Reflect.defineProperty(target, property, attributes)) {
  // success
} else {
  // failure
}
```
