# 迭代器和生成器

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/iterators_and_generators/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/iterators_and_generators/index.md)

传动器和生成器将迭代的概念直接引入核心语言，并为自定义 `Statements/for...of` 循环的行为提供了机制。

详情另见：

- [迭代协议](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols)
- `Statements/for...of`
- `Statements/function*` 和 `Generator`
- `Operators/yield` 和 `Operators/yield*`

## 迭代器

在 JavaScript 中，**梯度**是一个对象，它定义了一个序列，并在终止时可能是一个返回值。

具体来说，一个指令器是指通过 `next()` 方法实现 [运算协议](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#the_iterator_protocol) 的任何对象，该方法返回具有两个属性的对象：

- `value`
- ：迭代序列中的下一个值。
- `done`
- ：如果序列中最后一个值已经被消耗，则此值为 `true`。如果 `value` 与 `done` 并列存在，则它是执行者的返回值。

一旦创建，一个传动对象可以通过反复拨打 `next()` 来被明确地重复。  据说，在电梯上行走会消耗电梯，因为一般只能行一次。在得出终止值后，`next()` 的更多呼叫应继续返回 `{done: true}`。

JavaScript 中最常见的延展器是数组延展器，它以顺序返回关联的数组中的每个值。

虽然很容易想象所有延时器都可以用数组表示，但这并不是事实。数组必须全部分配，但传动器只在必要时消耗。  由于这个原因，延时器可以表达无限大小的序列，如 `0` 和 `Infinity` 之间的整数范围。

这里有一个可以这样做的例子。它允许创建一个范围指示器，它定义从 `start`(包含)到 `end`(排他性)间隔 `step` 的整数的序列。  它的最终返回值是它创建的序列大小，由变量 `iterationCount` 跟踪。

```js
function makeRangeIterator(start = 0, end = Infinity, step = 1) {
  let nextIndex = start;
  let iterationCount = 0;

  const rangeIterator = {
    next() {
      let result;
      if (nextIndex < end) {
        result = { value: nextIndex, done: false };
        nextIndex += step;
        iterationCount++;
        return result;
      }
      return { value: iterationCount, done: true };
    },
  };
  return rangeIterator;
}
```

用传动器看，就像这样：

```js
const iter = makeRangeIterator(1, 10, 2);

let result = iter.next();
while (!result.done) {
  console.log(result.value); // 1 3 5 7 9
  result = iter.next();
}

console.log("Iterated over sequence of size:", result.value); // [5 numbers returned, that took interval in between: 0 to 10]
```

> [！NOTE ]
> 无法反省地知道某一对象是否是执行者。需要这样做的，使用 [移动](#可迭代对象)。

## 生成器函数

虽然自定义的延展器是一个有用的工具，但由于需要明确保持其内部状态，它们的创建需要小心编程。 ** Generator 函数 **提供了一个强大的替代：它们允许你通过写入一个执行不连续的单函数来定义一个迭代算法。生成器函数使用 `Statements/function*` 语法写成。

当调用时，生成器函数最初不会执行他们的代码。  相反，它们还原了一种特殊的类型的传动器，称为**Generator**。  当一个值通过调用生成器的 `next` 方法来消耗时，生成器函数执行，直到遇到 `yield` 关键字。

函数可以按预期的多次调用，每次返回一个新的生成器。  每个发电机只能被重置一次。

我们现在可以从上面修改这个例子。此代码的行为是相同的，但执行则更容易写和读。

```js
function* makeRangeIterator(start = 0, end = Infinity, step = 1) {
  let iterationCount = 0;
  for (let i = start; i < end; i += step) {
    iterationCount++;
    yield i;
  }
  return iterationCount;
}
```

## 可迭代对象

一个对象如果定义了其迭代行为，如 `Statements/for...of` 构造中哪些值被循环，则该对象为**可插入**。  一些内置的类型，如 `Array` 或 `Map`，具有默认的迭代行为，而其他的类型(如 `Object`)则没有。

对象要做到****，必须执行 `[Symbol.iterator]()` 方法。这意味着对象(或其中一个对象上方的 [原型链](../inheritance_and_the_prototype_chain/index.md))必须有一个带有 `Symbol.iterator` 键的属性。

可能不止一次地爬过一次，或者只爬过一次。由程序员来知道是哪一种情况。

通常只能返回一次(例如发电机)的可移动性 `this` 从其 `[Symbol.iterator]()` 方法，而可多次重复的可重复性必须让新的重迭者返回对每次援引 `[Symbol.iterator]()`。

```js
function* makeIterator() {
  yield 1;
  yield 2;
}

const iter = makeIterator();

for (const itItem of iter) {
  console.log(itItem);
}

console.log(iter[Symbol.iterator]() === iter); // true

// This example shows us generator(iterator) is an iterable object,
// which has the [Symbol.iterator]() method return the `iter` (itself),
// and consequently, the `iter` object can iterate only _once_.

// If we change the [Symbol.iterator]() method of `iter` to a function/generator
// which returns a new iterator/generator object, `iter`
// can iterate many times

iter[Symbol.iterator] = function* () {
  yield 2;
  yield 1;
};
```

> 代码注释译文　这个例子显示生成器( 电源) 是可移动的对象， ｜ 拥有 [Symbol.iterator]() 方法返回 `iter` (它本身) 的 ｜ ，因此，`iter` 对象只能按_ce_。 ｜ 如果将 `iter` 的 [Symbol.iterator]() 方法更改为函数 /生成器 ｜ 返回新的重排/生成对象，`iter` ｜ 能够多次地进行

### 自定义的可迭代对象

你可以自己做这样的可移动性：

```js
const myIterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
    yield 3;
  },
};
```

用户定义的可移动性可以像往常一样在 `for...of` 循环或分布式语法中使用。

```js
for (const value of myIterable) {
  console.log(value);
}
// 1
// 2
// 3

[...myIterable]; // [1, 2, 3]
```

### 内置可迭代对象

`String`，`Array`，`TypedArray`，`Map` 和 `Set` 都是内置的可移动性，因为他们的原型对象都有一个 `Symbol.iterator` 方法。

### 用于可迭代对象的语法

有些言论和表达方式期望可以使用。例如：`Statements/for...of` 循环，`Operators/Spread_syntax`，`Operators/yield*`，和 `Operators/Destructuring` 语法。

```js
for (const value of ["a", "b", "c"]) {
  console.log(value);
}
// "a"
// "b"
// "c"

[..."abc"];
// ["a", "b", "c"]

function* gen() {
  yield* ["a", "b", "c"];
}

gen().next();
// { value: "a", done: false }

[a, b, c] = new Set(["a", "b", "c"]);
a;
// "a"
```

## 高级生成器

生成器计算其 `yield` ed 值_按需_，这样它们就能够高效地代表那些计算成本昂贵的序列(甚至无限序列，如上所示)。

`Generator/next` 方法也接受一个值，可用于修改生成器的内部状态。  `yield` 将接收一个转至 `next()` 的值。

> [！NOTE ]
> 传递到 _ first_ 引用 `next()` 的值总是被忽略的。

使用 `next(x)` 重启序列的纤维化生成器如下：

```js
function* fibonacci() {
  let current = 0;
  let next = 1;
  while (true) {
    const reset = yield current;
    [current, next] = [next, next + current];
    if (reset) {
      current = 0;
      next = 1;
    }
  }
}

const sequence = fibonacci();
console.log(sequence.next().value); // 0
console.log(sequence.next().value); // 1
console.log(sequence.next().value); // 1
console.log(sequence.next().value); // 2
console.log(sequence.next().value); // 3
console.log(sequence.next().value); // 5
console.log(sequence.next().value); // 8
console.log(sequence.next(true).value); // 0
console.log(sequence.next().value); // 1
console.log(sequence.next().value); // 1
console.log(sequence.next().value); // 2
```

你可以通过调用它的 `Generator/throw` 方法并传递它应该投出的例外值来强制生成一个例外。此例外将从当前中止的生成器上下文中抛出，仿佛当前中止的 `yield` 是一个 `throw value` 语句。

如果例外没有从生成器内部被捕获，它会通过呼叫 `throw()` 向上传播，随后的呼叫 `next()` 将导致 `done` 属性为 `true`。

发电机有一个 `Generator/return` 方法，它返回给定值，并完成发电机本身。
