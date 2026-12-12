# 模板字面量类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/template-literal-types.md) · [译文目录](../README.md)

模板字面量类型在 [字符串字面量类型](everyday-types.md) 的基础上发展，并具有通过联合类型向许多字符串扩展的能力。

它们与 [JavaScript 中的字面量字符串模板](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) 相同语法，但被用于类型位置。  当使用混凝土字面量类型时，一个模板字面量通过对内容进行调整，生成新的字符串字面量类型。

```ts twoslash
type World = "world";

type Greeting = `hello ${World}`;
//   ^?
```

当插座中使用联合类型时，类型是每个联合类型成员都能代表的每组字符串字面量：

```ts twoslash
type EmailLocaleIDs = "welcome_email" | "email_heading";
type FooterLocaleIDs = "footer_title" | "footer_sendoff";

type AllLocaleIDs = `${EmailLocaleIDs | FooterLocaleIDs}_id`;
//   ^?
```

对于模板字面量中的每个插值位置，联合类型的乘法为：

```ts twoslash
type EmailLocaleIDs = "welcome_email" | "email_heading";
type FooterLocaleIDs = "footer_title" | "footer_sendoff";
// ---cut---
type AllLocaleIDs = `${EmailLocaleIDs | FooterLocaleIDs}_id`;
type Lang = "en" | "ja" | "pt";

type LocaleMessageIDs = `${Lang}_${AllLocaleIDs}`;
//   ^?
```

我们一般建议人们使用超时代的大型字符串联合类型，但这在较小的情况下是有用的。

## 类型中的字符串联合类型数据

字面量模板中的功率出现在根据类型内部的信息定义新的字符串时。

考虑函数 (`makeWatchedObject` )在通过的对象中添加一个新的函数称为 `on()` 的情况。  在 JavaScript 中，它的呼叫可能看起来像：`makeWatchedObject(baseObject)`.  我们可以想象到基物看起来像：

```ts twoslash
// @noErrors
const passedObject = {
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26,
};
```

将添加到基对象上的 `on` 函数预期有 2 个实参，一个 `eventName`(a `string`)和一个 `callback`(a `function`)。

`eventName` 应该是 `attributeInThePassedObject + "Changed"` 的表征;因此，`firstNameChanged` 是基对象中属性 `firstName` 的衍生物。

`callback` 函数，被称作：
* 应传递与名称 `attributeInThePassedObject` 相关的类型值;因此，由于 `firstName` 被打成 `string`，`firstNameChanged` 事件的回调函数期望在呼叫时将一个 `string` 传递给它。 与 `age` 有关的类似事件应预期使用 `number` 实参
* 应拥有 `void` 返回类型(为演示的简单)

`on()` 的天真函数签名可能因此是：`on(eventName: string, callback: (newValue: any) => void)`.  然而，在前面的描述中，我们确定了重要的类型限制，我们希望在我们的代码中记录这些限制。  模板字面量类型让我们把这些限制纳入我们的代码。

```ts twoslash
// @noErrors
declare function makeWatchedObject(obj: any): any;
// ---cut---
const person = makeWatchedObject({
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26,
});

// makeWatchedObject has added `on` to the anonymous Object

person.on("firstNameChanged", (newValue) => {
  console.log(`firstName was changed to ${newValue}!`);
});
```

> 代码注释译文　makeWatchedObject 添加了 `on` 给匿名对象

注意 `on` 在活动 `"firstNameChanged"` 上收听，而不只是 `"firstName"`。如果我们要确保一组符合条件的事件名称受到在被监视对象中加上"变化"的联合类型属性名称的限制，那么我们对于 `on()` 的天真规格就可以变得更强。虽然我们很愿意在 JavaScript 中进行这样的计算，即：` ` Object.keys (passedObject).map(x X` $ {x} Changed `) ` `，模板字面量_在类型系统内_为字符串的操纵提供了类似方法：

```ts twoslash
type PropEventSource<Type> = {
    on(eventName: `${string & keyof Type}Changed`, callback: (newValue: any) => void): void;
};

/// Create a "watched object" with an `on` method
/// so that you can watch for changes to properties.
declare function makeWatchedObject<Type>(obj: Type): Type & PropEventSource<Type>;
```

> 代码注释译文　创建一个 `on` 方法的“ 监视对象” ｜ 这样你就可以查看属性的修改。

以此，我们可以构建出错误的，如果给错误的属性：

```ts twoslash
// @errors: 2345
type PropEventSource<Type> = {
    on(eventName: `${string & keyof Type}Changed`, callback: (newValue: any) => void): void;
};

declare function makeWatchedObject<T>(obj: T): T & PropEventSource<T>;
// ---cut---
const person = makeWatchedObject({
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26
});

person.on("firstNameChanged", () => {});

// Prevent easy human error (using the key instead of the event name)
person.on("firstName", () => {});

// It's typo-resistant
person.on("frstNameChanged", () => {});
```

> 代码注释译文　防止容易的人为错误( 使用密钥而不是事件名称) ｜ 防打字的，防打字的，防打字的

## 与模板字面量的推论

通知我们没有从原始通过对象中提供的所有信息中受益。鉴于 `firstName`(即 `firstNameChanged` 事件)的改变，我们应该期望回调函数会收到类型 `string` 的实参。同样，回调函数改为 `age` 的，应获得 `number` 实参。我们天真地使用 `any` 到类型，`callback` 的实参。同样，模板字面类型使得能够确保一个属性的数据类型与该属性的调回的第一个参数相同。

促成这一可能性的关键见解是：我们可以使用函数和泛型这样：

1. 首个实参中使用的字面量被俘获为字面量类型
2. 字面量类型可以被验证为泛型中有效属性的联合类型中
3. 使用索引访问器可以在泛型的结构中查找已验证属性的类型
4. 此打字信息可以_then_ 应用以确保实参输入到
回调函数属于同一类型

```ts twoslash
type PropEventSource<Type> = {
    on<Key extends string & keyof Type>
        (eventName: `${Key}Changed`, callback: (newValue: Type[Key]) => void): void;
};

declare function makeWatchedObject<Type>(obj: Type): Type & PropEventSource<Type>;

const person = makeWatchedObject({
  firstName: "Saoirse",
  lastName: "Ronan",
  age: 26
});

person.on("firstNameChanged", newName => {
    //                        ^?
    console.log(`new name is ${newName.toUpperCase()}`);
});

person.on("ageChanged", newAge => {
    //                  ^?
    if (newAge < 0) {
        console.warn("warning! negative age");
    }
})
```

我们把 `on` 变成泛型方法

当用户用字符串 `"firstNameChanged"` 调用时，TypeScript 会尝试推断 `Key` 的右类型。那样的话，就跟真的一样 `Key` 与前作的内容相对 `"Changed"` 并推断出弦 `"firstName"`。一旦 TypeScript 数字出来，`on` 方法就可以在原天体上获取 `firstName` 的类型，这属于 `string`。同样，在与 `"ageChanged"` 调用时，TypeScript 为属性 `age` 即 `number` 找到类型。

推论可以不同的方式结合，常常用来解构字符串，并以不同的方式重建它们。

## 内置字符串操纵类型

为了帮助字符串操纵，TypeScript 包含了一套类型可以用于字符串操纵的。  这些类型内置到编译器中用于性能，无法在 TypeScript 包含的 `.d.ts` 文件中找到。

### `Uppercase<StringType>`

将字符串中的每个字符转换为大写版本。

#### 示例

```ts twoslash
type Greeting = "Hello, world"
type ShoutyGreeting = Uppercase<Greeting>
//   ^?

type ASCIICacheKey<Str extends string> = `ID-${Uppercase<Str>}`
type MainID = ASCIICacheKey<"my_app">
//   ^?
```

### `Lowercase<StringType>`

将字符串中的每个字符转换为小写等效。

#### 示例

```ts twoslash
type Greeting = "Hello, world"
type QuietGreeting = Lowercase<Greeting>
//   ^?

type ASCIICacheKey<Str extends string> = `id-${Lowercase<Str>}`
type MainID = ASCIICacheKey<"MY_APP">
//   ^?
```

### `Capitalize<StringType>`

将字符串中的第一个字符转换为大写等效。

#### 示例

```ts twoslash
type LowercaseGreeting = "hello, world";
type Greeting = Capitalize<LowercaseGreeting>;
//   ^?
```

### `Uncapitalize<StringType>`

将字符串中的第一个字符转换为小写等效。

#### 示例

```ts twoslash
type UppercaseGreeting = "HELLO WORLD";
type UncomfortableGreeting = Uncapitalize<UppercaseGreeting>;
//   ^?
```

<details>
<summary> 内在字符串操控类型 </summary> <p> 的技术细节代码，截至 TypeScript 4.1，这些内在函数直接使用 JavaScript 字符串运行时函数进行操控，并且不了解地貌。  </p> <code> <pre> 函数 applyStringMapping(符号：符号，str：字符串){
切换( intrinsicTypeKinds. get( 符号) )escapedName 当作字符串) { intrinsic TypeKind. Uppercase：return str。toUpperCase (); 大小写 Intrinsic TypeKind. 下写：返回字符串。toLowerCase (); 大小写 IntrinsicTypeKind. Capitalize：return str。charAt (0)。toUpperCase ()+ str.slicet(1); case Intrinsic TypeKind. 资本化：返回字符串。charAt (0)。toLowerCase()+ str.slicet(1);} 返回 str; } </pre> </code> 键
</details>
