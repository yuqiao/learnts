# Solving TypeScript Errors · 练习原题

[练习目录](index.md) · [来源与许可](../../../original/README.md)

## P001

**X 无法赋值给 Y**

检查用户偏好中的主题设置，沿类型诊断定位超出约定范围的值。

`src/001-x-is-not-assignable-to-y.problem.ts`

```ts
interface UserProfile {
  id: string;

  preferences: {
    theme: "light" | "dark";
  };
}

let user: UserProfile = {
  id: "123",
  preferences: {
    theme: "blue",
  },
};
```

## P002

**类型 Y 上不存在属性 X**

给用户增加年龄字段时出现报错。判断对象初始形状与后续写入之间的差异。

`src/002-property-x-does-not-exist-on-type-y.problem.ts`

```ts
const user = {
  name: "Matt",
};

user.age = 24;
```

## P003

**值可能为 null 或 undefined**

查询参数 id 可能缺失。检查调用字符串方法的前提，并确定缺失时的处理方式。

`src/003-possibly-null-or-undefined.problem.ts`

```ts
const searchParams = new URLSearchParams(window.location.search);

const id = searchParams.get("id");

console.log(id.toUpperCase());
```

## P004

**属性的类型不兼容**

检查路由数组各项的 component 属性，定位导致整个配置无法传入的那一项。

`src/004-types-of-property-are-incompatible.problem.ts`

```ts
const routingConfig = {
  routes: [
    {
      path: "home",
      component: "HomeComponent",
    },
    {
      path: "about",
      component: 12,
    },
    {
      path: "contact",
      component: "ContactComponent",
    },
  ],
};

const createRoutes = (config: {
  routes: {
    path: string;
    component: string;
  }[];
}) => {};

createRoutes(routingConfig);
```

## P005

**X 的类型是 unknown**

catch 中的值具有 unknown 类型。说明读取 message 需要哪些条件。

`src/005-x-is-of-type-unknown.problem.ts`

```ts
const somethingDangerous = () => {
  if (Math.random() > 0.5) {
    throw new Error("Oh dear!");
  }
};

try {
  somethingDangerous();
} catch (error) {
  console.log(error.message);
}
```

## P006

**无法用类型 X 的表达式索引 Y**

调用者传入任意商品名，而价格表只列出部分商品。让参数类型与查询行为相符。

`src/006-expression-of-type-x-cant-be-used-to-index-type-y.problem.ts`

```ts
const productPrices = {
  Apple: 1.2,
  Banana: 0.5,
  Orange: 0.8,
};

const getPrice = (productName: string) => {
  return productPrices[productName];
};
```

## P007

**属性 X 未初始化且无法确定构造函数一定会给它赋值**

检查构造 User 实例时 username 的初始化路径。

`src/007-property-x-has-no-initializer-and-is-not-definitely-assigned-in-the-constructor.problem.ts`

```ts
class User {
  private username: string;
}
```

## P008

**两种类型缺少重叠，类型转换可能有误**

对照 cat 的实际属性和 Dog 的要求，解释为什么直接断言会触发诊断。

`src/008-conversion-of-type-x-may-be-a-mistake-because-neither-type-overlaps-with-the-other.problem.ts`

```ts
interface Dog {
  bark: boolean;
}

let cat = { purr: true };

let dog = cat as Dog;
```

## P009

**无法重复声明块级作用域变量**

name 的声明与已有名字发生冲突。检查这个文件的作用域及项目配置。

`src/009-cannot-redeclare-block-scoped-variable.problem/index.ts`

```ts
const name = "Matt";
```

配套文件　`src/009-cannot-redeclare-block-scoped-variable.problem/package.json`

配套文件　`src/009-cannot-redeclare-block-scoped-variable.problem/tsconfig.json`

## P010

**找不到模块的声明文件**

检查 diff 模块的类型来源，找出运行时包可用而编译器找不到声明文件的原因。

`src/010-could-not-find-a-declaration-file-for-module.problem/index.ts`

```ts
import Diff from "diff";
```

配套文件　`src/010-could-not-find-a-declaration-file-for-module.problem/package.json`

配套文件　`src/010-could-not-find-a-declaration-file-for-module.problem/pnpm-lock.yaml`

配套文件　`src/010-could-not-find-a-declaration-file-for-module.problem/tsconfig.json`
