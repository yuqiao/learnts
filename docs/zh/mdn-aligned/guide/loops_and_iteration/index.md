# 循环与迭代

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/loops_and_iteration/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/loops_and_iteration/index.md)

循环提供了一种快速和容易的方式，可以反复地做一些事情。[JavaScript 指南](../index.md) 的本章介绍 JavaScript 可用的不同迭代语句。

你可以将循环视为游戏的计算机化版本，其中你告诉某人在一个方向上采取 QQ 步骤，然后_Y_步骤在另一个方向上。  例如，"走五步向东"这个想法可以这样表达为循环：

```js
for (let step = 0; step < 5; step++) {
  // Runs 5 times, with values of step 0 through 4.
  console.log("Walking east one step");
}
```

> 代码注释译文　运行 5 次，值为 0 至 4 步。

循环有许多不同的类型，但它们基本上都做了同样的事情：它们重复了几次动作(注意，数字可能是零！)

各种循环机制提供了不同的方式来确定循环的起始点和终点。 有一些情况是比较容易得到一个类型比其他情况循环的帮助。

JavaScript 中提供的循环调节是：

- [用于发言](#for-语句)
- [做..。 同时声明](#dowhile-语句)
- [语句](#while-语句)
- [标签语句](#带标签的语句)
- [换行语句](#break-语句)
- [继续语句](#continue-语句)
- [用于..。 在语句中](#forin-语句)
- [为..。 声明](#forof-语句)

## `for` 语句

`Statements/for` 循环重复到指定条件评价为虚假。  JavaScript `for` 环与 Java 和 C `for` 环类似。

`for` 声明的外观如下：

```js-nolint
for (initialization; condition; afterthought)
  statement
```

当一个 `for` 循环执行时，会发生以下情况：

1. 初始化表达式 `initialization`，如果有的话，则执行。  此表达式通常初始化一个或多个循环计数器，但语法允许表达任何程度的复杂性。  此表达式也可以声明变量。
2. `condition` 表达式被评价。  如果 `condition` 的值为真，则循环语句执行。  否则，`for` 循环终止。 (如果完全省略 `condition` 表达式，则假设条件属实。 )
3. `statement` 执行。要执行多个语句，请使用 [块语句](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/block)( `{ }`) 来分组这些语句。
4. 如果存在，则执行更新表达式 `afterthought`。
5. 控制返回到步骤 2。

### 示例

在下面的例子中，函数包含一个 `for` 语句，该语句计算了滚动列表中选定选项的数量(一个允许多个选择的 [`<select>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select) 元素)。

#### HTML

```html
<form name="selectForm">
  <label for="musicTypes"
    >Choose some music types, then click the button below:</label
  >
  <select id="musicTypes" name="musicTypes" multiple>
    <option selected>R&amp;B</option>
    <option>Jazz</option>
    <option>Blues</option>
    <option>New Age</option>
    <option>Classical</option>
    <option>Opera</option>
  </select>
  <button id="btn" type="button">How many are selected?</button>
</form>
```

#### JavaScript

这里，`for` 语句声明变量 `i` 并初始化为 `0`.  它检查 `i` 是否少于 `<select>` 元素中的选项数，执行后续的 `if` 语句，并在每条路段经过后递增 `i` 乘以 1。

```js
function countSelected(selectObject) {
  let numberSelected = 0;
  for (let i = 0; i < selectObject.options.length; i++) {
    if (selectObject.options[i].selected) {
      numberSelected++;
    }
  }
  return numberSelected;
}

const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const musicTypes = document.selectForm.musicTypes;
  console.log(`You have selected ${countSelected(musicTypes)} option(s).`);
});
```

## `do...while` 语句

`Statements/do...while` 语句重复到指定条件评价为虚假为止。

`do...while` 声明的外观如下：

```js-nolint
do
  statement
while (condition);
```

`statement` 总是在检查条件之前执行一次。(要执行多个语句，请使用块语句 (`{ }`) 来分组这些语句。)

如果 `condition` 是 `true`，则该语句会再次执行。  每次处决结束后，都会检查条件。  当条件为 `false` 时，执行停止，控制通过 `do...while` 之后的语句。

### 示例

在下面的例子中，`do` 环绕至少一次并重现，直到 `i` 不再小于 `5`。

```js
let i = 0;
do {
  i += 1;
  console.log(i);
} while (i < 5);
```

## `while` 语句

`Statements/while` 语句执行语句，只要指定条件对 `true` 进行评价。  `while` 声明的外观如下：

```js-nolint
while (condition)
  statement
```

如果 `condition` 变为 `false`，则循环中的 `statement` 会停止执行，控制会随循环而传到语句。

循环中的条件测试发生 _ 之前_ `statement` 执行。如果条件返回 `true`，`statement` 会被执行，`condition` 会被再次测试。  如果条件返回 `false`，则执行停止，控制会传递到 `while` 之后的语句。

要执行多个语句，请使用块语句(`{ }`)来分组这些语句。

### 示例 1

下列 `while` 循环重排，只要 `n` 少于 `3`：

```js
let n = 0;
let x = 0;
while (n < 3) {
  n++;
  x += n;
}
```

循环加长 `n`，并将该值加到 `x`。因此，`x` 和 `n` 采用以下数值：

- 首发传球后：`n`=`1`，`x`=`1`
- 次二经后：`n` = `2` 和 `x` = `3`
- 第三传后：`n` = `3` 和 `x` = `6`

完成第三次通关后，条件 `n < 3` 不再是 `true`，因此循环终止。

### 示例 2

避免无限循环。  确保循环中的条件最终变成 `false`——否则循环永远不会终止！下述 `while` 循环中的语句会永远执行，因为条件永远不会变成 `false`：

```js example-bad
// Infinite loops are bad!
while (true) {
  console.log("Hello, world!");
}
```

> 代码注释译文　无限循环是坏的！

## 带标签的语句

`Statements/label` 提供了带有标识符的语句，可以让你在程序的其他部分参考。  例如，可以使用标签来识别一个循环，然后使用 `break` 或 `continue` 语句来表示一个程序是应该中断循环还是继续其执行。

标注语句的语法外观如下：

```js-nolint
label:
  statement
```

`label` 的值可能是任何不是保留词的 JavaScript 标识符。  你用标签识别的 `statement` 可以是任何声明。关于使用标签声明的例子，见下文 `break` 和 `continue` 的例子。

## `break` 语句

使用 `Statements/break` 语句终止一个循环，`switch`，或者与标签语句结合使用。

- 当使用无标签的 `break` 时，它会立即终止包含 `while`，`do-while`，`for` 或 `switch` 的最内侧的组合，并将控制转移至以下语句中。
- 当使用带有标签的 `break` 时，它终止了指定的标签语句。

`break` 语法的语法是这样的：

```js-nolint
break;
break label;
```

1. 语法的首个形式终止了最内侧的环绕或 `switch`。
2. 语法的第二种形式终止了附加标签的语句。

### 示例 1

以下示例通过数组中的元素进行延展，直到找到值为 `theValue` 的元素的索引：

```js
for (let i = 0; i < a.length; i++) {
  if (a[i] === theValue) {
    break;
  }
}
```

### 示例 2 跳出指定标签的语句

```js
let x = 0;
let z = 0;
labelCancelLoops: while (true) {
  console.log("Outer loops:", x);
  x += 1;
  z = 1;
  while (true) {
    console.log("Inner loops:", z);
    z += 1;
    if (z === 10 && x === 10) {
      break labelCancelLoops;
    } else if (z === 10) {
      break;
    }
  }
}
```

## `continue` 语句

`Statements/continue` 语句可用于重启一个 `while`，`do-while`，`for`，或 `label` 语句。

- 当使用 `continue` 没有标签时，它终止了最内侧的重迭，并包含 `while`，`do-while`，或 `for` 语句，并用下一个重迭继续执行循环。与 `break` 语句相对，`continue` 并不完全终止循环的执行。在 `while` 循环中，它会跳回条件。在 `for` 循环中，它跳到 `increment-expression` 上。
- 当使用带有标签的 `continue` 时，适用于用该标签识别的循环语句。

`continue` 语句的语法看起来如下：

```js-nolint
continue;
continue label;
```

### 示例 1

以下示例显示一个 `while` 循环，带有 `continue` 语句，当 `i` 值为 `3` 时执行。  因此，`n` 的数值为 `1`、`3`、`7` 和 `12`。

```js
let i = 0;
let n = 0;
while (i < 5) {
  i++;
  if (i === 3) {
    continue;
  }
  n += i;
  console.log(n);
}
// Logs:
// 1 3 7 12
```

如果你评论 `continue;`，循环会一直运行到结尾，你会看到 `1,3,6,10,15`。

### 示例 2

标注为 `checkIandJ` 的语句包含标注为 `checkJ` 的语句。如果遇到 `continue`，程序终止 `checkJ` 的当前迭代，并开始下一个迭代。每次遇到 `continue`，`checkJ` 都会重现，直到其状态返回 `false`。`false` 返回时，`checkIandJ` 语句的剩余部分完成，`checkIandJ` 重复，直到其状态返回 `false`。`false` 返回后，程序在 `checkIandJ` 之后的语句中继续。

如果 `continue` 有一个 `checkIandJ` 的标签，程序会继续到 `checkIandJ` 语句的顶部。

```js
let i = 0;
let j = 10;
checkIandJ: while (i < 4) {
  console.log(i);
  i += 1;
  checkJ: while (j > 4) {
    console.log(j);
    j -= 1;
    if (j % 2 === 0) {
      continue;
    }
    console.log(j, "is odd.");
  }
  console.log("i =", i);
  console.log("j =", j);
}
```

## `for...in` 语句

`Statements/for...in` 语句将指定的变量重排在一个对象的所有可假设的属性上。对于每个不同的属性，JavaScript 执行指定的语句。  `for...in` 声明的外观如下：

```js-nolint
for (variable in object)
  statement
```

### 示例

以下函数以对象和对象名称作为其参数。然后它会对所有对象的属性进行延展，并返回一个列出属性名称及其值的字符串。

```js
function dumpProps(obj, objName) {
  let result = "";
  for (const i in obj) {
    result += `${objName}.${i} = ${obj[i]}<br>`;
  }
  result += "<hr>";
  return result;
}
```

对于一个带有属性 `make` 和 `model` 的 `car` 天体，`result` 将是：

```plain
car.make = Ford
car.model = Mustang
```

### 数组

虽然可能诱导使用此方法来将 `Array` 元素上移，`for...in` 语句除了数字索引外，还会返回你用户定义的属性的名称。

因此，在超过数组时最好使用带有数字索引的传统 `Statements/for` 环，因为 `for...in` 语句在数组元素之外比用户定义的属性还要高，如果你修改数组对象(如添加自定义属性或方法)。

## `for...of` 语句

`Statements/for...of` 语句创建了绕行 Interterating over [可移动对象](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols)(包括 `Array`，`Map`，`Set`，`Functions/arguments` 对象等)，引用自定义的迭代钩，其中的语句要执行，以每个不同的属性的值。

```js-nolint
for (variable of iterable)
  statement
```

以下例子显示了 `for...of` 环与 `Statements/for...in` 环的区别。  `for...in` 重过属性名称，`for...of` 重过属性值：

```js
const arr = [3, 5, 7];
arr.foo = "hello";

for (const i in arr) {
  console.log(i);
}
// "0" "1" "2" "foo"

for (const i of arr) {
  console.log(i);
}
// Logs: 3 5 7
```

`for...of` 和 `for...in` 的语句也可以与 [解构](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) 一起使用。  例如，你可以同时循环使用 `Object.entries()` 的对象的密钥和值。

```js
const obj = { foo: 1, bar: 2 };

for (const [key, val] of Object.entries(obj)) {
  console.log(key, val);
}
// "foo" 1
// "bar" 2
```
