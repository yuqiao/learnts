# Node.js 24.x · 测试运行器

Node.js contributors · [许可](../../original/node/LICENSE) · [英文原文](../../original/node/test.md) · [译文目录](../README.md)

> 稳定性等级 2（稳定）

`node:test` 模块为 JavaScript 测试的创建提供了便利。  要访问它：

```mjs
import test from 'node:test';
```

```cjs
const test = require('node:test');
```

只有在 `node:` 计划下才能使用这个模块。

通过 `test` 模块创建的测试由一个单函数组成，它以三种方式之一处理：

1. 同步函数如果它抛出一个例外，则被视为失败，
并且被视为以其他方式通过。
2. 返回 `Promise` 函数，如果该函数
`Promise` 拒绝，如果 `Promise` 实现，则视为通过。
3. 接收回调函数函数的函数。回调函数接收到任何
真值值作为其第一个实参，测试被认为是失败的。  如果假值值作为第一个实参传递到回调函数，则测试视为通过。  如果测试函数收到回调函数函数，并且也返回 `Promise`，则测试会失败。

以下例子说明测试是如何使用 `test` 模块书写。

```js
test('synchronous passing test', (t) => {
  // This test passes because it does not throw an exception.
  assert.strictEqual(1, 1);
});

test('synchronous failing test', (t) => {
  // This test fails because it throws an exception.
  assert.strictEqual(1, 2);
});

test('asynchronous passing test', async (t) => {
  // This test passes because the Promise returned by the async
  // function is settled and not rejected.
  assert.strictEqual(1, 1);
});

test('asynchronous failing test', async (t) => {
  // This test fails because the Promise returned by the async
  // function is rejected.
  assert.strictEqual(1, 2);
});

test('failing test using Promises', (t) => {
  // Promises can be used directly as well.
  return new Promise((resolve, reject) => {
    setImmediate(() => {
      reject(new Error('this will cause the test to fail'));
    });
  });
});

test('callback passing test', (t, done) => {
  // done() is the callback function. When the setImmediate() runs, it invokes
  // done() with no arguments.
  setImmediate(done);
});

test('callback failing test', (t, done) => {
  // When the setImmediate() runs, done() is invoked with an Error object and
  // the test fails.
  setImmediate(() => {
    done(new Error('callback failure'));
  });
});
```

> 代码注释译文　这个测试之所以通过，是因为它没有提出例外。 ｜ 这个测试失败，因为它会抛出一个例外。 ｜ 测试通过是因为 Promise 由 async 返回 ｜ 函数解决后不予拒绝。 ｜ 此测试失败，因为 Promise 由 async 返回 ｜ 函数被否决。 ｜ Promises 也可以直接使用。 ｜ 完成()是回调函数函数。setImmediate () 运行时，它引用 ｜ 已执行，无实参。 ｜ setImmediate () 运行时，已完成 () 被引用为错误对象，并且 ｜ 测试失败。

如果任何测试失败，进程退出代码将被设定为 `1`。

## 子测试

测试上下文的 `test()` 方法允许创建子测试。它允许你以层次结构化的测试，从而可以在更大的测试中创建嵌入式测试。此方法与顶级的 `test()` 函数行为相同。以下例子说明创建了带有两个子测试的顶级测试。

```js
test('top level test', async (t) => {
  await t.test('subtest 1', (t) => {
    assert.strictEqual(1, 1);
  });

  await t.test('subtest 2', (t) => {
    assert.strictEqual(2, 2);
  });
});
```

> ** 注：** `beforeEach` 和 `afterEach` 钩被触发
> 执行后，将执行每个子测试。

在这个例子中，`await` 用于确保两个子测试都完成。之所以有必要，是因为测试并不等待他们的子测试完成，这与套间内创建的测试不同。任何在母程序完成时仍未完成的子测试被取消，并被作为失败处理。任何子测试失败都会导致母测试失败。

## 重运行失败的测试

测试运行器支持坚持运行状态到文件，允许测试运行器重运行失败的测试而无需重运行整个测试套件。使用 [`--test-rerun-failures`][] 命令行选项指定存储运行状态的文件路径。如果状态文件不存在，测试运行器将创建它。状态文件是一个包含运行尝试的数组的 JSON 文件。每次运行尝试都是一个将成功测试映射到它们所经过的尝试的对象。此地图中识别测试的关键是测试文件路径，并带有定义测试的行和列。如果在特定位置定义的测试进行多次运行，例如在函数或环形内，将附加一个计数器到密钥上，以解析测试运行。注释更改测试执行顺序或测试的位置可以使测试运行器考虑先前尝试中传递的测试，意思是当测试按定序运行时，`--test-rerun-failures` 应当使用。

状态文件示例：

```json
[
  {
    "test.js:10:5": { "passed_on_attempt": 0, "name": "test 1" }
  },
  {
    "test.js:10:5": { "passed_on_attempt": 0, "name": "test 1" },
    "test.js:20:5": { "passed_on_attempt": 1, "name": "test 2" }
  }
]
```

举个例子，有两个运行尝试，在 `test.js` 中定义了两个测试，第一个测试在第一次尝试中成功，第二个测试在第二次尝试中成功。

当使用 `--test-rerun-failures` 选项时，测试运行器将只运行尚未通过的测试。  `todo` 测试失败时算不上尚未通过，并且被重运行，尽管它的失败不会导致测试运行失败。

```bash
node --test-rerun-failures /path/to/state/file
```

## `describe()` 和 `it()` 化名

服饰和测试也可以使用 `describe()` 和 `it()` 函数写成。  [`describe()`][] 是 [`suite()`][] 的别名，[`it()`][] 是 [`test()`][] 的别名。

```js
describe('A thing', () => {
  it('should work', () => {
    assert.strictEqual(1, 1);
  });

  it('should be ok', () => {
    assert.strictEqual(2, 2);
  });

  describe('a nested thing', () => {
    it('should work', () => {
      assert.strictEqual(3, 3);
    });
  });
});
```

`describe()` 和 `it()` 是从 `node:test` 模块进口的。

```mjs
import { describe, it } from 'node:test';
```

```cjs
const { describe, it } = require('node:test');
```

## 跳过测试

个别的测试可以通过将 `skip` 选项传递到测试中，或者通过将测试上下文的 `skip()` 方法调用来跳过，如下例所示。

```js
// The skip option is used, but no message is provided.
test('skip option', { skip: true }, (t) => {
  // This code is never executed.
});

// The skip option is used, and a message is provided.
test('skip option with message', { skip: 'this is skipped' }, (t) => {
  // This code is never executed.
});

test('skip() method', (t) => {
  // Make sure to return here as well if the test contains additional logic.
  t.skip();
});

test('skip() method with message', (t) => {
  // Make sure to return here as well if the test contains additional logic.
  t.skip('this is skipped');
});
```

> 代码注释译文　使用跳过选项，但未提供消息。 ｜ 此代码从未执行。 ｜ 使用跳过选项，并提供了一条消息。 ｜ 如果测试包含额外的逻辑，请确保返回这里。

## TODO 测试

个别测试可以通过将 `todo` 选项传递到测试中，或者通过调用测试上下文的 `todo()` 方法，从而标记为片面或不完整，如下例所示。这些测试代表着需要修复的待执行或错误。TODO 测试被执行，但并不作为测试失败处理，因此不影响进程退出代码。如果一个测试同时标为 TODO 并跳过，则忽略 TODO 选项。

```js
// The todo option is used, but no message is provided.
test('todo option', { todo: true }, (t) => {
  // This code is executed, but not treated as a failure.
  throw new Error('this does not fail the test');
});

// The todo option is used, and a message is provided.
test('todo option with message', { todo: 'this is a todo test' }, (t) => {
  // This code is executed.
});

test('todo() method', (t) => {
  t.todo();
});

test('todo() method with message', (t) => {
  t.todo('this is a todo test and is not treated as a failure');
  throw new Error('this does not fail the test');
});
```

> 代码注释译文　使用了待办事宜选项，但未提供消息。 ｜ 此代码被执行，但并未作为失败处理。 ｜ 使用了待办事宜选项，并提供了消息。 ｜ 此代码被执行。

## 期望测试失败

这会翻转特定测试或套件的通过/失败报告：标记的测试用例要通过，必须丢出，标记的测试用例不丢出失败。

在以下的每一个中，`doTheThing()` 都未能返回 `true`，但由于测试被标记为 `expectFailure`，所以它们都通过了。

```js
it.expectFailure('should do the thing', () => {
  assert.strictEqual(doTheThing(), true);
});

it('should do the thing', { expectFailure: true }, () => {
  assert.strictEqual(doTheThing(), true);
});

it('should do the thing', { expectFailure: 'feature not implemented' }, () => {
  assert.strictEqual(doTheThing(), true);
});
```

如果 `expectFailure` 的值是 {RegExp|Function|Object|Error}，测试只有在投出匹配值时才会通过。 每一个值类型的处理方式请参见 [`assert.throws`][]。

以下每个测试都失败_ 尽管_ 被标记为 `expectFailure`，因为失败与特定的** 预期** 失败不匹配。

```js
it('fails because regex does not match', {
  expectFailure: /expected message/,
}, () => {
  throw new Error('different message');
});

it('fails because object matcher does not match', {
  expectFailure: { code: 'ERR_EXPECTED' },
}, () => {
  const err = new Error('boom');
  err.code = 'ERR_ACTUAL';
  throw err;
});
```

要提供 `expectFailure` 的原因和具体错误，请使用 `{ label, match }`。

```js
it('should fail with specific error and reason', {
  expectFailure: {
    label: 'reason for failure',
    match: /error message/,
  },
}, () => {
  assert.strictEqual(doTheThing(), true);
});
```

`skip` 和/或 `todo` 是相互排斥的 `expectFailure`，在两者都适用时 `skip` 或 `todo` 会"胜"(`skip` 胜双方胜，`todo` 胜 `expectFailure`)。

这些测试将被跳过( 而不会运行)：

```js
it.expectFailure('should do the thing', { skip: true }, () => {
  assert.strictEqual(doTheThing(), true);
});

it.skip('should do the thing', { expectFailure: true }, () => {
  assert.strictEqual(doTheThing(), true);
});
```

这些测试会被标记为"todo"(阻塞错误)：

```js
it.expectFailure('should do the thing', { todo: true }, () => {
  assert.strictEqual(doTheThing(), true);
});

it.todo('should do the thing', { expectFailure: true }, () => {
  assert.strictEqual(doTheThing(), true);
});
```

## `only` 测试

如果 Node.js 以 [`--test-only`][] 命令行选项开始，或者禁用测试隔离，则可以通过将 `only` 选项传递到应该运行的测试中来跳过除选定子集之外的所有测试。当设定了 `only` 选项的测试时，所有子测试也运行。如果一个套房有 `only` 选项集，套房内的所有测试都会运行，除非它拥有 `only` 选项集的后代，在这种情况下，只有这些测试运行。

当在 `test()` / `it()` 内使用 [subtests][] 时，需要用 `only` 选项标记所有祖先测试，只运行一个选定的子集测试。

测试上下文的 `runOnly()` 方法可用于在子测试级别上执行相同的行为。  未执行的测试从测试运行器输出中省略。

```js
// Assume Node.js is run with the --test-only command-line option.
// The suite's 'only' option is set, so these tests are run.
test('this test is run', { only: true }, async (t) => {
  // Within this test, all subtests are run by default.
  await t.test('running subtest');

  // The test context can be updated to run subtests with the 'only' option.
  t.runOnly(true);
  await t.test('this subtest is now skipped');
  await t.test('this subtest is run', { only: true });

  // Switch the context back to execute all tests.
  t.runOnly(false);
  await t.test('this subtest is now run');

  // Explicitly do not run these tests.
  await t.test('skipped subtest 3', { only: false });
  await t.test('skipped subtest 4', { skip: true });
});

// The 'only' option is not set, so this test is skipped.
test('this test is not run', () => {
  // This code is not run.
  throw new Error('fail');
});

describe('a suite', () => {
  // The 'only' option is set, so this test is run.
  it('this test is run', { only: true }, () => {
    // This code is run.
  });

  it('this test is not run', () => {
    // This code is not run.
    throw new Error('fail');
  });
});

describe.only('a suite', () => {
  // The 'only' option is set, so this test is run.
  it('this test is run', () => {
    // This code is run.
  });

  it('this test is run', () => {
    // This code is run.
  });
});
```

> 代码注释译文　假设 Node.js 运行时使用 -- test- only 命令行选项。 ｜ 套房的“ 只” 选项被设定，因此这些测试都运行。 ｜ 在此测试中，所有子测试都是默认运行的。 ｜ 测试上下文可以更新，以运行带有“ 只有” 选项的子测试。 ｜ 切换上下文以执行所有测试。 ｜ 明确不进行这些测试。 ｜ 没有设置“ 只” 选项，因此此测试被跳过。 ｜ 此代码没有运行。 ｜ 设置了“ 只有” 选项，因此此测试正在运行。 ｜ 代码被运行了

## 名称过滤测试

[`--test-name-pattern`][] 命令行选项只能用于运行名称与提供模式相符的测试，而 [`--test-skip-pattern`][] 选项可以用于跳过名称与提供模式相符的测试。测试名称图案被解释为 JavaScript 正则表达式。`--test-name-pattern` 和 `--test-skip-pattern` 选项可以多次指定，以便运行巢测试。对于每次执行的测试，任何相应的测试钩，如 `beforeEach()`，也都会运行。未执行的测试从测试运行器输出中省略。

鉴于以下测试文件，从 `--test-name-pattern="test [1-3]"` 选项开始 Node.js 会导致测试运行器执行 `test 1`，`test 2`，和 `test 3`。如果 `test 1` 不匹配测试名称模式，那么其子测试不会执行，尽管匹配模式。同样的一套测试也可以通过 `--test-name-pattern` 多次通过(例如。`--test-name-pattern="test 1"`，`--test-name-pattern="test 2"` 等)。 维基文库中相关的原始文献：互联网文件馆的存檔，存档日期 2013-09-02。

```js
test('test 1', async (t) => {
  await t.test('test 2');
  await t.test('test 3');
});

test('Test 4', async (t) => {
  await t.test('Test 5');
  await t.test('test 6');
});
```

测试名称模式也可以使用正则表达式字面量指定。  这允许使用正则表达式旗。  在前一个例子中，从 Node.js 开始使用 `--test-name-pattern="/test [4-5]/i"`(或 `--test-skip-pattern="/test [4-5]/i"`)会匹配 `Test 4` 和 `Test 5`，因为模式是大小写不敏感。

为了与一个单一的测试与一个图案匹配，你可以用其所有由空间分隔的祖先测试名称来前缀它，以确保它独一无二。  例如，在以下测试文件中：

```js
describe('test 1', (t) => {
  it('some test');
});

describe('test 2', (t) => {
  it('some test');
});
```

以 `--test-name-pattern="test 1 some test"` 开始 Node.js 将只匹配 `test 1` 中的 `some test`。

测试名称模式不会改变测试运行器执行的文件集。

如果同时提供 `--test-name-pattern` 和 `--test-skip-pattern`，测试必须满足****两项要求才能执行。

## 测试标记

> 稳定：1.0 - 早期发展

标记注释测试和带有任意的字符串标签的套件。  [`--experimental-test-tag-filter`][] CLI 旗(或 [`run()`][] 上的 `testTagFilters` 选项)在这些标签上用布尔值表达法选择测试。

标记是将元数据编码为测试名称的替代方法。  它们对于交叉轴，如子系统、速度桶、碎片或环境，如名称模式可能不灵活，都是有益的。

### 正在撰写标记测试

将 `test()`，`it()`，`suite()`，或 `describe()` 的 `tags` 数组传到其中的任何一台。 标记从套件继承到联合类型的孩子测试——在标记为 `['db']` 的套件内进行测试，它有效地声明自己的 `tags: ['integration']` 有两种标记。

```mjs
import { describe, it } from 'node:test';

describe('database', { tags: ['db'] }, () => {
  it('reads a row');                                            // tags: ['db']
  it('writes a row', { tags: ['integration'] });                // tags: ['db', 'integration']
  it('reconnects after disconnect', { tags: ['flaky'] });       // tags: ['db', 'flaky']
});
```

```cjs
const { describe, it } = require('node:test');

describe('database', { tags: ['db'] }, () => {
  it('reads a row');                                            // tags: ['db']
  it('writes a row', { tags: ['integration'] });                // tags: ['db', 'integration']
  it('reconnects after disconnect', { tags: ['flaky'] });       // tags: ['db', 'flaky']
});
```

标记值必须是非空的字符串，其中不包含白空，不包含运算符字符(`& | ! ( ) *`)，并且不是任意外壳中保留词 `'and'`，`'or'`，或 `'not'`。标记不敏感地匹配; 犬形小写。单 `tags` 数组内部的复制件在小写格式上崩溃，保留了第一眼的申报顺序。

虎克(`before`，`after`，`beforeEach`，`afterEach`)不声明自己的标记。  他们作为自己套房的一部分运行，套房内有套房的标记。

### 过滤语法

过滤表达式支持：

* 标识符——任何非白空间，非操作字符。  字面量标识符匹配一个相同值(大小写不敏感)的标记。
* 标识符中的 `*` 通配符匹配任意字符序列。 赤色 `*` 匹配任何标记的测试。
* 布尔值运算符，有两种等效的表单：
* `and` / `&&`
* `or` / `||`
* `not` / `!`
* 组合的括号。

单词表(`and`，`or`，`not`)要求白空分隔;圆点表不表示。

#### 运算符优先

该表达式以标准优先级 `not > and > or` 来评价。  二进制运算符为左联。

 | 表达式 | 等效分组 | 
| -------------- | ------------------- |
 | `a or b and c` | `a or (b and c)` | 
 | `not a and b` | `(not a) and b` | 

使用括号来覆盖：

 | 表达式 | 选择 | 
| ------------------------------ | ------------------------------------------ |
 | `(unit or smoke) and not slow` | 单位或烟雾试验，不同时慢 | 
 | `db && !flaky` | 非片面的 db 测试 | 
 | `*` | 每一次标记测试 | 

#### 未标记的测试

解标记测试行为仿佛它们有空标签集一样。 其结果是：

 | 过滤表达式 | 未标记的测试 | 为什么 | 
| ------------------------ | ------------- | ------------------------------------------------ |
 | `db` | 不包括 | 与空标签集对正匹配是虚假的 | 
 | `*` | 不包括 | 赤色通配符需要至少一个标记 | 
 | `db or unit` | 不包括 | 两个分支都对空标签集有假 | 
 | `not flaky` | 包含 | 空标签集的忽略为真 | 
 | `not flaky and not slow` | 包含 | 两种否定都对空标签集是真实的 | 
 | `db or not flaky` | 包含 | 被否定的分支是真实的 | 

例如，`--experimental-test-tag-filter='not flaky'` 运行了没有标记的 `flaky` 的每个测试，包括所有未标记的测试。

#### 组合多个过滤器

[`--experimental-test-tag-filter`][] 可以在命令行上不止一次指定。  AND 组成的多个表达式——一个测试必须满足每个表达式才能运行。 这一点也适用于 [`run()`][] 上的数组到 `testTagFilters` 的通过。 标签过滤器还带有 [`--test-name-pattern`][]，[`--test-skip-pattern`][]，和 `.only` 过滤器的 AND'd。

#### 从测试中读取标记

[`TestContext`][] 对象将测试标记暴露为冷冻的数组到 [`context.tags`][]，因此测试可以在自己的元数据上分支。

#### 错误

违反上述验证规则的标签值在任何测试运行前将 `ERR_INVALID_ARG_VALUE` 扔到注册站。  非数组 `tags` 值抛出 `ERR_INVALID_ARG_TYPE`。CLI 上一个不正确的过滤表达式导致测试运行器在运行任何测试文件之前以非零状态退出。

## 同步活动

一旦函数测试完成执行，则在保持测试顺序的同时，尽快报告结果。然而，测试函数可以产生同步活动，使测试本身超过持续时间。测试运行器处理这类型活动，但不会为了适应而延迟报告测试结果。

如下例子，测试完成后仍有 2 个 `setImmediate()` 操作未完成。 第一次 `setImmediate()` 尝试创建新的子测试。  由于母测试已经完成并输出了结果，所以新子测试立即被标记为失败，并随后报告到 {TestsStream}。

第二 `setImmediate()` 创建了 `uncaughtException` 事件。  `test` 模块标出完成测试后产生的 `uncaughtException` 和 `unhandledRejection` 事件为失败，被 {TestsStream} 报告为顶级诊断警告。

```js
test('a test that creates asynchronous activity', (t) => {
  setImmediate(() => {
    t.test('subtest that is created too late', (t) => {
      throw new Error('error1');
    });
  });

  setImmediate(() => {
    throw new Error('error2');
  });

  // The test finishes after this line.
});
```

> 代码注释译文　测试在此行之后完成。

## 监视模式

> 稳定性等级 1（实验性功能）

Node.js 测试运行器通过通过 `--watch` 旗支持在监视模式下运行：

```bash
node --test --watch
```

在监视模式中，测试运行器会监视修改以测试文件及其依赖性。  当检测到变化时，测试运行器会重新运行受变化影响的测试。  测试运行器将继续运行，直到进程结束。

## 全球设置和拆卸

> 稳定：1.0 - 早期发展

测试运行器支持指定一个在全部测试执行之前会进行评估的模块，并可用于设置全局状态或定着装置进行测试。 这对于准备资源或建立多种测试所需的共享状态很有用。

此模块可以导出任何以下条件：

* 在所有测试开始前运行一次的 `globalSetup` 函数
* 完成所有测试后运行一次的 `globalTeardown` 函数

模块在从命令行运行测试时使用 `--test-global-setup` 旗来指定。

```cjs
// setup-module.js
async function globalSetup() {
  // Setup shared resources, state, or environment
  console.log('Global setup executed');
  // Run servers, create files, prepare databases, etc.
}

async function globalTeardown() {
  // Clean up resources, state, or environment
  console.log('Global teardown executed');
  // Close servers, remove files, disconnect from databases, etc.
}

module.exports = { globalSetup, globalTeardown };
```

> 代码注释译文　设置共享资源、状态或环境 ｜ 运行服务器，创建文件，准备数据库等。 ｜ 清理资源、状态或环境 ｜ 关闭服务器，删除文件，断开数据库等。

```mjs
// setup-module.mjs
export async function globalSetup() {
  // Setup shared resources, state, or environment
  console.log('Global setup executed');
  // Run servers, create files, prepare databases, etc.
}

export async function globalTeardown() {
  // Clean up resources, state, or environment
  console.log('Global teardown executed');
  // Close servers, remove files, disconnect from databases, etc.
}
```

> 代码注释译文　设置共享资源、状态或环境 ｜ 运行服务器，创建文件，准备数据库等。 ｜ 清理资源、状态或环境 ｜ 关闭服务器，删除文件，断开数据库等。

如果全局设置函数抛出错误，则不运行测试，进程会以非零退出代码退出。 此次全球拆解函数将不会被调用。

## 从命令行运行测试

Node.js 测试运行器可以通过通过 [`--test`][] 旗从命令行中引用：

```bash
node --test
```

默认情况下，Node.js 将运行所有符合这些模式的文件：

* `**/*.test.{cjs,mjs,js}`
* `**/*-test.{cjs,mjs,js}`
* `**/*_test.{cjs,mjs,js}`
* `**/test-*.{cjs,mjs,js}`
* `**/test.{cjs,mjs,js}`
* `**/test/**/*.{cjs,mjs,js}`

除非提供 [`--no-strip-types`][]，否则以下附加模式也会匹配：

* `**/*.test.{cts,mts,ts}`
* `**/*-test.{cts,mts,ts}`
* `**/*_test.{cts,mts,ts}`
* `**/test-*.{cts,mts,ts}`
* `**/test.{cts,mts,ts}`
* `**/test/**/*.{cts,mts,ts}`

或者，可以提供一个或多个光彩图案作为实参 (s) 最终的 Node.js 命令，如下所示。 球体模式遵循 [`glob(7)`][] 的行为。 光圈图案应用命令行上的双引号来封存，以防止弹壳扩张，这可以降低跨系统的可移植性。

```bash
node --test "**/*.test.js" "**/*.spec.js"
```

### 随机测试执行命令

> 稳定：1.0 - 早期发展

测试运行器可以随机化执行命令，以帮助检测到依赖命令的测试。 启用时，跑者会随机地对每个文件中的发现测试文件和排队测试进行处理。 使用 `--test-randomize` 启用此模式。

```bash
node --test --test-randomize
```

当随机化被启用时，测试运行器打印运行时所用的种子作为诊断信息：

```text
Randomized test order seed: 12345
```

使用 `--test-random-seed=<number>` 来重放相同的随机排列顺序。提供 `--test-random-seed` 也能够随机化，所以 `--test-randomize` 在提供种子时是可选的：

```bash
node --test --test-random-seed=12345
```

在大多数测试文件中，随机化会自动工作。 一个重要的例外是等待一个接一个的子测试。在这种模式中，每个子测试只在前一个测试完成后才开始，因此跑者会保持声明顺序而不是随机化。

示例：此程序按顺序运行，不****随机化。

```mjs
import test from 'node:test';

test('math', async (t) => {
  for (const name of ['adds', 'subtracts', 'multiplies']) {
    // Sequentially awaiting each subtest preserves declaration order.
    await t.test(name, async () => {});
  }
});
```

> 代码注释译文　先后等待每个子测试保留声明令。

```cjs
const test = require('node:test');

test('math', async (t) => {
  for (const name of ['adds', 'subtracts', 'multiplies']) {
    // Sequentially awaiting each subtest preserves declaration order.
    await t.test(name, async () => {});
  }
});
```

> 代码注释译文　先后等待每个子测试保留声明令。

使用套套式的 APIs，如 `describe()` / `it()` 或 `suite()` / `test()`，仍然允许随机化，因为兄弟姐妹的测试是一起排队的。

示例：这仍然符合随机化的条件。

```mjs
import { describe, it } from 'node:test';

describe('math', () => {
  it('adds', () => {});
  it('subtracts', () => {});
  it('multiplies', () => {});
});
```

```cjs
const { describe, it } = require('node:test');

describe('math', () => {
  it('adds', () => {});
  it('subtracts', () => {});
  it('multiplies', () => {});
});
```

`--test-randomize` 和 `--test-random-seed` 不支持 `--watch` 模式。

匹配文件作为测试文件执行。关于测试文件执行的更多信息，可在 [test runner execution model][] 区找到。

### 测试运行器执行模式

当启用进程级测试隔离时，每个匹配测试文件都会在单独的子程序中执行。任何时候运行的子进程的最大数量由 [`--test-concurrency`][] 旗控制。如果孩子过程以 0 的退出代码完成，测试即视为通过。否则，测试被认为是失败。测试文件必须由 Node.js 执行，但内部不需要使用 `node:test` 模块。

每个测试文件被执行，就像一个普通的脚本。 也就是说，如果测试文件本身使用 `node:test` 来定义测试，那么无论 [`test()`][] 的 `concurrency` 选项值多少，所有这些测试都会在一个应用程序线程内执行。

当进程级测试隔离被禁用时，每个匹配测试文件都被导入测试运行器进程。一旦所有测试文件都装入，顶级测试就会用一个的货币执行。由于测试文件都是在同一上下文范围内运行的，因此测试可以以在启用隔离时不可能的方式相互影响。例如，如果一个测试依赖于全局状态，那么该状态就有可能通过来自另一个文件的测试来修改。

#### 子女程序选择权继承

在进程隔离模式(默认)中运行测试时，产卵子进程从父进程继承 Node.js 选项，包括 [configuration files][] 指定选项。  然而，某些旗帜被过滤出，以允许合适的测试运行器功能：

* `--test` - 为了避免递归性测试执行而防止的
* `--experimental-test-coverage` - 由测试运行器管理。
* `--experimental-test-tag-filter` - 过滤表达式由父进程验证并重新发送到子进程
* `--watch` - 监视模式在母关处理
* `--test-reporter` - 报告由母程序管理
* `--test-reporter-destination` - 输出目的地由母控制
* `--config-file` - 配置文件路径由父管理
* `--test-randomize` - 随机化由父程序管理，并传播到儿童程序
* `--test-random-seed` - 随机化种子由母程序管理，并传播到儿童程序

命令行实参中所有其他 Node.js 选项，环境变量，配置文件都由子进程继承。

## 正在收集代码覆盖

> 稳定性等级 1（实验性功能）

Node.js 开始使用 [`--experimental-test-coverage`][] 命令行旗时，会收集代码覆盖，并在所有测试完成后报告统计数据。如果使用 [`NODE_V8_COVERAGE`][] 环境变量来指定一个代码覆盖目录，生成的 V8 覆盖文件会写入该目录。Node.js 核心模块和 `node_modules/` 目录内的文件默认不包含在覆盖报告中。然而，它们可以通过 [`--test-coverage-include`][] 旗明确包含。默认情况下，所有匹配测试文件都被排除在覆盖报告之外。排除可以通过使用 [`--test-coverage-exclude`][] 旗来推翻。如果覆盖被启用，覆盖报告会通过 `'test:coverage'` 事件发送给任何 [test reporters][]。

覆盖可以使用以下注释语法在一系列行上禁用：

```js
/* node:coverage disable */
if (anAlwaysFalseCondition) {
  // Code in this branch will never be executed, but the lines are ignored for
  // coverage purposes. All lines following the 'disable' comment are ignored
  // until a corresponding 'enable' comment is encountered.
  console.log('this is never executed');
}
/* node:coverage enable */
```

> 代码注释译文　此分支中的代码永远不会执行，但是这些行会被忽略 ｜ 覆盖目的。忽略“ 不可读” 注释后的所有行 ｜ 直至遇到相应的“ 可执行” 注释。

覆盖范围也可以针对指定数量的行禁用。  在指定行数后，覆盖会自动重新启用。  如果未明确提供行数，则忽略单行。

```js
/* node:coverage ignore next */
if (anAlwaysFalseCondition) { console.log('this is never executed'); }

/* node:coverage ignore next 3 */
if (anAlwaysFalseCondition) {
  console.log('this is never executed');
}
```

### 报道记者

录音带和录像记者将刊登报道统计摘要。还有一个 lcov 的记者将生成 lcov 文件，可以作为深度覆盖报告。

```bash
node --test --experimental-test-coverage --test-reporter=lcov --test-reporter-destination=lcov.info
```

* 本记者不报告测试结果。
* 最好能用这个记者来和另一个记者一起。

## 嘲笑

`node:test` 模块支持在测试过程中通过顶层 `mock` 对象进行嘲笑。  以下例子在函数上制造间谍，将两个数字加在一起。 间谍随后被用来断言函数号是按预期调用。

```mjs
import assert from 'node:assert';
import { mock, test } from 'node:test';

test('spies on a function', () => {
  const sum = mock.fn((a, b) => {
    return a + b;
  });

  assert.strictEqual(sum.mock.callCount(), 0);
  assert.strictEqual(sum(3, 4), 7);
  assert.strictEqual(sum.mock.callCount(), 1);

  const call = sum.mock.calls[0];
  assert.deepStrictEqual(call.arguments, [3, 4]);
  assert.strictEqual(call.result, 7);
  assert.strictEqual(call.error, undefined);

  // Reset the globally tracked mocks.
  mock.reset();
});
```

> 代码注释译文　重置全球追踪的模拟器。

```cjs
const assert = require('node:assert');
const { mock, test } = require('node:test');

test('spies on a function', () => {
  const sum = mock.fn((a, b) => {
    return a + b;
  });

  assert.strictEqual(sum.mock.callCount(), 0);
  assert.strictEqual(sum(3, 4), 7);
  assert.strictEqual(sum.mock.callCount(), 1);

  const call = sum.mock.calls[0];
  assert.deepStrictEqual(call.arguments, [3, 4]);
  assert.strictEqual(call.result, 7);
  assert.strictEqual(call.error, undefined);

  // Reset the globally tracked mocks.
  mock.reset();
});
```

> 代码注释译文　重置全球追踪的模拟器。

同样的模拟功能也在每次测试的 [`TestContext`][] 对象上曝光。  以下例子利用 `TestContext` 上暴露的 API 在对象方法上创建间谍。  通过测试上下文进行嘲笑的好处是，测试运行器在测试结束后将自动恢复所有被嘲笑的功能。

```js
test('spies on an object method', (t) => {
  const number = {
    value: 5,
    add(a) {
      return this.value + a;
    },
  };

  t.mock.method(number, 'add');
  assert.strictEqual(number.add.mock.callCount(), 0);
  assert.strictEqual(number.add(3), 8);
  assert.strictEqual(number.add.mock.callCount(), 1);

  const call = number.add.mock.calls[0];

  assert.deepStrictEqual(call.arguments, [3]);
  assert.strictEqual(call.result, 8);
  assert.strictEqual(call.target, undefined);
  assert.strictEqual(call.this, number);
});
```

### 计时器

模拟计时器是软件测试中常用的一种技术，用于模拟和控制 `setInterval` 和 `setTimeout` 等计时器的行为，而实际上不需要等待指定的时段。

参考 [`MockTimers`][] 类，完整的方法和特征列表。

这使得开发者能够为时间依赖的功能写出更可靠和可预测的测试。

以下例子说明如何模拟 `setTimeout`。使用 `.enable({ apis: ['setTimeout'] });` 将嘲弄 [节点：计时器](https://nodejs.org/docs/latest-v24.x/api/timers.html) 和 [node:timers/promises](https://nodejs.org/docs/latest-v24.x/api/timers.html#timers-promises-api) 模块中的 `setTimeout` 函数，以及从 Node.js 全球背景。

** 注：** 解构函数类 `import { setTimeout } from 'node:timers'` 目前不支持此 API。

```mjs
import assert from 'node:assert';
import { mock, test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', () => {
  const fn = mock.fn();

  // Optionally choose what to mock
  mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);

  // Reset the globally tracked mocks.
  mock.timers.reset();

  // If you call reset mock instance, it will also reset timers instance
  mock.reset();
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前 ｜ 重置全球追踪的模拟器。 ｜ 如果你调用重设模拟实例，也会重设定时器实例

```cjs
const assert = require('node:assert');
const { mock, test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', () => {
  const fn = mock.fn();

  // Optionally choose what to mock
  mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);

  // Reset the globally tracked mocks.
  mock.timers.reset();

  // If you call reset mock instance, it will also reset timers instance
  mock.reset();
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前 ｜ 重置全球追踪的模拟器。 ｜ 如果你调用重设模拟实例，也会重设定时器实例

同样的模拟功能也在每次测试的 [`TestContext`][] 对象的模拟属性中曝光。  通过测试上下文进行嘲笑的好处是，测试运行器在测试结束后会自动恢复所有被模拟的定时器功能。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前

### 日期

模拟定时器 API 也允许对 `Date` 对象进行模拟。  这是一个有用的功能，用于测试时间依赖功能，或者模拟内部日历函数，如 `Date.now()`。

日期执行也是 [`MockTimers`][] 类的一部分。参见其完整的方法和特征清单。

** 注：** 日期和时间在被嘲笑时取决于一起。这意味着，如果同时被 `Date` 和 `setTimeout` 嘲笑，推进时间也会在模拟一个单一的内部时钟时推进被嘲笑的日期。

以下示例显示如何模拟 `Date` 对象并获得当前 `Date.now()` 值。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks the Date object', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'] });
  // If not specified, the initial date will be based on 0 in the UNIX epoch
  assert.strictEqual(Date.now(), 0);

  // Advance in time will also advance the date
  context.mock.timers.tick(9999);
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 如果没有指定，则初始日期将以 UNIX 时代的 0 为准 ｜ 提前提前也提前日期

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks the Date object', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'] });
  // If not specified, the initial date will be based on 0 in the UNIX epoch
  assert.strictEqual(Date.now(), 0);

  // Advance in time will also advance the date
  context.mock.timers.tick(9999);
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 如果没有指定，则初始日期将以 UNIX 时代的 0 为准 ｜ 提前提前也提前日期

如果没有初始的时代设定，初始日期将以 Unix 时代的 0 为基础。这是 1970 年 1 月 1 日 00：00 UTC。可以通过 `now` 属性传递到 `.enable()` 方法来设定初始日期。此值将作为被模拟的 `Date` 对象的初始日期。它可以是正整数，也可以是另一个 Date 对象。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks the Date object with initial time', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'], now: 100 });
  assert.strictEqual(Date.now(), 100);

  // Advance in time will also advance the date
  context.mock.timers.tick(200);
  assert.strictEqual(Date.now(), 300);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前提前也提前日期

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks the Date object with initial time', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'], now: 100 });
  assert.strictEqual(Date.now(), 100);

  // Advance in time will also advance the date
  context.mock.timers.tick(200);
  assert.strictEqual(Date.now(), 300);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前提前也提前日期

你可以使用 `.setTime()` 方法手动将模拟日期移动到另一个时间。  此方法只接受正整数。

** 注：** 此方法将不**执行任何自新时代起就已过时的模拟计时器。

在下面的例子中，我们正在为被嘲笑的日期设定一个新的时间。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('sets the time of a date object', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'], now: 100 });
  assert.strictEqual(Date.now(), 100);

  // Advance in time will also advance the date
  context.mock.timers.setTime(1000);
  context.mock.timers.tick(200);
  assert.strictEqual(Date.now(), 1200);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前提前也提前日期

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('sets the time of a date object', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['Date'], now: 100 });
  assert.strictEqual(Date.now(), 100);

  // Advance in time will also advance the date
  context.mock.timers.setTime(1000);
  context.mock.timers.tick(200);
  assert.strictEqual(Date.now(), 1200);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前提前也提前日期

计时器过去安排的，在拨打 `setTime()` 时不会****运行。  要执行这些定时器，可以使用 `.tick()` 方法从新时间向前移动。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('setTime does not execute timers', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = context.mock.fn();
  setTimeout(fn, 1000);

  context.mock.timers.setTime(800);
  // Timer is not executed as the time is not yet reached
  assert.strictEqual(fn.mock.callCount(), 0);
  assert.strictEqual(Date.now(), 800);

  context.mock.timers.setTime(1200);
  // Timer is still not executed
  assert.strictEqual(fn.mock.callCount(), 0);
  // Advance in time to execute the timer
  context.mock.timers.tick(0);
  assert.strictEqual(fn.mock.callCount(), 1);
  assert.strictEqual(Date.now(), 1200);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 计时器尚未执行，因为时间尚未到达 ｜ 计时器仍未执行 ｜ 及时执行定时器

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('setTime does not execute timers', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = context.mock.fn();
  setTimeout(fn, 1000);

  context.mock.timers.setTime(800);
  // Timer is not executed as the time is not yet reached
  assert.strictEqual(fn.mock.callCount(), 0);
  assert.strictEqual(Date.now(), 800);

  context.mock.timers.setTime(1200);
  // Timer is still not executed
  assert.strictEqual(fn.mock.callCount(), 0);
  // Advance in time to execute the timer
  context.mock.timers.tick(0);
  assert.strictEqual(fn.mock.callCount(), 1);
  assert.strictEqual(Date.now(), 1200);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 计时器尚未执行，因为时间尚未到达 ｜ 计时器仍未执行 ｜ 及时执行定时器

使用 `.runAll()` 将执行当前队列中的所有计时器。这也将使被模拟的日期提前到被执行的最后一个定时器的时间，就像时间已经过去一样。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('runs timers as setTime passes ticks', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = context.mock.fn();
  setTimeout(fn, 1000);
  setTimeout(fn, 2000);
  setTimeout(fn, 3000);

  context.mock.timers.runAll();
  // All timers are executed as the time is now reached
  assert.strictEqual(fn.mock.callCount(), 3);
  assert.strictEqual(Date.now(), 3000);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 所有计时器都随时间的到来而执行

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('runs timers as setTime passes ticks', (context) => {
  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = context.mock.fn();
  setTimeout(fn, 1000);
  setTimeout(fn, 2000);
  setTimeout(fn, 3000);

  context.mock.timers.runAll();
  // All timers are executed as the time is now reached
  assert.strictEqual(fn.mock.callCount(), 3);
  assert.strictEqual(Date.now(), 3000);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 所有计时器都随时间的到来而执行

## 即时测试

快照测试可以将任意值序列化为字符串值，并与一组已知的好值进行比较。已知的好值被称为快照，并存储在快照文件中。快照文件由测试运行器管理，但设计上是人可读，以协助调试。最佳的做法是将快照文件与测试文件一起检查到源控制中。

快照文件是通过以 [`--test-update-snapshots`][] 命令行旗启动 Node.js 生成的。每个测试文件都生成一个单独的快照文件。默认情况下，快照文件与 `.snapshot` 文件扩展名的测试文件名称相同。使用 `snapshot.setResolveSnapshotPath()` 函数配置此行为。每个快照断言对应快照文件中的导出。

下面是实例快照测试。此测试第一次执行时，将会因对应的快照文件不存在而失败。

```js
// test.js
suite('suite of snapshot tests', () => {
  test('snapshot test', (t) => {
    t.assert.snapshot({ value1: 1, value2: 2 });
    t.assert.snapshot(5);
  });
});
```

通过运行 `--test-update-snapshots` 的测试文件来生成快照文件。测试应该通过，一个名为 `test.js.snapshot` 的文件与测试文件在同一目录中创建。shawt 文件的内容如下所示。每个快照都用测试的全名和一个对调来识别，以区分同一测试中的快照。

```js
exports[`suite of snapshot tests > snapshot test 1`] = `
{
  "value1": 1,
  "value2": 2
}
`;

exports[`suite of snapshot tests > snapshot test 2`] = `
5
`;
```

一旦快照文件创建，就再次运行测试，而不用 `--test-update-snapshots` 旗。 测试应该通过

## 测试记者

`node:test` 模块支持测试运行器通过 [`--test-reporter`][] 旗，使用特定的记者。

支持下列内建报告员：

* `spec` `spec` 记者以人可读格式输出测试结果。  这是默认的记者。

* `tap` `tap` 记者以 [TAP][] 格式输出测试结果。

* `dot` `dot` 记者以紧凑的格式输出测试结果，每一次通过测试以 `.` 表示，每一次失败测试以 `X` 表示。

* `junit` 双子报员输出测试结果为 jUnit XML 格式

* `lcov` `lcov` 记者在使用 [`--experimental-test-coverage`][] 旗时输出测试覆盖。

这些记者的确切产出在 Node.js 版本之间会有变化，不应在程序上依赖。  如果需要程序访问测试运行器的产出，请使用 {TestsStream} 所释放的事件。

记者可通过 `node:test/reporters` 模块地址：

```mjs
import { tap, spec, dot, junit, lcov } from 'node:test/reporters';
```

```cjs
const { tap, spec, dot, junit, lcov } = require('node:test/reporters');
```

### 自定义记者

[`--test-reporter`][] 可用于指定自定义记者的路径。  自定义报告器是导出的模块，是 [stream.compose][] 接受的值。 记者应改变 {TestsStream} 发射的事件

使用 {stream.Transform} 的自定义记者示例：

```mjs
import { Transform } from 'node:stream';

const customReporter = new Transform({
  writableObjectMode: true,
  transform(event, encoding, callback) {
    switch (event.type) {
      case 'test:dequeue':
        callback(null, `test ${event.data.name} dequeued`);
        break;
      case 'test:enqueue':
        callback(null, `test ${event.data.name} enqueued`);
        break;
      case 'test:watch:drained':
        callback(null, 'test watch queue drained');
        break;
      case 'test:watch:restarted':
        callback(null, 'test watch restarted due to file change');
        break;
      case 'test:start':
        callback(null, `test ${event.data.name} started`);
        break;
      case 'test:pass':
        callback(null, `test ${event.data.name} passed`);
        break;
      case 'test:fail':
        callback(null, `test ${event.data.name} failed`);
        break;
      case 'test:plan':
        callback(null, 'test plan');
        break;
      case 'test:diagnostic':
      case 'test:stderr':
      case 'test:stdout':
        callback(null, event.data.message);
        break;
      case 'test:coverage': {
        const { totalLineCount } = event.data.summary.totals;
        callback(null, `total line count: ${totalLineCount}\n`);
        break;
      }
    }
  },
});

export default customReporter;
```

```cjs
const { Transform } = require('node:stream');

const customReporter = new Transform({
  writableObjectMode: true,
  transform(event, encoding, callback) {
    switch (event.type) {
      case 'test:dequeue':
        callback(null, `test ${event.data.name} dequeued`);
        break;
      case 'test:enqueue':
        callback(null, `test ${event.data.name} enqueued`);
        break;
      case 'test:watch:drained':
        callback(null, 'test watch queue drained');
        break;
      case 'test:watch:restarted':
        callback(null, 'test watch restarted due to file change');
        break;
      case 'test:start':
        callback(null, `test ${event.data.name} started`);
        break;
      case 'test:pass':
        callback(null, `test ${event.data.name} passed`);
        break;
      case 'test:fail':
        callback(null, `test ${event.data.name} failed`);
        break;
      case 'test:plan':
        callback(null, 'test plan');
        break;
      case 'test:diagnostic':
      case 'test:stderr':
      case 'test:stdout':
        callback(null, event.data.message);
        break;
      case 'test:coverage': {
        const { totalLineCount } = event.data.summary.totals;
        callback(null, `total line count: ${totalLineCount}\n`);
        break;
      }
    }
  },
});

module.exports = customReporter;
```

使用生成器函数的自定义记者示例：

```mjs
export default async function * customReporter(source) {
  for await (const event of source) {
    switch (event.type) {
      case 'test:dequeue':
        yield `test ${event.data.name} dequeued\n`;
        break;
      case 'test:enqueue':
        yield `test ${event.data.name} enqueued\n`;
        break;
      case 'test:watch:drained':
        yield 'test watch queue drained\n';
        break;
      case 'test:watch:restarted':
        yield 'test watch restarted due to file change\n';
        break;
      case 'test:start':
        yield `test ${event.data.name} started\n`;
        break;
      case 'test:pass':
        yield `test ${event.data.name} passed\n`;
        break;
      case 'test:fail':
        yield `test ${event.data.name} failed\n`;
        break;
      case 'test:plan':
        yield 'test plan\n';
        break;
      case 'test:diagnostic':
      case 'test:stderr':
      case 'test:stdout':
        yield `${event.data.message}\n`;
        break;
      case 'test:coverage': {
        const { totalLineCount } = event.data.summary.totals;
        yield `total line count: ${totalLineCount}\n`;
        break;
      }
    }
  }
}
```

```cjs
module.exports = async function * customReporter(source) {
  for await (const event of source) {
    switch (event.type) {
      case 'test:dequeue':
        yield `test ${event.data.name} dequeued\n`;
        break;
      case 'test:enqueue':
        yield `test ${event.data.name} enqueued\n`;
        break;
      case 'test:watch:drained':
        yield 'test watch queue drained\n';
        break;
      case 'test:watch:restarted':
        yield 'test watch restarted due to file change\n';
        break;
      case 'test:start':
        yield `test ${event.data.name} started\n`;
        break;
      case 'test:pass':
        yield `test ${event.data.name} passed\n`;
        break;
      case 'test:fail':
        yield `test ${event.data.name} failed\n`;
        break;
      case 'test:plan':
        yield 'test plan\n';
        break;
      case 'test:diagnostic':
      case 'test:stderr':
      case 'test:stdout':
        yield `${event.data.message}\n`;
        break;
      case 'test:coverage': {
        const { totalLineCount } = event.data.summary.totals;
        yield `total line count: ${totalLineCount}\n`;
        break;
      }
    }
  }
};
```

提供给 `--test-reporter` 的值应当为 JavaScript 代码中 `import()` 中使用的字符串，或者为 [`--import`][] 提供的值。

### 多名记者

[`--test-reporter`][] 旗可以多次指定，以多种格式报告测试结果。  在这种情况下，要求为使用 [`--test-reporter-destination`][] 的每个记者指定目的地。目标可以是 `stdout`，`stderr`，也可以是文件路径。 记者和目的地按规定的顺序对齐。

在以下例子中，`spec` 记者会输出到 `stdout`，`dot` 记者会输出到 `file.txt`：。

```bash
node --test-reporter=spec --test-reporter=dot --test-reporter-destination=stdout --test-reporter-destination=file.txt
```

当指定了单一的记者时，目的地会默认为 `stdout`，除非明确提供目的地。

## `run([options])`

* `options` {Object} 运行测试的配置选项。支持以下属性：
* `concurrency` {number|boolean} 如果提供数字，那么许多测试过程会平行运行，其中每个过程对应一个测试文件。  如果 `true`，它会并行运行 `os.availableParallelism() - 1` 测试文件。如果 `false`，它每次只运行一个测试文件。** 默认：** `false`。
* `cwd` {string} 指定当前工作目录供测试运行器使用。 充当解析文件的基础路径，仿佛目录中的 [running tests from the command line][]。** Default：** `process.cwd()`。
* `files` {Array} An 数组包含要运行的文件列表。 ** 默认：** 与 [running tests from the command line][] 相同。
* `forceExit` {boolean} 配置测试运行器，一旦所有已知的测试完成执行后，即可退出进程，即使事件循环否则仍然会运行。** Default：** `false`。
* `globPatterns` {Array} An 数组包含与测试文件匹配的 glob 模式列表。  此选项不能与 `files` 一起使用。** 默认：** 与 [running tests from the command line][] 相同。
* `inspectPort` {number|Function} 测试程序检查器端口。这可以是数字，也可以是不需要实参而返回数字的函数。如果提供了无效值，每个过程都会得到自己的端口，从主端的 `process.debugPort` 递增。如果 `isolation` 选项设定为 `'none'`，则此选项会被忽略，因为没有产入子进程。** Default：** `undefined`。
* `isolation` {string} 配置测试隔离的类型。  如果设置为 `'process'`，则每个测试文件都会在单独的子进程运行。  如果设置为 `'none'`，则所有测试文件在当前过程中运行。** Default：** `'process'`。
* `only` {boolean} 如果真值，测试上下文将只运行具有 `only` 选项设置的测试
* `setup` {Function} A 函数接受 `TestsStream` 实例，可以在任何测试运行前用于设置听器。 ** Default：** `undefined`。
* `execArgv` {Array} An CLI 旗的数组在产卵子进程时传递给 `node` 可执行的。  当 `isolation` 是 `'none` ' 时，此选项没有效果。** 过失：** `[]`
* `argv` {Array} An 数组 of CLI 旗在产卵子进程时，可以传递到每个测试文件。  当 `isolation` 是 `'none'` 时，此选项没有效果。** 默认：** `[]`。
* `signal` {AbortSignal} 允许中止在建测试执行。
* `testNamePatterns` {string|RegExp|Array} A 字符串，RegExp 或一种 RegExp 数组，只能用于运行名称符合所提供模式的测试。 测试名称图案被解释为 JavaScript 正则表达式。  对于每次执行的测试，任何相应的测试钩，如 `beforeEach()`，也都会运行。 ** Default：** `undefined`。
* `testSkipPatterns` {string|RegExp|Array} A 字符串，RegExp 或一种 RegExp 数组，可以用来排除名称与所提供的图案相符的运行中的测试。 测试名称图案被解释为 JavaScript 正则表达式。  对于每次执行的测试，任何相应的测试钩，如 `beforeEach()`，也都会运行。 ** Default：** `undefined`。
* `testTagFilters` {string|string\[]} A 布尔值表达式，或布尔值表达式中的数组，用于通过它们申报的标记过滤测试。  AND 的多个表达式组成。 相当于在命令线上通过 [`--experimental-test-tag-filter`][].  见 [Test tags][]。** 过失：** `undefined`。
* `timeout` {number} 数毫秒的测试执行会失败。如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。
* `watch` {boolean} 是否以监视模式运行。** 默认：** `false`。
* `shard` {Object} 运行测试在特定的硬度。 ** 过失：** `undefined`。
* `index` {number} 是 1 到 `<total>` 之间的正整数，它指定了要运行的硬度的指数。  此选项为_ required_。
* `total` {number} 是一个正整数，它指定了将测试文件分割到的硬体总数。  此选项为_ required_。
* `randomize` {boolean} 随机化测试文件和排队测试的执行命令。  此选项不支持 `watch: true`。** 默认：** `false`。
* `randomSeed` {number} 种子在随机化执行命令时使用。  如果设置了此选项，运行可以重新显示相同的随机排列顺序，而设置此选项也可以实现随机化。值必须是 `0` 和 `4294967295` 之间的整数。** 默认值：** `undefined`。
* `rerunFailuresFilePath` {string} 文件路径，测试运行器将存储测试状态，以便可以在下次运行中只重运行失败的测试。请参看\ [重运行失败的测试]\ [] 以获取更多信息。** Default：** `undefined`。
* `coverage` {boolean} 启用 [code coverage][] 收藏。** 默认：** `false`。
* `coverageExcludeGlobs` {string|Array} 将特定文件从使用 glob 模式的代码覆盖中排除，它既可以匹配绝对文件路径，也可以匹配相对文件路径。  此属性仅适用于 `coverage` 被设定为 `true` 时。如果同时提供 `coverageExcludeGlobs` 和 `coverageIncludeGlobs`，则文档必须符合**** 两者的标准，并列入覆盖报告。** 过失：** `undefined`。
* `coverageIncludeGlobs` {string|Array} 包括使用 glob 模式在代码覆盖中的特定文件，它既可以匹配绝对文件路径，也可以匹配相对文件路径。  此属性仅适用于 `coverage` 被设定为 `true` 时。如果同时提供 `coverageExcludeGlobs` 和 `coverageIncludeGlobs`，则文档必须符合**** 两者的标准，并列入覆盖报告。** 过失：** `undefined`。
* `coverageIncludeAll` {boolean} 包括覆盖报告中从未被测试运行加载的源文件，其中报告为零覆盖。候选人文件在 `cwd` 中被搜索，并且与报告的其他部分一样，接受 `coverageIncludeGlobs` 和 `coverageExcludeGlobs` 过滤。此属性仅适用于 `coverage` 被设定为 `true` 时。** 默认：** `false`。
* `lineCoverage` {number} 要求覆盖线的最小百分比。  如果代码覆盖未达到指定的阈值，则该流程将以代码 `1` 退出。 ** Default：** `0`。
* `branchCoverage` {number} 要求至少占覆盖分支的%。  如果代码覆盖未达到指定的阈值，则该流程将以代码 `1` 退出。 ** Default：** `0`。
* `functionCoverage` {number} 要求覆盖函数的最小百分比。  如果代码覆盖未达到指定的阈值，则该流程将以代码 `1` 退出。 ** Default：** `0`。
* `env` {Object} 指定要传递到测试过程的环境变量。  此选项与 `isolation='none'` 兼容。这些变量将取代主进程，而不与 `process.env` 合并。** Default：** `process.env`。
* 回返：{TestsStream}

** 注：** `shard` 用于横向平行测试，在机器或程序之间运行，理想是在不同环境中进行大规模处决。它与 `watch` 模式不兼容，通过在文件更改上自动重运行测试，为快速代码迭代而定制。

```mjs
import { tap } from 'node:test/reporters';
import { run } from 'node:test';
import process from 'node:process';
import path from 'node:path';

run({ files: [path.resolve('./tests/test.js')] })
 .on('test:fail', () => {
   process.exitCode = 1;
 })
 .compose(tap)
 .pipe(process.stdout);
```

```cjs
const { tap } = require('node:test/reporters');
const { run } = require('node:test');
const path = require('node:path');

run({ files: [path.resolve('./tests/test.js')] })
 .on('test:fail', () => {
   process.exitCode = 1;
 })
 .compose(tap)
 .pipe(process.stdout);
```

## `suite([name][, options][, fn])`

* `name` {string} 套房名称，在报告测试结果时显示。 ** 过失：** `fn` 的 `name` 属性，或者 `fn` 没有名称的 `'<anonymous>'`。
* `options` {Object} 套房的可选配置选项。  这支持与 `test([name][, options][, fn])` 相同的选项。
* `fn` {Function|AsyncFunction} 套房函数声明巢测试和套房。  此函数的第一个实参是 [`SuiteContext`][] 对象。** 默认：** a no-op 函数。
* 返回：{Promise} 立即与 `undefined` 完成。

`suite()` 函数型机车是从 `node:test` 模块型机车进口的。

## `suite.skip([name][, options][, fn])`

跳过套房的简写。  这与[`suite([name], { skip: true }[, fn])`][套期权]相同。

## `suite.todo([name][, options][, fn])`

将套房标记为 `TODO` 的简写。这与[`suite([name], { todo: true }[, fn])`][套期权]相同。

## `suite.only([name][, options][, fn])`

将套房标记为 `only` 的简写。这与[`suite([name], { only: true }[, fn])`][套期权]相同。

## `test([name][, options][, fn])`

* `name` {string} 测试名称，在报告测试结果时显示。 ** 过失：** `fn` 的 `name` 属性，或者 `fn` 没有名称的 `'<anonymous>'`。
* 测试的 `options` {Object} 配置选项。支持以下属性：
* `concurrency` {number|boolean} 如果提供数字，那么许多测试会同步运行(它们仍然由单线程事件循环管理)。如果 `true`，所有预定的同步测试都在线程内同时运行。如果 `false`，每次只能进行一次测试。如果未指定，子测试从父中继承此值。** 默认：** `false`。
* `expectFailure` {boolean|string|RegExp|Function|Object|Error} 如果真值，测试预期会失败。如果提供了非空字符串，则字符串在测试结果中显示，作为预期测试失败的原因。如果直接提供 {RegExp|Function|Object|Error}(不包在 `{ match: … }` 中)，则只有在抛出的错误匹配时，在 [`assert.throws`][] 行为之后，测试才会通过。要提供理由和验证，请通过一个带有 `label`(字符串)和 `match`(RegExp，函数，Object，或 Error)的对象。** 默认：** `false`。
* `only` {boolean} 如果真值，和测试上下文配置为运行 `only` 测试，那么这个测试将会运行。  否则，测试会跳过。** 默认：** `false`。
* `signal` {AbortSignal} 允许中止在建测试。
* `skip` {boolean|string} 如果真值，则测试被跳过。  如果提供了字符串，则在测试结果中显示字符串作为跳过测试的原因。 ** 过失：** `false`。
* `tags` {string\[]} An 数组与测试相关的字符串标签。 与 [`--experimental-test-tag-filter`][] 一起用于过滤测试运行的系统。标记从套房继承到联合类型的巢穴测试。  见 [Test tags][]。** 过失：** `[]`。
* `todo` {boolean|string} 如果真值，则测试标记为 `TODO`.  如果提供了字符串，则在测试结果中显示字符串作为测试 `TODO` 的原因。 ** 过失：** `false`。
* `timeout` {number} 数毫秒的测试会在之后失败。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。
* `plan` {number} 测试中预期运行的断言和子测试次数。  如果测试中运行的断言的编号与计划中规定的数字不符，测试将失败。 ** Default：** `undefined`。
* `fn` {Function|AsyncFunction} 测试中的函数。  如果提供，则将优先于 `fn` 参数。
* `name` {string} 测试名称。  如果提供，则将优先于 `name` 参数。
* `fn` {Function|AsyncFunction} 测试中的函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果测试使用回调函数，则回调函数函数被传入第二实参。 ** 默认：** A no-op 函数。
* 返回：{Promise} 在测试完成后与 `undefined` 一起完成，或者在测试在一个套间内运行时立即完成。

`test()` 函数是从 `test` 模块导入的值。  每引用此函数，就会向 {TestsStream} 报告测试结果。

`TestContext` 对象传递到 `fn` 实参可以用来执行与当前测试相关的动作。 例子包括跳过测试，添加额外的诊断信息，或者创建子测试。

`test()` 返回一个一旦测试完成就完成的 `Promise`。如果 `test()` 在一个套件内被调用，它立即完成。返回值通常可以丢弃用于顶级测试。然而，子测试的返回值应当用于防止母测试先完成并取消子测试，如下例所示。

```js
test('top level test', async (t) => {
  // The setTimeout() in the following subtest would cause it to outlive its
  // parent test if 'await' is removed on the next line. Once the parent test
  // completes, it will cancel any outstanding subtests.
  await t.test('longer running subtest', async (t) => {
    return new Promise((resolve, reject) => {
      setTimeout(resolve, 1000);
    });
  });
});
```

> 代码注释译文　下述子测试中的 setTimeout()将使其活度超过 ｜ 父测试是否删除下一行的“ 等待 ”。一次母测试 ｜ 完成后，它会取消任何未完成的子测试。

`timeout` 选项如果完成的时间超过 `timeout` 毫秒，可以用来测试失败。  然而，它并不是取消测试的可靠机制，因为运行中的测试可能会阻断应用线程，从而阻止预定的取消。

## `test.skip([name][, options][, fn])`

跳过测试的简写，与 [`test([name], { skip: true }[, fn])`][ It 选项] 相同。

## `test.todo([name][, options][, fn])`

将测试标记为 `TODO` 的简写，与 [ `test([name], { todo: true }[, fn])`][ It 选项] 相同。

## `test.only([name][, options][, fn])`

将测试标记为 `only` 的简写，与 [ `test([name], { only: true }[, fn])`][ It 选项] 相同。

## `describe([name][, options][, fn])`

换成 [`suite()`][]

`describe()` 函数型机车是从 `node:test` 模块型机车进口的。

## `describe.skip([name][, options][, fn])`

跳过套房的简写。  这与[`describe([name], { skip: true }[, fn])`][描述选项]相同。

## `describe.todo([name][, options][, fn])`

将套房标记为 `TODO` 的简写。这与[`describe([name], { todo: true }[, fn])`][描述选项]相同。

## `describe.only([name][, options][, fn])`

将套房标记为 `only` 的简写。这与[`describe([name], { only: true }[, fn])`][描述选项]相同。

## `it([name][, options][, fn])`

换成 [`test()`][]

`it()` 函数型机车是从 `node:test` 模块型机车进口的。

## `it.skip([name][, options][, fn])`

跳过测试的简写，与 [`it([name], { skip: true }[, fn])`][ It 选项] 相同。

## `it.todo([name][, options][, fn])`

将测试标记为 `TODO` 的简写，与 [ `it([name], { todo: true }[, fn])`][ It 选项] 相同。

## `it.only([name][, options][, fn])`

将测试标记为 `only` 的简写，与 [ `it([name], { only: true }[, fn])`][ It 选项] 相同。

## `before([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

这个函数创建了在套房执行前运行的钩子。

```js
describe('tests', async () => {
  before(() => console.log('about to run some test'));
  it('is a subtest', () => {
    // Some relevant assertions here
  });
});
```

> 代码注释译文　与此相关的断言

## `after([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

这个函数会创建一个在执行套房后运行的钩子。

```js
describe('tests', async () => {
  after(() => console.log('finished running tests'));
  it('is a subtest', () => {
    // Some relevant assertion here
  });
});
```

> 代码注释译文　与此相关的断言

** 注：** `after` 钩子被保证运行，即使套房内的测试失败。

## `beforeEach([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

这个函数在目前的套房中，创建了在每次测试之前运行的钩子。

```js
describe('tests', async () => {
  beforeEach(() => console.log('about to run a test'));
  it('is a subtest', () => {
    // Some relevant assertion here
  });
});
```

> 代码注释译文　与此相关的断言

## `afterEach([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

这个函数在目前的套房中创建了一个在每次测试后运行的钩子。  `afterEach()` 钩子即使测试失败也会运行。

```js
describe('tests', async () => {
  afterEach(() => console.log('finished running a test'));
  it('is a subtest', () => {
    // Some relevant assertion here
  });
});
```

> 代码注释译文　与此相关的断言

## `assert`

在当前过程中，一个方法用于配置 `TestContext` 对象上可用的断言对象。`node:assert` 的方法和 shapting 测试函数默认可用。

通过将共同配置代码放置在模块预装的 `--require` 或 `--import` 中，可以对所有文件应用相同的配置。

### `assert.register(name, fn)`

定义新的断言函数，并加上提供的名称和函数。如果断言已经存在同名，则被覆盖。

## `snapshot`

一个方法用于在当前进程中配置默认快照设置的对象。通过将共同配置代码放置在模块预装的 `--require` 或 `--import` 中，可以对所有文件应用相同的配置。

### `snapshot.setDefaultSnapshotSerializers(serializers)`

* `serializers` {Array} An 数组的同步函数作为用于快照测试的默认序列器。

这个函数用于自定义测试运行器所使用的默认序列化机制。默认情况下，测试运行器通过调用 `JSON.stringify(value, null, 2)` 在所提供的值上实现序列化。`JSON.stringify()` 在循环结构和辅助数据方面确实有局限性类型。如果需要更强的串行机制，则应使用这个函数。

### `snapshot.setResolveSnapshotPath(fn)`

* `fn` {Function} A 函数用来计算快照文件的位置。  函数作为它唯一的实参接收测试文件的路径。  如果测试与文件无关(例如 REPL)，输入是未定义的。  `fn()` 必须返回指定快照文件位置的字符串。

这个函数用于自定义用于快照测试的快照文件的位置。默认情况下，快照文件名与 `.snapshot` 文件扩展名的入口文件名相同。

## 类：`MockFunctionContext`

`MockFunctionContext` 类用于检查或操纵通过 [`MockTracker`][] APIs 创建的模拟器的行为。

### `ctx.calls`

* 类型：{Array}

一个返回用于跟踪调用模拟器的内部数组的复制件的获取器。  数组中的每个条目都是一个具有以下属性的天体。

* `arguments` {Array} An 数组的实参传入模拟函数。
* `error` {any} 如果被模拟的函数抛出，则这个属性包含抛出值。 ** Default：** `undefined`。
* `result` {any} 被嘲笑的函数返回的值。
* `stack` {Error} An `Error` 对象的堆栈可以用来确定被嘲笑的函数引用的呼叫站点。
* `target` {Function|undefined} 如果被模拟的函数是构造函数，这个字段包含正在构造的类。  否则，这将是 `undefined`。
* `this` {any} 被嘲笑的函数的 `this` 值。

### `ctx.callCount()`

* 返回：{integer} 此模拟被引用的次数。

此函数返回此模拟被引用的次数。这个函数比检查 `ctx.calls.length` 更有效，因为 `ctx.calls` 是一个生成内部呼叫跟踪数组的复制件的获取器。

### `ctx.mockImplementation(implementation)`

* `implementation` {Function|AsyncFunction} 将用作模拟器新执行的函数。

这个函数用于改变一个已有的模拟的行为。

以下示例使用 `t.mock.fn()` 创建了模拟函数，称为模拟函数，然后将模拟执行更改为不同的函数。

```js
test('changes a mock behavior', (t) => {
  let cnt = 0;

  function addOne() {
    cnt++;
    return cnt;
  }

  function addTwo() {
    cnt += 2;
    return cnt;
  }

  const fn = t.mock.fn(addOne);

  assert.strictEqual(fn(), 1);
  fn.mock.mockImplementation(addTwo);
  assert.strictEqual(fn(), 3);
  assert.strictEqual(fn(), 5);
});
```

### `ctx.mockImplementationOnce(implementation[, onCall])`

* `implementation` {Function|AsyncFunction} 用于 `onCall` 指定的引用号的模拟执行的函数。
* `onCall` {integer} 将使用 `implementation` 的引用号。如果已经发生指定的援引，则将出现例外。** 过失：** 下次援引的编号。

这个函数用于改变一个现有模拟器的行为，用于单一引用。  一旦引用 `onCall`，如果 `mockImplementationOnce()` 不调用，模拟会恢复到它使用的任何行为。

以下例子使用 `t.mock.fn()` 创建模拟函数，称模拟函数，将模拟执行更改为不同的函数，用于下一次引用，然后恢复其先前的行为。

```js
test('changes a mock behavior once', (t) => {
  let cnt = 0;

  function addOne() {
    cnt++;
    return cnt;
  }

  function addTwo() {
    cnt += 2;
    return cnt;
  }

  const fn = t.mock.fn(addOne);

  assert.strictEqual(fn(), 1);
  fn.mock.mockImplementationOnce(addTwo);
  assert.strictEqual(fn(), 3);
  assert.strictEqual(fn(), 4);
});
```

### `ctx.resetCalls()`

重新调用模拟函数的调用历史。

### `ctx.restore()`

将模拟函数的实现重新调整到其原始行为。 使用这个函数之后，模拟器仍然可以使用。

## 类：`MockModuleContext`

> 稳定：1.0 - 早期发展

`MockModuleContext` 类被用于操纵模块模拟通过 [`MockTracker`][] APIs 创建的行为。

### `ctx.restore()`

重新调整模拟模块的应用。

## 类：`MockPropertyContext`

`MockPropertyContext` 类用于检查或操纵通过 [`MockTracker`][] APIs 创建的属性模拟器的行为。

### `ctx.accesses`

* 类型：{Array}

一个获取器返回用于跟踪被嘲笑的属性访问(get/set)的内部数组的复制件。  数组中的每个条目都是一个具有下列属性的天体：

* `type` {string} 要么 `'get'` 要么 `'set'` 表示访问的类型。
* `value` {any} 读取的值(对于 `'get'`)或写作的值(对于 `'set'`)。
* `stack` {Error} An `Error` 对象的堆栈可以用来确定被嘲笑的函数引用的呼叫站点。

### `ctx.accessCount()`

* 返回：{integer} 访问属性的次数(读或写)。

此函数返回属性访问次数。这个函数比检查 `ctx.accesses.length` 更有效，因为 `ctx.accesses` 是一个生成内部访问跟踪数组的复制件的获取器。

### `ctx.mockImplementation(value)`

* `value` {any} 将设定为被模拟的属性值的新值。

此函数用于更改被模拟的属性获取器返回的值。

### `ctx.mockImplementationOnce(value[, onAccess])`

* `value` {any} 用于 `onAccess` 指定的引用号的模拟执行值。
* `onAccess` {integer} 将使用 `value` 的引用号。如果已经发生指定的援引，则将出现例外。** 过失：** 下次援引的编号。

这个函数用于改变一个现有模拟器的行为，用于单一引用。  一旦引用 `onAccess`，如果 `mockImplementationOnce()` 不调用，模拟会恢复到它使用的任何行为。

以下示例使用 `t.mock.property()` 创建了模拟函数，称模拟属性，将模拟执行更改为不同的值，用于下一次引用，然后恢复其先前的行为。

```js
test('changes a mock behavior once', (t) => {
  const obj = { foo: 1 };

  const prop = t.mock.property(obj, 'foo', 5);

  assert.strictEqual(obj.foo, 5);
  prop.mock.mockImplementationOnce(25);
  assert.strictEqual(obj.foo, 25);
  assert.strictEqual(obj.foo, 5);
});
```

#### 洞穴( Caveat)：洞穴( Caveat)：洞穴( Caveat)：洞穴( Caveat)：

为了与其它的模拟 API 保持一致，这个函数将属性获得和设定都作为访问权限。如果一个属性集发生在同一访问索引中，则"一次"值会被设定的操作消耗，被嘲笑的属性值将被修改为"一次"值。如果打算只用于操作的"一次"值，这可能导致出乎意料的行为。

### `ctx.resetAccesses()`

重播被嘲笑的属性的存取历史。

### `ctx.restore()`

将模拟属性的实现重新调整到其原始行为。 使用这个函数之后，模拟器仍然可以使用。

## 类：`MockTracker`

`MockTracker` 类用于管理模拟功能。  测试运行器模块提供了顶级的 `mock` 导出，是 `MockTracker` 实例。  每个测试也通过测试背景的 `mock` 属性提供自己的 `MockTracker` 实例。

### `mock.fn([original[, implementation]][, options])`

* `original` {Function|AsyncFunction} 创建模拟的可选函数。** 默认：** 无 op 函数。
* `implementation` {Function|AsyncFunction} 用作 `original` 的模拟执行的可选函数。这对创建显示一个行为为指定次数的呼叫的模拟器有用，然后恢复 `original` 的行为。 **default：** `original` 指定的函数。
* `options` {Object} 模拟函数的可选配置选项。支持以下属性：
* `times` {integer} 模拟器将使用 `implementation` 行为的次数。一旦模拟函数被称作 `times` 次，它就会自动恢复 `original` 的行为。  此值必须是大于零的整数。** 默认值：** `Infinity`。
* 返回：{Proxy} 被模拟的函数。被嘲笑的函数包含一种特殊的 `mock` 属性，是 [`MockFunctionContext`][] 的一个例子，可用于检查和改变被嘲笑的函数的行为。

此函数用于创建模拟函数。

以下例子生成一个模拟函数，每次引用时将一个计数器递增一个。  `times` 选项用于修改模拟行为，这样前两句引用在计数器中添加两个而不是一个。

```js
test('mocks a counting function', (t) => {
  let cnt = 0;

  function addOne() {
    cnt++;
    return cnt;
  }

  function addTwo() {
    cnt += 2;
    return cnt;
  }

  const fn = t.mock.fn(addOne, addTwo, { times: 2 });

  assert.strictEqual(fn(), 2);
  assert.strictEqual(fn(), 4);
  assert.strictEqual(fn(), 5);
  assert.strictEqual(fn(), 6);
});
```

### `mock.getter(object, methodName[, implementation][, options])`

这个函数是 [`MockTracker.method`][] 的语法糖，`options.getter` 设置为 `true`。

### `mock.method(object, methodName[, implementation][, options])`

* `object` {Object} 被嘲笑的方法对象。
* `methodName` {string|symbol} 模拟 `object` 上方法的标识符。  如果 `object[methodName]` 不是函数，则会丢出一个错误。
* `implementation` {Function|AsyncFunction} 用作 `object[methodName]` 模拟执行的可选函数。** 默认：** `object[methodName]` 指定的原方法。
* `options` {Object} 模拟方法的可选配置选项。支持以下属性：
* `getter` {boolean} 如果 `true`，`object[methodName]` 被作为获得器处理。  `setter` 选项无法使用此选项。** 默认：** 错误。
* `setter` {boolean} 如果 `true`，`object[methodName]` 作为设置器处理。  `getter` 选项无法使用此选项。** 默认：** 错误。
* `times` {integer} 模拟器将使用 `implementation` 行为的次数。一旦被嘲笑的方法被称作 `times` 次，它就会自动恢复原行为。  此值必须是大于零的整数。** 默认值：** `Infinity`。
* 返回：{Proxy} 被模拟的方法。被嘲笑的方法包含一种特殊的 `mock` 属性，是 [`MockFunctionContext`][] 的一个例子，可用于检查和改变被嘲笑的方法的行为。

此函数用于创建对现有对象方法的模拟。以下示例说明一个模拟是如何在方法中存在的对象上创建的。

```js
test('spies on an object method', (t) => {
  const number = {
    value: 5,
    subtract(a) {
      return this.value - a;
    },
  };

  t.mock.method(number, 'subtract');
  assert.strictEqual(number.subtract.mock.callCount(), 0);
  assert.strictEqual(number.subtract(3), 2);
  assert.strictEqual(number.subtract.mock.callCount(), 1);

  const call = number.subtract.mock.calls[0];

  assert.deepStrictEqual(call.arguments, [3]);
  assert.strictEqual(call.result, 2);
  assert.strictEqual(call.error, undefined);
  assert.strictEqual(call.target, undefined);
  assert.strictEqual(call.this, number);
});
```

### `mock.module(specifier[, options])`

> 稳定：1.0 - 早期发展

* `specifier` {string|URL} A 字符串识别模块进行模拟。
* `options` {Object} 模拟模块的可选配置选项。支持以下属性：
* `cache` {boolean} 如果 `false`，每一次呼叫 `require()` 或 `import()` 生成一个新的模拟模块。  如果 `true`，后续的调用会返回相同的模块模拟，模拟模块会被插入 CommonJS 缓存中。 ** Default：** false。
* `exports` {Object} 可选游戏被嘲导出。  `default` 属性如果提供，则作为被模拟的模块默认导出使用。 其它所有可假设的属性均作为导出使用。** 此选项不能与 `defaultExport` 或 `namedExports` 一起使用。**
* 如果该模拟器是 CommonJS 或内置的模块，则 `exports.default` 作为 `module.exports` 的值。
* 如果 `exports.default` 没有为 CommonJS 或内建模拟提供，则 `module.exports` 默认为空对象。
* 如果给命名的导出提供了非对象默认导出，则在用作 CommonJS 或内建模块时，模拟器会丢弃一个例外。
* `defaultExport` {any} 用作被嘲笑的模块默认导出的可选值。如果不提供这一值，ESM 模拟不包括默认导出。如果模拟器是 CommonJS 或内置模块，则此设置作为 `module.exports` 的值。如果未提供此值，CJS 和内建中模拟使用一个空对象作为 `module.exports` 的值。** 此选项不能与 `options.exports` 一起使用。** 此选项已贬值，将在以后版本中删除。首选 `options.exports.default`。
* `namedExports` {Object} 一个可选对象，其键和值用于创建模拟模块中命名的导出。如果模拟器是 CommonJS 或内置的模块，这些值会被复制到 `module.exports` 上。因此，如果一个同时被命名为导出和非对象默认导出的模拟被创建，则该模拟在用作 CJS 或内置模块时会丢弃一个例外。 ** 此选项不能与 `options.exports` 一起使用。 ** 此选项已贬值，将在以后版本中删除。首选 `options.exports`。
* 返回：{MockModuleContext} 一个可以用来操纵模拟器的对象。

此函数用于嘲讽 ECMAScript 模块的导出，CommonJS 模块，JSON 模块，以及 Node.js 内置的模块。 任何在嘲笑前提及原模块的内容都不受影响。  为了启用模块的嘲讽，Node.js 必须从 [`--experimental-test-module-mocks`][] 命令行旗开始。

** 注**：[module customization hooks][] 通过向 `mock.module` 提供的 `specifier` 的同步**API 效果分辨率登记。  通过**a 同步**API 注册的自定义钩子目前被忽略(因为测试运行器的加载器是同步的，节点不支持多链/跨链加载)。

以下例子说明模块的模拟是如何创建的。

```js
test('mocks a builtin module in both module systems', async (t) => {
  // Create a mock of 'node:readline' with a named export named 'foo', which
  // does not exist in the original 'node:readline' module.
  const mock = t.mock.module('node:readline', {
    exports: { foo: () => 42 },
  });

  let esmImpl = await import('node:readline');
  let cjsImpl = require('node:readline');

  // cursorTo() is an export of the original 'node:readline' module.
  assert.strictEqual(esmImpl.cursorTo, undefined);
  assert.strictEqual(cjsImpl.cursorTo, undefined);
  assert.strictEqual(esmImpl.foo(), 42);
  assert.strictEqual(cjsImpl.foo(), 42);

  mock.restore();

  // The mock is restored, so the original builtin module is returned.
  esmImpl = await import('node:readline');
  cjsImpl = require('node:readline');

  assert.strictEqual(typeof esmImpl.cursorTo, 'function');
  assert.strictEqual(typeof cjsImpl.cursorTo, 'function');
  assert.strictEqual(esmImpl.foo, undefined);
  assert.strictEqual(cjsImpl.foo, undefined);
});
```

> 代码注释译文　创建“ 节点：读行” 的模拟，并使用一个名为“ foo” 的导出名称，即 ｜ 不存在于原“ 节点：readline” 模块。 ｜ cursorTo()是原"节点：读线"模块的导出。 ｜ 模拟器被恢复，所以原建置的模块被还原。

### `mock.property(object, propertyName[, value])`

* `object` {Object} 值被嘲笑的对象。
* `propertyName` {string|symbol} 模拟 `object` 上属性的标识符。
* `value` {any} 用作 `object[propertyName]` 的模拟值的可选值。** 默认值：** 原值属性。
* 返回：{Proxy} 被模拟对象的代理。被嘲笑的对象包含一个特殊的 `mock` 属性，是 [`MockPropertyContext`][] 的一个例子，可用于检查和改变被嘲笑的属性的行为。

为对象上的属性值创建模拟。这使得你可以跟踪并控制对特定属性的访问，包括读取(getter)或写出(setter)的次数，并在嘲笑后恢复原始值。

```js
test('mocks a property value', (t) => {
  const obj = { foo: 42 };
  const prop = t.mock.property(obj, 'foo', 100);

  assert.strictEqual(obj.foo, 100);
  assert.strictEqual(prop.mock.accessCount(), 1);
  assert.strictEqual(prop.mock.accesses[0].type, 'get');
  assert.strictEqual(prop.mock.accesses[0].value, 100);

  obj.foo = 200;
  assert.strictEqual(prop.mock.accessCount(), 2);
  assert.strictEqual(prop.mock.accesses[1].type, 'set');
  assert.strictEqual(prop.mock.accesses[1].value, 200);

  prop.mock.restore();
  assert.strictEqual(obj.foo, 42);
});
```

### `mock.reset()`

这个函数恢复了之前由这个 `MockTracker` 创建的所有模拟器的默认行为，并且将模拟器与 `MockTracker` 实例脱钩。  一旦脱离关联，模拟器仍然可以使用，但 `MockTracker` 实例已经不能用于重置其行为或以其他方式与它们互动。

每次测试完成后，这个函数被调用到测试上下文的 `MockTracker` 上。  如果全球 `MockTracker` 被广泛使用，则建议手动调用此函数。

### `mock.restoreAll()`

此函数恢复了以前由此 `MockTracker` 创建的所有模拟器的默认行为。与 `mock.reset()` 不同，`mock.restoreAll()` 并不将模拟与 `MockTracker` 实例脱钩。

### `mock.setter(object, methodName[, implementation][, options])`

这个函数是 [`MockTracker.method`][] 的语法糖，`options.setter` 设置为 `true`。

## 类：`MockTimers`

模拟计时器是软件测试中常用的一种技术，用于模拟和控制 `setInterval` 和 `setTimeout` 等计时器的行为，而实际上不需要等待指定的时段。

MocTimers 也能够嘲笑 `Date` 对象。

[`MockTracker`][] 提供了顶级的 `timers` 导出，是 `MockTimers` 实例。

### `timers.enable([enableOptions])`

启用用于指定定时器的计时器。

* `enableOptions` {Object} 启用计时器的可选配置选项。支持以下属性：
* `apis` {Array} 包含要模拟的计时器的可选数组。  目前支持的计时器值为 `'setInterval'`，`'setTimeout'`，`'setImmediate'`，和 `'Date'`. ** 默认值：** `['setInterval', 'setTimeout', 'setImmediate', 'Date']`.  如果不提供数组，则所有时间相关的 APIs(`'setInterval'`，`'clearInterval'`，`'setTimeout'`，`'clearTimeout'`，`'setImmediate'`，`'clearImmediate'`，和 `'Date'`)将默认被嘲笑。
* `now` {number | Date} 代表初始时间(以毫秒计)的可选数字或日期对象，用作 `Date.now()` 的值。 ** 默认：** `0`。

** 注：** 当你允许对特定计时器进行嘲笑时，其相关的清晰函数也会被含蓄地嘲笑。

**注：** 模拟 `Date` 会影响被嘲笑的计时器的行为，因为它们使用相同的内部时钟。

未设定初始时间的示例使用：

```mjs
import { mock } from 'node:test';
mock.timers.enable({ apis: ['setInterval'] });
```

```cjs
const { mock } = require('node:test');
mock.timers.enable({ apis: ['setInterval'] });
```

上述例子可以为 `setInterval` 计时器进行嘲笑，并隐含地嘲笑 `clearInterval` 函数。  只有 [节点：计时器](https://nodejs.org/docs/latest-v24.x/api/timers.html)，[node:timers/promises](https://nodejs.org/docs/latest-v24.x/api/timers.html#timers-promises-api)，`globalThis` 的 `setInterval` 和 `clearInterval` 函数会被嘲笑。

初始时间设定的示例使用

```mjs
import { mock } from 'node:test';
mock.timers.enable({ apis: ['Date'], now: 1000 });
```

```cjs
const { mock } = require('node:test');
mock.timers.enable({ apis: ['Date'], now: 1000 });
```

初始日期对象作为时间设定的示例使用

```mjs
import { mock } from 'node:test';
mock.timers.enable({ apis: ['Date'], now: new Date() });
```

```cjs
const { mock } = require('node:test');
mock.timers.enable({ apis: ['Date'], now: new Date() });
```

或者，如果你拨打 `mock.timers.enable()`，则不使用任何参数：

所有计时器(`'setInterval'`，`'clearInterval'`，`'setTimeout'`，`'clearTimeout'`，`'setImmediate'`，`'clearImmediate'`)将进行嘲笑。  `setInterval`，`clearInterval`，`setTimeout`，`clearTimeout`，`setImmediate`，`clearImmediate` 函数从 `node:timers`，`node:timers/promises`，`globalThis` 开始将进行嘲笑。 以及全球 `Date` 天体。

### `timers.reset()`

这个函数恢复了之前由这个 `MockTimers` 实例创建的所有模拟的默认行为，并且将模拟与 `MockTracker` 实例脱钩。

** 注：**每次测试完成后，这函数被调用到测试上下文的 `MockTracker` 上。

```mjs
import { mock } from 'node:test';
mock.timers.reset();
```

```cjs
const { mock } = require('node:test');
mock.timers.reset();
```

### `timers[Symbol.dispose]()`

呼叫 `timers.reset()`，请回答

### `timers.tick([milliseconds])`

时间提前了，所有被嘲笑的计时器。

* `milliseconds` {number} 推进定时器的时间数，以毫秒计。** Default：** `1`。

** 注：** 这与 Node.js 中的 `setTimeout` 的表现方式不同，只接受正数。Node.js 中，负数的 `setTimeout` 只因网络兼容性原因而支持。

以下例子模拟了 `setTimeout` 函数，并使用 `.tick` 的推进时间触发所有待决定时器。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  context.mock.timers.enable({ apis: ['setTimeout'] });

  setTimeout(fn, 9999);

  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  context.mock.timers.tick(9999);

  assert.strictEqual(fn.mock.callCount(), 1);
});
```

> 代码注释译文　提前

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();
  context.mock.timers.enable({ apis: ['setTimeout'] });

  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);

  // Advance in time
  context.mock.timers.tick(9999);

  assert.strictEqual(fn.mock.callCount(), 1);
});
```

> 代码注释译文　提前

或者，`.tick` 函数可以被多次调用

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();
  context.mock.timers.enable({ apis: ['setTimeout'] });
  const nineSecs = 9000;
  setTimeout(fn, nineSecs);

  const threeSeconds = 3000;
  context.mock.timers.tick(threeSeconds);
  context.mock.timers.tick(threeSeconds);
  context.mock.timers.tick(threeSeconds);

  assert.strictEqual(fn.mock.callCount(), 1);
});
```

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();
  context.mock.timers.enable({ apis: ['setTimeout'] });
  const nineSecs = 9000;
  setTimeout(fn, nineSecs);

  const threeSeconds = 3000;
  context.mock.timers.tick(threeSeconds);
  context.mock.timers.tick(threeSeconds);
  context.mock.timers.tick(threeSeconds);

  assert.strictEqual(fn.mock.callCount(), 1);
});
```

使用 `.tick` 推进时间也会推进任何在模拟器启用后创建的 `Date` 对象的时间(如果 `Date` 也被设定为被嘲笑)。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  setTimeout(fn, 9999);

  assert.strictEqual(fn.mock.callCount(), 0);
  assert.strictEqual(Date.now(), 0);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　提前

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });

  setTimeout(fn, 9999);
  assert.strictEqual(fn.mock.callCount(), 0);
  assert.strictEqual(Date.now(), 0);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(fn.mock.callCount(), 1);
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　提前

#### 使用清晰的函数

如前所述，所有来自定时器的清晰函数(`clearTimeout`，`clearInterval`，和 `clearImmediate`)都含蓄地被嘲笑。 使用 `setTimeout` 来查看这个示例：

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  const id = setTimeout(fn, 9999);

  // Implicitly mocked as well
  clearTimeout(id);
  context.mock.timers.tick(9999);

  // As that setTimeout was cleared the mock function will never be called
  assert.strictEqual(fn.mock.callCount(), 0);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 也暗中嘲笑着 ｜ setTimeout 被清除了模拟函数就永远也叫不上

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', (context) => {
  const fn = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  const id = setTimeout(fn, 9999);

  // Implicitly mocked as well
  clearTimeout(id);
  context.mock.timers.tick(9999);

  // As that setTimeout was cleared the mock function will never be called
  assert.strictEqual(fn.mock.callCount(), 0);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 也暗中嘲笑着 ｜ setTimeout 被清除了模拟函数就永远也叫不上

#### 与 Node.js 计时器模块工作

一旦启用了模拟定时器，[节点：计时器](https://nodejs.org/docs/latest-v24.x/api/timers.html)，[node:timers/promises](https://nodejs.org/docs/latest-v24.x/api/timers.html#timers-promises-api) 模块，以及来自 Node.js 全球背景的定时器，则启用：

** 注：** 解构函数类 `import { setTimeout } from 'node:timers'` 目前不支持此 API。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';
import nodeTimers from 'node:timers';
import nodeTimersPromises from 'node:timers/promises';

test('mocks setTimeout to be executed synchronously without having to actually wait for it', async (context) => {
  const globalTimeoutObjectSpy = context.mock.fn();
  const nodeTimerSpy = context.mock.fn();
  const nodeTimerPromiseSpy = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(globalTimeoutObjectSpy, 9999);
  nodeTimers.setTimeout(nodeTimerSpy, 9999);

  const promise = nodeTimersPromises.setTimeout(9999).then(nodeTimerPromiseSpy);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(globalTimeoutObjectSpy.mock.callCount(), 1);
  assert.strictEqual(nodeTimerSpy.mock.callCount(), 1);
  await promise;
  assert.strictEqual(nodeTimerPromiseSpy.mock.callCount(), 1);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前

```cjs
const assert = require('node:assert');
const { test } = require('node:test');
const nodeTimers = require('node:timers');
const nodeTimersPromises = require('node:timers/promises');

test('mocks setTimeout to be executed synchronously without having to actually wait for it', async (context) => {
  const globalTimeoutObjectSpy = context.mock.fn();
  const nodeTimerSpy = context.mock.fn();
  const nodeTimerPromiseSpy = context.mock.fn();

  // Optionally choose what to mock
  context.mock.timers.enable({ apis: ['setTimeout'] });
  setTimeout(globalTimeoutObjectSpy, 9999);
  nodeTimers.setTimeout(nodeTimerSpy, 9999);

  const promise = nodeTimersPromises.setTimeout(9999).then(nodeTimerPromiseSpy);

  // Advance in time
  context.mock.timers.tick(9999);
  assert.strictEqual(globalTimeoutObjectSpy.mock.callCount(), 1);
  assert.strictEqual(nodeTimerSpy.mock.callCount(), 1);
  await promise;
  assert.strictEqual(nodeTimerPromiseSpy.mock.callCount(), 1);
});
```

> 代码注释译文　选择嘲笑什么 ｜ 提前

Node.js 中，[node:timers/promises](https://nodejs.org/docs/latest-v24.x/api/timers.html#timers-promises-api) 的 `setInterval` 是 `AsyncGenerator`，也得到这个 API 的支持：

```mjs
import assert from 'node:assert';
import { test } from 'node:test';
import nodeTimersPromises from 'node:timers/promises';
test('should tick five times testing a real use case', async (context) => {
  context.mock.timers.enable({ apis: ['setInterval'] });

  const expectedIterations = 3;
  const interval = 1000;
  const startedAt = Date.now();
  async function run() {
    const times = [];
    for await (const time of nodeTimersPromises.setInterval(interval, startedAt)) {
      times.push(time);
      if (times.length === expectedIterations) break;
    }
    return times;
  }

  const r = run();
  context.mock.timers.tick(interval);
  context.mock.timers.tick(interval);
  context.mock.timers.tick(interval);

  const timeResults = await r;
  assert.strictEqual(timeResults.length, expectedIterations);
  for (let it = 1; it < expectedIterations; it++) {
    assert.strictEqual(timeResults[it - 1], startedAt + (interval * it));
  }
});
```

```cjs
const assert = require('node:assert');
const { test } = require('node:test');
const nodeTimersPromises = require('node:timers/promises');
test('should tick five times testing a real use case', async (context) => {
  context.mock.timers.enable({ apis: ['setInterval'] });

  const expectedIterations = 3;
  const interval = 1000;
  const startedAt = Date.now();
  async function run() {
    const times = [];
    for await (const time of nodeTimersPromises.setInterval(interval, startedAt)) {
      times.push(time);
      if (times.length === expectedIterations) break;
    }
    return times;
  }

  const r = run();
  context.mock.timers.tick(interval);
  context.mock.timers.tick(interval);
  context.mock.timers.tick(interval);

  const timeResults = await r;
  assert.strictEqual(timeResults.length, expectedIterations);
  for (let it = 1; it < expectedIterations; it++) {
    assert.strictEqual(timeResults[it - 1], startedAt + (interval * it));
  }
});
```

### `timers.runAll()`

触发所有待决的计时器如果 `Date` 对象也被嘲笑，它也会将 `Date` 对象推进到最远的计时器时间。

下面的例子立即触发所有待定的定时器，导致它们毫不延迟地执行。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('runAll functions following the given order', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const results = [];
  setTimeout(() => results.push(1), 9999);

  // Notice that if both timers have the same timeout,
  // the order of execution is guaranteed
  setTimeout(() => results.push(3), 8888);
  setTimeout(() => results.push(2), 8888);

  assert.deepStrictEqual(results, []);

  context.mock.timers.runAll();
  assert.deepStrictEqual(results, [3, 2, 1]);
  // The Date object is also advanced to the furthest timer's time
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　注意如果两个计时器都一样的超时 ｜ 执行命令得到保障 ｜ 日期对象也提前到最远的时间

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('runAll functions following the given order', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const results = [];
  setTimeout(() => results.push(1), 9999);

  // Notice that if both timers have the same timeout,
  // the order of execution is guaranteed
  setTimeout(() => results.push(3), 8888);
  setTimeout(() => results.push(2), 8888);

  assert.deepStrictEqual(results, []);

  context.mock.timers.runAll();
  assert.deepStrictEqual(results, [3, 2, 1]);
  // The Date object is also advanced to the furthest timer's time
  assert.strictEqual(Date.now(), 9999);
});
```

> 代码注释译文　注意如果两个计时器都一样的超时 ｜ 执行命令得到保障 ｜ 日期对象也提前到最远的时间

** 注：** `runAll()` 函数是专门设计在定时器嘲笑时触发定时器的。  它对模拟环境以外的实时系统时钟或实际计时器没有任何影响。

### `timers.setTime(milliseconds)`

设置当前用于任何被模拟的 `Date` 对象的参考的 Unix 时间戳。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('runAll functions following the given order', (context) => {
  const now = Date.now();
  const setTime = 1000;
  // Date.now is not mocked
  assert.deepStrictEqual(Date.now(), now);

  context.mock.timers.enable({ apis: ['Date'] });
  context.mock.timers.setTime(setTime);
  // Date.now is now 1000
  assert.strictEqual(Date.now(), setTime);
});
```

> 代码注释译文　约会，现在不是被嘲笑的 ｜ 日期，现在一千

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('setTime replaces current time', (context) => {
  const now = Date.now();
  const setTime = 1000;
  // Date.now is not mocked
  assert.deepStrictEqual(Date.now(), now);

  context.mock.timers.enable({ apis: ['Date'] });
  context.mock.timers.setTime(setTime);
  // Date.now is now 1000
  assert.strictEqual(Date.now(), setTime);
});
```

> 代码注释译文　约会，现在不是被嘲笑的 ｜ 日期，现在一千

#### 日期和计时员合作

日期和定时器对象彼此依赖。  如果使用 `setTime()` 将当前时间传递给被嘲笑的 `Date` 对象，则带有 `setTimeout` 和 `setInterval` 的设定定时器将**不**受到影响。

然而，`tick` 方法 ** 将** 推进被模拟的 `Date` 对象。

```mjs
import assert from 'node:assert';
import { test } from 'node:test';

test('runAll functions following the given order', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const results = [];
  setTimeout(() => results.push(1), 9999);

  assert.deepStrictEqual(results, []);
  context.mock.timers.setTime(12000);
  assert.deepStrictEqual(results, []);
  // The date is advanced but the timers don't tick
  assert.strictEqual(Date.now(), 12000);
});
```

> 代码注释译文　日期提前了，但计时器不计时

```cjs
const assert = require('node:assert');
const { test } = require('node:test');

test('runAll functions following the given order', (context) => {
  context.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const results = [];
  setTimeout(() => results.push(1), 9999);

  assert.deepStrictEqual(results, []);
  context.mock.timers.setTime(12000);
  assert.deepStrictEqual(results, []);
  // The date is advanced but the timers don't tick
  assert.strictEqual(Date.now(), 12000);
});
```

> 代码注释译文　日期提前了，但计时器不计时

## 类：`TestsStream`

* 扩展 {Readable}

成功呼叫 [`run()`][] 方法将返回一个新的 {TestsStream} 对象，流出一系列代表测试执行的事件。  `TestsStream` 将发出事件，按测试定义的顺序

其中一些事件保证按照与测试定义相同的顺序排放，而另一些事件则按照测试执行的顺序排放。

下表按作用域汇总了所有事件。

试验范围的活动每一次试验或每套都排放一次。大部分是成对的：一个声明命令的事件，缓冲，以便事件按照与测试定义相同的顺序释放，以及一个或一个以上相应的执行命令事件，随测试执行立即释放。

 | 命令申报(缓存) | 下令执行(立即) | 
| ------------------------------ | ----------------------------------------------------- |
 | [`'test:start'`][] | [`'test:enqueue'`][] 后为 [`'test:dequeue'`][]。 | 
 | [`'test:pass'`][] | [`'test:complete'`][] (`details.passed` 是 `true`) (中文(简体) )。 | 
 | [`'test:fail'`][] | [`'test:complete'`][] (`details.passed` 是 `false`) (中文(简体) )。 | 
 | [`'test:plan'`][] |  | 
 | [`'test:diagnostic'`][] |  | 
|                                | [`'test:log'`][]                                      |

[`'test:log'`][] 只是故意命令执行：它是 [`'test:diagnostic'`][] 缓冲报告时的活对等。

文件范围化和全局事件总是按照执行顺序立即发布。

文件范围事件每个测试文件一次发布：

 | 活动 | 页：1 | 
| -------------------- | ---------------------------------------------- |
 | [`'test:stderr'`][] | 只有在 `--test` 旗被通过时才发射。 | 
 | [`'test:stdout'`][] | 只有在 `--test` 旗被通过时才发射。 | 
 | [`'test:summary'`][] | 每一个文件，只有在使用进程隔离时才会使用。 | 

全球事件每次测试运行后都会被发布：

 | 活动 | 页：1 | 
| ---------------------------- | ------------------------------------ |
 | [`'test:summary'`][] | 最后的累积总结。 | 
 | [`'test:coverage'`][] | 只有在代码覆盖被启用时才会被启用。 | 
 | [`'test:interrupted'`][] | 只有当运行收到 `SIGINT` 时。 | 
 | [`'test:watch:drained'`][] | 仅监视模式。 | 
 | [`'test:watch:restarted'`][] | 仅监视模式。 | 

根测试还发出运行末端的 [`'test:plan'`][] 和 [`'test:diagnostic'`][] 事件来报告运行的关卡总计。

### 事件生命周期

以上表格对事件进行分组;下图将事件置于时间表上。声明命令的事件构成主脊椎，缓冲，使记者能够按源顺序看到它们，而命令的每个双胞胎则在工作实际发生时立即被放出。特别是，[`'test:start'`][] 标记当测试开始_报告_它自己和它的子测试状态时，而不是当它的身体开始执行时;这一时刻是 [`'test:dequeue'`][]。

```text
                     node:test reporter event lifecycle
   main spine = DECLARATION order (buffered; matches source order)
   right side = EXECUTION order (emitted immediately); ◄ marks each twin

  LEAF TEST
  ─────────
   ┌──────────────┐                   test:enqueue
   │ test:start   │ ◄──── twins ────  (queued for execution;
   └──────────────┘                    type: 'suite' | 'test')
        │  begins REPORTING           test:dequeue
        │  (not the start of          (about to run; emitted right
        │   the test body)             before the test body runs)
        │
        │     [ between the twins, on the execution timeline, the test
        │       body runs: context.log() emits test:log live, and
        │       test:stdout / test:stderr stream with --test ]
        │
        ▼
   ┌───────────────────────┐
   │ test:pass │ test:fail │ ◄──── twin ────  test:complete
   └───────────────────────┘   result         (details.passed says which)
        │
        ▼
   test:diagnostic    the test's own context.diagnostic() messages,
                      buffered while it runs, flushed after its result


  SUITE / PARENT TEST   (each subtest is the whole LEAF flow above)
  ───────────────────
   test:start ─► [ full flow of each subtest ... ] ─►
        test:plan (count = subtests) ─► test:pass │ test:fail ─►
        test:diagnostic


  RUN-LEVEL FINALE   (root, after all top-level tests)
  ────────────────
   test:plan         top-level count
        │
        ▼
   test:diagnostic   x N   tests, suites, pass, fail, cancelled,
        │                  skipped, todo, duration_ms (+ coverage errors)
        ▼
   test:coverage     only if coverage is enabled
        │
        ▼
   test:summary  ─►  stream ends


  INTERRUPTION   (SIGINT, e.g. Ctrl+C, while tests are still running)
  ────────────
   test:interrupted   the innermost tests still running at that moment
        │             (not emitted if none were running)
        ▼
   the run exits immediately — the buffered spine never flushes, so
   neither the finale above nor those tests' own results are emitted
```

### 事件：`'test:coverage'`

* `data` {Object}
* `summary` {Object} 包含覆盖报告的对象。
* `files` {Array} 个人文件的覆盖报告 An 数组。  每份报告都是一个对象，其方案如下：
* `path` {string} 文件的绝对路径。
* `totalLineCount` {number} 线路总数。
* `totalBranchCount` {number} 分支总数。
* `totalFunctionCount` {number} 总计函数。
* `coveredLineCount` {number} 封面线数。
* `coveredBranchCount` {number} 被覆盖的分支数量。
* `coveredFunctionCount` {number} 覆盖人数函数。
* `coveredLinePercent` {number} 覆盖的线路百分比。
* `coveredBranchPercent` {number} 涵盖的分支百分比。
* `coveredFunctionPercent` {number} 覆盖函数的百分比。
* `functions` {Array} An 数组 of 函数代表函数覆盖。
* `name` {string} 名称为函数。
* `line` {number} 定义函数的行号。
* `count` {number} 使用函数的次数。
* `branches` {Array} 代表分支覆盖的 An 数组分支。
* `line` {number} 分支定义所在的行号。
* `count` {number} 分行被取走的次数。
* `lines` {Array} An 数组代表行号的行数和被覆盖的次数。
* `line` {number} 线路编号。
* `count` {number} 该线路覆盖次数。
* `thresholds` {Object} 包含每个覆盖的覆盖范围是否类型的对象。
* `function` {number} 覆盖门槛函数覆盖范围。
* `branch` {number} 分支覆盖门槛。
* `line` {number} 线路覆盖门槛。
* `totals` {Object} 包含所有文件覆盖摘要的对象。
* `totalLineCount` {number} 线路总数。
* `totalBranchCount` {number} 分支总数。
* `totalFunctionCount` {number} 总计函数。
* `coveredLineCount` {number} 封面线数。
* `coveredBranchCount` {number} 被覆盖的分支数量。
* `coveredFunctionCount` {number} 覆盖人数函数。
* `coveredLinePercent` {number} 覆盖的线路百分比。
* `coveredBranchPercent` {number} 涵盖的分支百分比。
* `coveredFunctionPercent` {number} 覆盖函数的百分比。
* `workingDirectory` {string} 代码覆盖开始时的工作目录。 这对于显示相对路径名称很有用，以防测试更改了 Node.js 进程的工作目录。
* `nesting` {number} 试验的巢穴水平。

启用代码覆盖并完成所有测试时，立即发出通知。

### 事件：`'test:complete'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `details` {Object} 附加执行元数据。
* `passed` {boolean} 测试是否通过。
* `duration_ms` {number} 试验持续时间以毫秒计。
* `error` {Error|undefined} 如果测试没有通过，则错误会包装测试所抛出的错误。
* `cause` {Error} 测试所抛出的实际错误。
* `type` {string|undefined} 测试的类型，用来表示这是不是套房。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。
* `testNumber` {number} 测试的正数。
* `todo` {string|boolean|undefined} 如果使用 [`context.todo`][]，请到场
* `skip` {string|boolean|undefined} 如果使用 [`context.skip`][]，请到场

测试完成后，立即释放。此事件不按照测试定义的顺序释放。相应的声明命令事件是 `'test:pass'` 和 `'test:fail'`。

### 事件：`'test:dequeue'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。
* `type` {string} 测试类型。 或为 `'suite'` 或 `'test'`。

试卷解序时，即行执行前，即解封。 无法保证按照测试的相同顺序发射该事件。所命令的相应声明事件为 `'test:start'`。

### 事件：`'test:diagnostic'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `message` {string} 诊断信息。
* `nesting` {number} 试验的巢穴水平。
* `level` {string} 诊断信息的严重程度水平。 可能的数值是：
* `'info'`：信息信息报。
* `'warn'`：警告号。
* `'error'`：错误。

[`context.diagnostic`][] 呼叫时发出通知保证按照试验的相同顺序发射。

### 事件：`'test:enqueue'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。
* `type` {string} 测试类型。 或为 `'suite'` 或 `'test'`。

被排队执行时被放出

### 事件：`'test:fail'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `details` {Object} 附加执行元数据。
* `duration_ms` {number} 试验持续时间以毫秒计。
* `error` {Error} 包错测试所抛出的错误。
* `cause` {Error} 测试所抛出的实际错误。
* `type` {string|undefined} 测试的类型，用来表示这是不是套房。
* `attempt` {number|undefined} 试运行的尝试号，仅在使用 [`--test-rerun-failures`][] 旗时才会出现。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。
* `testNumber` {number} 测试的正数。
* `todo` {string|boolean|undefined} 如果使用 [`context.todo`][]，请到场
* `skip` {string|boolean|undefined} 如果使用 [`context.skip`][]，请到场

测试失败时就被放出保证按照试验的相同顺序发射。相应的执行命令事件是 `'test:complete'`。

### 事件：`'test:interrupted'`

* `data` {Object}
* `tests` {Array} An 数组包含中断测试信息的对象。
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。

测试运行器被 `SIGINT` 信号中断时(例如，按 <kbd> Ctrl </kbd>+<kbd> C </kbd> )，即被放出。  该活动包含中断时正在运行的测试信息。

在使用进程隔离(默认)时，测试名称将成为文件路径，因为母运行器只知道文件级别测试。  在使用 `--test-isolation=none` 时，显示实际测试名称。

### 事件：`'test:log'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `data` {any} 结构化有效载荷传递给 [`context.log`][]，或，或，`undefined`，如果没有提供。测试运行器不解释此值。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `message` {string} 日志信息。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`。
* `testId` {number} 释放日志消息的测试实例的数值标识符。

[`context.log`][] 呼叫时发出通知与 [`'test:diagnostic'`][] 不同，此事件会立即被释放，以便执行测试，使其适合让测试输出无法缓冲的记者。

### 事件：`'test:pass'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `details` {Object} 附加执行元数据。
* `duration_ms` {number} 试验持续时间以毫秒计。
* `type` {string|undefined} 测试的类型，用来表示这是不是套房。
* `attempt` {number|undefined} 试运行的尝试号，仅在使用 [`--test-rerun-failures`][] 旗时才会出现。
* `passed_on_attempt` {number|undefined} 尝试号测试通过，仅在使用 [`--test-rerun-failures`][] 旗时才会出现。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。
* `testNumber` {number} 测试的正数。
* `todo` {string|boolean|undefined} 如果使用 [`context.todo`][]，请到场
* `skip` {string|boolean|undefined} 如果使用 [`context.skip`][]，请到场

测试通过后就放行保证按照试验的相同顺序发射。相应的执行命令事件是 `'test:complete'`。

### 事件：`'test:plan'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `nesting` {number} 试验的巢穴水平。
* `count` {number} 运行过的子测试次数。

在所有子测试完成后，立即释放。保证按照试验的相同顺序发射。

### 事件：`'test:start'`

* `data` {Object}
* `column` {number|undefined} 测试定义的列号，或者如果测试通过 REPL 运行的 `undefined`。
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。  当测试在条目文件导入的模块中定义时，可能与 `file` 不同。
* `file` {string|undefined} 测试文件的路径，`undefined` 如果测试是运行在 REPL 的。
* `line` {number|undefined} 测试定义的行号，或者如果测试是通过 REPL 运行的 `undefined`。
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `parentId` {number|undefined} 附加测试的 `testId`，或用于顶级测试的 `undefined`. 在同一巢穴层的兄弟姐妹同时出现时，让我们习惯记者跟踪其血缘关系。
* `tags` {string\[]} 测试上申报的平整小写标记及其祖先套件，按申报顺序排列。 空的，用于未标记的测试。见 [Test tags][]。
* `testId` {number} 是这个测试实例的数值标识符，在测试文件的进程中是独一无二的。 在同一测试实例中，所有事件保持一致，从而能够使自定义记者具有可靠的关联性。

当测试开始报告自己的和子测试状态时，即被允许。保证按照试验的相同顺序发射。相应的执行命令事件是 `'test:dequeue'`。

### 事件：`'test:stderr'`

* `data` {Object}
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。
* `file` {string} 测试文件的路径。
* `message` {string} 写给 `stderr` 的邮件。

当运行中的测试写到 `stderr` 时，自动发送。只有在 `--test` 旗被通过时，此事件才会被释放。无法保证按照测试的相同顺序发射该事件。

### 事件：`'test:stdout'`

* `data` {Object}
* `entryFile` {string|undefined} 作为释放此事件的儿童进程的切入点执行的测试文件路径。只有在测试与过程隔离时才出现。
* `file` {string} 测试文件的路径。
* `message` {string} 写给 `stdout` 的邮件。

当运行中的测试写到 `stdout` 时，自动发送。只有在 `--test` 旗被通过时，此事件才会被释放。无法保证按照测试的相同顺序发射该事件。

### 事件：`'test:summary'`

* `data` {Object}
* `counts` {Object} 包含各种测试结果计数的对象。
* `cancelled` {number} 取消的测试总数。
* `failed` {number} 失败测试的总数。
* `passed` {number} 通过考试的总数。
* `skipped` {number} 跳过测试的总数。
* `suites` {number} 套房运行总量。
* `tests` {number} 试运行的总数，不包括套房。
* `todo` {number} 共 TODO 测试。
* `topLevel` {number} 顶级测试和套房的总数。
* `duration_ms` {number} 测试持续时间以毫秒计。
* `file` {string|undefined} 生成摘要的测试文件的路径。如果摘要对应多个文件，则该值为 `undefined`。
* `success` {boolean} 表示测试运行是否被认为成功。  如果出现任何错误条件，例如测试失败或覆盖阈值未达到，则该值将设定为 `false`。

测试完成后立即通知此事件包含与已完成测试运行相关的度量，并且有助于确定测试运行是否通过或失败。如果使用流程级测试隔离，除了最后的累积摘要外，每个测试文件都会生成 `'test:summary'` 事件。

### 事件：`'test:watch:drained'`

当不再有测试排队执行时，立即发出通知。

### 事件：`'test:watch:restarted'`

当由于监视模式中的文件更改而重新启动一个或多个测试时，自动发送。

## `getTestContext()`

* 回返：{TestContext|SuiteContext|undefined}

返回当前执行测试或套件的 [`TestContext`][] 或 [`SuiteContext`][] 对象，或者如果在测试或套件之外调用 `undefined`.  这个函数可以用来从测试或套件函数或其中的任何自动同步操作中获取上下文信息。

```mjs
import { getTestContext } from 'node:test';

test('example test', async () => {
  const ctx = getTestContext();
  console.log(`Running test: ${ctx.name}`);
});

describe('example suite', () => {
  const ctx = getTestContext();
  console.log(`Running suite: ${ctx.name}`);
});
```

从测试中调用时，返回一个 [`TestContext`][]。从套房呼叫时，返回一个 [`SuiteContext`][]。

如果从测试或套件外调用(例如，在模块的顶级或执行完成后在 setTimeout 回调函数)，则此函数返回 `undefined`。

当从钩子内(在 beforeEach，后 afterEach)调用时，这个函数返回钩子与之相关的测试或套件的上下文。

## 测试仪器和开阔几何

测试运行器通过 Node.js [`diagnostics_channel`][] 模块发布测试执行事件，使得可以与 OpenTeleometry 等可观察工具进行集成，而不需要修改测试运行器本身。

### 追踪事件

测试运行器发布事件至 `'node.test'` 追踪频道。 订阅者可以使用 [`TracingChannel`][] API 来绑定上下文或进行自定义的仪器化。

#### 频道：`'tracing:node.test:start'`

* `data` {Object}
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `file` {string|undefined} 测试文件的路径，或 `undefined` 在 REPL 中运行时的路径。
* `type` {string} 测试的类型。 或为 `'test'` 或 `'suite'`。

测试或套房开始执行时，即被放出。 测试的跨度包括了所有之前，beforeEach，和 afterEach 的钩子，以及测试机体。

#### 频道：`'tracing:node.test:end'`

* `data` {Object}
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `file` {string|undefined} 测试文件的路径，或 `undefined` 在 REPL 中运行时的路径。
* `type` {string} 测试的类型。 或为 `'test'` 或 `'suite'`。

测试或套房完成执行时，即为发件。

#### 频道：`'tracing:node.test:error'`

* `data` {Object}
* `name` {string} 测试名称。
* `nesting` {number} 试验的巢穴水平。
* `file` {string|undefined} 测试文件的路径，或 `undefined` 在 REPL 中运行时的路径。
* `type` {string} 测试的类型。 或为 `'test'` 或 `'suite'`。
* `error` {Error} 被抛出的错误。

当测试或套房抛出错误时，即为允许。

### 与 `bindStore()` 的上下文传播

追踪通道可以通过捆绑一个 `AsyncLocalStorage` 实例来通过测试执行来传播上下文。 这使得上下文在测试函数中可以自动获得，并且可以使测试中的所有合成操作都自动获得。

```mjs
import dc from 'node:diagnostics_channel';
import { AsyncLocalStorage } from 'node:async_hooks';

const testStorage = new AsyncLocalStorage();
const testChannel = dc.tracingChannel('node.test');

// Bind context to test execution — the returned value becomes the store
testChannel.start.bindStore(testStorage, (data) => {
  return { testName: data.name, startTime: Date.now() };
});

// Optionally handle errors and cleanup
testChannel.error.subscribe((data) => {
  const store = testStorage.getStore();
  console.log(`Test "${data.name}" failed after ${Date.now() - store.startTime}ms`);
});

testChannel.end.subscribe((data) => {
  const store = testStorage.getStore();
  console.log(`Test "${data.name}" completed in ${Date.now() - store.startTime}ms`);
});
```

> 代码注释译文　绑定上下文以测试执行 —— 返回的值变为存储 ｜ 可选处理错误和清理

在使用 `bindStore()` 时，所提供的上下文会自动传播到测试函数和测试内的所有合成操作，而不需要在测试代码中添加任何仪器。

## 类：`TestContext`

`TestContext` 的示例传递给每个测试函数，以便与测试运行器相互作用。  然而，`TestContext` 构造函数并没有作为 API 的一部分暴露出来。

### `context.before([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

此函数注册了在当前测试的任何子测试之前运行的钩子。

### `context.beforeEach([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

此函数注册了在当前测试的每个子测试之前运行的钩子。

```js
test('top level test', async (t) => {
  t.beforeEach((t) => t.diagnostic(`about to run ${t.name}`));
  await t.test(
    'This is a subtest',
    (t) => {
      // Some relevant assertion here
    },
  );
});
```

> 代码注释译文　与此相关的断言

### `context.after([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

此函数注册在当前测试完成后运行的钩子。

```js
test('top level test', async (t) => {
  t.after((t) => t.diagnostic(`finished running ${t.name}`));
  // Some relevant assertion here
});
```

> 代码注释译文　与此相关的断言

### `context.afterEach([fn][, options])`

* `fn` {Function|AsyncFunction} 钩子函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果钩子使用回调函数，则回调函数函数作为第二个实参通过。 ** 过失：** 无-op 函数。
* `options` {Object} 钩的配置选项。 支持以下属性：
* `signal` {AbortSignal} 允许中止一个在建的钩子。
* `timeout` {number} 钩子在之后会失败若干毫秒。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。

此函数注册在当前测试的每个子测试之后运行的钩子。

```js
test('top level test', async (t) => {
  t.afterEach((t) => t.diagnostic(`finished running ${t.name}`));
  await t.test(
    'This is a subtest',
    (t) => {
      // Some relevant assertion here
    },
  );
});
```

> 代码注释译文　与此相关的断言

### `context.assert`

含有断言方法绑定到 `context` 的天体。  `node:assert` 模块的顶层函数在此曝光，目的是创建测试计划。

```js
test('test', (t) => {
  t.plan(1);
  t.assert.strictEqual(true, true);
});
```

#### `context.assert.callCount(fn, times[, message])`

* `fn` {Function} 模拟函数由测试运行器的嘲笑 API 所创建。
* `times` {integer} 电话的预期次数。
* `message` {string} 可选错误消息。

认为模拟函数 `fn` 被完全称为 `times` 次。

```js
test('mock was called twice', (t) => {
  const fn = t.mock.fn();
  fn();
  fn();
  t.assert.callCount(fn, 2);
});
```

#### `context.assert.called(fn[, message])`

* `fn` {Function} 模拟函数由测试运行器的嘲笑 API 所创建。
* `message` {string} 可选错误消息。

认为模拟函数 `fn` 至少被调用一次。

```js
test('mock was called', (t) => {
  const fn = t.mock.fn();
  fn();
  t.assert.called(fn);
});
```

#### `context.assert.fileSnapshot(value, path[, options])`

* `value` {any} A 的序列化值为字符串。  如果 Node.js 以 [`--test-update-snapshots`][] 旗开始，序列值会写到 `path`。否则，序列化的值会被与现有快照文件的内容进行比较。
* `path` {string} 序列化的 `value` 的写法文件。
* `options` {Object} 选择配置选项。 支持以下属性：
* `serializers` {Array} An 数组的同步函数用于将 `value` 序列化为字符串。`value` 作为唯一的实参传入第一台序列器函数。每个序列器的返回值作为输入传递到下一个序列器。一旦所有序列器运行完毕，产生的值会被强制使用字符串。 ** 默认：** 如果没有提供序列器，则使用测试运行器默认序列器。

此函数序列化 `value` 并将其写入 `path` 指定的文件。

```js
test('snapshot test with default serialization', (t) => {
  t.assert.fileSnapshot({ value1: 1, value2: 2 }, './snapshots/snapshot.json');
});
```

此函数与 `context.assert.snapshot()` 不同，其方式如下：

* shatch 文件路径由用户明确提供。
* 每个快照文件都限于一个单一的快照值。
* 测试运行器没有进行额外的逃逸。

这些差异使得快照文件能够更好地支持语法突出显示等特性。

#### `context.assert.lastCalledWith(fn[, ...args])`

* `fn` {Function} 模拟函数由测试运行器的嘲笑 API 所创建。
* `...args` {any} 预想的实参。

认为最近对模拟函数 `fn` 的呼叫，得到了实参的深刻和严格等同 `args`，使用与 [`assert.deepStrictEqual()`][] 的相同比较。

```js
test('mock was last called with arguments', (t) => {
  const fn = t.mock.fn();
  fn(1);
  fn(2);
  t.assert.lastCalledWith(fn, 2);
});
```

#### `context.assert.nthCalledWith(fn, n[, ...args])`

* `fn` {Function} 模拟函数由测试运行器的嘲笑 API 所创建。
* `n` {integer} 调用检查的 1 基索引。
* `...args` {any} 预想的实参。

认为 `n` 调用模拟函数 `fn` 的调用，深得实参，严格等于 `args`，使用与 [`assert.deepStrictEqual()`][] 的相同比较。  `n` 从 `1` 开始，所以 `t.assert.nthCalledWith(fn, 1)` 检查 `fn.mock.calls[0]`。

```js
test('mock was called with arguments on the second call', (t) => {
  const fn = t.mock.fn();
  fn(1);
  fn(2);
  t.assert.nthCalledWith(fn, 2, 2);
});
```

#### `context.assert.snapshot(value[, options])`

* `value` {any} A 的序列化值为字符串。  如果 Node.js 以 [`--test-update-snapshots`][] 旗开始，序列值会被写入快照文件。否则，序列化的值会被与现有快照文件中的相应值进行比较。
* `options` {Object} 选择配置选项。 支持以下属性：
* `serializers` {Array} An 数组的同步函数用于将 `value` 序列化为字符串。`value` 作为唯一的实参传入第一台序列器函数。每个序列器的返回值作为输入传递到下一个序列器。一旦所有序列器运行完毕，产生的值会被强制使用字符串。 ** 默认：** 如果没有提供序列器，则使用测试运行器默认序列器。

此函数执行断言进行快照测试。

```js
test('snapshot test with default serialization', (t) => {
  t.assert.snapshot({ value1: 1, value2: 2 });
});

test('snapshot test with custom serialization', (t) => {
  t.assert.snapshot({ value3: 3, value4: 4 }, {
    serializers: [(value) => JSON.stringify(value)],
  });
});
```

### `context.diagnostic(message)`

* `message` {string} 信件待报告。

这个函数用于将诊断写到输出中。 任何诊断信息都包括在测试结果的末尾。此函数不返回一个值。

```js
test('top level test', (t) => {
  t.diagnostic('A diagnostic message');
});
```

### `context.log(message[, data])`

* `message` {string} 信件待报告。
* `data` {any} 随信附上的可选结构载荷。  测试运行器号通过未触动的。  当测试与过程隔离运行时，该值必须与 [HTML structured clone algorithm][] 兼容。

此函数用于向输出写入日志消息。与 [`context.diagnostic`][] 不同，产生的 [`'test:log'`][] 事件会立即释放，以便进行测试，而不是在测试报告结果之前缓冲。  此函数不返回一个值。

```js
test('top level test', (t) => {
  t.log('fetched user', { userId: 42 });
  t.log('retrying flaky endpoint', { attempt: 3 });
});
```

### `context.filePath`

创建当前测试的测试文件的绝对路径。如果一个测试文件导入附加的模块生成测试，则导入的测试会返回根测试文件的路径。

### `context.fullName`

考名及其各祖，以 `>` 分隔。

### `context.name`

考之名曰"  "。

### `context.passed`

* 类型：在测试执行前的 {boolean} `false`，例如用 `beforeEach` 钩。

说明测试是否成功。

### `context.error`

* 类型：{Error|null}

测试/ 大小写失败的原因; 包扎和通过 `context.error.cause` 可用。

### `context.attempt`

* 类型：{number}

测试的尝试号。此值为零基，所以第一次尝试是 `0`，第二次尝试是 `1`，等等。  此属性与 `--test-rerun-failures` 选项一起有用，以确定测试正在运行的尝试。

### `context.tags`

> 稳定：1.0 - 早期发展

* 类型：{string\[]}

测试中一个冷冻的数组平装小写标记，按照声明顺序，包括继承于祖先套房的任何标记。 测试没有标记时空空。见 [Test tags][]。

### `context.workerId`

* 类型：{number|undefined}

运行当前测试文件的工人独有的标识符。此值来自 `NODE_TEST_WORKER_ID` 环境变量。在使用 `--test-isolation=process`(默认)进行测试时，每个测试文件都运行在单独的孩子流程中，并被分配到一个工人 ID 从 1 到 N，其中 N 是同时工作的工人人数。一个工人 ID 从不被同时运行的两个测试文件共享。一旦一个测试文件完成，它的工人 ID 就被下一个开始的测试文件重新使用。当与 `--test-isolation=none` 运行时，所有测试都在同一过程中运行，工人 ID 总是 1。此值在测试上下文中不运行时为 `undefined`。

此属性可用于将资源( 如数据库连接或服务器端口) 分割到并行测试文件：

```mjs
import { test } from 'node:test';
import { process } from 'node:process';

test('database operations', async (t) => {
  // Worker ID is available via context
  console.log(`Running in worker ${t.workerId}`);

  // Or via environment variable (available at import time)
  const workerId = process.env.NODE_TEST_WORKER_ID;
  // Use workerId to allocate separate resources per worker
});
```

> 代码注释译文　ID 工人通过上下文可找到 ｜ 或通过环境变量(在导入时间可用) ｜ 使用 workerId 来分配每个工人的单独资源

### `context.plan(count[,options])`

* `count` {number} 预计将运行的断言和子测试数。
* `options` {Object} 计划的其他选项。
* `wait` {boolean|number} 计划等待时间：
* 如果 `true`，计划会无限期地等待所有断言和 sub tests 运行。
* 如果 `false`，计划会在函数测试完成后立即进行检查，而不等待任何待验的断言或子测试。 任何在检查后完成的断言或子测试，将不会算入计划。
* 如果一个数字，它指定了在等待预期的断言和子测试匹配时，时间在超时前的最大等待时间，以毫秒计。如果超时，测试会失败。** 默认：** `false`。

此函数用于设定断言和子测试的数量，以在测试中运行。如果运行的断言和子测试数与预期的计数不符，测试就会失败。

> 注：为了确保断言被跟踪，`t.assert` 必须直接使用，而不是 `assert` 直接使用。

```js
test('top level test', (t) => {
  t.plan(2);
  t.assert.ok('some relevant assertion here');
  t.test('subtest', () => {});
});
```

在使用同步代码工作时，`plan` 函数可以用于确保断言的正确数字运行：

```js
test('planning with streams', (t, done) => {
  function* generate() {
    yield 'a';
    yield 'b';
    yield 'c';
  }
  const expected = ['a', 'b', 'c'];
  t.plan(expected.length);
  const stream = Readable.from(generate());
  stream.on('data', (chunk) => {
    t.assert.strictEqual(chunk, expected.shift());
  });

  stream.on('end', () => {
    done();
  });
});
```

在使用 `wait` 选项时，可以控制测试等待预期断言的长度。  例如，设定最大等待时间可确保测试等待同步断言在指定的时间范围内完成：

```js
test('plan with wait: 2000 waits for async assertions', (t) => {
  t.plan(1, { wait: 2000 }); // Waits for up to 2 seconds for the assertion to complete.

  const asyncActivity = () => {
    setTimeout(() => {
      t.assert.ok(true, 'Async assertion completed within the wait time');
    }, 1000); // Completes after 1 second, within the 2-second wait time.
  };

  asyncActivity(); // The test will pass because the assertion is completed in time.
});
```

> 代码注释译文　断言号机要等待最多 2 秒才能完成。 ｜ 1 秒后完成，在 2 秒的等待时间之内完成。 ｜ 测试会通过，因为断言号已经及时完成。

注：如果指定了 `wait` 超时，则仅在测试函数完成执行后才开始倒计时。

### `context.runOnly(shouldRunOnlyTests)`

* `shouldRunOnlyTests` {boolean} 是否运行 `only` 测试。

如果 `shouldRunOnlyTests` 是真值，则测试上下文将只运行具有 `only` 选项设置的测试。  否则，所有测试都进行。如果 Node.js 没有以 [`--test-only`][] 命令行选项开始，则此函数是无操作。

```js
test('top level test', (t) => {
  // The test context can be set to run subtests with the 'only' option.
  t.runOnly(true);
  return Promise.all([
    t.test('this subtest is now skipped'),
    t.test('this subtest is run', { only: true }),
  ]);
});
```

> 代码注释译文　测试上下文可以设置为使用“ 唯一” 选项运行子测试。

### `context.signal`

* 类型：{AbortSignal}

可以在测试被中止时用于中止测试子任务。

```js
test('top level test', async (t) => {
  await fetch('some/uri', { signal: t.signal });
});
```

### `context.skip([message])`

* `message` {string} 选择跳过消息。

此函数导致测试输出显示测试跳过。如果提供 `message`，则列入产出。 调用 `skip()` 不终止执行测试函数。  此函数不返回一个值。

```js
test('top level test', (t) => {
  // Make sure to return here as well if the test contains additional logic.
  t.skip('this is skipped');
});
```

> 代码注释译文　如果测试包含额外的逻辑，请确保返回这里。

### `context.todo([message])`

* `message` {string} 可选 `TODO` 消息。

此函数在测试输出中添加了 `TODO` 指令。如果提供 `message`，则列入产出。 调用 `todo()` 不终止执行测试函数。  此函数不返回一个值。

```js
test('top level test', (t) => {
  // This test is marked as `TODO`
  t.todo('this is a todo');
});
```

> 代码注释译文　此测试标记为 `TODO`

### `context.test([name][, options][, fn])`

* `name` {string} 子测试的名称，在报告测试结果时显示。 ** 过失：** `fn` 的 `name` 属性，或者 `fn` 没有名称的 `'<anonymous>'`。
* 子测试的 `options` {Object} 配置选项。支持以下属性：
* `concurrency` {number|boolean|null} 如果提供数字，那么许多测试会同步运行(它们仍然由单线程事件循环管理)。  如果 `true`，它会平行运行所有子测试。如果 `false`，它每次只能进行一次测试。  如果未指定，子测试从父中继承此值。** 默认：** `null`。
* `only` {boolean} 如果真值，和测试上下文配置为运行 `only` 测试，那么这个测试将会运行。  否则，测试会跳过。** 默认：** `false`。
* `signal` {AbortSignal} 允许中止在建测试。
* `skip` {boolean|string} 如果真值，则测试被跳过。  如果提供了字符串，则在测试结果中显示字符串作为跳过测试的原因。 ** 过失：** `false`。
* `tags` {string\[]} An 数组与子测试相关的字符串标签。 与 [`--experimental-test-tag-filter`][] 一起用于过滤测试运行的系统。标记从父测试或套件中由联合类型继承。见 [Test tags][]。** 过失：** `[]`。
* `todo` {boolean|string} 如果真值，则测试标记为 `TODO`.  如果提供了字符串，则在测试结果中显示字符串作为测试 `TODO` 的原因。 ** 过失：** `false`。
* `timeout` {number} 数毫秒的测试会在之后失败。  如果未指定，子测试从父中继承此值。** 默认：** `Infinity`。
* `plan` {number} 测试中预期运行的断言和子测试次数。  如果测试中运行的断言的编号与计划中规定的数字不符，测试将失败。 ** Default：** `undefined`。
* `fn` {Function|AsyncFunction} 测试中的函数。 首个实参到此函数是 [`TestContext`][] 对象。  如果测试使用回调函数，则回调函数函数被传入第二实参。 ** 默认：** A no-op 函数。
* 返回：{Promise} 在测试完成后与 `undefined` 一起完成。

这个函数用于在当前测试下创建子测试。  这个函数的行为方式与顶级的 [`test()`][] 函数相同。

```js
test('top level test', async (t) => {
  await t.test(
    'This is a subtest',
    { only: false, skip: false, concurrency: 1, todo: false, plan: 1 },
    (t) => {
      t.assert.ok('some relevant assertion here');
    },
  );
});
```

### `context.waitFor(condition[, options])`

* `condition` {Function|AsyncFunction} An 断言函数，定期引用，直到它成功完成或确定投票暂停时间。成功完成的定义是：不扔或拒绝。此函数不接受任何实参，并允许返回任何值。
* `options` {Object} 投票操作的可选配置对象。 支持以下属性：
* `interval` {number} 在再次尝试前未成功引用 `condition` 后等待的毫秒数。** 过失：** `50`。
* `timeout` {number} 民意测验超时数以毫秒计。  如果 `condition` 尚未成功，则发生错误。** Default：** `1000`。
* 返回：{Promise} 已实现，并带有 `condition` 返回的值。

这张方法的民调是 `condition` 函数，直到函数成功返回或者运行时结束。

## 类：`SuiteContext`

`SuiteContext` 的示例传递给每个套件函数，以便与测试运行器交互。  然而，`SuiteContext` 构造函数并没有作为 API 的一部分暴露出来。

### `context.filePath`

创建当前套件的测试文件的绝对路径。如果一个测试文件导入附加模块生成套件，则导入的套件会返回根测试文件的路径。

### `context.fullName`

套房的名称及其每个祖先，由 `>` 分隔。

### `context.name`

套房的名称。

### `context.signal`

* 类型：{AbortSignal}

可以在测试被中止时用于中止测试子任务。

### `context.passed`

* 类型：{boolean}

说明套房及其所有子测试是否通过。

### `context.attempt`

* 类型：{number}

套房的尝试号。此值为零基，所以第一次尝试是 `0`，第二次尝试是 `1`，等等。  此属性与 `--test-rerun-failures` 选项一起用于确定当前运行的尝试号。

### `context.diagnostic(message)`

* `message` {string} 诊断信息输出。

发出诊断信息。这通常用于记录关于当前套房或其测试的信息。

```js
test.describe('my suite', (suite) => {
  suite.diagnostic('Suite diagnostic message');
});
```

### `context.log(message[, data])`

* `message` {string} 信件待报告。
* `data` {any} 随信附上的可选结构载荷。  测试运行器号通过未触动的。

写入日志消息到输出。由此产生的 [`'test:log'`][] 事件立即释放，以便进行测试。

```js
test.describe('my suite', (suite) => {
  suite.log('Suite log message');
});
```

[HTML structured clone algorithm]: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm
[TAP]: https://testanything.org/
[Test tags]: https://nodejs.org/docs/latest-v24.x/api/test.html#test-tags
[`'test:complete'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testcomplete
[`'test:coverage'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testcoverage
[`'test:dequeue'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testdequeue
[`'test:diagnostic'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testdiagnostic
[`'test:enqueue'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testenqueue
[`'test:fail'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testfail
[`'test:interrupted'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testinterrupted
[`'test:log'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testlog
[`'test:pass'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testpass
[`'test:plan'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testplan
[`'test:start'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-teststart
[`'test:stderr'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-teststderr
[`'test:stdout'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-teststdout
[`'test:summary'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testsummary
[`'test:watch:drained'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testwatchdrained
[`'test:watch:restarted'`]: https://nodejs.org/docs/latest-v24.x/api/test.html#event-testwatchrestarted
[`--experimental-test-coverage`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--experimental-test-coverage
[`--experimental-test-module-mocks`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--experimental-test-module-mocks
[`--experimental-test-tag-filter`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--experimental-test-tag-filterexpr
[`--import`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--importmodule
[`--no-strip-types`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--no-strip-types
[`--test-concurrency`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-concurrency
[`--test-coverage-exclude`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-coverage-exclude
[`--test-coverage-include`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-coverage-include
[`--test-name-pattern`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-name-pattern
[`--test-only`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-only
[`--test-reporter-destination`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-reporter-destination
[`--test-reporter`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-reporter
[`--test-rerun-failures`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-rerun-failures
[`--test-skip-pattern`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-skip-pattern
[`--test-update-snapshots`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test-update-snapshots
[`--test`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--test
[`MockFunctionContext`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-mockfunctioncontext
[`MockPropertyContext`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-mockpropertycontext
[`MockTimers`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-mocktimers
[`MockTracker.method`]: https://nodejs.org/docs/latest-v24.x/api/test.html#mockmethodobject-methodname-implementation-options
[`MockTracker`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-mocktracker
[`NODE_V8_COVERAGE`]: https://nodejs.org/docs/latest-v24.x/api/cli.html#node_v8_coveragedir
[`SuiteContext`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-suitecontext
[`TestContext`]: https://nodejs.org/docs/latest-v24.x/api/test.html#class-testcontext
[`TracingChannel`]: https://nodejs.org/docs/latest-v24.x/api/diagnostics_channel.html#class-tracingchannel
[`assert.deepStrictEqual()`]: https://nodejs.org/docs/latest-v24.x/api/assert.html#assertdeepstrictequalactual-expected-message
[`assert.throws`]: https://nodejs.org/docs/latest-v24.x/api/assert.html#assertthrowsfn-error-message
[`context.diagnostic`]: https://nodejs.org/docs/latest-v24.x/api/test.html#contextdiagnosticmessage
[`context.log`]: https://nodejs.org/docs/latest-v24.x/api/test.html#contextlogmessage-data
[`context.skip`]: https://nodejs.org/docs/latest-v24.x/api/test.html#contextskipmessage
[`context.tags`]: https://nodejs.org/docs/latest-v24.x/api/test.html#contexttags
[`context.todo`]: https://nodejs.org/docs/latest-v24.x/api/test.html#contexttodomessage
[`describe()`]: https://nodejs.org/docs/latest-v24.x/api/test.html#describename-options-fn
[`diagnostics_channel`]: https://nodejs.org/docs/latest-v24.x/api/diagnostics_channel.html
[`glob(7)`]: https://man7.org/linux/man-pages/man7/glob.7.html
[`it()`]: https://nodejs.org/docs/latest-v24.x/api/test.html#itname-options-fn
[`run()`]: https://nodejs.org/docs/latest-v24.x/api/test.html#runoptions
[`suite()`]: https://nodejs.org/docs/latest-v24.x/api/test.html#suitename-options-fn
[`test()`]: https://nodejs.org/docs/latest-v24.x/api/test.html#testname-options-fn
[code coverage]: https://nodejs.org/docs/latest-v24.x/api/test.html#collecting-code-coverage
[configuration files]: https://nodejs.org/docs/latest-v24.x/api/cli.html#--config-filepath---config-file
[describe options]: https://nodejs.org/docs/latest-v24.x/api/test.html#describename-options-fn
[it options]: https://nodejs.org/docs/latest-v24.x/api/test.html#testname-options-fn
[module customization hooks]: https://nodejs.org/docs/latest-v24.x/api/module.html#customization-hooks
[running tests from the command line]: https://nodejs.org/docs/latest-v24.x/api/test.html#running-tests-from-the-command-line
[stream.compose]: https://nodejs.org/docs/latest-v24.x/api/stream.html#streamcomposestreams
[subtests]: https://nodejs.org/docs/latest-v24.x/api/test.html#subtests
[suite options]: https://nodejs.org/docs/latest-v24.x/api/test.html#suitename-options-fn
[test reporters]: https://nodejs.org/docs/latest-v24.x/api/test.html#test-reporters
[test runner execution model]: https://nodejs.org/docs/latest-v24.x/api/test.html#test-runner-execution-model

## 版本变更记录

- [v20.0.0](https://github.com/nodejs/node/pull/46983)　测试运行器型机车现在稳定。
- [v23.4.0](https://github.com/nodejs/node/pull/55897)　快照测试不再具有实验性。
- [v23.0.0](https://github.com/nodejs/node/pull/54548)　非 TTY stdout 上的默认报告器由 `tap` 改为 `spec`，与 TTY stdout 对齐。
- [v19.9.0、v18.17.0](https://github.com/nodejs/node/pull/47238)　记者们现在在 `node:test/reporters` 上曝光。
- [v24.19.0](https://github.com/nodejs/node/pull/63221)　添加了 `testTagFilters` 选项。
- [v24.14.0](https://github.com/nodejs/node/pull/61367)　添加 `env` 选项。
- [v24.7.0](https://github.com/nodejs/node/pull/59443)　添加了 rerunFailuresFilePath 选项。
- [v23.0.0](https://github.com/nodejs/node/pull/54705)　添加了 `cwd` 选项。
- [v23.0.0、v22.10.0](https://github.com/nodejs/node/pull/53937)　添加覆盖选项。
- [v22.8.0](https://github.com/nodejs/node/pull/53927)　添加了 `isolation` 选项。
- [v22.6.0](https://github.com/nodejs/node/pull/53866)　添加了 `globPatterns` 选项。
- [v22.0.0、v20.14.0](https://github.com/nodejs/node/pull/52038)　添加了 `forceExit` 选项。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/47628)　添加一个 testNamePatterns 选项。
- [v24.19.0](https://github.com/nodejs/node/pull/63221)　添加了 `tags` 选项。
- [v20.2.0、v18.17.0](https://github.com/nodejs/node/pull/47909)　增加了 `skip`，`todo`，和 `only` 的短手。
- [v18.8.0、v16.18.0](https://github.com/nodejs/node/pull/43554)　添加一个 `signal` 选项。
- [v18.7.0、v16.17.0](https://github.com/nodejs/node/pull/43505)　添加一个 `timeout` 选项。
- [v19.8.0、v18.16.0](https://github.com/nodejs/node/pull/46889)　呼叫 `it()` 现在相当于呼叫 `test()`。
- [v24.0.0](https://github.com/nodejs/node/pull/58007)　支持 JSON 模块。
- [v23.1.0](https://github.com/nodejs/node/pull/55398)　摩克计时器现在稳定了
- [v21.2.0、v20.11.0](https://github.com/nodejs/node/pull/48638)　更新参数以成为可选的 APIs 和默认初始时的选项对象。
- [v24.20.0](https://github.com/nodejs/node/pull/64309)　加入 `entryFile`，用于在程序隔离的情况下进行测试时从儿童流程中传输的事件。
- [v24.19.0](https://github.com/nodejs/node/pull/63435)　添加 `parentId` 以测试带有 `testId` 的事件。
- [v20.0.0、v19.9.0、v18.17.0](https://github.com/nodejs/node/pull/47094)　添加类型以测试：ass and test：fault events 用于测试为套件时的事件。
- [v20.1.0、v18.17.0](https://github.com/nodejs/node/pull/47586)　`before` 函数被添加到 TestContext 中。
- [v23.9.0、v22.15.0](https://github.com/nodejs/node/pull/56765)　添加 `options` 参数键。
- [v23.4.0、v22.13.0](https://github.com/nodejs/node/pull/55895)　这函数已经不是实验性了。
- [v24.19.0](https://github.com/nodejs/node/pull/63221)　添加了 `tags` 选项。
- [v18.8.0、v16.18.0](https://github.com/nodejs/node/pull/43554)　添加一个 `signal` 选项。
- [v18.7.0、v16.17.0](https://github.com/nodejs/node/pull/43505)　添加一个 `timeout` 选项。
