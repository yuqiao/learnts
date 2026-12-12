# 异步函数（async function）表达式

Mozilla Contributors · [英文原文](../../original/mdn/async-function.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md) · [MDN 中文](../mdn/async-function.md)

** `async function` ** 关键词可用于定义表达式内的 Aync 函数。

也可以使用 [`async function` 声明](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 或 [箭头语法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 定义 ASync 函数。

## 语法

```js-nolint
async function (param0) {
  statements
}
async function (param0, param1) {
  statements
}
async function (param0, param1, /* …, */ paramN) {
  statements
}

async function name(param0) {
  statements
}
async function name(param0, param1) {
  statements
}
async function name(param0, param1, /* …, */ paramN) {
  statements
}
```

> [！NOTE ]
> 用于避免用 [`async function` 声明](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 来模糊的 [表达式语句](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/Expression_statement) 关键词不能从 `async function` 开始。`async function` 关键字只当它们出现在无法接受语句的上下文中时，才会开始表达式。

### 参数

- `name`
- ：函数名称。  可省略，在这种情况下，函数为_anonymous_。 名称仅是地方的函数体。
- `paramN`
- ：函数的正式参数名称。  参数的语法参见 [函数参考](guide/functions/index.md)。
- `statements`
- ：构成函数正文的文字。

### 返回值

`AsyncFunction` 对象。

## 说明

一个 `async function` 表达式与一个 [`async function` 声明](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) 非常相似，并且几乎具有与它相同的语法。`async function` 表达式和 `async function` 声明的主要区别是_函数名_，在 `async function` 表达式中可以省略，以创建_匿名_函数。`async function` 表达式可以用作 [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE)(即时的 Invoked 函数表达式)，一旦定义即可运行，允许你模仿 [顶级等待](modules.md)。更多信息请参见关于 [函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions) 的章节。

## 示例

### 使用 async 函数表达式

```js
function resolveAfter2Seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x);
    }, 2000);
  });
}

// async function expression assigned to a variable
const add = async function (x) {
  const a = await resolveAfter2Seconds(20);
  const b = await resolveAfter2Seconds(30);
  return x + a + b;
};

add(10).then((v) => {
  console.log(v); // prints 60 after 4 seconds.
});

// async function expression used as an IIFE
(async function (x) {
  const p1 = resolveAfter2Seconds(20);
  const p2 = resolveAfter2Seconds(30);
  return x + (await p1) + (await p2);
})(10).then((v) => {
  console.log(v); // prints 60 after 2 seconds.
});
```

> 代码注释译文　指定给变量的 async 函数表达式 ｜ 4 秒后打印 60 个。 ｜ async 函数表达式用作 IIFE ｜ 打印 60，2 秒后。

### Async IIFE 数据

`async` [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) 允许你在无法使用 [顶级等待](await.md) 时使用 [`await`](await.md) 和 [`for await...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of).  在此，我们使用一个 [箭头函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 来定义 IIFE，但 `async function` 表达式也可以使用。

```js
const getFileStream = async (url) => {
  // implementation
};

(async () => {
  const stream = await getFileStream("https://domain.name/path/file.ext");
  for await (const chunk of stream) {
    console.log({ chunk });
  }
})();
```

## 规格

## 浏览器兼容性

## 另见

- [函数](guide/functions/index.md) 指南
- [函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions)
- `Statements/async_function`
- `AsyncFunction`
- `Operators/await`
