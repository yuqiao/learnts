# 函数

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/functions/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/functions/index.md)

函数是 JavaScript 中的基本构件之一。JavaScript 中的函数类似于一个程序——一组执行任务或计算一个值的语句，但是要将一个程序符合函数的资格，它应该需要一些输入，并在输入和输出之间有某种明显关系时返回一个输出。要使用函数，你必须在作用域中某个地方定义它，你希望从中调用它。

另见 [有关 JavaScript 函数的详尽参考章节](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions) 以了解细节。

## 定义函数

### 函数声明

** 函数定义**(又称** 函数声明**，或** 函数声明**)由 [`function`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function) 关键词组成，其次为：

- 函数的名称。
- 参数到函数的列表，括号内为括号，用逗号分隔。
- JavaScript 定义函数的报表，附在卷曲的括号中，`{ /* … */ }`。

例如，以下代码定义了命名为 `square` 的函数：

```js
function square(number) {
  return number * number;
}
```

函数 `square` 取一个参数，称为 `number`.  函数包含一个声明，声明要将函数的参数(即 `number`)乘以自身。  [`return`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return) 语句指定函数返回的值，即 `number * number`。

参数基本上被传递到函数 ** by value**——因此如果函数正文中的代码给一个被传递到函数的参数分配了一个全新的值，**这个变化没有在全球或称为函数 **的代码中反映出来。

当通过一个对象作为参数时，如果函数改变对象的属性，则该变化在函数之外可见，如下例所示：

```js
function myFunc(theObject) {
  theObject.make = "Toyota";
}

const myCar = {
  make: "Honda",
  model: "Accord",
  year: 1998,
};

console.log(myCar.make); // "Honda"
myFunc(myCar);
console.log(myCar.make); // "Toyota"
```

当通过数组作为参数时，如果函数更改数组的任何值，该变化在函数之外可见，如下例所示：

```js
function myFunc(theArr) {
  theArr[0] = 30;
}

const arr = [45];

console.log(arr[0]); // 45
myFunc(arr);
console.log(arr[0]); // 30
```

函数声明和表达式可以嵌入，这构成了_scope 链_。  例如：

```js
function addSquares(a, b) {
  function square(x) {
    return x * x;
  }
  return square(a) + square(b);
}
```

更多信息请参见 [函数范围和关闭](#函数作用域与闭包)。

### 函数表达式

虽然上面的函数声明在战术上是一种声明，但函数也可以由 [函数表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function) 创建。

这种函数可以是**匿名**;它不必有名字。  例如，函数 `square` 可以定义为：

```js
const square = function (number) {
  return number * number;
};

console.log(square(4)); // 16
```

然而，可以提供名称_can_，以函数表达式。 提供名称允许函数自行指代，同时也使得在调试器的堆栈痕迹中识别函数更加容易：

```js
const factorial = function fac(n) {
  return n < 2 ? 1 : n * fac(n - 1);
};

console.log(factorial(3)); // 6
```

函数表达式在将一个函数作为实参传递到另一个函数时是方便的。  以下示例定义了一个 `map` 函数，它应该接收一个函数作为第一个实参，一个数组作为第二个实参。  然后，它被用函数表达式定义的函数来称呼：

```js
function map(f, a) {
  const result = new Array(a.length);
  for (let i = 0; i < a.length; i++) {
    result[i] = f(a[i]);
  }
  return result;
}

const numbers = [0, 1, 2, 5, 10];
const cubedNumbers = map(function (x) {
  return x * x * x;
}, numbers);
console.log(cubedNumbers); // [0, 1, 8, 125, 1000]
```

在 JavaScript 中，一个函数可以根据一个条件来定义。  例如，以下函数定义仅在 `num` 等于 `0` 的情况下定义 `myFunc`：

```js
let myFunc;
if (num === 0) {
  myFunc = function (theObject) {
    theObject.make = "Toyota";
  };
}
```

除了在此描述的函数定义外，你还可以使用 `Function` 构造函数从字符串在运行时创建函数，很像 `Global_Objects/eval`。

**方法**是对象的财产。更多信息，请访问 [与对象合作](../working_with_objects/index.md) 中的对象和方法。

## 调用函数

_Definding_ a 函数不执行_它。 定义它命名为函数，并指定在函数调用时要做什么。

** 呼叫** 函数实际用所示的参数执行指定动作。例如，如果定义函数 `square`，可以将其称为：

```js
square(5);
```

前述声明称函数为 `5` 的实参。  函数执行语句，返回值 `25`。

函数在被调用时必须是_在范围_，但函数声明可以是 [竖起](#函数提升)(出现在代码中的调用下方)。  函数声明的作用域是其中的函数声明(或整个程序，如果在顶层声明)。

函数的实参并不仅限于字符串和数字。  你可以将整个对象传递给函数。`showProps()` 函数(在 [与对象合作](../working_with_objects/index.md) 中定义)是一个函数将一个对象作为实参的示例。

函数可以自称。  例如，这里有一个函数，它会递归计算因子：

```js
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
```

然后可以计算 `1` 到 `5` 的因子如下：

```js
console.log(factorial(1)); // 1
console.log(factorial(2)); // 2
console.log(factorial(3)); // 6
console.log(factorial(4)); // 24
console.log(factorial(5)); // 120
```

还有其他方法可以调用函数。 经常会出现一个函数需要动态地称呼，或者实参到一个函数的数量变化，或者需要将函数调用的背景设定为运行时确定的特定对象的情况。

原来_函数本身是对象_——这些对象反过来也有方法。 (参见 `Function` 对象。 ) [`call()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call) 和 [`apply()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply) 方法可以用来实现这一目标。

### 函数提升

考虑以下例子：

```js
console.log(square(5)); // 25

function square(n) {
  return n * n;
}
```

这个代码运行时没有任何错误，尽管在声明前 `square()` 函数被调用。 这是因为 JavaScript 解释器将整个函数声明提升到当前作用域的顶端，所以上面的代码相当于：

```js
// All function declarations are effectively at the top of the scope
function square(n) {
  return n * n;
}

console.log(square(5)); // 25
```

> 代码注释译文　所有函数的申报都有效位于作用域的首位。

函数升起只与函数工作_声明_——而不是与函数工作_表达_。  以下代码将失效：

```js example-bad
console.log(square(5)); // ReferenceError: Cannot access 'square' before initialization
const square = function (n) {
  return n * n;
};
```

> 代码注释译文　引用错误：初始化前无法访问“ square ”

### 递归

函数可以指代并称呼自己。  它可以通过函数表达式或声明名称来称呼，也可以通过任何指函数对象的-作用域变量中。  例如，考虑以下函数定义：

```js
const foo = function bar() {
  // statements go here
};
```

> 代码注释译文　声明到这里

在函数体内，可以将函数本身称为 `bar` 或 `foo`，并使用 `bar()` 或 `foo()` 称呼自己。

一个自称的函数称为_ recursive 函数_。 在某些方面，复发类似于循环。两者都多次执行同一代码，并且都要求有一个条件(以避免无限循环，或者说，在本案中无限循环)。

例如，考虑以下循环：

```js
let x = 0;
// "x < 10" is the loop condition
while (x < 10) {
  // do stuff
  x++;
}
```

> 代码注释译文　做点什么

它可以转换成递归的函数声明，然后是对该函数的调用：

```js
function loop(x) {
  // "x >= 10" is the exit condition (equivalent to "!(x < 10)")
  if (x >= 10) {
    return;
  }
  // do stuff
  loop(x + 1); // the recursive call
}
loop(0);
```

> 代码注释译文　做点什么 ｜ 递归调用

然而，一些算法不能成为简单的迭代循环。  例如，通过重现获得树结构的所有节点(如 [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model))就更容易：

```js
function walkTree(node) {
  if (node === null) {
    return;
  }
  // do something with node
  for (const child of node.childNodes) {
    walkTree(child);
  }
}
```

> 代码注释译文　做节点的事情

与函数 `loop` 相比，每个递归式的呼号本身就在这里发出许多递归式的呼号。

可以将任何递归算法转换成非递归算法，但逻辑往往要复杂得多，这样做需要使用堆栈。

事实上，递归本身使用一个堆叠：函数堆叠。 堆栈式的行为可以从以下例子中看到：

```js
function foo(i) {
  if (i < 0) {
    return;
  }
  console.log(`begin: ${i}`);
  foo(i - 1);
  console.log(`end: ${i}`);
}
foo(3);

// Logs:
// begin: 3
// begin: 2
// begin: 1
// begin: 0
// end: 0
// end: 1
// end: 2
// end: 3
```

### 立即调用函数表达式（IIFE）

[立即启动函数表达式 (IIFE)](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) 是一种直接调用定义为表达式的函数的代码模式。 看起来像这样：

```js
(function () {
  // Do something
})();

const value = (function () {
  // Do something
  return someValue;
})();
```

> 代码注释译文　做点什么吧

函数不是在变量中保存函数，而是立即被引用。  这几乎相当于仅仅写函数体，但有一些独特的好处：

- 它创造了变量的 [作用域](#函数作用域与闭包) 额外，有助于将变量限制在它们有用的地方。
- 它现在是一个_ expression_ 而不是一个_ 语句的序列。 这使得你在初始化变量时可以写入复杂的计算逻辑。

更多信息见 [IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) 词汇条目。

## 函数作用域与闭包

函数为变量形成一个 [作用域](https://developer.mozilla.org/en-US/docs/Glossary/Scope)——这意味着函数内部定义的变量不能从函数以外的任何地方访问。函数作用域型机车继承了所有上级机车的机身。例如，一个在 Global 作用域中定义的函数可以访问 Global 作用域中定义的所有变量。在另一个函数中定义的函数也可以访问其母函数中定义的所有变量，以及父母函数可以访问的任何其他变量。另一方面，母体函数(以及任何其他父体作用域)确实_not_可以访问内部函数内定义的变量和函数。这为内函数中的变量提供了某种封装。

```js
// The following variables are defined in the global scope
const num1 = 20;
const num2 = 3;
const name = "Chamakh";

// This function is defined in the global scope
function multiply() {
  return num1 * num2;
}

console.log(multiply()); // 60

// A nested function example
function getScore() {
  const num1 = 2;
  const num2 = 3;

  function add() {
    return `${name} scored ${num1 + num2}`;
  }

  return add();
}

console.log(getScore()); // "Chamakh scored 5"
```

> 代码注释译文　以下变量定义于 Global 作用域 ｜ 此函数定义在全局作用域中 ｜ 嵌入的函数实例

### 闭包

我们还将函数体称为_close_。 关闭(英語：Close)是指任何指代一些变量的源代码(最常见的是函数)，而关闭的"成员"则指这些变量，即使这些变量被声明退出的作用域已经退出。

闭合通常用巢函数来说明，表明它们在其母作用域的寿命后就记得变量;但事实上，巢函数是不必要的。技术上说，JavaScript 中的所有函数都构成关闭——有些只是没有捕获到任何东西，关闭甚至不必是函数。关闭关键成分如下：

- 定义一些变量或函数的父作用域。它应该有一个明确的寿命，这意味着它应该完成在某个时候的处决。 任何不是全球作用域的作用域都满足了这一要求;这包括区块，函数，模块，等等。
- 母体作用域内部定义的作用域，指母体作用域中定义的一些变量或函数。
- 内置作用域能够存活到父母作用域的寿命后。  例如，它保存在父母作用域以外的定义的变量上，或者从父母作用域返回(如果父母作用域是函数)。
- 然后，当你在父作用域之外拨打函数时，你仍然可以访问母作用域中定义的变量或函数，即使父作用域已完成执行。

以下为结业典型例子：

```js
// The outer function defines a variable called "name"
const pet = function (name) {
  const getName = function () {
    // The inner function has access to the "name" variable of the outer function
    return name;
  };
  return getName; // Return the inner function, thereby exposing it to outer scopes
};
const myPet = pet("Vivie");

console.log(myPet()); // "Vivie"
```

> 代码注释译文　外置函数定义了名为“ name” 的变量。 ｜ 内置函数可访问外置函数的"名称"变量 ｜ 返回内置函数，从而将其暴露在外置范围

其复杂程度可能远比上面的代码要高。 用于操纵外函数内置变量的含有方法的对象可以返回。

```js
const createPet = function (name) {
  let sex;

  const pet = {
    // setName(newName) is equivalent to setName: function (newName)
    // in this context
    setName(newName) {
      name = newName;
    },

    getName() {
      return name;
    },

    getSex() {
      return sex;
    },

    setSex(newSex) {
      if (
        typeof newSex === "string" &&
        (newSex.toLowerCase() === "male" || newSex.toLowerCase() === "female")
      ) {
        sex = newSex;
      }
    },
  };

  return pet;
};

const pet = createPet("Vivie");
console.log(pet.getName()); // Vivie

pet.setName("Oliver");
pet.setSex("male");
console.log(pet.getSex()); // male
console.log(pet.getName()); // Oliver
```

> 代码注释译文　setName (newName) 相当于 setName：函数 (newName)。 ｜ 就此

在上述代码中，外函数的 `name` 变量可以进入内函数，除了通过内函数之外，没有其他途径可以进入内变量。内函数的内变量作为外实参和变量的安全存储器。它们持有"持久"和"封装"数据，用于内置函数的配合。函数甚至不需要被指定为变量，或者有一个名字。

```js
const getCode = (function () {
  const apiCode = "0]Eal(eh&2"; // A code we do not want outsiders to be able to modify…

  return function () {
    return apiCode;
  };
})();

console.log(getCode()); // "0]Eal(eh&2"
```

> 代码注释译文　我们不希望外人能够修改的代码..。

在以上代码中，我们使用 [IIFE](#立即调用函数表达式iife) 模式。在此 IIFE 作用域中，存在两个值：一个变量 `apiCode` 和一个未命名的函数，它得到返回并被分配到变量 `getCode`。`apiCode` 位于返回的未命名函数的作用域中，但不在程序其他任何部分的作用域中，因此除了通过 `getCode` 函数，没有办法读取 `apiCode` 的值。

### 多层嵌套函数

函数可以被乘-减。  例如：

- 一个函数(`A`)包含一个函数(`B`)，它本身包含一个函数(`C`)。
- 函数 `B` 和 `C` 都在这里形成关闭。  因此，`B` 可以访问 `A`，`C` 可以访问 `B`。
- 此外，自 `C` 能够访问 `B` 能够访问的 `A`，`C` 也可以访问 `A`。

因此，关闭可以包含多个范围;它们递归性地包含包含它的函数的作用域。  这叫做_scope 链条_。 考虑以下例子：

```js
function A(x) {
  function B(y) {
    function C(z) {
      console.log(x + y + z);
    }
    C(3);
  }
  B(2);
}
A(1); // Logs 6 (which is 1 + 2 + 3)
```

> 代码注释译文　日志 6 (即 1 + 2 + 3)

在这个例子中，`C` 访问 `B` 的 `y` 和 `A` 的 `x`. 之所以能够这样做，是因为：

1. `B` 形成一个包括 `A` 的关闭(即 `B` 可以访问 `A` 的实参和变量)。
2. `C` 构成包括 `B` 在内的关闭。
3. 因为 `C` 的关闭包括 `B`，`B` 的关闭包括 `A`，所以 `C` 的关闭也包括 `A`.  这意味着 `C` 可以访问_双——`B`_和_`A` 的实参和变量。 换句话说，`C`_链条_`B` 和 `A` 的范围，_按这个顺序_。

然而，情况并非如此。`A` 不能访问 `C`，因为 `A` 不能访问 `B` 中的任何实参或变量，`C` 是变量的。  因此，`C` 仍然保持对 `B` 的保密。

### 命名冲突

当关闭范围中的两个实参或变量具有相同名称时，会出现_name 冲突_。更多的巢穴瞄准镜占据优先位置。因此，最内层的作用域占据最高优先，而最外层的作用域占据最低优先。这是作用域的链条。链条上的第一个是最内侧的作用域，最后一个是最外侧的作用域。考虑如下：

```js
function outside() {
  const x = 5;
  function inside(x) {
    return x * 2;
  }
  return inside;
}

console.log(outside()(10)); // 20 (instead of 10)
```

名称冲突发生在语句 `return x * 2`，介于 `inside` 的参数 `x` 和 `outside` 的变量 `x` 之间。  这里的作用域链是 `inside` Q`outside` QQ 全局对象。  因此，`inside` 的 `x` 比 `outside` 的 `x` 优先，`20`(`inside` 的 `x`)则返回，而不是 `10`(`outside` 的 `x`)。

## 使用 `arguments` 对象

函数的实参在类似数组的对象中保持。  在函数范围内，你可以将传递给它的实参地址如下：

```js
arguments[i];
```

中，`i` 是实参的正数，从 `0` 开始。所以，第一个实参传递到函数的将是 `arguments[0]`.  实参的总数由 `arguments.length` 表示。

使用 `arguments` 对象，可以调用一个函数，其实参比正式声明接受的要多。如果你事先不知道实参会有多少人传到函数，这往往有用。你可以使用 `arguments.length` 来确定实参实际传递到函数的编号，然后使用 `arguments` 对象访问每个实参。

例如，考虑一个函数，它能使若干个字符串相容。  函数唯一正式的实参是指定将项目分开来交配的字符的字符串。  函数的定义如下：

```js
function myConcat(separator) {
  let result = ""; // initialize list
  // iterate through arguments
  for (let i = 1; i < arguments.length; i++) {
    result += arguments[i] + separator;
  }
  return result;
}
```

> 代码注释译文　初始化列表 ｜ 通过实参斜拉

你可以将任意编号的实参传递到此函数，它将每个实参缩合成字符串 "列表"：

```js
console.log(myConcat(", ", "red", "orange", "blue"));
// "red, orange, blue, "

console.log(myConcat("; ", "elephant", "giraffe", "lion", "cheetah"));
// "elephant; giraffe; lion; cheetah; "

console.log(myConcat(". ", "sage", "basil", "oregano", "pepper", "parsley"));
// "sage. basil. oregano. pepper. parsley. "
```

> [！NOTE ]
> `arguments` 变量是"数组 -类似"，但不是数组。 其编号为数组，其编号为 `length` 属性。然而，它确实_不_拥有所有数组 - 操纵方法。

更多信息请参见 JavaScript 引用中的 `Function` 对象。

## 函数参数

参数语法有两种特殊类型：_default 参数_和_rest 参数_。

### 默认参数

在 JavaScript 中，函数默认值的参数为 `undefined`.  然而，在某些情况下，设置不同的默认值可能是有用的。这正是默认参数所做的。

过去，设定默认值的一般策略是测试函数正文中的参数值，如果值是 `undefined`，则指定值。

在以下例子中，如果不为 `b` 提供值，则在评价 `a*b` 时其值将是 `undefined`，而呼叫 `multiply` 通常会返回 `NaN`.  然而，这一例子中的第二行阻止了这种情况：

```js
function multiply(a, b) {
  b = typeof b !== "undefined" ? b : 1;
  return a * b;
}

console.log(multiply(5)); // 5
```

使用 _default 参数_，不再需要在函数天体中进行人工检查。  你可以将 `1` 设置为函数头的 `b` 的默认值：

```js
function multiply(a, b = 1) {
  return a * b;
}

console.log(multiply(5)); // 5
```

详见参考文献中的 [默认参数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)。

### 剩余参数

[剩余参数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters) 语法允许我们代表一个实参的无限定数字作为数组。

在下面的例子中，函数 `multiply` 使用_rest 参数_从第二个到结尾收集实参。  函数然后将这些乘以第一个实参。

```js
function multiply(multiplier, ...theArgs) {
  return theArgs.map((x) => multiplier * x);
}

const arr = multiply(2, 1, 2, 3);
console.log(arr); // [2, 4, 6]
```

## 箭头函数

[箭头函数表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)(又称_脂肪箭头_，以区别未来 JavaScript 中假设的 `->` 语法)与函数表达法相比，其语法较短，没有自己的 [`this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)，[`arguments`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments)，[`super`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super)，或 [`new.target`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new.target). 箭函数总是匿名的。

影响箭头函数引入的两个因素：_缩短函数_和_非约束_`this`。

### 更简洁的函数

在一些功能模式中，较短的函数是欢迎的。 比较：

```js
const a = ["Hydrogen", "Helium", "Lithium", "Beryllium"];

const a2 = a.map(function (s) {
  return s.length;
});

console.log(a2); // [8, 6, 7, 9]

const a3 = a.map((s) => s.length);

console.log(a3); // [8, 6, 7, 9]
```

### 没有独立的 `this`

直到箭头函数，每个新的函数定义了自己的 [`this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) 值(一个构造函数的新的对象，在 [严格模式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) 函数调用中未定义，如果函数被称为"对象方法"等)。 事实证明，这种面向对象的编程风格并不理想。

```js
function Person() {
  // The Person() constructor defines `this` as itself.
  this.age = 0;

  setInterval(function growUp() {
    // In nonstrict mode, the growUp() function defines `this`
    // as the global object, which is different from the `this`
    // defined by the Person() constructor.
    this.age++;
  }, 1000);
}

const p = new Person();
```

> 代码注释译文　Person() 构造函数定义 `this` 本身。 ｜ 在非限制性模式下，growUp () 函数定义 `this` ｜ 作为全球对象，与 `this` 不同 ｜ 由 Person() 构造函数定义。

ECMAScript 3/5 中，这个问题通过将 `this` 中的值分配给一个可以关闭的变量而得到了确定。

```js
function Person() {
  // Some choose `that` instead of `self`.
  // Choose one and be consistent.
  const self = this;
  self.age = 0;

  setInterval(function growUp() {
    // The callback refers to the `self` variable of which
    // the value is the expected object.
    self.age++;
  }, 1000);
}
```

> 代码注释译文　有人选择 `that` 而不是 `self`。 ｜ 选一个，要一致 ｜ 回调函数指其中的 `self` 变量。 ｜ 值是预期对象。

或者，可以创建一个 [绑定函数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)，以便将适当的 `this` 值传递到 `growUp()` 函数。

箭头函数并不具备自己的 `this`; 使用附件执行上下文的 `this` 值。因此，在以下代码中，传递到 `setInterval` 的函数内的 `this` 与所附函数中的 `this` 具有相同的值：1。

```js
function Person() {
  this.age = 0;

  setInterval(() => {
    this.age++; // `this` properly refers to the person object
  }, 1000);
}

const p = new Person();
```
