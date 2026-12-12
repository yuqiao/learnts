# 从类型创建类型

Microsoft · TypeScript · [CC BY 4.0](../../original/typescript/LICENSE) · [英文原文](../../original/typescript/creating-types-from-types.md) · [译文目录](../README.md)

TypeScript 的类型系统非常强大，因为它允许用其他类型表达类型_。

这个想法的最简单形式是泛型。  此外，我们还有各种各样的_类型运算符可用。也可以用已经存在的_值_表示类型。

通过结合各类型运算符，我们可以以简洁，可维护的方式表达复杂的操作和价值。  在本节中我们将涵盖用现有的类型或值来表达新类型的方法。

- 采用参数的 [Generics](generics.md)- 类型
- [keyof 类型运算符](keyof-type-operator.md) - 使用 `keyof` 运算符创建新的类型
- [typeof 类型运算符](typeof-type-operator.md) - 使用 `typeof` 运算符创建新的类型
- [索引访问类型](indexed-access-types.md) - 使用 `Type['a']` 语法访问类型的子集
- [条件类型](conditional-types.md) - 类型，它的作用像类型系统中的语句
- [映射类型](mapped-types.md) - 通过将每个属性映射到现有的类型中创建类型
- [模板字面量类型](template-literal-types.md) - 映射类型通过模板更改属性的字面量字符串
