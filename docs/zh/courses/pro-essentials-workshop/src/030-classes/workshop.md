# Pro Essentials · 030-classes

Matt Pocock · [课程原包](../../../../../original/courses/pro-essentials-workshop.tar.gz) · [授权说明](../../../../../original/README.md) · [英文原文](../../../../../original/courses/pro-essentials-workshop/src/030-classes/workshop.md) · [译文目录](../../../../README.md)

# 快速练习

## 第 1 节

### 108 · 理解类

给 Canvas Node 类 2 属性，`x` 和 `y`。属性两个应该是只读。

https://www.typescriptlang.org/docs/handbook/2/classes.html#fields

### 109 · 类方法

在将节点移动到该位置的类中添加一个 `move` 方法。

https://www.typescriptlang.org/docs/handbook/2/classes.html#methods

### 110 · 构造函数接收实参

和函数一样，类可以接收实参，告诉他们该做什么。

在你的类中添加一个 `constructor`，并添加一个可选的首字母实参，使其接受 `{ x: number; y: number }` 的对象。

https://www.typescriptlang.org/docs/handbook/2/classes.html#constructors

### 111 · 取值方法 getter

在类中添加一个 `position` 调值，将始终与类中的 `x` 和 `y` 值同步。

https://www.typescriptlang.org/docs/handbook/2/classes.html#getters--setters

## 第 2 节

### 112 · 公有和私有属性

在 `x` 和 `y` 中添加一个修饰符，使其在类之外无法访问。

这里有两个可能的解决方案——一个是 TypeScript - 聚焦，一个是 JavaScript - 聚焦。  你喜欢哪一个？

### 114 · 继承其他类

我们的类已经变大了现在包含两组截然不同的行为——`#viewMode` 和 `#x`/`#y`。

1. 将与 `#x`，`#y`，`position` 和 `move` 相关的代码移动到单独的类中，称为 `Shape`。

2. 保持 `isHidden`，`isSelected`，`isVisible` 和 `#viewMode` 在 `CanvasNode` 中。

3. 使 `CanvasNode` 继承自 `Shape`，并修正任何出现的 TypeScript 错误。你需要知道 `super` 的情况！

https://www.typescriptlang.org/docs/handbook/2/classes.html#extends-clauses
