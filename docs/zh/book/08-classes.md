# 第 8 章　类

Matt Pocock · Total TypeScript Essentials · [CC BY-NC-SA 4.0](../../original/book/LICENSE.md) · [上一章](07-mutability.md) · [下一章](09-typescript-only-features.md) · [英文原文](../../original/book/08-classes.md) · [译文目录](../README.md)

JavaScript 中的类可以把数据和行为封装在一起。类是面向对象编程的基础，用来创建拥有属性和方法的对象。

你可以使用 `class` 关键字来定义一个类，然后使用 `new` 关键字来创建该类的实例。TypeScript 为类添加了静态类型检查，这有助于你发现错误并确保代码结构正确。

让我们从头开始构建一个类，看看它如何工作。

## 创建类

要创建一个类，你使用`class`关键字，接着是类的名称。类似类型和接口，惯例是将类名用PascalCase表示，即每个单词的首字母都大写。

我们将类似地开始创建 `Album` 类：

```ts twoslash
// @errors: 2564
class Album {
  title: string;
  artist: string;
  releaseYear: number;
}
```

此时，即使看起来像一个类型或接口，TypeScript 对类中的每个属性都给出错误。我们该如何解决这个问题？

### 添加构造函数

为了修复这些错误，我们需要为这个类添加一个 `constructor`。`constructor` 是一个特殊的方法，当创建类的新实例时会运行。它就是你设置对象初始状态的地方。

首先，我们添加一个构造函数，用于为`Album`类的属性赋值：

```typescript
class Album {
  title: string;
  artist: string;
  releaseYear: number;

  constructor() {
    this.title = "Loop Finding Jazz Records";
    this.artist = "Jan Jelinek";
    this.releaseYear = 2001;
  }
}
```

现在，当我们创建一个新的 `Album` 类实例时，我们可以访问在构造函数中设置的属性和值：

```typescript
const loopFindingJazzRecords = new Album();

console.log(loopFindingJazzRecords.title); // Output: Loop Finding Jazz Records
```

> 代码注释译文　输出：循环查找爵士乐记录

`new` 关键字创建 `Album` 类的新实例，构造函数设置我们类的属性的初始值。在此情况下，由于属性是硬编码的，`Album` 类的每个实例都将具有相同的值。

#### 类属性何时可以省略类型标注

如我们将看到的，TypeScript 可以通过类进行一些非常智能的类型推断。它能够从构造函数中我们赋值的地方推断出属性的类型，因此我们可以实际上删除一些类型标注。

```typescript
class Album {
  title;
  artist;
  releaseYear;

  constructor() {
    this.title = "Loop Finding Jazz Records";
    this.artist = "Jan Jelinek";
    this.releaseYear = 2001;
  }
}
```

然而，常会在类体中指定类型，因为它们可以作为类的快速文档。

### 给构造函数添加参数

我们可以使用构造函数来声明类的参数。这允许我们在创建类的新实例时传递值。

更新构造函数，使其接受一个 `opts` 参数，包含 `Album` 类的属性：

```typescript
// inside the Album class
constructor(opts: { title: string; artist: string; releaseYear: number }) {
 // ...
}
```

> 代码注释译文　专辑类内

在构造函数体内部，我们将 `this.title`、`this.artist` 和 `this.releaseYear` 分别赋值给 `opts` 参数的值。

```typescript
// inside the Album class
constructor(opts: { title: string; artist: string; releaseYear: number }) {
  this.title = opts.title;
  this.artist = opts.artist;
  this.releaseYear = opts.releaseYear;
}
```

> 代码注释译文　专辑类内

`this` 关键字指的是类的实例，用于访问类的属性和方法。

现在，当我们创建一个新的 `Album` 类实例时，可以传递一个包含我们想要设置的属性的对象。

```typescript
const loopFindingJazzRecords = new Album({
  title: "Loop Finding Jazz Records",
  artist: "Jan Jelinek",
  releaseYear: 2001,
});

console.log(loopFindingJazzRecords.title); // Output: Loop Finding Jazz Records
```

> 代码注释译文　输出：循环查找爵士乐记录

### 将类用作类型

TypeScript 类型系统的一个有趣特性是，类可以作为变量和函数参数的类型使用。语法与使用任何其他类型或接口时类似。

在这种情况下，我们将使用 `Album` 类型来类型 `album` 参数 of a `printAlbumInfo` 函数：

```typescript
function printAlbumInfo(album: Album) {
  console.log(
    `${album.title} by ${album.artist}, released in ${album.releaseYear}.`,
  );
}
```

我们可以调用该函数，并传入 `Album` 类的实例：

```typescript
printAlbumInfo(sixtyNineLoveSongsAlbum);

// Output: 69 Love Songs by The Magnetic Fields, released in 1999.
```

> 代码注释译文　产出：69 Love Songs by The Magnetic Fields，1999 年发行。

使用类作为类型是可能的，但更常见的是要求类实现特定的接口。

## 类的属性

现在，我们已经看到如何创建一个类并创建其新实例，接下来让我们更仔细地看看属性是如何工作的。

### 类属性初始化器

你可以在类体中直接为属性设置默认值。这些称为类属性初始化器。

```typescript
class Album {
  title = "Unknown Album";
  artist = "Unknown Artist";
  releaseYear = 0;
}
```

你可以用类型标注来组合它们：

```typescript
class Album {
  title: string = "Unknown Album";
  artist: string = "Unknown Artist";
  releaseYear: number = 0;
}
```

重要的是，类属性的初始化器在构造函数调用之前被解析。这意味着你可以通过在构造函数中赋值不同的值来覆盖默认值。

```typescript
class User {
  name = "Unknown User";

  constructor() {
    this.name = "Matt Pocock";
  }
}

const user = new User();

console.log(user.name); // Output: Matt Pocock
```

> 代码注释译文　产出：马特·波考克

### 只读类属性

如我们所见的，类型和接口中，`readonly` 关键字可以用于使属性不可变。这意味着一旦属性被设置，就不能再更改了：

```typescript
class Album {
  readonly title: string;
  readonly artist: string;
  readonly releaseYear: number;
}
```

### 可选类属性

我们也可以像处理对象一样，将属性标记为可选的，使用 `?:` 注解：

```typescript
class Album {
  title?: string;
  artist?: string;
  releaseYear?: number;
}
```

如我们从上面的缺乏错误可以看出，这意味着他们不需要在构造函数中设置。

### `public` 和 `private` 属性

`public` 和 `private` 关键字用于控制类属性的可见性和可访问性。

默认情况下，属性是`public`，这意味着它们可以从类外部访问。

如果想限制访问某些属性，可以将它们标记为 `private`。这意味着它们只能在类内部被访问。

例如，我们想给专辑类添加一个`rating`属性，该属性只在类内部使用：

```typescript
class Album {
  private rating = 0;
}
```

现在，如果我们从类之外尝试访问 `rating` 属性，TypeScript 会给我们一个错误：

```ts twoslash
// @errors: 2341
class Album {
  private rating = 0;
}

const loopFindingJazzRecords = new Album();
// ---cut---
console.log(loopFindingJazzRecords.rating);
```

然而，这并不防止它在运行时被访问——`private`只是编译时的类型标注。你可以使用`@ts-ignore`（我们稍后会查看）来抑制该错误，但仍可以访问该属性。

```typescript
// @ts-ignore
console.log(loopFindingJazzRecords.rating); // Output: 0
```

#### 运行时私有属性

要使运行时行为与声明一致，你也可以使用 `#` 前缀来标记一个属性为私有：

```typescript
class Album {
  #rating = 0;
}
```

`#` 语法行为与 `private` 相同，但属于 ECMAScript 标准的一部分，是一个较新的特征。  这意味着它可以用于 JavaScript 以及 TypeScript。

试图从类外部访问 `#` - 前缀属性将会导致语法错误：

```ts twoslash
// @errors: 18013
class Album {
  #rating = 0;
}

const loopFindingJazzRecords = new Album();
// ---cut---
console.log(loopFindingJazzRecords.#rating); // SyntaxError
```

尝试用动态字符串访问它将返回 `undefined` - 并且仍会引发 TypeScript 错误。

```ts twoslash
// @errors: 7053
class Album {
  #rating = 0;
}

const loopFindingJazzRecords = new Album();

// ---cut---
console.log(loopFindingJazzRecords["#rating"]); // Output: undefined
```

所以，如果你想确保一个属性是真正私有的，你应该使用 `#` 笨的语法。

## 类方法

与属性相同，类也可以包含方法。这些函数帮助表达类的行为，并可用于与公共属性和私有属性进行交互。

### 实现类方法

让我们为 `Album` 类添加一个 `printAlbumInfo` 方法，该方法将日志专辑的标题、艺术家和发布年份。

有几种技术可以为一个类添加方法。

第一种方式是遵循构造函数的相同模式，直接将方法添加到类体中：

```typescript
// inside of the Album class
printAlbumInfo() {
  console.log(`${this.title} by ${this.artist}, released in ${this.releaseYear}.`);
}
```

> 代码注释译文　专辑类内置

另一种方法是使用箭头函数来定义该方法：

```typescript
// inside of the Album class
printAlbumInfo = () => {
  console.log(
    `${this.title} by ${this.artist}, released in ${this.releaseYear}.`,
  );
};
```

> 代码注释译文　专辑类内置

一旦 `printAlbumInfo` 方法被添加，就可以调用它来记录专辑的信息：

```typescript
loopFindingJazzRecords.printAlbumInfo();

// Output: Loop Finding Jazz Records by Jan Jelinek, released in 2001.
```

> 代码注释译文　产出：Loop Finding Jazz Records by Jan Jelinek，2001 年发行。

#### 箭头函数与类方法的选择

箭头函数和类方法在行为上有所不同。不同之处在于 `this` 的处理方式。

这是运行时的 JavaScript 行为，因此略超出本书的范围。但出于有用性的考虑，这里是一个例子：

```typescript
class MyClass {
  location = "Class";

  arrow = () => {
    console.log("arrow", this);
  };

  method() {
    console.log("method", this);
  }
}

const myObj = {
  location: "Object",
  arrow: new MyClass().arrow,
  method: new MyClass().method,
};

myObj.arrow(); // { location: 'Class' }
myObj.method(); // { location: 'Object' }
```

在 `arrow` 方法中，`this` 被绑定到定义该方法的类的实例。在 `method` 方法中，`this` 被绑定到它被调用时的对象。

这在处理类时可能会引起一些问题，无论是 JavaScript 还是 TypeScript。

## 类的继承

类似地，我们也可以在 TypeScript 中扩展类。这允许你创建一个类的层次结构，这些类可以继承彼此的属性和方法，从而使你的代码更加组织化和可复用。

对于这个例子，我们回到我们的基本 `Album` 类，它将作为我们的基础类：

```typescript
class Album {
  title: string;
  artist: string;
  releaseYear: number;

  constructor(opts: { title: string; artist: string; releaseYear: number }) {
    this.title = title;
    this.artist = artist;
    this.releaseYear = releaseYear;
  }

  displayInfo() {
    console.log(
      `${this.title} by ${this.artist}, released in ${this.releaseYear}.`,
    );
  }
}
```

目标是创建一个名为 `SpecialEditionAlbum` 的类，该类继承自 `Album` 类，并添加一个 `bonusTracks` 属性。

### 扩展类

第一步是使用 `extends` 关键字来创建 `SpecialEditionAlbum` 类：

```typescript
class SpecialEditionAlbum extends Album {}
```

一旦添加了 `extends` 关键字，`SpecialEditionAlbum` 类中新增的任何属性或方法都会包括来自 `Album` 类的继承内容。例如，我们可以为 `SpecialEditionAlbum` 类添加一个 `bonusTracks` 属性：

```typescript
class SpecialEditionAlbum extends Album {
  bonusTracks: string[];
}
```

接下来，我们需要添加一个包含 `Album` 类中所有属性以及 `bonusTracks` 属性的构造函数。在扩展类时，构造函数需要注意几个重要事项。

首先，构造函数的参数应与父类中使用的形状一致。在此情况下，这是一个包含 `Album` 类所有属性以及新属性 `bonusTracks` 的 `opts` 对象。

第二，我们需要调用 `super()`。这是一个特殊的方法，用于调用父类的构造函数并设置它定义的属性。这很重要，以确保父类的属性被正确初始化。我们将 `opts` 传递给 `super()` 方法，然后设置 `bonusTracks` 属性：

```typescript
class SpecialEditionAlbum extends Album {
  bonusTracks: string[];

  constructor(opts: {
    title: string;
    artist: string;
    releaseYear: number;
    bonusTracks: string[];
  }) {
    super(opts);
    this.bonusTracks = opts.bonusTracks;
  }
}
```

现在我们已经设置了 `SpecialEditionAlbum` 类，就可以类似地创建一个新的实例，如同我们为 `Album` 类所做的那样：

```typescript
const plasticOnoBandSpecialEdition = new SpecialEditionAlbum({
  title: "Plastic Ono Band",
  artist: "John Lennon",
  releaseYear: 2000,
  bonusTracks: ["Power to the People", "Do the Oz"],
});
```

这种模式可以用于为 `SpecialEditionAlbum` 类添加更多的方法、属性和行为，同时保持 `Album` 类的属性和方法。

### `protected` 属性

除了 `public` 和 `private` 之外，还有一个第三种可见性修饰符叫做 `protected`。这个修饰符与 `private` 相似，但允许在继承该类的类中访问该属性。

例如，如果我们想制造 `Album` 类 `protected` 的 `title` 属性，我们可以这样做：

```typescript
class Album {
  protected title: string;
  // ...
}
```

现在，`title`属性可以从`SpecialEditionAlbum`类内部访问，而不是从类外部访问。

### 用 `override` 安全地重写方法

你可以通过扩展类时，如果在子类中尝试覆盖一个方法，就会遇到麻烦。让我们假定我们的 `Album` 类实现了 `displayInfo` 方法：

```typescript
class Album {
  // ...
  displayInfo() {
    console.log(
      `${this.title} by ${this.artist}, released in ${this.releaseYear}.`,
    );
  }
}
```

我们的 `SpecialEditionAlbum` 类也实现了 `displayInfo` 方法：

```typescript
class SpecialEditionAlbum extends Album {
  // ...
  displayInfo() {
    console.log(
      `${this.title} by ${this.artist}, released in ${this.releaseYear}.`,
    );
    console.log(`Bonus tracks: ${this.bonusTracks.join(", ")}`);
  }
}
```

这会覆盖 `Album` 类的 `displayInfo` 方法，添加对附加曲目的额外日志。

但如果我们把 `Album` 中的 `displayInfo` 方法改为 `displayAlbumInfo`，`SpecialEditionAlbum` 就不会自动更新，其覆盖的实现也将不再起作用。

为防止这种情况，你可以在子类中使用 `override` 关键字来表明你故意重写父类中的方法：

```typescript
class SpecialEditionAlbum extends Album {
  // ...
  override displayInfo() {
    console.log(
      `${this.title} by ${this.artist}, released in ${this.releaseYear}.`,
    );
    console.log(`Bonus tracks: ${this.bonusTracks.join(", ")}`);
  }
}
```

现在，如果 `Album` 类中的 `displayInfo` 方法被更改，TypeScript 会给出 `SpecialEditionAlbum` 类中的一个错误，让大家知道方法不再被压倒。

你也可以通过在 `tsconfig.json` 文件中将 `noImplicitOverride` 设置为 `true` 来实现。这将强制你在覆盖方法时总是指定 `override`。

```json
{
  "compilerOptions": {
    "noImplicitOverride": true
  }
}
```

### `implements` 关键字

在某些情况下，你希望一个类遵循特定的结构，为此，你可以使用 `implements` 关键字。

我们之前创建的 `SpecialEditionAlbum` 类向 `Album` 类添加了 `bonusTracks` 属性，但普通 `Album` 类没有 `trackList` 属性。

让我们创建一个接口，强制任何实现该接口的类都必须拥有一个 `trackList` 属性。

我们将接口命名为 `IAlbum`，并包括 `title`、`artist`、`releaseYear` 和 `trackList` 属性：

```typescript
interface IAlbum {
  title: string;
  artist: string;
  releaseYear: number;
  trackList: string[];
}
```

注意，`I` 前缀用于表示接口，而 `T` 前缀表示类型。并不强制使用这些前缀，但这是常见的匈牙利命名法，有助于在阅读代码时更清楚地了解该接口将被用于什么目的。我并不建议在所有接口和类型上都使用这种做法——仅在它们与同一名称的类冲突时才这样做。

创建了接口之后，我们可以使用 `implements` 关键字将它与 `Album` 类关联。

```ts twoslash
// @errors: 2420
interface IAlbum {
  title: string;
  artist: string;
  releaseYear: number;
  trackList: string[];
}

// ---cut---
class Album implements IAlbum {
  title: string;
  artist: string;
  releaseYear: number;

  constructor(opts: { title: string; artist: string; releaseYear: number }) {
    this.title = opts.title;
    this.artist = opts.artist;
    this.releaseYear = opts.releaseYear;
  }
}
```

因为 `Album` 类中缺少 `trackList` 属性，TypeScript 现在会给出错误。为了修复这个问题，需要将 `trackList` 属性添加到 `Album` 类中。一旦属性被添加，我们可以更新接口或相应地设置 getter 和 setter：

```typescript
class Album implements IAlbum {
  title: string;
  artist: string;
  releaseYear: number;
  trackList: string[];

  constructor(opts: {
    title: string;
    artist: string;
    releaseYear: number;
    trackList: string[];
  }) {
    this.title = opts.title;
    this.artist = opts.artist;
    this.releaseYear = opts.releaseYear;
    this.trackList = opts.trackList;
  }

  // ...
}
```

这让我们可以为 `Album` 类定义一个契约，强制该类的结构，并在早期帮助发现错误。

### 抽象类

另一种定义基础类的模式是使用 `abstract` 关键字。抽象类模糊了类型和运行时之间的界限。你可以这样声明一个抽象类：

```typescript
abstract class AlbumBase {}
```

你可以在此定义方法和行为，如同一个普通类：

```typescript
abstract class AlbumBase {
  title: string;
  artist: string;
  releaseYear: number;
  trackList: string[] = [];

  constructor(opts: { title: string; artist: string; releaseYear: number }) {
    this.title = opts.title;
    this.artist = opts.artist;
    this.releaseYear = opts.releaseYear;
  }

  addTrack(track: string) {
    this.trackList.push(track);
  }
}
```

但如果你尝试创建 `AlbumBase` 类的实例，TypeScript 会给你一个错误：

```ts twoslash
// @errors: 2511
abstract class AlbumBase {
  title: string;
  artist: string;
  releaseYear: number;
  trackList: string[] = [];

  constructor(opts: { title: string; artist: string; releaseYear: number }) {
    this.title = opts.title;
    this.artist = opts.artist;
    this.releaseYear = opts.releaseYear;
  }

  addTrack(track: string) {
    this.trackList.push(track);
  }
}

// ---cut---
const albumBase = new AlbumBase({
  title: "Unknown Album",
  artist: "Unknown Artist",
  releaseYear: 0,
});
```

相反，你需要创建一个继承自 `AlbumBase` 的类：

```typescript
class Album extends AlbumBase {
  // any extra functionality you want
}

const album = new Album({
  title: "Unknown Album",
  artist: "Unknown Artist",
  releaseYear: 0,
});
```

> 代码注释译文　任何你想要的额外功能

你将注意到，这个想法与实现接口类似，只不过抽象类也可以包含实现细节。

这意味着你可以稍微模糊类型和运行时之间的界限。你可以为一个类定义类型契约，但使其更易于复用。

#### 抽象方法

在我们的抽象类中，我们可以使用`abstract`关键字前缀一个方法，以指示任何继承该抽象类的类都必须实现该方法：

```typescript
abstract class AlbumBase {
  // ...other properties and methods

  abstract addReview(author: string, review: string): void;
}
```

现在，任何继承自 `AlbumBase` 的类都必须实现 `addReview` 方法：

```typescript
class Album extends AlbumBase {
  // ...other properties and methods

  addReview(author: string, review: string) {
    // ...implementation
  }
}
```

这为我们提供了另一个表达我们类结构的工具，确保它们符合特定的契约。

## 练习

### 练习 1 · 创建类

这里有一个名为 `CanvasNode` 的类，目前的功能与空对象相同。

```typescript
class CanvasNode {}
```

测试用例中，我们通过调用 `new CanvasNode()` 来实例化该类。

然而，由于我们期望它包含两个属性，具体为 `x` 和 `y`，每个的默认值为 `0`，出现了些错误：

```ts twoslash
// @errors: 2339
import { it, expect } from "vitest";

class CanvasNode {}

// ---cut---
it("Should store some basic properties", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.x).toEqual(0);
  expect(canvasNode.y).toEqual(0);

  // @ts-expect-error Property is readonly
  canvasNode.x = 10;

  // @ts-expect-error Property is readonly
  canvasNode.y = 20;
});
```

如`@ts-expect-error`注释所示，我们还期望这些属性为只读。

你的任务是实现 `CanvasNode` 类以满足这些要求。对于额外的练习，尝试在使用和不使用构造函数的情况下解决该挑战。

<Exercise title="练习 1: 创建类" filePath="/src/030-classes/108-understand-classes.problem.ts"></Exercise>

### 练习 2 · 实现类方法

在本练习中，我们简化了`CanvasNode`类，使其不再具有只读属性：

```typescript
class CanvasNode {
  x = 0;
  y = 0;
}
```

有测试用例可以证明可以将 `CanvasNode` 对象移动到新的位置：

```ts twoslash
// @errors: 2339
import { it, expect } from "vitest";
class CanvasNode {
  x = 0;
  y = 0;
}
// ---cut---
it("Should be able to move to a new location", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.x).toEqual(0);
  expect(canvasNode.y).toEqual(0);

  canvasNode.move(10, 20);

  expect(canvasNode.x).toEqual(10);
  expect(canvasNode.y).toEqual(20);
});
```

目前在`move`方法调用处存在错误，因为`CanvasNode`类没有`move`方法。

你的任务是为 `CanvasNode` 类添加一个 `move` 方法，该方法将 `x` 和 `y` 属性更新为新的位置。

<Exercise title="练习 2: 实现类方法" filePath="/src/030-classes/109-class-methods.problem.ts"></Exercise>

### 练习 3 · 实现 getter

让我们继续与 `CanvasNode` 类一起工作，该类现在有一个可选参数，重命名为 `position`。这个 `position` 是一个对象，取代了我们之前使用的单独的 `x` 和 `y`：

```typescript
class CanvasNode {
  x: number;
  y: number;

  constructor(position?: { x: number; y: number }) {
    this.x = position?.x ?? 0;
    this.y = position?.y ?? 0;
  }

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}
```

在这些测试用例中，访问 `position` 属性时出现错误，因为该属性目前不是 `CanvasNode` 类的属性：

```ts twoslash
// @errors: 2339
import { it, expect } from "vitest";

class CanvasNode {
  x: number;
  y: number;

  constructor(position?: { x: number; y: number }) {
    this.x = position?.x ?? 0;
    this.y = position?.y ?? 0;
  }

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

// ---cut---
it("Should be able to move", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.position).toEqual({ x: 0, y: 0 });

  canvasNode.move(10, 20);

  expect(canvasNode.position).toEqual({ x: 10, y: 20 });
});

it("Should be able to receive an initial position", () => {
  const canvasNode = new CanvasNode({
    x: 10,
    y: 20,
  });

  expect(canvasNode.position).toEqual({ x: 10, y: 20 });
});
```

你的任务是更新 `CanvasNode` 类，添加一个 `position` 的 getter，以便测试用例能够通过。

<Exercise title="练习 3: 实现一个获取器" filePath="/src/030-classes/111-getters.problem.ts"></Exercise>

### 练习 4 · 实现 setter

`CanvasNode` 类已经更新，使得 `x` 和 `y` 现在是私有属性：

```typescript
class CanvasNode {
  #x: number;
  #y: number;

  constructor(position?: { x: number; y: number }) {
    this.#x = position?.x ?? 0;
    this.#y = position?.y ?? 0;
  }

  // your `position` getter method here

  // move method as before
}
```

> 代码注释译文　你的 `position` 获取器方法在此 ｜ 将方法和以前一样移动

`x` 和 `y` 属性前面的 `#` 表示它们为 `readonly`，不能直接在类之外修改。  此外，当一个获取器没有设置器时，它的属性也会被作为 `readonly` 处理，如此测试用例所示：

```ts twoslash
// @errors: 2540
declare const canvasNode: {
  readonly position: { x: number; y: number };
};

// ---cut---
canvasNode.position = { x: 10, y: 20 };
```

你的任务是编写一个设置 `position` 属性的 setter，使得测试用例能够通过。

<Exercise title="练习 4: 实现一个设置器" filePath="/src/030-classes/113-setters.problem.ts"></Exercise>

### 练习 5 · 扩展类

这里我们有一个更复杂版本的 `CanvasNode` 类。

除了 `x` 和 `y` 属性外，该类现在还拥有一个 `viewMode` 属性，其类型为 `ViewMode`，可设置为 `hidden`、`visible` 或 `selected`：

```typescript
type ViewMode = "hidden" | "visible" | "selected";

class CanvasNode {
  x = 0;
  y = 0;
  viewMode: ViewMode = "visible";

  constructor(options?: { x: number; y: number; viewMode?: ViewMode }) {
    this.x = options?.x ?? 0;
    this.y = options?.y ?? 0;
    this.viewMode = options?.viewMode ?? "visible";
  }

  /* getter, setter, and move methods as before */
```

假設我们的应用有一个名为 `Shape` 的类，只需要 `x` 和 `y` 属性以及移动的能力。它并不需要 `viewMode` 属性或与其相关的逻辑。

你的任务是将 `CanvasNode` 类拆分为一个名为 `Shape` 的新类，将 `x` 和 `y` 属性分离出来。然后，`CanvasNode` 类应继承 `Shape` 类，并添加 `viewMode` 属性以及与之相关的逻辑。

如果你喜欢，可以使用一个 `abstract` 类来定义 `Shape`。

<Exercise title="练习 5: 扩展一个类" filePath="/src/030-classes/114-extending-other-classes.problem.ts"></Exercise>

### 解答 1 · 创建类

这里是一个满足要求的 `CanvasNode` 类示例：

```typescript
class CanvasNode {
  readonly x: number;
  readonly y: number;

  constructor() {
    this.x = 0;
    this.y = 0;
  }
}
```

没有构造函数的情况下，`CanvasNode` 类可以通过直接赋值来实现：

```typescript
class CanvasNode {
  readonly x = 0;
  readonly y = 0;
}
```

### 解答 2 · 实现类方法

`move` 方法可以实现为一个普通方法，也可以实现为箭头函数：

这里是常规方法：

```typescript
class CanvasNode {
  x = 0;
  y = 0;

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}
```

箭头函数：

```typescript
class CanvasNode {
  x = 0;
  y = 0;

  move = (x: number, y: number) => {
    this.x = x;
    this.y = y;
  };
}
```

如前一节所讨论的，使用箭头函数可以避免`this`带来的问题。

### 解答 3 · 实现 getter

这里是如何更新 `CanvasNode` 类以包含 `position` 属性的get方法：

```typescript
class CanvasNode {
  x: number;
  y: number;

  constructor(position?: { x: number; y: number }) {
    this.x = position?.x ?? 0;
    this.y = position?.y ?? 0;
  }

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  get position() {
    return { x: this.x, y: this.y };
  }
}
```

有了这个获取器，测试用例将通过。

记住，使用getter时，可以像访问类实例上的普通属性一样访问该属性：

```typescript
const canvasNode = new CanvasNode();
console.log(canvasNode.position.x); // 0
console.log(canvasNode.position.y); // 0
```

### 解答 4 · 实现 setter

这里是如何向 `CanvasNode` 类添加一个 `position` 设置器的方法：

```typescript
class CanvasNode {
  // inside the CanvasNode class
  set position(pos) {
    this.x = pos.x;
    this.y = pos.y;
  }
}
```

> 代码注释译文　坎瓦斯节点类

注意，我们不需要为 `pos` 参数添加类型，因为 TypeScript 可以根据 getter 返回类型来推断它。

### 解答 5 · 扩展类

新的 `Shape` 类将非常类似于原来的 `CanvasNode` 类：

```typescript
class Shape {
  #x: number;
  #y: number;

  constructor(options?: { x: number; y: number }) {
    this.#x = options?.x ?? 0;
    this.#y = options?.y ?? 0;
  }

  // position getter and setter methods

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }
}
```

> 代码注释译文　位置获取器和设置器方法

`CanvasNode` 类就会继承 `Shape` 类，并添加 `viewMode` 属性。构造函数也会被更新，以接受 `viewMode` 并调用 `super()` 来将 `x` 和 `y` 属性传递给 `Shape` 类。

```typescript
class CanvasNode extends Shape {
  #viewMode: ViewMode;

  constructor(options?: { x: number; y: number; viewMode?: ViewMode }) {
    super(options);
    this.#viewMode = options?.viewMode ?? "visible";
  }
}
```
