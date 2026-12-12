# 使用对象

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/working_with_objects/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/working_with_objects/index.md)

JavaScript 是在基于对象的范式上设计的。 对象是 [属性](https://developer.mozilla.org/en-US/docs/Glossary/Property/JavaScript) 的集合，属性是名称(或_key_)和值之间的关联。  属性的值可以是函数，在这种情况下，属性被称为 [方法](https://developer.mozilla.org/en-US/docs/Glossary/Method)。

JavaScript 中的对象，与许多其他编程语言一样，可以与现实生活中的对象进行比较。在 JavaScript 中，一个对象是一个独立实体，有属性和类型。以杯子为例比较。杯子是带有属性的天体。杯子具有颜色，设计，重量，材质等特征。同样，JavaScript 对象可以拥有属性，它定义了它们的特性。

除了在浏览器中预定义的对象之外，还可以定义自己的对象。 本章描述了如何使用对象，属性，和方法，以及如何创建自己的对象。

## 创建新对象

你可以使用 [对象初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer) 创建对象。或者，你可以先创建构造函数函数，然后通过与 `new` 运算符一起引用函数来即时生成对象。

### 使用对象初始化器

对象初始化器也称为_object literals_。 "对象初始化器"与 C++使用的术语一致。

使用对象初始化器的对象的语法是：

```js
const obj = {
  property1: value1, // property name may be an identifier
  2: value2, // or a number
  "property n": value3, // or a string
};
```

> 代码注释译文　属性名称可能是标识符 ｜ 数字 ｜ 或字符串键

冒号前的每个属性名称要么是一个标识符，一个数字字面量，要么是一个字符串字面量，每个 `valueN` 是一个被指定为属性名称的表达式。属性名称也可以是一个表达式;计算出的密钥需要用方括号包裹。[对象初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer) 参考文献中包含对语法的更详细解释。

在这个例子中，新创建的对象被分配到一个变量 `obj`——这是可选的。如果你不需要在其它地方提及此对象，你不需要将其指定为变量。(请注意，如果你在期望声明的位置出现对象，你可能需要将对象字面量置于括号内，以免将字面量与块语句混淆。)

对象初始化器是表达式，每个对象初始化器都会在显示的语句执行时生成新的对象。  同质对象初始化器创建了不同的对象，它们之间并不相互等价比较。

下列语句创建对象，并指定为变量 `x`，前提是且只有在表达式 `cond` 属实时：

```js
let x;
if (cond) {
  x = { greeting: "hi there" };
}
```

以下示例创建了带有三个属性的 `myHonda`。注意 `engine` 属性也是带有自身属性的天体。

```js
const myHonda = {
  color: "red",
  wheels: 4,
  engine: { cylinders: 4, size: 2.2 },
};
```

用初始化器创建的对象称为_plain object_，因为它们是 `Object` 的实例，但并非其他对象类型。一些对象类型有特殊的初始化语法——例如 [数组初始化器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Array_initializer) 和 [rgex 字面量常规](../regular_expressions/index.md)。

### 使用构造函数函数键

或者，你可以用这两个步骤创建对象：

1. 通过写入构造函数函数来定义对象类型。有个很强的公约，有很好的理由，使用大写字母的首字母。
2. 以 [`new`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) 创建对象实例。

要定义对象类型，请为指定其名称的对象类型创建函数，属性，和方法。例如，假设你想要为汽车创建一个对象类型。你想要将此对象的类型称为 `Car`，你想要它拥有属性用于制作，模型，和年份。为此，你将写下函数：

```js
function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
}
```

通知使用 `this` 根据传递到函数的值来指定对象的属性值。

现在，你可以创建一个名为 `myCar` 的对象如下：

```js
const myCar = new Car("Eagle", "Talon TSi", 1993);
```

此语句创建 `myCar` 并指定其属性的指定值。然后 `myCar.make` 的值是字符串 `"Eagle"`，`myCar.model` 是字符串 `"Talon TSi"`，`myCar.year` 是整数 `1993`，等等。  实参和参数的顺序应该相同。

你可以通过调用到 `new` 来创建任意一个 `Car` 对象的数量。例如，

```js
const randCar = new Car("Nissan", "300ZX", 1992);
const kenCar = new Car("Mazda", "Miata", 1990);
```

一个对象可以有一个属性，它本身是另一个对象。  例如，假设你定义一个名为 `Person` 的对象如下：

```js
function Person(name, age, sex) {
  this.name = name;
  this.age = age;
  this.sex = sex;
}
```

，然后将两个新的 `Person` 对象立即进行如下的：

```js
const rand = new Person("Rand McKinnon", 33, "M");
const ken = new Person("Ken Jones", 39, "M");
```

然后，可以重写 `Car` 的定义，以包含一个取 `Person` 对象的 `owner` 属性，如下：。

```js
function Car(make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner;
}
```

用于即时化新对象时，你然后使用以下方法：

```js
const car1 = new Car("Eagle", "Talon TSi", 1993, rand);
const car2 = new Car("Nissan", "300ZX", 1992, ken);
```

注意在创建新对象时，上述语句不是传递字面量字符串或整数值，而是传递对象 `rand` 和 `ken`，作为所有者的实参。 之后如果想要找到 `car2` 的主人的名字，可以访问以下属性：。

```js
car2.owner.name;
```

你总是可以在先前定义的对象中添加一个属性。例如，声明

```js
car1.color = "black";
```

将一个属性 `color` 添加到 `car1` 中，并指定其值为 `"black"`。但是，这不影响任何其他目标。要将新的属性添加到同类型的所有对象上，必须在 `Car` 对象类型的定义中添加属性。

你也可以使用 [`class`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) 语法代替 `function` 语法定义一个构造函数函数。 更多信息见 [类指南](../using_classes/index.md)。

### 使用对象。 create () 方法

也可以使用 `Object.create()` 方法来创建对象。  这个方法可能非常有用，因为它允许你为你想要创建的对象选择 [原型](../inheritance_and_the_prototype_chain/index.md) 对象，而无需定义构造函数函数。

```js
// Animal properties and method encapsulation
const animalProto = {
  type: "Invertebrates", // Default value of properties
  displayType() {
    // Method which will display the type of animal
    console.log(this.type);
  },
};

// Create a new animal type called `animal`
const animal = Object.create(animalProto);
animal.displayType(); // Logs: Invertebrates

// Create a new animal type called fish
const fish = Object.create(animalProto);
fish.type = "Fishes";
fish.displayType(); // Logs: Fishes
```

> 代码注释译文　动物属性和方法封装 ｜ 属性的默认值 ｜ 方法，将显示动物的类型。 ｜ 创建新动物类型，称为 `animal` ｜ 创建新动物类型叫做 fish

## 对象和属性

一个 JavaScript 对象有属性与之相关。 对象属性与变量基本相同，只是它们与对象相关，而不是 [范围](https://developer.mozilla.org/en-US/docs/Glossary/Scope). 对象的属性定义了对象的特性。

例如，这个例子创建了一个名为 `myCar` 的对象，其中属性命名为 `make`，`model`，`year`，其值设定为 `"Ford"`，`"Mustang"`，`1969`：

```js
const myCar = {
  make: "Ford",
  model: "Mustang",
  year: 1969,
};
```

和 JavaScript 变量一样，属性名称对大小写敏感。  属性名称只能是字符串或符号——所有密钥都是 [转换为字符串](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#string_coercion)，除非它们都是符号。  [数组指数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#array_indices) 实际上是属性，带有包含整数的字符串键。

### 访问属性

你可以用一个对象的属性名称访问它的属性。  [属性访问器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors) 分为两种语法：_dot 注释 _和 _bracket 注释 _。  例如，你可以访问 `myCar` 对象的属性如下：

```js
// Dot notation
myCar.make = "Ford";
myCar.model = "Mustang";
myCar.year = 1969;

// Bracket notation
myCar["make"] = "Ford";
myCar["model"] = "Mustang";
myCar["year"] = 1969;
```

> 代码注释译文　点标记 ｜ 括号标记

一个对象属性的名称可以是任意的 JavaScript 字符串或 [符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)，包括空的字符串。但是，你不能使用点标记来访问名称不是有效 JavaScript 标识符的属性。例如，一个属性名称，如果有空格或连字符，从数字开始，或持有在变量内部，只能使用括号标记来访问。当属性名称要动态确定时，即直到运行时才能确定时，这种标记也非常有用。实例如下：

```js
const myObj = {};
const str = "myString";
const rand = Math.random();
const anotherObj = {};

// Create additional properties on myObj
myObj.type = "Dot syntax for a key named type";
myObj["date created"] = "This key has a space";
myObj[str] = "This key is in variable str";
myObj[rand] = "A random number is the key here";
myObj[anotherObj] = "This key is object anotherObj";
myObj[""] = "This key is an empty string";

console.log(myObj);
// {
//   type: 'Dot syntax for a key named type',
//   'date created': 'This key has a space',
//   myString: 'This key is in variable str',
//   '0.6398914448618778': 'A random number is the key here',
//   '[object Object]': 'This key is object anotherObj',
//   '': 'This key is an empty string'
// }
console.log(myObj.myString); // 'This key is in variable str'
```

> 代码注释译文　在 myObj 上创建额外的属性 ｜ 类型：“ 名为类型的密钥的语法 ”， ｜ myString："这把钥匙在变量 str"，

在上述代码中，键 `anotherObj` 是对象，既不是字符串，也不是符号。  当它被添加到 `myObj` 时，JavaScript 会调用 `anotherObj` 的 `Object/toString` 方法，并将由此产生的字符串作为新的密钥。

你也可以访问变量中存储的字符串值的属性。变量必须用括号表示。在上述例子中，变量 `str` 持有 `"myString"`，而 `"myString"` 就是属性的名称。  因此，`myObj.str` 会以未定义的方式返回。

```js
str = "myString";
myObj[str] = "This key is in variable str";

console.log(myObj.str); // undefined

console.log(myObj[str]); // 'This key is in variable str'
console.log(myObj.myString); // 'This key is in variable str'
```

这使得可以访问运行时确定的任何属性：

```js
let propertyName = "make";
myCar[propertyName] = "Ford";

// access different properties by changing the contents of the variable
propertyName = "model";
myCar[propertyName] = "Mustang";

console.log(myCar); // { make: 'Ford', model: 'Mustang' }
```

> 代码注释译文　通过更改变量的内容访问不同的属性

然而，要注意使用方括号来访问名字由外部输入给出的属性。  这可能会让你的代码容易被 [对象注射攻击](https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/the-dangers-of-square-bracket-notation.md) 所感染。

一个对象的不存在的属性有值 `undefined`(而不是 [`null`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null))。

```js
myCar.nonexistentProperty; // undefined
```

### 假设属性

列出/反转对象有三种本生方法属性：

- [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 环。  这个方法穿过一个对象的所有可被假定的字符串属性以及它的原型链。
- `Object.keys()`。  这个方法返回一个数组，它只有对象 `myObj` 中可假设的自有字符串属性名称("键")，而不是原型链中的名称。
- `Object.getOwnPropertyNames()`。  此方法返回一个包含对象 `myObj` 中所有自有的字符串属性名称的数组，无论它们是否可被假定。

你可以使用括号中的 [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 标记来表示一个对象的所有可假设的属性。为了说明如何进行这项工作，以下函数在将对象和对象名称传递到实参时，将对象的属性显示为函数：1。

```js
function showProps(obj, objName) {
  let result = "";
  for (const i in obj) {
    // Object.hasOwn() is used to exclude properties from the object's
    // prototype chain and only show "own properties"
    if (Object.hasOwn(obj, i)) {
      result += `${objName}.${i} = ${obj[i]}\n`;
    }
  }
  console.log(result);
}
```

> 代码注释译文　对象。  hasOwn()用于将属性排除在对象的外 ｜ 原型链，仅显示“ own 属性 ”

"own 属性"一词是指对象的属性，但不包括原型链的。  因此，函数调用 `showProps(myCar, 'myCar')` 将打印如下：

```plain
myCar.make = Ford
myCar.model = Mustang
myCar.year = 1969
```

以上内容相当于：

```js
function showProps(obj, objName) {
  let result = "";
  Object.keys(obj).forEach((i) => {
    result += `${objName}.${i} = ${obj[i]}\n`;
  });
  console.log(result);
}
```

不存在任何当地办法来列出所有继承的财产，包括不可拥有的财产。然而，通过下列函数，可以做到这一点：

```js
function listAllProperties(myObj) {
  let objectToInspect = myObj;
  let result = [];

  while (objectToInspect !== null) {
    result = result.concat(Object.getOwnPropertyNames(objectToInspect));
    objectToInspect = Object.getPrototypeOf(objectToInspect);
  }

  return result;
}
```

更多信息见 [属性的可计性和所有权](../enumerability_and_ownership_of_properties/index.md)。

### 删除属性

你可以使用 [`delete`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/delete) 运算符删除非继承的属性。以下代码显示如何删除属性。

```js
// Creates a new object, myObj, with two properties, a and b.
const myObj = { a: 5, b: 12 };

// Removes the a property, leaving myObj with only the b property.
delete myObj.a;
console.log("a" in myObj); // false
```

> 代码注释译文　创建一个新对象，myObj，并有两个属性，a 和 b。 ｜ 删除 a 属性，仅留下 b 属性的 myObj。

## 继承

JavaScript 中的所有对象至少继承一个其他对象。  从中继承的对象被称为原型，继承的属性可以在构造函数的 `prototype` 对象中找到。 更多信息请参见 [继承和原型链](../inheritance_and_the_prototype_chain/index.md)。

### 定义一个类型的所有对象的属性

你可以使用 [`prototype`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype) 属性来添加一个属性，添加到通过特定 [构造函数](#使用构造函数函数键) 创建的所有对象中。这定义了属性，它由指定的类型的所有对象共享，而不是仅由对象的一例共享。以下代码在类型 `Car` 的所有对象中添加了 `color` 属性，然后从一个例 `car1` 读取属性的值。

```js
Car.prototype.color = "red";
console.log(car1.color); // "red"
```

## 定义方法

_方法_是和对象有关的函数，或者用不同的写法，方法是对象的属性，是函数。  方法是定义普通函数的方法，但必须将其指定为对象的属性。 详情请参见 [方法定义](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions). 一个例子是：

```js
objectName.methodName = functionName;

const myObj = {
  myMethod: function (params) {
    // do something
  },

  // this works too!
  myOtherMethod(params) {
    // do something else
  },
};
```

> 代码注释译文　做点什么吧 ｜ 这也很有效！ ｜ 做别的事

`objectName` 是已存在的对象，`methodName` 是你分配给方法的名称，`functionName` 是函数的名称。

然后，可以在对象的上下文中将方法称为：

```js
objectName.methodName(params);
```

方法一般在构造函数的 `prototype` 对象上定义，这样，同类型的所有对象都共享同方法。  例如，可以定义一个函数，用于格式化并显示先前定义的 `Car` 对象的属性。

```js
Car.prototype.displayCar = function () {
  const result = `A Beautiful ${this.year} ${this.make} ${this.model}`;
  console.log(result);
};
```

通知使用 `this` 来指代方法所属对象。  然后，可以将每个对象的 `displayCar` 方法称为：

```js
car1.displayCar();
car2.displayCar();
```

### 用于对象引用

JavaScript 有一个特殊的关键词，[`this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)，可以在方法内部使用它来指代当前对象。例如，假设你有两个对象，`manager` 和 `intern`。每个天体都有自己的 `name`，`age` 和 `job`。函数 `sayHi()` 中，注意使用 `this.name`。当加入 2 个对象时，同名函数会打印带有相应对象名称的信息。

```js
const manager = {
  name: "Karina",
  age: 27,
  job: "Software Engineer",
};
const intern = {
  name: "Tyrone",
  age: 21,
  job: "Software Engineer Intern",
};

function sayHi() {
  console.log(`Hello, my name is ${this.name}`);
}

// Add sayHi function to both objects
manager.sayHi = sayHi;
intern.sayHi = sayHi;

manager.sayHi(); // Hello, my name is Karina
intern.sayHi(); // Hello, my name is Tyrone
```

> 代码注释译文　在两个对象中添加 sayHi 函数 ｜ 你好，我叫卡琳娜，你好吗？ ｜ 你好，我叫泰龙

`this` 是函数调用的"隐藏参数"，通过在被调用的函数之前指定对象而传入。例如，在 `manager.sayHi()` 中，`this` 是 `manager` 对象，因为 `manager` 出现在函数 `sayHi()` 之前。如果从另一个对象访问相同的函数，`this` 也会改变。如果使用其他的方法来调用函数，如 `Function.prototype.call()` 或 `Reflect.apply()`，可以明确通过 `this` 作为实参的值。

## 定义获取器和设置器

[获取器](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get) 是和属性相关的函数，它获得特定的属性的值。  [设置](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set) 是和属性相关的函数，它设定了特定的属性的值。  它们合在一起可以间接地代表一个属性的值。

盖子和套子也可以

- [对象初始化器](#使用对象初始化器) 中定义，或
- 后添加到任何已存在的对象。

[对象初始化器](#使用对象初始化器) 内部，获取器和设定器的定义与普通 [方法](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions) 一样，但前缀为关键词 `get` 或 `set`. Geter 方法绝不能期望一个参数，而设置器方法则完全期望一个参数 (要设定的新值)。  例如：

```js
const myObj = {
  a: 7,
  get b() {
    return this.a + 1;
  },
  set c(x) {
    this.a = x / 2;
  },
};

console.log(myObj.a); // 7
console.log(myObj.b); // 8, returned from the get b() method
myObj.c = 50; // Calls the set c(x) method
console.log(myObj.a); // 25
```

> 代码注释译文　调用设定 c( x) 方法

`myObj` 天体的属性是：

- `myObj.a` — 一个数字
- `myObj.b` — 一个返回 `myObj.a` + 1 的获取器
- `myObj.c` — 一个设置器，将 `myObj.a` 的值设为 `myObj.c` 值的一半。

获取器和设置器也可以在创建后使用 `Object.defineProperties()` 方法的任意时间添加到对象上。此方法的第一个参数是你要定义获取器或设置器的对象。第二参数是一个对象，其属性名称是 Geter 或 setter 名称，其属性值是用于定义 Geter 或 setter 函数的对象。以下是一个定义前一个例子中使用的相同获取器和设定器的例子：

```js
const myObj = { a: 0 };

Object.defineProperties(myObj, {
  b: {
    get() {
      return this.a + 1;
    },
  },
  c: {
    set(x) {
      this.a = x / 2;
    },
  },
});

myObj.c = 10; // Runs the setter, which assigns 10 / 2 (5) to the 'a' property
console.log(myObj.b); // Runs the getter, which yields a + 1 or 6
```

> 代码注释译文　运行设置器，将 10 / 2 (5) 指定为 'a' 属性 ｜ 运行生成+1 或 6 的获取器

选择哪一种表格取决于你的编程风格和手头的任务。如果你可以更改原始对象的定义，你可能会通过原始初始化器定义获取器和设置器。这种形式比较紧凑和自然。然而，如果以后需要添加获取器和设置器——也许是因为你没有写入特定对象——那么第二个形式是唯一可能的形式。第二形式更能代表 JavaScript 的动态性质，但可以使代码难以读取和理解。

## 比较对象

在 JavaScript 中，对象是一个参考类型。  两个不同的对象是永远相等的，即使它们有相同的属性。  只比较同一对象的参考本身产生真实性。

```js
// Two variables, two distinct objects with the same properties
const fruit = { name: "apple" };
const anotherFruit = { name: "apple" };

fruit == anotherFruit; // return false
fruit === anotherFruit; // return false
```

> 代码注释译文　两个变量，两个不同的对象，同一个属性 ｜ 返回虚假

```js
// Two variables, a single object
const fruit = { name: "apple" };
const anotherFruit = fruit; // Assign fruit object reference to anotherFruit

// Here fruit and anotherFruit are pointing to same object
fruit == anotherFruit; // return true
fruit === anotherFruit; // return true

fruit.name = "grape";
console.log(anotherFruit); // { name: "grape" }; not { name: "apple" }
```

> 代码注释译文　2 变量，单个对象 ｜ 指定参考 anotherFruit 的水果对象 ｜ 这里的果实和 anotherFruit 指向同一个对象 ｜ 返回真实

关于比较运算符的更多信息，请参见 [平等操作符](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#equality_operators)。

## 另见

- [继承和原型链](../inheritance_and_the_prototype_chain/index.md)
- [类](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
