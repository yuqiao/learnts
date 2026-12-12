# 书籍配套 · 练习原题

[练习目录](index.md) · [来源与许可](../../../original/README.md)

## P010

**在浏览器中使用 TypeScript**

`src/010-typescript-in-the-build-process/010-typescript-in-the-browser.problem/example.ts`

```ts
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

配套文件　`src/010-typescript-in-the-build-process/010-typescript-in-the-browser.problem/index.html`

[题目说明](src/010-typescript-in-the-build-process/010-typescript-in-the-browser.problem/readme.md)

## P011

**把 TypeScript 编译为 JavaScript**

`src/010-typescript-in-the-build-process/011-compile-typescript-to-javascript.problem/example.ts`

```ts
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

配套文件　`src/010-typescript-in-the-build-process/011-compile-typescript-to-javascript.problem/index.html`

[题目说明](src/010-typescript-in-the-build-process/011-compile-typescript-to-javascript.problem/readme.md)

## P012

**tsc 监听模式**

配套文件　`src/010-typescript-in-the-build-process/012-tsc-watch-mode.problem/.gitignore`

`src/010-typescript-in-the-build-process/012-tsc-watch-mode.problem/example.ts`

```ts
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

配套文件　`src/010-typescript-in-the-build-process/012-tsc-watch-mode.problem/index.html`

[题目说明](src/010-typescript-in-the-build-process/012-tsc-watch-mode.problem/readme.md)

配套文件　`src/010-typescript-in-the-build-process/012-tsc-watch-mode.problem/tsconfig.json`

## P013

**指定编译输出目录**

配套文件　`src/010-typescript-in-the-build-process/013-compiling-to-a-directory.problem/.gitignore`

`src/010-typescript-in-the-build-process/013-compiling-to-a-directory.problem/example.ts`

```ts
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

配套文件　`src/010-typescript-in-the-build-process/013-compiling-to-a-directory.problem/index.html`

[题目说明](src/010-typescript-in-the-build-process/013-compiling-to-a-directory.problem/readme.md)

配套文件　`src/010-typescript-in-the-build-process/013-compiling-to-a-directory.problem/tsconfig.json`

## P014

**使用 Vite 创建前端应用**

配套文件　`src/010-typescript-in-the-build-process/014-setting-up-a-frontend-app-with-vite.problem/.gitignore`

`src/010-typescript-in-the-build-process/014-setting-up-a-frontend-app-with-vite.problem/example.ts`

```ts
const run = (message: string) => {
  console.log(message);
};

run("Hello!");
```

配套文件　`src/010-typescript-in-the-build-process/014-setting-up-a-frontend-app-with-vite.problem/index.html`

[题目说明](src/010-typescript-in-the-build-process/014-setting-up-a-frontend-app-with-vite.problem/readme.md)

配套文件　`src/010-typescript-in-the-build-process/014-setting-up-a-frontend-app-with-vite.problem/tsconfig.json`

## P015

**用 TypeScript 检查代码**

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/.gitignore`

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/index.html`

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/package.json`

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/pnpm-lock.yaml`

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/public/vite.svg`

[题目说明](src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/readme.md)

`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/src/counter.ts`

```ts
export function setupCounter(element: HTMLButtonElement) {
  let counter = 0;
  const setCounter = (count: number) => {
    counter = count;
    element.innerHTML = `count is ${counter}`;
  };
  element.addEventListener("click", () => setCounter(counter + 1));
  setCounter(0);
}
```

`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/src/main.ts`

```ts
import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <a href="https://vitejs.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`;

setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);
```

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/src/style.css`

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/src/typescript.svg`

`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/src/vite-env.d.ts`

```ts
/// <reference types="vite/client" />
```

配套文件　`src/010-typescript-in-the-build-process/015-typescript-as-a-linter.problem/tsconfig.json`

## P020

**函数参数的基本类型**

`src/015-essential-types-and-annotations/020-basic-types-with-function-parameters.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

// CODE

const add = (a: boolean, b: boolean) => {
  return a + b;
};

// TESTS

const result = add(1, 2);

type test = Expect<Equal<typeof result, number>>;
```

## P021

**为缺少标注的形参补上类型**

`src/015-essential-types-and-annotations/021-annotating-empty-parameters.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

// CODE

const concatTwoStrings = (a, b) => {
  return [a, b].join(" ");
};

// TESTS

const result = concatTwoStrings("Hello", "World");

type test = Expect<Equal<typeof result, string>>;
```

## P022

**基本类型练习**

`src/015-essential-types-and-annotations/022-all-types.problem.ts`

```ts
let example1: string = "Hello World!";
let example2: string = 42;
let example3: string = true;
let example4: string = Symbol();
let example5: string = 123n;
```

## P023

**可选函数参数**

`src/015-essential-types-and-annotations/023-optional-function-parameters.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

const concatName = (first: string, last: string) => {
  if (!last) {
    return first;
  }

  return `${first} ${last}`;
};

const result = concatName("John", "Doe");

type test = Expect<Equal<typeof result, string>>;

const result2 = concatName("John");

type test2 = Expect<Equal<typeof result2, string>>;
```

## P024

**参数默认值**

`src/015-essential-types-and-annotations/024-default-parameters.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

import { expect, it } from "vitest";

const concatName = (first: string, last?: string) => {
  if (!last) {
    return first;
  }

  return `${first} ${last}`;
};

it("should return the full name", () => {
  const result = concatName("John", "Doe");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Doe");
});

it("should return the first name", () => {
  const result = concatName("John");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Pocock");
});
```

- 将全名返回
- 返回首字母时

## P025

**对象字面量类型**

`src/015-essential-types-and-annotations/025-object-literal-types.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const concatName = (user) => {
  return `${user.first} ${user.last}`;
};

it("should return the full name", () => {
  const result = concatName({
    first: "John",
    last: "Doe",
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Doe");
});
```

- 将全名返回

## P026

**可选属性类型**

`src/015-essential-types-and-annotations/026-optional-property-types.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

// CODE

const concatName = (user: { first: string; last: string }) => {
  if (!user.last) {
    return user.first;
  }
  return `${user.first} ${user.last}`;
};

// TESTS

it("should return the full name", () => {
  const result = concatName({
    first: "John",
    last: "Doe",
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Doe");
});

it("should only return the first name if last name not provided", () => {
  const result = concatName({
    first: "John",
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John");
});
```

- 将全名返回
- 仅应在未提供姓的情况下返回姓

## P027

**type 关键字**

`src/015-essential-types-and-annotations/027-type-keyword.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const getRectangleArea = (rectangle: { width: number; height: number }) => {
  return rectangle.width * rectangle.height;
};

const getRectanglePerimeter = (rectangle: {
  width: number;
  height: number;
}) => {
  return 2 * (rectangle.width + rectangle.height);
};

it("should return the area of a rectangle", () => {
  const result = getRectangleArea({
    width: 10,
    height: 20,
  });

  type test = Expect<Equal<typeof result, number>>;

  expect(result).toEqual(200);
});

it("should return the perimeter of a rectangle", () => {
  const result = getRectanglePerimeter({
    width: 10,
    height: 20,
  });

  type test = Expect<Equal<typeof result, number>>;

  expect(result).toEqual(60);
});
```

- 返回矩形区域
- 返回矩形的周界

## P028

**数组**

`src/015-essential-types-and-annotations/028-arrays.problem.ts`

```ts
// CODE

// How do we type 'items' in the ShoppingCart?
type ShoppingCart = {
  userId: string;
};

// TESTS

const processCart = (cart: ShoppingCart) => {
  // Do something with the cart in here
};

processCart({
  userId: "user123",
  items: ["item1", "item2", "item3"],
});
```

- 购物中心里类型"物品"怎么样？
- 帮我把车开过来

## P029

**对象数组**

`src/015-essential-types-and-annotations/029-arrays-of-objects.problem.ts`

```ts
type Recipe = {
  title: string;
  instructions: string;
};

const processRecipe = (recipe: Recipe) => {
  // Do something with the recipe in here
};

processRecipe({
  title: "Chocolate Chip Cookies",
  ingredients: [
    { name: "Flour", quantity: "2 cups" },
    { name: "Sugar", quantity: "1 cup" },
  ],
  instructions: "...",
});
```

- 做点什么，在这里的食谱

## P030

**函数的剩余参数**

`src/015-essential-types-and-annotations/030-rest-parameters-of-functions.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

export function concatenate(...strings) {
  return strings.join("");
}

it("should concatenate strings", () => {
  const result = concatenate("Hello", " ", "World");
  expect(result).toEqual("Hello World");

  type test = Expect<Equal<typeof result, string>>;
});
```

- 将字符串连接到

## P031

**元组**

`src/015-essential-types-and-annotations/031-tuples.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

const setRange = (range: Array<number>) => {
  const x = range[0];
  const y = range[1];

  // Do something with x and y in here

  // x and y should both be numbers!
  type tests = [
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
  ];
};

setRange([0, 10]);

// @ts-expect-error string is not assignable to number
setRange([0, "10"]);

// @ts-expect-error too few arguments
setRange([0]);

// @ts-expect-error too many arguments
setRange([0, 10, 20]);
```

- 做一些与 x 和 y 在这里
- 两者都应该是数字！

## P032

**元组的可选成员**

`src/015-essential-types-and-annotations/032-optional-members-of-tuples.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

const goToLocation = (coordinates: Array<number>) => {
  const latitude = coordinates[0];
  const longitude = coordinates[1];
  const elevation = coordinates[2];

  // Do something with latitude, longitude, and elevation in here

  type tests = [
    Expect<Equal<typeof latitude, number>>,
    Expect<Equal<typeof longitude, number>>,
    Expect<Equal<typeof elevation, number | undefined>>,
  ];
};

goToLocation([10, 20]);

// @ts-expect-error string is not assignable to number
goToLocation([10, "20"]);

goToLocation([10, 20, 30]);
```

- 做点什么，有纬度，经度，高地在这里

## P032-5

**any 的行为**

`src/015-essential-types-and-annotations/032.5-any.problem.ts`

```ts
import { expect, it } from "vitest";

const handleFormData = (e: any) => {
  e.preventDefault();
  const data = new FormData(e.terget);
  const value = Object.fromEntries(data.entries());
  return value;
};

it("Should handle a form submit", () => {
  const form = document.createElement("form");
  form.innerHTML = `
    <input name="name" value="John Doe" />
  `;

  form.onsubmit = (e) => {
    const value = handleFormData(e);
    expect(value).toEqual({ name: "John Doe" });
  };

  form.requestSubmit();

  expect.assertions(1);
});
```

- 处理提交表单的操作

## P033

**函数类型**

`src/015-essential-types-and-annotations/033-function-types.problem.ts`

```ts
type User = {
  id: string;
  name: string;
};

const modifyUser = (users: User[], id: string, makeChange) => {
  return users.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }
    return u;
  });
};

const users: User[] = [
  { id: "1", name: "John" },
  { id: "2", name: "Jane" },
];

modifyUser(users, "1", (user) => {
  return { ...user, name: "Waqas" };
});

modifyUser(
  users,
  "1",
  // @ts-expect-error
  (user) => {
    return { ...user, name: 123 };
  },
);
```

## P034

**返回 void 的函数**

`src/015-essential-types-and-annotations/034-functions-returning-void.problem.ts`

```ts
const addClickEventListener = (listener) => {
  document.addEventListener("click", listener);
};

addClickEventListener(() => {
  console.log("Clicked!");
});

addClickEventListener(
  // @ts-expect-error
  "abc",
);
```

## P034-5

**void 和 undefined**

`src/015-essential-types-and-annotations/034.5-void-vs-undefined.problem.ts`

```ts
const acceptsCallback = (callback: () => undefined) => {
  callback();
};

const returnString = () => {
  return "Hello!";
};

acceptsCallback(returnString);
```

## P035

**指定 Set 的类型参数**

`src/015-essential-types-and-annotations/035-pass-types-to-set.problem.ts`

```ts
// CODE

const userIds = new Set();

// TESTS

userIds.add(1);
userIds.add(2);
userIds.add(3);

// @ts-expect-error
userIds.add("123");
// @ts-expect-error
userIds.add({ name: "Max" });
```

## P036

**指定 Map 的类型参数**

`src/015-essential-types-and-annotations/036-pass-types-to-map.problem.ts`

```ts
// CODE

const userMap = new Map();

// TESTS

userMap.set(1, { name: "Max", age: 30 });
userMap.set(2, { name: "Manuel", age: 31 });

// @ts-expect-error
userMap.set("3", { name: "Anna", age: 29 });

// @ts-expect-error
userMap.set(3, "123");
```

## P037

**JSON.parse 的类型实参限制**

`src/015-essential-types-and-annotations/037-json-parse-cant-receive-type-arguments.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const parsedData = JSON.parse<{
  name: string;
  age: number;
}>('{"name": "Alice", "age": 30}');

type test = Expect<
  Equal<
    typeof parsedData,
    {
      name: string;
      age: number;
    }
  >
>;

it("Should be the correct shape", () => {
  expect(parsedData).toEqual({
    name: "Alice",
    age: 30,
  });
});
```

- 应该是正确的形状

## P038

**异步函数的类型**

`src/015-essential-types-and-annotations/038-type-async-functions.problem.ts`

```ts
import { Expect, Equal } from "@total-typescript/helpers";

async function fetchData() {
  const response = await fetch("https://api.example.com/data");
  const data = await response.json();
  return data;
}

const example = async () => {
  const data = await fetchData();

  type test = Expect<Equal<typeof data, number>>;
};
```

## P041

**悬停查看函数调用**

`src/016.5-ide-superpowers/041-hovering-a-function-call.problem.ts`

```ts
const element = document.getElementById(12);
```

## P042

**用 TSDoc 注释提供悬停说明**

`src/016.5-ide-superpowers/042-adding-tsdoc-comments-for-hovers.problem.ts`

```ts
const myFunction = (a: number, b: number) => {
  return a + b;
};
```

## P044

**手动触发自动补全**

`src/016.5-ide-superpowers/044-manually-triggering-autocomplete.problem.ts`

```ts
type MyObj = {
  foo: string;
  bar: number;
  baz: boolean;
};

const acceptsObj = (obj: MyObj) => {};

acceptsObj({
  // Autocomplete in here!
});

document.addEventListener(
  // Autocomplete this string!
  "",
  (event) => {
    console.log(event);
  },
);
```

- 进到自动补全！
- 自动补全这个字符串！

## P048

**自动导入**

`src/016.5-ide-superpowers/048-auto-import.problem.ts`

```ts
const expirationTimes = [
  SESSION_EXPIRATION_TIME,
  SESSION_EXPIRATION_TIME_IN_SECONDS,
  SESSION_EXPIRATION_TIME_IN_MINUTES,
  SESSION_EXPIRATION_TIME_IN_HOURS,
];
```

## P049

**整理导入**

`src/016.5-ide-superpowers/049-organize-imports.problem.ts`

```ts
import {
  MAX_PAGE,
  DEFAULT_COLOR,
  DEFAULT_FILTER,
  DEFAULT_PAGE,
  DEFAULT_SORT,
  DEFAULT_USERNAME,
  FILTER_OPTIONS,
} from "./dummy-import-2";

const handlePage = (page: number) => {
  if (page > MAX_PAGE) {
    console.log("Page is too large!");
  }
};
```

## P050

**重构**

`src/016.5-ide-superpowers/050-refactor.problem.ts`

```ts
const func = () => {
  // Refactor this to be its own function
  const randomPercentage = `${(Math.random() * 100).toFixed(2)}%`;
  console.log(randomPercentage);
};
```

- 重构这是它自己的函数

## P053

**联合类型入门**

`src/018-unions-and-narrowing/053-introduction-to-unions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

function getUsername(username: string) {
  if (username !== null) {
    return `User: ${username}`;
  } else {
    return "Guest";
  }
}

// TESTS

const result = getUsername("Alice");
type test = Expect<Equal<typeof result, string>>;

const result2 = getUsername(null);
type test2 = Expect<Equal<typeof result2, string>>;
```

## P054

**字面量类型**

`src/018-unions-and-narrowing/054-literal-types.problem.ts`

```ts
function move(direction: string, distance: number) {
  // Move the specified distance in the given direction
}

// TESTS

move("up", 10);
move("left", 5);

move(
  // @ts-expect-error - "up-right" is not a valid direction
  "up-right",
  10,
);

move(
  // @ts-expect-error - "down-left" is not a valid direction
  "down-left",
  20,
);

move(
  "up",
  // @ts-expect-error - "20" is not a valid distance
  "20",
);
```

- 将指定距离移到指定方向

## P055

**组合多个联合类型**

`src/018-unions-and-narrowing/055-combining-unions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type HttpCode = "400" | "401" | "404" | "500" | "200" | "201" | "204";

const handleErrorCase = (code: string) => {
  // An imaginary function where we only handle the errors

  type test = Expect<Equal<typeof code, "400" | "401" | "404" | "500">>;
};

const handleSuccessCase = (code: string) => {
  // An imaginary function where we only handle the success cases

  type test = Expect<Equal<typeof code, "200" | "201" | "204">>;
};

const handleAllCase = (code: HttpCode) => {
  // An imaginary function where we handle all the cases

  type test = Expect<
    Equal<typeof code, "200" | "201" | "204" | "400" | "401" | "404" | "500">
  >;
};
```

- 一个虚构的函数，我们只处理错误
- 想象中的函数，我们只处理成功的案例
- 想象中的函数，我们处理所有案件

## P059

**用 if 语句收窄类型**

`src/018-unions-and-narrowing/059-narrowing-with-if-statements.problem.ts`

```ts
import { expect, it } from "vitest";

function validateUsername(username: string | null): boolean {
  // Rewrite this function to make the error go away
  return username.length > 5;

  return false;
}

it("should return true for valid usernames", () => {
  expect(validateUsername("Matt1234")).toBe(true);

  expect(validateUsername("Alice")).toBe(false);
  expect(validateUsername("Bob")).toBe(false);
});

it("Should return false for null", () => {
  expect(validateUsername(null)).toBe(false);
});
```

- 重写此函数以让错误消失
- 返回真实的用户名
- 无效时应返回假

## P061

**Map.has 对 Map.get 返回类型的影响**

`src/018-unions-and-narrowing/061-map-has-doesnt-narrow-map-get.problem.ts`

```ts
type Event = {
  message: string;
};

const processUserMap = (eventMap: Map<string, Event>) => {
  if (eventMap.has("error")) {
    const message = eventMap.get("error").message;

    throw new Error(message);
  }
};
```

## P062

**抛出错误以收窄类型**

`src/018-unions-and-narrowing/062-throwing-errors-to-narrow.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const appElement = document.getElementById("app");

// How do I ensure that appElement is defined?

type Test = Expect<Equal<typeof appElement, HTMLElement>>;
```

- 我如何确保 appElement 的定义？

## P064

**用 in 检查属性并收窄类型**

`src/018-unions-and-narrowing/064-narrowing-with-in-statements.problem.ts`

```ts
import { expect, it } from "vitest";

type APIResponse =
  | {
      data: {
        id: string;
      };
    }
  | {
      error: string;
    };

const handleResponse = (response: APIResponse) => {
  // How do we check if 'data' is in the response?
  if (true) {
    return response.data.id;
  } else {
    throw new Error(response.error);
  }
};

it("Should handle a response with data", () => {
  const response = {
    data: {
      id: "123",
    },
  };

  expect(handleResponse(response)).toBe("123");
});

it("Should handle a response with an error", () => {
  const response = {
    error: "Something went wrong",
  };

  expect(() => handleResponse(response)).toThrow("Something went wrong");
});
```

- 如何检查数据是否在回应中？
- 应处理有数据的回复
- 处理错误的响应时应当

## P065-5

**用 instanceof 收窄类型**

`src/018-unions-and-narrowing/065.5-narrowing-with-instanceof-statements.problem.ts`

```ts
const somethingDangerous = () => {
  if (Math.random() > 0.5) {
    throw new Error("Something went wrong");
  }

  return "all good";
};

try {
  somethingDangerous();
} catch (error) {
  // How do we change this code to make it
  // not show a red squiggly?
  if (true) {
    console.error(error.message);
  }
}
```

- 我们如何改变这个代码使之
- 红的不露出脸吗？

## P066

**将 unknown 收窄为具体的值**

`src/018-unions-and-narrowing/066-narrowing-unknown-to-a-value.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const parseValue = (value: unknown) => {
  if (true) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};

it("Should handle a { data: { id: string } }", () => {
  const result = parseValue({
    data: {
      id: "123",
    },
  });

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toBe("123");
});

it("Should error when anything else is passed in", () => {
  expect(() => parseValue("123")).toThrow("Parsing error!");
  expect(() => parseValue(123)).toThrow("Parsing error!");
});
```

- 处理 {数据 { id：字符串}}}
- 其它东西传入时是否发生错误

## P067-5

**never 数组**

`src/018-unions-and-narrowing/067.5-never-array.problem.ts`

```ts
const shoppingCart = {
  items: [],
};

console.log(shoppingCart.items);

shoppingCart.items.push("Apple");
shoppingCart.items.push("Banana");
```

## P068

**使用返回 never 的函数收窄类型**

`src/018-unions-and-narrowing/068-returning-never-to-narrow.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const throwError = (message: string): undefined => {
  throw new Error(message);
};

const handleSearchParams = (params: { id?: string }) => {
  const id = params.id || throwError("No id provided");

  type test = Expect<Equal<typeof id, string>>;

  return id;
};
```

## P071

**不同作用域里的类型收窄**

`src/018-unions-and-narrowing/071-narrowing-in-different-scopes.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) => user.name.includes(searchParams.name));
  }

  return users;
};

it("Should find the exact name", () => {
  const result = findUsersByName(
    {
      name: "Bob",
    },
    [
      {
        id: "1",
        name: "Bob",
      },
      {
        id: "2",
        name: "Alice",
      },
    ],
  );

  expect(result).toEqual([
    {
      id: "1",
      name: "Bob",
    },
  ]);

  type test = Expect<Equal<typeof result, { id: string; name: string }[]>>;
});
```

- 应该找到确切的名字

## P072-5

**可复用的类型守卫**

`src/018-unions-and-narrowing/072.5-reusable-type-guards.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { describe, expect, it } from "vitest";

const joinNames = (value: unknown) => {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value.join(" ");
  }

  throw new Error("Parsing error!");
};

const createSections = (value: unknown) => {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value.map((item) => `Section: ${item}`);
  }

  throw new Error("Parsing error!");
};

describe("joinNames", () => {
  it("Should handle an array of strings", () => {
    const result = joinNames(["John", "Doe"]);

    type test = Expect<Equal<typeof result, string>>;

    expect(result).toBe("John Doe");
  });

  it("Should error when anything else is passed in", () => {
    expect(() => joinNames("John")).toThrow("Parsing error!");
    expect(() => joinNames(123)).toThrow("Parsing error!");
  });
});

describe("createSections", () => {
  it("Should handle an array of strings", () => {
    const result = createSections(["John", "Doe"]);

    type test = Expect<Equal<typeof result, string[]>>;

    expect(result).toEqual(["Section: John", "Section: Doe"]);
  });

  it("Should error when anything else is passed in", () => {
    expect(() => createSections("John")).toThrow("Parsing error!");
    expect(() => createSections(123)).toThrow("Parsing error!");
  });
});
```

- joinNames
- 应处理字符串中的数组
- 其它东西传入时是否发生错误
- createSections

## P074

**可辨识联合类型入门**

`src/018-unions-and-narrowing/074-intro-to-discriminated-unions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type Shape = {
  kind: string;
  radius?: number;
  sideLength?: number;
};

function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}

it("Should calculate the area of a circle", () => {
  const result = calculateArea({
    kind: "circle",
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});

it("Should calculate the area of a square", () => {
  const result = calculateArea({
    kind: "square",
    sideLength: 5,
  });

  expect(result).toBe(25);

  type test = Expect<Equal<typeof result, number>>;
});
```

- 计算圆形区域
- 计算方块的面积

## P075

**解构可辨识联合类型**

`src/018-unions-and-narrowing/075-destructuring-a-discriminated-union.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

function calculateArea({ kind, radius, sideLength }: Shape) {
  if (kind === "circle") {
    return Math.PI * radius * radius;
  } else {
    return sideLength * sideLength;
  }
}

it("Should calculate the area of a circle", () => {
  const result = calculateArea({
    kind: "circle",
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});

it("Should calculate the area of a square", () => {
  const result = calculateArea({
    kind: "square",
    sideLength: 5,
  });

  expect(result).toBe(25);

  type test = Expect<Equal<typeof result, number>>;
});
```

- 计算圆形区域
- 计算方块的面积

## P076

**用 switch 收窄可辨识联合类型**

`src/018-unions-and-narrowing/076-narrowing-a-discriminated-union-with-a-switch-statement.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}

it("Should calculate the area of a circle", () => {
  const result = calculateArea({
    kind: "circle",
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});

it("Should calculate the area of a square", () => {
  const result = calculateArea({
    kind: "square",
    sideLength: 5,
  });

  expect(result).toBe(25);

  type test = Expect<Equal<typeof result, number>>;
});
```

- 计算圆形区域
- 计算方块的面积

## P078

**解构可辨识元组**

`src/018-unions-and-narrowing/078-destructuring-a-discriminated-tuple.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type User = {
  id: string;
};

type ApiResponse = [string, User[] | string];

async function fetchData(): Promise<ApiResponse> {
  try {
    const response = await fetch("https://api.example.com/data");
    if (!response.ok) {
      return [
        "error",
        // Imagine some improved error handling here
        "An error occurred",
      ];
    }

    const data = await response.json();
    return ["success", data];
  } catch (error) {
    return ["error", "An error occurred"];
  }
}

async function exampleFunc() {
  const [status, value] = await fetchData();

  if (status === "success") {
    console.log(value);
    type test = Expect<Equal<typeof value, User[]>>;
  } else {
    console.error(value);

    type test = Expect<Equal<typeof value, string>>;
  }
}
```

- 想象一下这里一些改进了的错误处理

## P079

**布尔值作为判别字段**

`src/018-unions-and-narrowing/079-discriminated-booleans.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type User = {
  id: string;
};

type ApiResponse = [boolean, User[] | string];

async function fetchData(): Promise<ApiResponse> {
  try {
    const response = await fetch("https://api.example.com/data");
    if (!response.ok) {
      return [
        false,
        // Imagine more detailed error handling here
        "An error occurred",
      ];
    }

    const data = await response.json();
    return [true, data];
  } catch (error) {
    return [false, "An error occurred"];
  }
}

async function exampleFunc() {
  const [succeeded, value] = await fetchData();

  if (succeeded) {
    console.log(value);
    type test = Expect<Equal<typeof value, User[]>>;
  } else {
    console.error(value);

    type test = Expect<Equal<typeof value, string>>;
  }
}
```

- 想象这里更详细的错误处理

## P080

**可辨识联合类型的默认值**

`src/018-unions-and-narrowing/080-adding-defaults-to-discriminated-union.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type Circle = {
  kind: "circle";
  radius: number;
};

type Square = {
  kind: "square";
  sideLength: number;
};

type Shape = Circle | Square;

function calculateArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius * shape.radius;
  } else {
    return shape.sideLength * shape.sideLength;
  }
}

it("Should calculate the area of a circle", () => {
  const result = calculateArea({
    kind: "circle",
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});

it("Should calculate the area of a square", () => {
  const result = calculateArea({
    kind: "square",
    sideLength: 5,
  });

  expect(result).toBe(25);

  type test = Expect<Equal<typeof result, number>>;
});

it("Should calculate the area of a circle when no kind is passed", () => {
  const result = calculateArea({
    radius: 5,
  });

  expect(result).toBe(78.53981633974483);

  type test = Expect<Equal<typeof result, number>>;
});
```

- 计算圆形区域
- 计算方块的面积
- 在一个圆形没有通过时，计算出其区域

## P081

**用交叉类型扩展对象**

`src/020-objects/081-extend-object-using-intersections.problem.ts`

```ts
import { Extends, Expect } from "@total-typescript/helpers";

type User = {
  id: string;
  createdAt: Date;
  name: string;
  email: string;
};

type Product = {
  id: string;
  createdAt: Date;
  name: string;
  price: number;
};

type tests = [
  Expect<
    Extends<
      {
        id: string;
        createdAt: Date;
        name: string;
        email: string;
      },
      User
    >
  >,
  Expect<
    Extends<
      {
        id: string;
        createdAt: Date;
        name: string;
        price: number;
      },
      Product
    >
  >,
];
```

## P082

**用接口扩展对象**

`src/020-objects/082-extend-object-using-interfaces.problem.ts`

```ts
import { Extends, Expect } from "@total-typescript/helpers";

type BaseEntity = {
  id: string;
  createdAt: Date;
};

type User = {
  name: string;
  email: string;
} & BaseEntity;

type Product = {
  name: string;
  price: number;
} & BaseEntity;

type tests = [
  Expect<
    Extends<
      {
        id: string;
        createdAt: Date;
        name: string;
        email: string;
      },
      User
    >
  >,
  Expect<
    Extends<
      {
        id: string;
        createdAt: Date;
        name: string;
        price: number;
      },
      Product
    >
  >,
];
```

## P082-5

**扩展不兼容的属性**

`src/020-objects/082.5-extending-incompatible-properties.problem.ts`

```ts
type UserPart = {
  id: string;
  name: string;
  age: number;
};

type UserPart2 = {
  id: number;
  phone: string;
};

type User = UserPart & UserPart2;

const user: User = {
  id: "1",
  name: "John",
  age: 20,
  phone: "123456789",
};
```

## P084

**索引签名**

`src/020-objects/084-index-signatures.problem.ts`

```ts
const scores = {};

scores.math = 95;
scores.english = 90;
scores.science = 85;
```

## P085

**索引签名与已知的键**

`src/020-objects/085-index-signatures-with-defined-keys.problem.ts`

```ts
interface Scores {}

// @ts-expect-error science is missing!
const scores: Scores = {
  math: 95,
  english: 90,
};

scores.athletics = 100;
scores.french = 75;
scores.spanish = 70;
```

## P086

**属性键的类型**

`src/020-objects/086-property-key-type.problem.ts`

```ts
import { expect, it } from "vitest";

const hasKey = (obj: object, key: string) => {
  return obj.hasOwnProperty(key);
};

it("Should work on string keys", () => {
  const obj = {
    foo: "bar",
  };

  expect(hasKey(obj, "foo")).toBe(true);
  expect(hasKey(obj, "bar")).toBe(false);
});

it("Should work on number keys", () => {
  const obj = {
    1: "bar",
  };

  expect(hasKey(obj, 1)).toBe(true);
  expect(hasKey(obj, 2)).toBe(false);
});

it("Should work on symbol keys", () => {
  const fooSymbol = Symbol("foo");
  const barSymbol = Symbol("bar");

  const obj = {
    [fooSymbol]: "bar",
  };

  expect(hasKey(obj, fooSymbol)).toBe(true);
  expect(hasKey(obj, barSymbol)).toBe(false);
});
```

- 字符串键应该工作
- 数字键应该工作
- 符号键应该工作

## P087

**用联合类型约束 Record 的键**

`src/020-objects/087-record-type-with-union-as-keys.problem.ts`

```ts
type Environment = "development" | "production" | "staging";

type Configurations = unknown;

const configurations: Configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
  // @ts-expect-error
  notAllowed: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
};
```

## P088

**接口的声明合并**

`src/020-objects/088-declaration-merging-of-interfaces.problem.ts`

```ts
interface Logger {
  log(message: string, level: number): void;
}

interface Logger {
  log(message: string): void;
}

const myLogger: Logger = {
  log: (message: string) => {
    console.log(message);
  },
};

myLogger.log(
  "My message",
  // @ts-expect-error Level is NOT needed
  123,
);
```

## P089

**使用 Pick 选取属性**

`src/020-objects/089-pick-type-helper.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const fetchUser = async (): Promise<User> => {
  const response = await fetch("/api/user");
  const user = await response.json();
  return user;
};

const example = async () => {
  const user = await fetchUser();

  type test = Expect<Equal<typeof user, { name: string; email: string }>>;
};
```

## P091

**使用 Omit 排除属性**

`src/020-objects/091-omit-type-helper.problem.ts`

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const addProduct = (productInfo: Product) => {
  // Do something with the productInfo
};

addProduct({
  name: "Book",
  price: 12.99,
  description: "A book about Dragons",
});

addProduct({
  // @ts-expect-error
  id: 1,
  name: "Book",
  price: 12.99,
  description: "A book about Dragons",
});
```

- 做一些与 productInfo 有关的事情

## P095

**使用 Partial 将属性变为可选**

`src/020-objects/095-partial-type-helper.problem.ts`

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const updateProduct = (id: number, productInfo: Omit<Product, "id">) => {
  // Do something with the productInfo
};

// Should be able to update individual pieces of information
updateProduct(1, {
  name: "Book",
});

updateProduct(1, {
  price: 12.99,
});

updateProduct(1, {
  description: "A book about Dragons",
});

// Should be able to update more than one piece of info at once
updateProduct(1, {
  name: "Book",
  price: 12.99,
});

updateProduct(1, {
  name: "Book",
  description: "A book about Dragons",
});
```

- 做一些与 productInfo 有关的事情
- 应能够更新单个信息
- 能够同时更新不止一个信息

## P096-5

**对象联合类型的公共键**

`src/020-objects/096.5-common-keys-of-unions-of-objects.problem.ts`

```ts
import { expect, it } from "vitest";

type User = {
  id: string;
  name: string;
  age: number;
  imageId: string;
};

type Organisation = {
  id: string;
  name: string;
  address: string;
  imageId: string;
};

type Product = {
  id: string;
  name: string;
  price: number;
  imageId: string;
};

const getAvatarImage = (entity: unknown) => {
  {
    // Should not be able to access properties that are
    // not common to both types

    // @ts-expect-error
    entity.age;

    // @ts-expect-error
    entity.address;

    // @ts-expect-error
    entity.price;
  }

  return {
    url: `https://via.placeholder.com/${entity.imageId}`,
    alt: `${entity.name} Avatar`,
  };
};

it("Should work for a user", () => {
  const result = getAvatarImage({
    id: "1",
    name: "John",
    age: 20,
    imageId: "abc123",
  });

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "John Avatar",
  });
});

it("Should work for an organisation", () => {
  const result = getAvatarImage({
    id: "1",
    name: "Total TypeScript",
    address: "1 Main Street",
    imageId: "abc123",
  });

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "Total TypeScript Avatar",
  });
});

it("Should work for a product", () => {
  const result = getAvatarImage({
    id: "1",
    name: "TypeScript Mug",
    price: 10,
    imageId: "abc123",
  });

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "TypeScript Mug Avatar",
  });
});
```

- 无法访问属性即
- 两类型均不常见
- 应为用户工作
- 应该为组织工作
- 应该为产品工作

## P097

**let 和 const 的类型推断**

`src/028-mutability/097-let-and-const-inference.problem.ts`

```ts
// CODE

let type = "button";

// TESTS

type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const buttonAttributes: ButtonAttributes = {
  type,
};
```

## P098

**对象属性的类型推断**

`src/028-mutability/098-object-property-inference.problem.ts`

```ts
type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const modifyButton = (attributes: ButtonAttributes) => {};

const buttonAttributes = {
  type: "button",
};

modifyButton(buttonAttributes);

// Example 2

const modifyButtons = (attributes: ButtonAttributes[]) => {};

const buttonsToChange = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
];

modifyButtons(buttonsToChange);
```

- 例 2 数据

## P099

**对象的只读属性**

`src/028-mutability/099-readonly-object-properties.problem.ts`

```ts
type User = {
  id: number;
  name: string;
  age: number;
};

const updateUser = (user: User) => {
  user.name = "Jane Doe";
  user.age = 30;

  // @ts-expect-error Should not be able to modify readonly
  user.id = 1;
};
```

## P100

**Readonly 工具类型**

`src/028-mutability/100-readonly-type-helper.problem.ts`

```ts
type SearchParams = {
  q?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: "asc" | "desc";
};

const handleSearchParams = (search: SearchParams) => {
  // Do something with the search params

  // @ts-expect-error Should not be able to modify readonly
  search.q = "test";

  // @ts-expect-error Should not be able to modify readonly
  search.page = 1;

  // @ts-expect-error Should not be able to modify readonly
  search.pageSize = 10;

  // @ts-expect-error Should not be able to modify readonly
  search.sort = "name";

  // @ts-expect-error Should not be able to modify readonly
  search.order = "asc";
};
```

- 使用搜索参数做一些动作

## P101

**as const 入门**

`src/028-mutability/101-intro-to-as-const.problem.ts`

```ts
type ButtonAttributes = {
  type: "button" | "submit" | "reset";
};

const modifyButton = (attributes: ButtonAttributes) => {};

const buttonAttributes = {
  type: "button",
};

modifyButton(buttonAttributes);
```

## P102

**as const 与 Object.freeze**

`src/028-mutability/102-as-const-vs-object-freeze.problem.ts`

```ts
type ButtonType = "button" | "submit" | "reset";

type ButtonAttributes = {
  cancel: {
    type: ButtonType;
  };
  confirm: {
    type: ButtonType;
  };
};

const modifyButtons = (attributes: ButtonAttributes) => {};

const buttonAttributes = Object.freeze({
  cancel: {
    type: "button",
  },
  confirm: {
    type: "button",
  },
});

modifyButtons(buttonAttributes);
```

## P103

**只读数组**

`src/028-mutability/103-readonly-arrays.problem.ts`

```ts
function printNames(names: string[]) {
  for (const name of names) {
    console.log(name);
  }

  // @ts-expect-error
  names.push("John");

  // @ts-expect-error
  names[0] = "Billy";
}
```

## P104-5

**修复不安全的元组**

`src/028-mutability/104.5-fixing-unsafe-tuples.problem.ts`

```ts
type Coordinate = [number, number];
const myHouse: Coordinate = [0, 0];

const dangerousFunction = (arrayOfNumbers: number[]) => {
  arrayOfNumbers.pop();
  arrayOfNumbers.pop();
};

dangerousFunction(
  // @ts-expect-error
  myHouse,
);
```

## P106

**用 as const 让函数推断出元组**

`src/028-mutability/106-as-const-to-make-functions-infer-a-tuple.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const fetchData = async () => {
  const result = await fetch("/");

  if (!result.ok) {
    return [new Error("Could not fetch data.")];
  }

  const data = await result.json();

  return [undefined, data];
};

const example = async () => {
  const [error, data] = await fetchData();

  type Tests = [
    Expect<Equal<typeof error, Error | undefined>>,
    Expect<Equal<typeof data, any>>,
  ];
};
```

## P108

**理解类**

`src/030-classes/108-understand-classes.problem.ts`

```ts
import { expect, it } from "vitest";

class CanvasNode {}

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

- 应存储一些基本的属性

## P109

**类方法**

`src/030-classes/109-class-methods.problem.ts`

```ts
import { expect, it } from "vitest";

class CanvasNode {
  x = 0;
  y = 0;
}

it("Should be able to move", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.x).toEqual(0);
  expect(canvasNode.y).toEqual(0);

  canvasNode.move(10, 20);

  expect(canvasNode.x).toEqual(10);
  expect(canvasNode.y).toEqual(20);
});
```

- 应该能移动

## P110

**构造函数接收实参**

`src/030-classes/110-receiving-arguments-to-constructor.problem.ts`

```ts
import { expect, it } from "vitest";

class CanvasNode {
  x = 0;
  y = 0;

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

it("Should be able to move", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.x).toEqual(0);
  expect(canvasNode.y).toEqual(0);

  canvasNode.move(10, 20);

  expect(canvasNode.x).toEqual(10);
  expect(canvasNode.y).toEqual(20);
});

it("Should be able to receive an initial position", () => {
  const canvasNode = new CanvasNode({
    x: 10,
    y: 20,
  });

  expect(canvasNode.x).toEqual(10);
  expect(canvasNode.y).toEqual(20);
});
```

- 应该能移动
- 应能获得初始职位

## P111

**取值方法 getter**

`src/030-classes/111-getters.problem.ts`

```ts
import { expect, it } from "vitest";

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

- 应该能移动
- 应能获得初始职位

## P112

**公有和私有属性**

`src/030-classes/112-public-and-private-properties.problem.ts`

```ts
import { expect, it } from "vitest";

class CanvasNode {
  x: number;
  y: number;

  constructor(position?: { x: number; y: number }) {
    this.x = position?.x ?? 0;
    this.y = position?.y ?? 0;
  }

  get position() {
    return {
      x: this.x,
      y: this.y,
    };
  }

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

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

it("Should not be able to access x and y from the outside", () => {
  const canvasNode = new CanvasNode();

  // @ts-expect-error
  canvasNode.x;
  // @ts-expect-error
  canvasNode.y;
});
```

- 应该能移动
- 应能获得初始职位
- 不应该从外部访问 x 和 y

## P113

**赋值方法 setter**

`src/030-classes/113-setters.problem.ts`

```ts
import { expect, it } from "vitest";

class CanvasNode {
  #x: number;
  #y: number;

  constructor(position?: { x: number; y: number }) {
    this.#x = position?.x ?? 0;
    this.#y = position?.y ?? 0;
  }

  get position() {
    return {
      x: this.#x,
      y: this.#y,
    };
  }

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }
}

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

it("Should not be able to access x and y from the outside", () => {
  const canvasNode = new CanvasNode();

  expect(
    // @ts-expect-error
    canvasNode.x,
  ).toEqual(undefined);
  expect(
    // @ts-expect-error
    canvasNode.y,
  ).toEqual(undefined);
});

it("Should let you set the position", () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.position).toEqual({ x: 0, y: 0 });

  canvasNode.position = { x: 10, y: 20 };

  expect(canvasNode.position).toEqual({ x: 10, y: 20 });
});
```

- 应该能移动
- 应能获得初始职位
- 不应该从外部访问 x 和 y
- 让你确定位置吧

## P114

**继承其他类**

`src/030-classes/114-extending-other-classes.problem.ts`

```ts
import { expect, it } from "vitest";

type ViewMode = "hidden" | "visible" | "selected";

class CanvasNode {
  #x: number;
  #y: number;
  #viewMode: ViewMode;

  constructor(options?: { x: number; y: number; viewMode?: ViewMode }) {
    this.#x = options?.x ?? 0;
    this.#y = options?.y ?? 0;
    this.#viewMode = options?.viewMode ?? "visible";
  }

  get position() {
    return {
      x: this.#x,
      y: this.#y,
    };
  }

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }

  hide() {
    this.#viewMode = "hidden";
  }

  get isHidden() {
    return this.#viewMode === "hidden";
  }

  get isSelected() {
    return this.#viewMode === "selected";
  }

  get isVisible() {
    return this.#viewMode === "visible";
  }
}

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

it("Should not be able to access x and y from the outside", () => {
  const canvasNode = new CanvasNode();

  expect(
    // @ts-expect-error
    canvasNode.x,
  ).toEqual(undefined);
  expect(
    // @ts-expect-error
    canvasNode.y,
  ).toEqual(undefined);
});

it('Should handle "hidden" view mode', () => {
  const canvasNode = new CanvasNode();

  expect(canvasNode.isVisible).toEqual(true);
  expect(canvasNode.isHidden).toEqual(false);
  expect(canvasNode.isSelected).toEqual(false);

  canvasNode.hide();

  expect(canvasNode.isVisible).toEqual(false);
  expect(canvasNode.isHidden).toEqual(true);
  expect(canvasNode.isSelected).toEqual(false);
});
```

- 应该能移动
- 应能获得初始职位
- 不应该从外部访问 x 和 y
- 处理“ 隐藏” 视图模式

## P115

**实现接口或类型**

`src/030-classes/115-implementing-interfaces-or-types.problem.ts`

```ts
interface ShapeOptions {
  x: number;
  y: number;
}

type IShape = {
  position: { x: number; y: number };
  move: (deltaX: number, deltaY: number) => void;
};

// How do we ensure our Shape class matches IShape?
class Shape {
  #x: number;
  #y: number;

  constructor(initial?: ShapeOptions) {
    this.#x = initial?.x ?? 0;
    this.#y = initial?.y ?? 0;
  }

  get position() {
    return {
      x: this.#x,
      y: this.#y,
    };
  }

  move(x: number, y: number) {
    this.#x = x;
    this.#y = y;
  }
}
```

- 我们如何确保我们的形状类与 Ishape 匹配？

## P116

**函数与对象中的 this**

`src/030-classes/116-this-in-functions-and-objects.problem.ts`

```ts
import { it, expect } from "vitest";

function add() {
  return this.x + this.y;
}

const setValues = (x: number, y: number) => {
  this.x = x;
  this.y = y;
};

it("Should add the numbers together", () => {
  const calculator = {
    x: 0,
    y: 0,

    add,
    setValues,
  };

  calculator.setValues(1, 2);

  expect(calculator.add()).toEqual(3);
});
```

- 数字应该加在一起

## P118

**枚举**

`src/032-typescript-only-features/118-enums.problem.ts`

```ts
import { expect, it, vi } from "vitest";

const LogLevel = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
};

function log(opts: { globalLogLevel: number; level: number; message: string }) {
  if (opts.level >= opts.globalLogLevel) {
    console.log(opts.message);
  }
}

it("Should log if the level is higher than the global log level", () => {
  const consoleLog = vi.spyOn(console, "log");
  log({
    globalLogLevel: LogLevel.INFO,
    level: LogLevel.ERROR,
    message: "Hello!",
  });

  expect(consoleLog).toHaveBeenCalledWith("Hello!");
});

it("Should log if the level is equal to the global log level", () => {
  const consoleLog = vi.spyOn(console, "log");
  log({
    globalLogLevel: LogLevel.INFO,
    level: LogLevel.INFO,
    message: "Hello!",
  });

  expect(consoleLog).toHaveBeenCalledWith("Hello!");
});

it("Should not log if the level is lower than the global log level", () => {
  const consoleLog = vi.spyOn(console, "log");
  log({
    globalLogLevel: LogLevel.INFO,
    level: LogLevel.DEBUG,
    message: "Hello!",
  });

  expect(consoleLog).not.toHaveBeenCalled();
});

it("Should give you a TS error if you pass an invalid log level", () => {
  log({
    globalLogLevel: LogLevel.INFO,
    // @ts-expect-error
    level: 123,
    message: "Hello!",
  });
});
```

- 如果水平高于全球日志水平，则应当日志
- 如果水平等于全球日志水平，则应该日志
- 如果水平低于全球日志水平，则不应日志
- 如果你通过无效的日志级别，则应该给你一个 TS 错误

## P119

**字符串枚举**

`src/032-typescript-only-features/119-string-enums.problem.ts`

```ts
import { it } from "vitest";

const Method = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
};

const request = (url: string, method: "GET" | "POST" | "PUT" | "DELETE") => {
  // ...
};

it("Should force you to use the enum values", () => {
  request(
    "https://example.com",
    // @ts-expect-error
    "GET",
  );

  request(
    "https://example.com",
    // @ts-expect-error
    "POST",
  );

  request("https://example.com", Method.GET);
  request("https://example.com", Method.POST);
});

it("Should give you an error if you pass a different enum with the same value", () => {
  enum Method2 {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
  }

  request(
    "https://example.com",
    // @ts-expect-error
    Method2.GET,
  );
});
```

- 强制你使用 enum 值
- 如果通过一个值相同的不同的圆柱，则会给你一个错误

## P125

**keyof 运算符**

`src/040-deriving-types-from-values/125-keyof.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

const inputs: Record<
  "name" | "email" | "password",
  {
    initialValue: string;
    label: string;
  }
> = {
  name: {
    initialValue: "",
    label: "Name",
  },
  email: {
    initialValue: "",
    label: "Email",
  },
  password: {
    initialValue: "",
    label: "Password",
  },
};

type test = Expect<
  Equal<
    typeof inputs,
    {
      name: {
        initialValue: string;
        label: string;
      };
      email: {
        initialValue: string;
        label: string;
      };
      password: {
        initialValue: string;
        label: string;
      };
    }
  >
>;
```

## P126

**typeof 关键字**

`src/040-deriving-types-from-values/126-typeof-keyword.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
  },
};

type Environment = "development" | "production" | "staging";

type test = Expect<
  Equal<Environment, "development" | "production" | "staging">
>;
```

## P129

**类的值和类型两种身份**

`src/040-deriving-types-from-values/129-classes-cross-value-and-type-world.problem.ts`

```ts
import { describe, expect, it } from "vitest";

class CanvasNode {
  x = 0;
  y = 0;

  move(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

const positionFromCanvasNode = (node) => {
  return {
    x: node.x,
    y: node.y,
  };
};

describe("positionFromCanvasNode", () => {
  it("Should return the position of the node", () => {
    const canvasNode = new CanvasNode();

    expect(positionFromCanvasNode(canvasNode)).toEqual({ x: 0, y: 0 });

    canvasNode.move(10, 20);

    expect(positionFromCanvasNode(canvasNode)).toEqual({ x: 10, y: 20 });
  });
});
```

- positionFromCanvasNode
- 返回节点的位置

## P132

**Parameters 工具类型**

`src/040-deriving-types-from-values/132-parameters-type-helper.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const makeQuery = (
  url: string,
  opts?: {
    method?: string;
    headers?: {
      [key: string]: string;
    };
    body?: string;
  },
) => {};

type MakeQueryParameters = unknown;

type tests = [
  Expect<
    Equal<
      MakeQueryParameters,
      [
        url: string,
        opts?: {
          method?: string;
          headers?: {
            [key: string]: string;
          };
          body?: string;
        },
      ]
    >
  >,
];
```

## P133

**ReturnType 工具类型**

`src/040-deriving-types-from-values/133-return-type.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const createUser = (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};

type User = unknown;

type test = Expect<
  Equal<
    User,
    {
      id: string;
      name: string;
      email: string;
    }
  >
>;
```

## P134

**Awaited 工具类型**

`src/040-deriving-types-from-values/134-awaited-type-helper.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const fetchUser = async (id: string) => {
  return {
    id,
    name: "John Doe",
    email: "example@email.com",
  };
};

type User = ReturnType<typeof fetchUser>;

type test = Expect<
  Equal<
    User,
    {
      id: string;
      name: string;
      email: string;
    }
  >
>;
```

## P135

**索引访问类型**

`src/040-deriving-types-from-values/135-indexed-access-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;

// How do we make sure Group stays in sync with programModeEnumMap?
type Group = unknown;

type test = Expect<Equal<Group, "group">>;
```

- 我们如何确保小组与 programModeEnumMap 保持同步？

## P136

**向索引访问类型传入联合类型**

`src/040-deriving-types-from-values/136-pass-unions-to-indexed-access-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;

// How do we make sure PlannedPrograms stays in sync with programModeEnumMap?
type PlannedPrograms = unknown;

type test = Expect<
  Equal<PlannedPrograms, "planned1on1" | "plannedSelfDirected">
>;
```

- 我们如何确保计划方案与 programModeEnumMap 保持同步？

## P137

**将 keyof 用于索引访问类型**

`src/040-deriving-types-from-values/137-pass-keyof-into-an-indexed-access-type.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const;

type ProgramModeMap = typeof programModeEnumMap;

type AllPrograms = unknown;

type test = Expect<
  Equal<
    AllPrograms,
    | "group"
    | "announcement"
    | "1on1"
    | "selfDirected"
    | "planned1on1"
    | "plannedSelfDirected"
  >
>;
```

## P138

**从 as const 数组推导联合类型**

`src/040-deriving-types-from-values/138-create-a-union-from-an-as-const-array.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

export const programModes = [
  "group",
  "announcement",
  "1on1",
  "selfDirected",
  "planned1on1",
  "plannedSelfDirected",
] as const;

type AllPrograms = (typeof programModes)[keyof typeof programModes];

type test = Expect<
  Equal<
    AllPrograms,
    | "group"
    | "announcement"
    | "1on1"
    | "selfDirected"
    | "planned1on1"
    | "plannedSelfDirected"
  >
>;
```

## P139

**避免多余的类型标注**

`src/045-annotations-and-assertions/139-dont-annotate-too-much.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

// CODE

const isProblemOrSolution = (filename: string): boolean => {
  const splitFilename: string[] = filename.split(".");

  const finalIndex: number = splitFilename.length - 1;

  const extension: string | undefined = splitFilename[finalIndex];

  const isProblem: boolean = extension === "problem";

  const isSolution: boolean = extension === "solution";

  return isProblem || isSolution;
};

// TESTS

type test1 = Expect<
  Equal<typeof isProblemOrSolution, (filename: string) => boolean>
>;

// CODE

const users: {
  name: string;
}[] = [
  {
    name: "Waqas",
  },
  {
    name: "Zain",
  },
];

const usersWithIds: {
  id: number;
  name: string;
}[] = users.map(
  (
    user: {
      name: string;
    },
    index: number,
  ) => ({
    ...user,
    id: index,
  }),
);

// TESTS

type test2 = Expect<
  Equal<
    typeof usersWithIds,
    {
      id: number;
      name: string;
    }[]
  >
>;
```

## P141

**as 和 as any**

`src/045-annotations-and-assertions/141-as-and-as-any.problem.ts`

```ts
import { expect, it } from "vitest";

const handleFormData = (e: SubmitEvent) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const value = Object.fromEntries(data.entries());
  return value;
};

it("Should handle a form submit", () => {
  const form = document.createElement("form");
  form.innerHTML = `
    <input name="name" value="John Doe" />
  `;

  form.onsubmit = (e) => {
    const value = handleFormData(e);
    expect(value).toEqual({ name: "John Doe" });
  };

  form.requestSubmit();

  expect.assertions(1);
});
```

- 处理提交表单的操作

## P142

**全局类型声明中的 any**

`src/045-annotations-and-assertions/142-global-typings-use-any.problem.ts`

```ts
import { expect, it } from "vitest";

const getObj = () => {
  const obj = JSON.parse('{ "a": 123, "b": 456 }');

  return obj;
};

it("Should return an obj", () => {
  const obj = getObj();

  expect(obj.b).toEqual(456);

  expect(
    // @ts-expect-error c doesn't exist on obj
    obj.c,
  ).toEqual(undefined);
});
```

- 应该是回音

## P143-5

**非空断言**

`src/045-annotations-and-assertions/143.5-non-null-assertions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string;
    name: string;
  }[],
) => {
  if (searchParams.name) {
    return users.filter((user) => user.name.includes(searchParams.name));
  }

  return users;
};

it("Should find the exact name", () => {
  const result = findUsersByName(
    {
      name: "Bob",
    },
    [
      {
        id: "1",
        name: "Bob",
      },
      {
        id: "2",
        name: "Alice",
      },
    ],
  );

  expect(result).toEqual([
    {
      id: "1",
      name: "Bob",
    },
  ]);

  type test = Expect<Equal<typeof result, { id: string; name: string }[]>>;
});
```

- 应该找到确切的名字

## P146

**satisfies 运算符**

`src/045-annotations-and-assertions/146-satisfies.problem.ts`

```ts
type Color =
  | string
  | {
      r: number;
      g: number;
      b: number;
    };

const config: Record<string, Color> = {
  foreground: { r: 255, g: 255, b: 255 },
  background: { r: 0, g: 0, b: 0 },
  border: "transparent",
};

config.border.toUpperCase();

console.log(config.foreground.r);

// @ts-expect-error
config.primary;

// @ts-expect-error
config.secondary;
```

## P146-5

**结合 typeof、keyof 与 satisfies**

`src/045-annotations-and-assertions/146.5-typeof-keyof-and-satisfies-keyword.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  production: {
    apiBaseUrl: "https://api.example.com",
    timeout: 10000,
  },
  staging: {
    apiBaseUrl: "https://staging.example.com",
    timeout: 8000,
    // @ts-expect-error
    notAllowed: true,
  },
};

type Environment = keyof typeof configurations;

type test = Expect<
  Equal<Environment, "development" | "production" | "staging">
>;
```

## P147

**比较 satisfies、as 和变量类型标注**

`src/045-annotations-and-assertions/147-satisfies-vs-as-vs-variable-annotations.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

// 1

const obj = {} as Record<string, number>;

obj.a = 1;

obj.b = 2;

type test = Expect<Equal<typeof obj.a, number>>;

// 2

const menuConfig: Record<
  string,
  | {
      label: string;
      link: string;
    }
  | {
      label: string;
      children: {
        label: string;
        link: string;
      }[];
    }
> = {
  home: {
    label: "Home",
    link: "/home",
  },
  services: {
    label: "Services",
    children: [
      {
        label: "Consulting",
        link: "/services/consulting",
      },
      {
        label: "Development",
        link: "/services/development",
      },
    ],
  },
};

type tests = [
  Expect<Equal<typeof menuConfig.home.label, string>>,
  Expect<
    Equal<
      typeof menuConfig.services.children,
      {
        label: string;
        link: string;
      }[]
    >
  >,
];

// 3

const element = document.getElementById("app") satisfies HTMLElement;

type test3 = Expect<Equal<typeof element, HTMLElement>>;
```

## P148

**同时使用 satisfies 与 as const**

`src/045-annotations-and-assertions/148-satisfies-with-as-const.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const routes = {
  "/": {
    component: "Home",
  },
  "/about": {
    component: "About",
    // @ts-expect-error
    search: "?foo=bar",
  },
};

// @ts-expect-error
routes["/"].component = "About";

type tests = [
  Expect<Equal<(typeof routes)["/"]["component"], "Home">>,
  Expect<Equal<(typeof routes)["/about"]["component"], "About">>,
];
```

## P150

**空对象类型**

`src/050-the-weird-parts/150-empty-object-type.problem.ts`

```ts
const acceptAnythingExceptNullOrUndefined = (input) => {};

acceptAnythingExceptNullOrUndefined("hello");
acceptAnythingExceptNullOrUndefined(42);
acceptAnythingExceptNullOrUndefined(true);
acceptAnythingExceptNullOrUndefined(Symbol("foo"));
acceptAnythingExceptNullOrUndefined({});
acceptAnythingExceptNullOrUndefined([]);
acceptAnythingExceptNullOrUndefined(() => {});
acceptAnythingExceptNullOrUndefined(/foo/);
acceptAnythingExceptNullOrUndefined(new Error("foo"));

acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error
  null,
);
acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error
  undefined,
);
```

## P151

**表示真正的空对象**

`src/050-the-weird-parts/151-truly-empty-object.problem.ts`

```ts
const acceptOnlyEmptyObject = (input: {}) => {};

acceptOnlyEmptyObject({});

acceptOnlyEmptyObject({
  // @ts-expect-error
  a: 1,
});
acceptOnlyEmptyObject(
  // @ts-expect-error
  "hello",
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  42,
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  true,
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  Symbol("foo"),
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  [],
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  () => {},
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  /foo/,
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  new Error("foo"),
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  null,
);
acceptOnlyEmptyObject(
  // @ts-expect-error
  undefined,
);
```

## P152

**多余属性检查**

`src/050-the-weird-parts/152-excess-properties-warnings.problem.ts`

```ts
interface FetchOptions {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}

const options = {
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  // @ts-expect-error
  search: new URLSearchParams({
    limit: "10",
  }),
};

const myFetch = async (options: FetchOptions) => {};

myFetch(options);
```

## P153

**函数中的多余属性检查**

`src/050-the-weird-parts/153-excess-properties-warnings-in-functions.problem.ts`

```ts
interface User {
  id: number;
  name: string;
}

const users = [
  {
    name: "Waqas",
  },
  {
    name: "Zain",
  },
];

const usersWithIds: User[] = users.map((user, index) => ({
  ...user,
  id: index,
  // @ts-expect-error
  age: 30,
}));
```

## P154-6

**遍历对象**

`src/050-the-weird-parts/154.6-iterating-over-objects.problem.ts`

```ts
import { expect, it, vitest } from "vitest";

interface User {
  id: number;
  name: string;
}

function printUser(user: User) {}

it("Should log all the keys of the user", () => {
  const consoleSpy = vitest.spyOn(console, "log");

  printUser({
    id: 1,
    name: "Waqas",
  });

  expect(consoleSpy).toHaveBeenCalledWith(1);
  expect(consoleSpy).toHaveBeenCalledWith("Waqas");
});
```

- 记录用户的所有密钥

## P154-8

**逐步演化的 any**

`src/050-the-weird-parts/154.8-evolving-any.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

let selectedId = 123;

type test = Expect<Equal<typeof selectedId, number>>;

selectedId = "123";

type test2 = Expect<Equal<typeof selectedId, string>>;
```

## P155

**比较函数参数**

`src/050-the-weird-parts/155-function-parameter-comparisons.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type Event = "click" | "hover" | "scroll";

type CallbackType = unknown;

const listenToEvent = (callback: CallbackType) => {};

listenToEvent(() => {});

listenToEvent((event) => {
  type tests = [Expect<Equal<typeof event, Event>>];
});

listenToEvent((event, x, y) => {
  type tests = [
    Expect<Equal<typeof event, Event>>,
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
  ];
});

listenToEvent((event, x, y, screenId) => {
  type tests = [
    Expect<Equal<typeof event, Event>>,
    Expect<Equal<typeof x, number>>,
    Expect<Equal<typeof y, number>>,
    Expect<Equal<typeof screenId, number>>,
  ];
});
```

## P156

**接收对象参数的函数联合类型**

`src/050-the-weird-parts/156-unions-of-functions-with-object-params.problem.ts`

```ts
import { expect, it, vitest } from "vitest";

const logId = (obj: { id: string }) => {
  console.log(obj.id);
};
const logName = (obj: { name: string }) => {
  console.log(obj.name);
};

const loggers = [logId, logName];

const logAll = (obj) => {
  loggers.forEach((func) => func(obj));
};

it("should log id and name of an object", () => {
  const consoleSpy = vitest.spyOn(console, "log");

  logAll({ id: "1", name: "Waqas" });

  expect(consoleSpy).toHaveBeenCalledWith("1");
  expect(consoleSpy).toHaveBeenCalledWith("Waqas");
});
```

- 标记对象的编号和名称

## P157

**函数的联合类型**

`src/050-the-weird-parts/157-unions-of-functions.problem.ts`

```ts
const objOfFunctions = {
  string: (input: string) => input.toUpperCase(),
  number: (input: number) => input.toFixed(2),
  boolean: (input: boolean) => (input ? "true" : "false"),
};

const format = (input: string | number | boolean) => {
  const inputType = typeof input as "string" | "number" | "boolean";
  const formatter = objOfFunctions[inputType];

  return formatter(input);
};
```

## P158-5

**标注函数抛出的异常**

`src/050-the-weird-parts/158.5-annotating-errors-a-function-throws.problem.ts`

```ts
/**
 * How do we annotate the errors this function throws?
 */

type PossibleErrors = SyntaxError | DOMException;

const getUserFromLocalStorage = (id: string) => {
  const user = localStorage.getItem(id);
  if (!user) {
    return undefined;
  }

  return JSON.parse(user);
};

try {
  const user = getUserFromLocalStorage("user-1");
} catch (
  // How do we make this typed as PossibleErrors?
  e
) {}
```

- 我们如何说明函数所抛出的错误？
- 我们如何把这个打成可能的错误？

## P160

**强制将文件视为模块**

配套文件　`src/060-modules-scripts-and-declaration-files/160-module-detection-force.problem/package.json`

`src/060-modules-scripts-and-declaration-files/160-module-detection-force.problem/src/script-1.ts`

```ts
const myFunc = () => {
  console.log("Hello!");
};
```

`src/060-modules-scripts-and-declaration-files/160-module-detection-force.problem/src/script-2.ts`

```ts
// I can use it without importing it!

// @ts-expect-error
myFunc();
```

- 我可以不进口就用它！

配套文件　`src/060-modules-scripts-and-declaration-files/160-module-detection-force.problem/tsconfig.json`

## P164

**用声明文件描述 JavaScript 文件**

配套文件　`src/060-modules-scripts-and-declaration-files/164-declaration-files-can-be-used-to-type-js-files.problem/package.json`

`src/060-modules-scripts-and-declaration-files/164-declaration-files-can-be-used-to-type-js-files.problem/src/example.js`

```js
export const myFunc = () => {
  return "Hello World!";
};
```

`src/060-modules-scripts-and-declaration-files/164-declaration-files-can-be-used-to-type-js-files.problem/src/index.ts`

```ts
import { myFunc } from "./example";

myFunc();
```

配套文件　`src/060-modules-scripts-and-declaration-files/164-declaration-files-can-be-used-to-type-js-files.problem/tsconfig.json`

## P166

**环境声明与 declare const**

配套文件　`src/060-modules-scripts-and-declaration-files/166-ambient-context-and-declare-const.problem/package.json`

`src/060-modules-scripts-and-declaration-files/166-ambient-context-and-declare-const.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const state = DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;
```

配套文件　`src/060-modules-scripts-and-declaration-files/166-ambient-context-and-declare-const.problem/tsconfig.json`

## P167

**declare global**

配套文件　`src/060-modules-scripts-and-declaration-files/167-declare-global.problem/package.json`

`src/060-modules-scripts-and-declaration-files/167-declare-global.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

declare const DEBUG: {
  getState(): { id: string };
};

const state = DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;
```

`src/060-modules-scripts-and-declaration-files/167-declare-global.problem/src/other-file.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const state = DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;
```

配套文件　`src/060-modules-scripts-and-declaration-files/167-declare-global.problem/tsconfig.json`

## P172

**lib.d.ts 标准库声明**

配套文件　`src/065-types-you-dont-control/172-lib-d-ts.problem/package.json`

`src/065-types-you-dont-control/172-lib-d-ts.problem/src/index.ts`

```ts
const str = "Hello, world!";

str.replaceAll("Hello", "Goodbye");
```

配套文件　`src/065-types-you-dont-control/172-lib-d-ts.problem/tsconfig.json`

## P173

**lib.dom**

配套文件　`src/065-types-you-dont-control/173-lib-dom.problem/package.json`

`src/065-types-you-dont-control/173-lib-dom.problem/src/index.ts`

```ts
document.addEventListener("DOMContentLoaded", () => {
  const app = document.querySelector("#app")!;
  app.innerHTML = "Hello World!";
});
```

配套文件　`src/065-types-you-dont-control/173-lib-dom.problem/tsconfig.json`

## P174

**lib.dom.iterable**

配套文件　`src/065-types-you-dont-control/174-lib-dom-iterable.problem/package.json`

`src/065-types-you-dont-control/174-lib-dom-iterable.problem/src/index.ts`

```ts
const elements = document.querySelectorAll("div");

for (const element of elements) {
  element.innerHTML = "Hello World!";
}
```

配套文件　`src/065-types-you-dont-control/174-lib-dom-iterable.problem/tsconfig.json`

## P174-5

**扩展 Window**

配套文件　`src/065-types-you-dont-control/174.5-modifying-window.problem/package.json`

`src/065-types-you-dont-control/174.5-modifying-window.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const state = window.DEBUG.getState();

type test = Expect<Equal<typeof state, { id: string }>>;
```

配套文件　`src/065-types-you-dont-control/174.5-modifying-window.problem/tsconfig.json`

## P175

**DefinitelyTyped**

配套文件　`src/065-types-you-dont-control/175-definitely-typed.problem/package.json`

配套文件　`src/065-types-you-dont-control/175-definitely-typed.problem/pnpm-lock.yaml`

`src/065-types-you-dont-control/175-definitely-typed.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

import Diff from "diff";

const message = "Hello, world!";

const secondMessage = "Goodbye, world!";

const diff = Diff.diffChars(message, secondMessage);

type test = Expect<
  Equal<
    typeof diff,
    {
      count?: number;
      value: string;
      added?: boolean;
      removed?: boolean;
    }[]
  >
>;
```

配套文件　`src/065-types-you-dont-control/175-definitely-typed.problem/tsconfig.json`

## P175-5

**扩展 process.env**

配套文件　`src/065-types-you-dont-control/175.5-modifying-process-env.problem/package.json`

`src/065-types-you-dont-control/175.5-modifying-process-env.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const envVariable = process.env.MY_ENV_VAR;

type test = Expect<Equal<typeof envVariable, string>>;
```

配套文件　`src/065-types-you-dont-control/175.5-modifying-process-env.problem/tsconfig.json`

## P176-2

**declare module**

配套文件　`src/065-types-you-dont-control/176.2-declare-module.problem/package.json`

`src/065-types-you-dont-control/176.2-declare-module.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

import { myModuleFunc } from "my-module";

type test = Expect<Equal<typeof myModuleFunc, () => void>>;
```

配套文件　`src/065-types-you-dont-control/176.2-declare-module.problem/tsconfig.json`

## P176-3

**模块声明中的通配符**

配套文件　`src/065-types-you-dont-control/176.3-wildcard-in-declare-module.problem/package.json`

`src/065-types-you-dont-control/176.3-wildcard-in-declare-module.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

import pngUrl1 from "./example1.png";
import pngUrl2 from "./example2.png";
import pngUrl3 from "./example3.png";
import pngUrl4 from "./example4.png";

type test = [
  Expect<Equal<typeof pngUrl1, string>>,
  Expect<Equal<typeof pngUrl2, string>>,
  Expect<Equal<typeof pngUrl3, string>>,
  Expect<Equal<typeof pngUrl4, string>>,
];
```

配套文件　`src/065-types-you-dont-control/176.3-wildcard-in-declare-module.problem/tsconfig.json`

## P176-5

**开启 skipLibCheck**

配套文件　`src/065-types-you-dont-control/176.5-skip-lib-check-true.problem/package.json`

`src/065-types-you-dont-control/176.5-skip-lib-check-true.problem/src/index.d.ts`

```ts
export const myFunc = () => {};
```

配套文件　`src/065-types-you-dont-control/176.5-skip-lib-check-true.problem/tsconfig.json`

## P179

**noUncheckedIndexedAccess**

配套文件　`src/080-configuring-typescript/179-no-unchecked-indexed-access.problem/package.json`

`src/080-configuring-typescript/179-no-unchecked-indexed-access.problem/src/index.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

const array = [1, 2, 3];

const mightNotExist = array[3];

type test = Expect<Equal<typeof mightNotExist, number | undefined>>;
```

配套文件　`src/080-configuring-typescript/179-no-unchecked-indexed-access.problem/tsconfig.json`

## P179-5

**noEmit**

配套文件　`src/080-configuring-typescript/179.5-no-emit.problem/package.json`

配套文件　`src/080-configuring-typescript/179.5-no-emit.problem/pnpm-lock.yaml`

`src/080-configuring-typescript/179.5-no-emit.problem/src/index.ts`

```ts
// How do we use TypeScript as a linter, instead of a transpiler?
// We want to prevent it from emitting .js files into ./dist.

export const myFunc = () => {
  console.log("Hello!");
};
```

- 我们如何使用 TypeScript 作为插件，而不是转盘？
- 我们想防止它向..。 /dist 中排放.js 文件。

配套文件　`src/080-configuring-typescript/179.5-no-emit.problem/tsconfig.json`

## P181-2

**生成声明文件**

配套文件　`src/080-configuring-typescript/181.2-creating-declaration-files.problem/package.json`

配套文件　`src/080-configuring-typescript/181.2-creating-declaration-files.problem/pnpm-lock.yaml`

`src/080-configuring-typescript/181.2-creating-declaration-files.problem/src/index.ts`

```ts
export const myFunc = (input: string) => {};
```

配套文件　`src/080-configuring-typescript/181.2-creating-declaration-files.problem/tsconfig.json`

## P181-4

**声明映射文件**

配套文件　`src/080-configuring-typescript/181.4-declaration-maps.problem/package.json`

配套文件　`src/080-configuring-typescript/181.4-declaration-maps.problem/pnpm-lock.yaml`

`src/080-configuring-typescript/181.4-declaration-maps.problem/src/index.ts`

```ts
export const myFunc = (input: string) => {};
```

`src/080-configuring-typescript/181.4-declaration-maps.problem/test.ts`

```ts
import { myFunc } from "./dist/index.js";

myFunc("Hello world");

myFunc(
  // @ts-expect-error
  123,
);
```

配套文件　`src/080-configuring-typescript/181.4-declaration-maps.problem/tsconfig.json`

## P182

**JSX**

配套文件　`src/080-configuring-typescript/182-jsx.problem/package.json`

配套文件　`src/080-configuring-typescript/182-jsx.problem/pnpm-lock.yaml`

`src/080-configuring-typescript/182-jsx.problem/src/index.tsx`

```tsx
const MyComponent = () => {
  return <div />;
};
```

配套文件　`src/080-configuring-typescript/182-jsx.problem/tsconfig.json`

## P183

**多份 tsconfig.json**

配套文件　`src/080-configuring-typescript/183-multiple-tsconfig-json-files.problem/package.json`

`src/080-configuring-typescript/183-multiple-tsconfig-json-files.problem/src/client.ts`

```ts
document.addEventListener("DOMContentLoaded", () => {
  const app = document.querySelector("#app")!;
  app.innerHTML = "Hello World!";
});
```

`src/080-configuring-typescript/183-multiple-tsconfig-json-files.problem/src/server.ts`

```ts
// @ts-expect-error
document;
```

配套文件　`src/080-configuring-typescript/183-multiple-tsconfig-json-files.problem/tsconfig.json`

## P185

**继承其他 tsconfig.json**

配套文件　`src/080-configuring-typescript/185-extending-from-other-tsconfig-json-files.problem/package.json`

`src/080-configuring-typescript/185-extending-from-other-tsconfig-json-files.problem/src/client/index.ts`

```ts
document.addEventListener("DOMContentLoaded", () => {
  const app = document.querySelector("#app")!;
  app.innerHTML = "Hello World!";
});
```

配套文件　`src/080-configuring-typescript/185-extending-from-other-tsconfig-json-files.problem/src/client/tsconfig.json`

`src/080-configuring-typescript/185-extending-from-other-tsconfig-json-files.problem/src/server/index.ts`

```ts
// @ts-expect-error
document;
```

配套文件　`src/080-configuring-typescript/185-extending-from-other-tsconfig-json-files.problem/src/server/tsconfig.json`

## P186

**项目引用**

[题目说明](src/080-configuring-typescript/186-project-references.problem/checklist.md)

配套文件　`src/080-configuring-typescript/186-project-references.problem/package.json`

`src/080-configuring-typescript/186-project-references.problem/src/client/index.ts`

```ts
document.addEventListener("DOMContentLoaded", () => {
  const app = document.querySelector("#app")!;
  app.innerHTML = "Hello World!";
});
```

配套文件　`src/080-configuring-typescript/186-project-references.problem/src/client/tsconfig.json`

`src/080-configuring-typescript/186-project-references.problem/src/server/index.ts`

```ts
// @ts-expect-error
document;
```

配套文件　`src/080-configuring-typescript/186-project-references.problem/src/server/tsconfig.json`

配套文件　`src/080-configuring-typescript/186-project-references.problem/tsconfig.base.json`

## P194

**从 CommonJS 导入 ES 模块的限制**

配套文件　`src/082-cjs-vs-esm/194-cant-import-esm-into-cjs.problem/package.json`

配套文件　`src/082-cjs-vs-esm/194-cant-import-esm-into-cjs.problem/pnpm-lock.yaml`

`src/082-cjs-vs-esm/194-cant-import-esm-into-cjs.problem/src/esm-module.js`

```js
const hello = () => {
  console.log("Hello!");
};

export default hello;
```

`src/082-cjs-vs-esm/194-cant-import-esm-into-cjs.problem/src/index.js`

```js
const esModule = require("./esm-module.js"); // cjs require

const main = async () => {
  esModule.default();
};

main();
```

- 所需费用

## P196

**.mts 文件**

配套文件　`src/082-cjs-vs-esm/196-mts-files.problem/package.json`

`src/082-cjs-vs-esm/196-mts-files.problem/src/esm-module.ts`

```ts
const hello = () => {
  console.log("Hello!");
};

export default hello;
```

`src/082-cjs-vs-esm/196-mts-files.problem/src/index.ts`

```ts
const main = async () => {
  const esModule = await import("./esm-module.js"); // Dynamic import

  esModule.default();
};

main();
```

- 动态导入

配套文件　`src/082-cjs-vs-esm/196-mts-files.problem/tsconfig.json`

## P197

**verbatimModuleSyntax 选项**

配套文件　`src/082-cjs-vs-esm/197-verbatim-module-syntax.problem/package.json`

`src/082-cjs-vs-esm/197-verbatim-module-syntax.problem/src/cjs-module.ts`

```ts
const hello = () => {
  console.log("Hello!");
};

// @ts-expect-error
export default hello;
```

配套文件　`src/082-cjs-vs-esm/197-verbatim-module-syntax.problem/tsconfig.json`

## P198

**将 .ts 文件视为 ES 模块**

配套文件　`src/082-cjs-vs-esm/198-treat-ts-files-as-esm.problem/package.json`

`src/082-cjs-vs-esm/198-treat-ts-files-as-esm.problem/src/esm-module.ts`

```ts
const hello = () => {
  console.log("Hello!");
};

export default hello;
```

`src/082-cjs-vs-esm/198-treat-ts-files-as-esm.problem/src/index.ts`

```ts
import esModule from "./esm-module";

const main = async () => {
  esModule();
};

main();
```

配套文件　`src/082-cjs-vs-esm/198-treat-ts-files-as-esm.problem/tsconfig.json`

## P200

**.cts 文件的导入语法**

配套文件　`src/082-cjs-vs-esm/200-import-syntax-for-cts.problem/package.json`

`src/082-cjs-vs-esm/200-import-syntax-for-cts.problem/src/index.ts`

```ts
import otherModule from "./other-module.js";

const main = async () => {
  otherModule();
};

main();
```

`src/082-cjs-vs-esm/200-import-syntax-for-cts.problem/src/other-module.ts`

```ts
const hello = () => {
  console.log("Hello!");
};

export default hello;
```

配套文件　`src/082-cjs-vs-esm/200-import-syntax-for-cts.problem/tsconfig.json`

## P202-5

**仅导入类型**

配套文件　`src/082-cjs-vs-esm/202.5-import-type.problem/package.json`

`src/082-cjs-vs-esm/202.5-import-type.problem/src/esm-module.ts`

```ts
import { Example } from "./module-containing-types.js";

type Example2 = Example;
```

`src/082-cjs-vs-esm/202.5-import-type.problem/src/module-containing-types.ts`

```ts
export type Example = string;
```

配套文件　`src/082-cjs-vs-esm/202.5-import-type.problem/tsconfig.json`

## P204

**泛型类型入门**

`src/083-designing-your-types/204-intro-to-generic-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type ErrorShape = {
  error: {
    message: string;
  };
};

type UserDataShape =
  | {
      data: {
        id: string;
        name: string;
        email: string;
      };
    }
  | ErrorShape;

type PostDataShape =
  | {
      data: {
        id: string;
        title: string;
        body: string;
      };
    }
  | ErrorShape;

// TESTS

type tests = [
  Expect<
    Equal<
      UserDataShape,
      | {
          data: {
            id: string;
            name: string;
            email: string;
          };
        }
      | {
          error: {
            message: string;
          };
        }
    >
  >,
  Expect<
    Equal<
      PostDataShape,
      | {
          data: {
            id: string;
            title: string;
            body: string;
          };
        }
      | {
          error: {
            message: string;
          };
        }
    >
  >,
];
```

## P205

**多个类型参数**

`src/083-designing-your-types/205-multiple-type-parameters.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

// CODE

type PromiseFunc = (input: any) => Promise<any>;

// TESTS

type Example1 = PromiseFunc<string, string>;

type test1 = Expect<Equal<Example1, (input: string) => Promise<string>>>;

type Example2 = PromiseFunc<boolean, number>;

type test2 = Expect<Equal<Example2, (input: boolean) => Promise<number>>>;
```

## P207

**类型参数的默认值**

`src/083-designing-your-types/207-default-type-parameters.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type Result<TResult, TError> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };

const createRandomNumber = (): Result<number> => {
  const num = Math.random();

  if (num > 0.5) {
    return {
      success: true,
      data: 123,
    };
  }

  return {
    success: false,
    error: new Error("Something went wrong"),
  };
};

const result = createRandomNumber();

if (result.success) {
  console.log(result.data);

  type test = Expect<Equal<typeof result.data, number>>;
} else {
  console.error(result.error);

  type test = Expect<Equal<typeof result.error, Error>>;
}
```

## P208

**类型参数约束**

`src/083-designing-your-types/208-type-parameter-constraints.problem.ts`

```ts
type Result<TResult, TError = Error> =
  | {
      success: true;
      data: TResult;
    }
  | {
      success: false;
      error: TError;
    };

type BadExample = Result<
  { id: string },
  // @ts-expect-error Should be an object with a message property
  string
>;

type GoodExample = Result<{ id: string }, TypeError>;
type GoodExample2 = Result<{ id: string }, { message: string; code: number }>;
type GoodExample3 = Result<{ id: string }, { message: string }>;
type GoodExample4 = Result<{ id: string }>;
```

## P209

**约束更严格的 Omit**

`src/083-designing-your-types/209-tighter-version-of-omit.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

type StrictOmit<T, K> = Omit<T, K>;

type ShouldFail = StrictOmit<
  { a: string },
  // @ts-expect-error
  "b"
>;

type tests = [
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b">, { a: string }>>,
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b" | "a">, {}>>,
  Expect<
    Equal<StrictOmit<{ a: string; b: number }, never>, { a: string; b: number }>
  >,
];
```

## P210

**模板字面量类型**

`src/083-designing-your-types/210-template-literal-types.problem.ts`

```ts
type AbsoluteRoute = string;

const goToRoute = (route: AbsoluteRoute) => {
  // ...
};

goToRoute("/home");
goToRoute("/about");
goToRoute("/contact");

goToRoute(
  // @ts-expect-error
  "somewhere",
);
```

## P211

**在模板字面量类型中使用联合类型**

`src/083-designing-your-types/211-passing-unions-to-template-literal-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

// From type-transformations

type BreadType = "rye" | "brown" | "white";

type Filling = "cheese" | "ham" | "salami";

type Sandwich = unknown;

type tests = [
  Expect<
    Equal<
      Sandwich,
      | "rye sandwich with cheese"
      | "rye sandwich with ham"
      | "rye sandwich with salami"
      | "brown sandwich with cheese"
      | "brown sandwich with ham"
      | "brown sandwich with salami"
      | "white sandwich with cheese"
      | "white sandwich with ham"
      | "white sandwich with salami"
    >
  >,
];
```

- 从类型 - 转换

## P212

**映射类型**

`src/083-designing-your-types/212-mapped-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}

type AttributeGetters = unknown;

type tests = [
  Expect<
    Equal<
      AttributeGetters,
      {
        firstName: () => string;
        lastName: () => string;
        age: () => number;
      }
    >
  >,
];
```

## P213

**映射类型中的 as**

`src/083-designing-your-types/213-as-in-mapped-types.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

interface Attributes {
  firstName: string;
  lastName: string;
  age: number;
}

type AttributeGetters = {
  [K in keyof Attributes]: () => Attributes[K];
};

type tests = [
  Expect<
    Equal<
      AttributeGetters,
      {
        getFirstName: () => string;
        getLastName: () => string;
        getAge: () => number;
      }
    >
  >,
];
```

## P215

**无类型推断的泛型函数**

`src/085-the-utils-folder/215-generic-functions-without-inference.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";

// CODE

const createStringMap = () => {
  return new Map();
};

// TESTS

const numberMap = createStringMap<number>();

numberMap.set("foo", 123);
numberMap.set(
  "bar",
  // @ts-expect-error
  true,
);

const objMap = createStringMap<{ a: number }>();

objMap.set("foo", { a: 123 });

objMap.set(
  "bar",
  // @ts-expect-error
  { b: 123 },
);

const unknownMap = createStringMap();

type test = Expect<Equal<typeof unknownMap, Map<string, unknown>>>;
```

## P216

**泛型函数的默认类型参数**

`src/085-the-utils-folder/216-type-parameter-defaults-in-generic-functions.problem.ts`

```ts
const createStringMap = <T>() => {
  return new Map<string, T>();
};

const stringMap = createStringMap();

stringMap.set("foo", "bar");

stringMap.set(
  "bar",
  // @ts-expect-error
  123,
);

const numberMap = createStringMap<number>();

numberMap.set("foo", 123);
numberMap.set(
  "bar",
  // @ts-expect-error
  true,
);

const objMap = createStringMap<{ a: number }>();

objMap.set("foo", { a: 123 });

objMap.set(
  "bar",
  // @ts-expect-error
  { b: 123 },
);
```

## P217

**使用类型推断的泛型函数**

`src/085-the-utils-folder/217-generic-functions-with-inference.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const uniqueArray = (arr: any[]) => {
  return Array.from(new Set(arr));
};

it("returns an array of unique values", () => {
  const result = uniqueArray([1, 1, 2, 3, 4, 4, 5]);

  type test = Expect<Equal<typeof result, number[]>>;

  expect(result).toEqual([1, 2, 3, 4, 5]);
});

it("should work on strings", () => {
  const result = uniqueArray(["a", "b", "b", "c", "c", "c"]);

  type test = Expect<Equal<typeof result, string[]>>;

  expect(result).toEqual(["a", "b", "c"]);
});
```

- 返回唯一值的数组
- 应在字符串上工作

## P218

**泛型函数的类型参数约束**

`src/085-the-utils-folder/218-type-parameter-constraints-with-generic-functions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { it } from "vitest";

const UNKNOWN_CODE = 8000;

const addCodeToError = <TError>(error: TError) => {
  return {
    ...error,
    code: error.code ?? UNKNOWN_CODE,
  };
};

it("Should accept a standard error", () => {
  const errorWithCode = addCodeToError(new Error("Oh dear!"));

  type test1 = Expect<Equal<typeof errorWithCode, Error & { code: number }>>;

  console.log(errorWithCode.message);

  type test2 = Expect<Equal<typeof errorWithCode.message, string>>;
});

it("Should accept a custom error", () => {
  const customErrorWithCode = addCodeToError({
    message: "Oh no!",
    code: 123,
    filepath: "/",
  });

  type test3 = Expect<
    Equal<
      typeof customErrorWithCode,
      {
        message: string;
        code: number;
        filepath: string;
      } & {
        code: number;
      }
    >
  >;

  type test4 = Expect<Equal<typeof customErrorWithCode.message, string>>;
});

it("Should fail if you pass something without a message in", () => {
  addCodeToError(
    // @ts-expect-error
    {
      code: 4000,
    },
  );
});
```

- 接受标准错误
- 接受自定义错误
- 换句话说，如果你没有留言就把东西传出去了

## P219

**组合泛型类型与泛型函数**

`src/085-the-utils-folder/219-combining-generic-types-with-generic-functions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type PromiseFunc = () => Promise<any>;

const safeFunction = (func: PromiseFunc) => async () => {
  try {
    const result = await func();
    return result;
  } catch (e) {
    if (e instanceof Error) {
      return e;
    }
    throw e;
  }
};

it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong");
    }
    return 123;
  });

  type test1 = Expect<Equal<typeof func, () => Promise<Error | number>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, Error | number>>;
});

it("should return the result if the function succeeds", async () => {
  const func = safeFunction(() => {
    return Promise.resolve(`Hello!`);
  });

  type test1 = Expect<Equal<typeof func, () => Promise<string | Error>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, string | Error>>;

  expect(result).toEqual("Hello!");
});
```

- 函数丢出时，返回错误
- 如果函数成功，则返回结果

## P220

**泛型函数的多个类型实参**

`src/085-the-utils-folder/220-multiple-type-arguments-in-generic-functions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

type PromiseFunc<TResult> = (...args: any[]) => Promise<TResult>;

const safeFunction =
  <TResult>(func: PromiseFunc<TResult>) =>
  async (...args: any[]) => {
    try {
      const result = await func(...args);
      return result;
    } catch (e) {
      if (e instanceof Error) {
        return e;
      }
      throw e;
    }
  };

it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong");
    }
    return 123;
  });

  type test1 = Expect<Equal<typeof func, () => Promise<Error | number>>>;

  const result = await func();

  type test2 = Expect<Equal<typeof result, Error | number>>;
});

it("should return the result if the function succeeds", async () => {
  const func = safeFunction((name: string) => {
    return Promise.resolve(`hello ${name}`);
  });

  type test1 = Expect<
    Equal<typeof func, (name: string) => Promise<Error | string>>
  >;

  const result = await func("world");

  type test2 = Expect<Equal<typeof result, string | Error>>;

  expect(result).toEqual("hello world");
});
```

- 函数丢出时，返回错误
- 如果函数成功，则返回结果

## P221

**类型谓词**

`src/085-the-utils-folder/221-type-predicates.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { describe, expect, it } from "vitest";

const hasDataAndId = (value: unknown) => {
  return (
    typeof value === "object" &&
    value !== null &&
    "data" in value &&
    typeof value.data === "object" &&
    value.data !== null &&
    "id" in value.data &&
    typeof value.data.id === "string"
  );
};

const parseValue = (value: unknown) => {
  if (hasDataAndId(value)) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};

const parseValueAgain = (value: unknown) => {
  if (hasDataAndId(value)) {
    return value.data.id;
  }

  throw new Error("Parsing error!");
};

describe("parseValue", () => {
  it("Should handle a { data: { id: string } }", () => {
    const result = parseValue({
      data: {
        id: "123",
      },
    });

    type test = Expect<Equal<typeof result, string>>;

    expect(result).toBe("123");
  });

  it("Should error when anything else is passed in", () => {
    expect(() => parseValue("123")).toThrow("Parsing error!");
    expect(() => parseValue(123)).toThrow("Parsing error!");
  });
});

describe("parseValueAgain", () => {
  it("Should handle a { data: { id: string } }", () => {
    const result = parseValueAgain({
      data: {
        id: "123",
      },
    });

    type test = Expect<Equal<typeof result, string>>;

    expect(result).toBe("123");
  });

  it("Should error when anything else is passed in", () => {
    expect(() => parseValueAgain("123")).toThrow("Parsing error!");
    expect(() => parseValueAgain(123)).toThrow("Parsing error!");
  });
});
```

- parseValue
- 处理 {数据 { id：字符串}}}
- 其它东西传入时是否发生错误
- parseValueAgain

## P222

**断言函数**

`src/085-the-utils-folder/222-assertion-functions.problem.ts`

```ts
import { Equal, Expect } from "@total-typescript/helpers";
import { expect, it } from "vitest";

interface User {
  id: string;
  name: string;
}

interface AdminUser extends User {
  roles: string[];
}

function assertIsAdminUser(user: User | AdminUser) {
  if (!("roles" in user)) {
    throw new Error("User is not an admin");
  }
}

const handleRequest = (user: User | AdminUser) => {
  type test1 = Expect<Equal<typeof user, User | AdminUser>>;

  assertIsAdminUser(user);

  type test2 = Expect<Equal<typeof user, AdminUser>>;

  user.roles;
};

it("Should error if you pass a user", () => {
  expect(() => {
    handleRequest({ id: "1", name: "Bob" });
  }).toThrowError("User is not an admin");
});

it("Should pass if you pass an admin user", () => {
  handleRequest({ id: "1", name: "Bob", roles: ["admin"] });
});
```

- 用户通过时，是否出错
- 管理员用户通过时，应通过

## P223

**函数重载**

`src/085-the-utils-folder/223-function-overloads.problem.ts`

```ts
import { expect, it } from "vitest";

function sum(valuesOrA: { a: number; b: number } | number, b?: number): number {
  if (typeof valuesOrA === "object") {
    return valuesOrA.a + valuesOrA.b;
  }
  return valuesOrA + b!;
}

it("Should work when passed an object", () => {
  expect(sum({ a: 1, b: 2 })).toEqual(3);
});

it("Should work when passed two numbers", () => {
  expect(sum(1, 2)).toEqual(3);
});

it("Should error in TS when passed incorrect arguments", () => {
  sum(
    // @ts-expect-error too many arguments
    { a: 1, b: 2 },
    2,
  );

  sum(
    // @ts-expect-error not enough arguments
    1,
  );
});
```

- 传递对象时应该工作
- 过两个数字就应该工作
- 错误在 TS 中，错误在错误的实参中

## P224

**匈牙利命名法**

`src/090-the-style-guide/224-hungarian-notation.problem.ts`

```ts

```

## P225

**类型定义存放位置**

`src/090-the-style-guide/225-where-to-put-your-types.problem.ts`

```ts

```

## P226

**让类型与使用处放在一起**

`src/090-the-style-guide/226-colocation-of-types.problem.ts`

```ts

```

## P228

**是否限制显式 any**

`src/090-the-style-guide/228-explicit-any-rule-or-not.problem.ts`

```ts

```

## P229

**是否显式标注返回类型**

`src/090-the-style-guide/229-explicit-return-types-or-not.problem.ts`

```ts

```

## P230

**比较 any、@ts-ignore 和 @ts-expect-error**

`src/090-the-style-guide/230-any-vs-ts-ignore-vs-ts-expect-error.problem.ts`

```ts

```

## P231

**值与类型同名时的取舍**

`src/090-the-style-guide/231-dont-declare-type-and-value-with-the-same-name.problem.ts`

```ts

```

## P232

**类型别名与接口**

`src/090-the-style-guide/232-types-vs-interfaces.problem.ts`

```ts

```

## P233

**包装对象类型与基本类型**

`src/090-the-style-guide/233-dont-use-uppercase-function-object-string-boolean-as-types.problem.ts`

```ts

```

## P234

**全局类型的使用范围**

`src/090-the-style-guide/234-dont-make-your-types-globally-available-types.problem.ts`

```ts

```

## P235

**TypeScript 的严格度**

`src/090-the-style-guide/235-how-strict-should-you-configure-ts.problem.ts`

```ts

```

## P236

**避免无意中拓宽类型**

`src/090-the-style-guide/236-dont-unnecessarily-widen-types.problem.ts`

```ts

```

## P237

**逐文件开启严格检查与逐步提高严格度**

`src/095-migrating-from-javascript/237-strict-file-by-file-vs-ramp-up-strictness.problem.ts`

```ts

```

## P238

**优先处理依赖**

`src/095-migrating-from-javascript/238-dependencies-first.problem.ts`

```ts

```

## P239

**为第三方模块补充类型**

`src/095-migrating-from-javascript/239-typing-third-party-modules.problem.ts`

```ts

```

## P240

**用 Madge 检查依赖关系**

`src/095-migrating-from-javascript/240-madge.problem.ts`

```ts

```

## P241

**理解 TypeScript 报错结构**

`src/095-migrating-from-javascript/241-understanding-the-structure-of-ts-errors.problem.ts`

```ts

```

## P242

**用 JSDoc 做实验**

`src/095-migrating-from-javascript/242-experiments-with-jsdoc.problem.ts`

```ts

```

## P243

**JSDoc 传递函数类型实参的限制**

`src/095-migrating-from-javascript/243-jsdoc-cannot-pass-types-to-functions.problem.ts`

```ts

```
