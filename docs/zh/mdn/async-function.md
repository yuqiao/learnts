# 异步函数（async function）表达式

Mozilla Contributors · [上游中文](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/async_function) · [原文](../../original/mdn/async-function.md) · [与英文快照配对的机译](../mdn-aligned/async-function.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [中文目录](../README.md)

**`async function`** 关键字可用于定义表达式中的异步函数。

你还可以使用[异步函数声明](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)。

## 语法

```js-nolint
async function (param0) {
  statements
}
async function (param0, param1) {
  statements
}
async function (param0, param1, /* … ,*/ paramN) {
  statements
}

async function name(param0) {
  statements
}
async function name(param0, param1) {
  statements
}
async function name(param0, param1, /* … ,*/ paramN) {
  statements
}
```

异步函数也可以使用[箭头语法](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions)进行定义。

### 参数

- `name` 
  - : 函数名称，可省略。如果省略则这个函数将成为*匿名*函数。该名称仅可在本函数中使用。
- `paramN` 
  - : 传入函数的形参名称。
- `statements` 
  - : 构成函数主体的语句。

## 描述

`async function` 表达式与`Statements/async_function`非常相似，语法也基本相同。异步 `function` 表达式和异步 `function` 语句之间的主要区别在于*函数名称*，它可以在 `async function` 表达式中省略，从而创建一个*匿名*函数。`async function` 表达式可以用作 [IIFE](https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE)（立即执行函数表达式，Immediately Invoked Function Expression），它在定义后立即运行。参见[函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions)章节以获取更多信息。

## 示例

### 简单示例

```js
function resolveAfter2Seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x);
    }, 2000);
  });
}

// 赋值给变量的异步函数表达式
const add = async function (x) {
  const a = await resolveAfter2Seconds(20);
  const b = await resolveAfter2Seconds(30);
  return x + a + b;
};

add(10).then((v) => {
  console.log(v); // 4 秒后打印 60
});

// 用作 IIFE 的异步函数表达式
(async function (x) {
  const p1 = resolveAfter2Seconds(20);
  const p2 = resolveAfter2Seconds(30);
  return x + (await p1) + (await p2);
})(10).then((v) => {
  console.log(v); // 2 秒后打印 60
});
```

## 规范

## 浏览器兼容性

## 参见

- `Statements/async_function`
- `AsyncFunction` 对象
- `Operators/await`
