# 映射类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/mapped-types.md) · [译文目录](../README.md)

当你不想重复自己的时候，有时一个类型需要基于另一个类型。

映射类型基于索引签名的语法，用于声明属性中的类型没有提前声明：

```ts twoslash
type Horse = {};
// ---cut---
type OnlyBoolsAndHorses = {
  [key: string]: boolean | Horse;
};

const conforms: OnlyBoolsAndHorses = {
  del: true,
  rodney: false,
};
```

映射类型是使用 `PropertyKey` s 的联合类型(经常创建 [通过 `keyof`](indexed-access-types.md))通过密钥进行斜拉，以创建类型的泛型类型：

```ts twoslash
type OptionsFlags<Type> = {
  [Property in keyof Type]: boolean;
};
```

在这个例子中，`OptionsFlags` 会从类型 `Type` 中取出所有属性，并改变它们的值成为布尔值。

```ts twoslash
type OptionsFlags<Type> = {
  [Property in keyof Type]: boolean;
};
// ---cut---
type Features = {
  darkMode: () => void;
  newUserProfile: () => void;
};

type FeatureOptions = OptionsFlags<Features>;
//   ^?
```

## 绘图修饰器

绘图时可应用另外两个修饰符：分别影响可变性和可选性的 `readonly` 和 `?`。

你可以通过前缀 `-` 或 `+` 来删除或添加这些修饰符。  如果不添加前缀，则假设 `+`。

```ts twoslash
// Removes 'readonly' attributes from a type's properties
type CreateMutable<Type> = {
  -readonly [Property in keyof Type]: Type[Property];
};

type LockedAccount = {
  readonly id: string;
  readonly name: string;
};

type UnlockedAccount = CreateMutable<LockedAccount>;
//   ^?
```

> 代码注释译文　从类型的属性中删除 '只读 '属性

```ts twoslash
// Removes 'optional' attributes from a type's properties
type Concrete<Type> = {
  [Property in keyof Type]-?: Type[Property];
};

type MaybeUser = {
  id: string;
  name?: string;
  age?: number;
};

type User = Concrete<MaybeUser>;
//   ^?
```

> 代码注释译文　从类型的属性中删除“ 可选” 属性

## 通过 `as` 重映射密钥

在 TypeScript 4.1 及其后，你可以在映射类型中重新绘制映射类型中的键，并使用 `as` 条款：

```ts
type MappedTypeWithNewProperties<Type> = {
    [Properties in keyof Type as NewKeyType]: Type[Properties]
}
```

你可以利用 [模板字面量类型](template-literal-types.md) 等特性从前一个名称创建新的属性名称：

```ts twoslash
type Getters<Type> = {
    [Property in keyof Type as `get${Capitalize<string & Property>}`]: () => Type[Property]
};

interface Person {
    name: string;
    age: number;
    location: string;
}

type LazyPerson = Getters<Person>;
//   ^?
```

你可以通过条件类型生成 `never` 来过滤密钥：

```ts twoslash
// Remove the 'kind' property
type RemoveKindField<Type> = {
    [Property in keyof Type as Exclude<Property, "kind">]: Type[Property]
};

interface Circle {
    kind: "circle";
    radius: number;
}

type KindlessCircle = RemoveKindField<Circle>;
//   ^?
```

> 代码注释译文　删除“ kind” 属性

你可以在任意联合类型上映射，不仅 `string | number | symbol` 的联合类型，而且还可以映射任何类型的联合类型：

```ts twoslash
type EventConfig<Events extends { kind: string }> = {
    [E in Events as E["kind"]]: (event: E) => void;
}

type SquareEvent = { kind: "square", x: number, y: number };
type CircleEvent = { kind: "circle", radius: number };

type Config = EventConfig<SquareEvent | CircleEvent>
//   ^?
```

### 进一步勘探

映射类型与此类型操作部分的其他特性配合良好，例如这里是 [a 映射类型使用条件类型键](conditional-types.md)，它根据对象是否拥有属性 `pii` 设置到字面量 `true` 来返回一个 `true` 或 `false`：

```ts twoslash
type ExtractPII<Type> = {
  [Property in keyof Type]: Type[Property] extends { pii: true } ? true : false;
};

type DBFields = {
  id: { format: "incrementing" };
  name: { type: string; pii: true };
};

type ObjectsNeedingGDPRDeletion = ExtractPII<DBFields>;
//   ^?
```
