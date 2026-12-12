# 属性的可枚举性和所有权

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/enumerability_and_ownership_of_properties/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/enumerability_and_ownership_of_properties/index.md)

JavaScript 对象中的每个属性可分为三个因素：

- 可承担或不可承担;
- 字符串或 [符号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) ;
- 拥有属性或从原型链继承属性。

_可控属性_是那些内部可控旗帜被设定为真实的属性，这是通过简单指派或通过属性初始化器创建的属性的默认值。属性通过 [`Object.defineProperty`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty) 定义，但默认不能被假定。大多数迭代(如 [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 环和 [`Object.keys`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys))只指访问可偶现键。

属性的所有权由属性是否直接属于对象而不是其原型链决定。

所有属性，可假定与否，字符串或符号，拥有或继承，都可以用 [标注或括号](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors) 访问。  在本节中，我们将重点介绍 JavaScript 为访问一组属性对象逐一提供的手段。

## 查询对象属性

查询对象的属性有四种内置方式。  它们都支持字符串和符号键。  下表汇总了每个方法返回 `true` 时的值。

|                                                                                                             | Enumerable, own | Enumerable, inherited | Non-enumerable, own | Non-enumerable, inherited |
| ----------------------------------------------------------------------------------------------------------- | --------------- | --------------------- | ------------------- | ------------------------- |
 | [`propertyIsEnumerable()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/propertyIsEnumerable) | `true ✅` | `false ❌` | `false ❌` | `false ❌` | 
 | [`hasOwnProperty()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty) | `true ✅` | `false ❌` | `true ✅` | `false ❌` | 
 | [`Object.hasOwn()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn) | `true ✅` | `false ❌` | `true ✅` | `false ❌` | 
 | [`in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in) | `true ✅` | `true ✅` | `true ✅` | `true ✅` | 

## 遍历对象属性

JavaScript 中有许多方法会穿过一个对象的属性组。  有时，这些属性会作为数组返回;有时，它们会被逐个地绕圈地斜线;有时，它们被用于构造或修改另一个对象。  下表总结了何时可以访问属性。

方法，只访问字符串属性或只有符号属性会有附加注释。 XQ 表示此类型中的属性会被访问; QQ 表示不会访问。

|                                                                                                                                                                                                                                                                        | Enumerable, own   | Enumerable, inherited | Non-enumerable, own | Non-enumerable, inherited |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------- | ------------------- | ------------------------- |
 | [`Object.keys`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) <br /> [`Object.values`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values) <br /> [`Object.entries`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) | ✅ <br /> ( 字符串 ) | ❌ | ❌ | ❌ | 
 | [`Object.getOwnPropertyNames`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames) | ✅ <br /> ( 字符串 ) | ❌ | ✅ <br /> ( 字符串 ) | ❌ | 
 | [`Object.getOwnPropertySymbols`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols) | <br />(符号) | ❌ | <br />(符号) | ❌ | 
 | [`Object.getOwnPropertyDescriptors`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors) | ✅ | ❌ | ✅ | ❌ | 
 | [`Reflect.ownKeys`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys) | ✅ | ❌ | ✅ | ❌ | 
 | [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) | ✅ <br /> ( 字符串 ) | ✅ <br /> ( 字符串 ) | ❌ | ❌ | 
 | [`Object.assign`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign) <br />(在第一个参数之后) | ✅ | ❌ | ❌ | ❌ | 
 | [Object spread](../../spread-syntax.md) | ✅ | ❌ | ❌ | ❌ | 

## 通过可枚举性和所有权获取对象的属性

注意，这不是所有案例最有效的算法，而是对快速演示有用的。

- `SimplePropertyRetriever.theGetMethodYouWant(obj).includes(prop)` 可以进行检测
- 迭代可由 `SimplePropertyRetriever.theGetMethodYouWant(obj).forEach((value, prop) => {});`(或使用 `filter()`，`map()` 等)发生。

```js
const SimplePropertyRetriever = {
  getOwnEnumProps(obj) {
    return this._getPropertyNames(obj, true, false, this._enumerable);
    // Or could use for...in filtered with Object.hasOwn or just this: return Object.keys(obj);
  },
  getOwnNonEnumProps(obj) {
    return this._getPropertyNames(obj, true, false, this._notEnumerable);
  },
  getOwnProps(obj) {
    return this._getPropertyNames(
      obj,
      true,
      false,
      this._enumerableAndNotEnumerable,
    );
    // Or just use: return Object.getOwnPropertyNames(obj);
  },
  getPrototypeEnumProps(obj) {
    return this._getPropertyNames(obj, false, true, this._enumerable);
  },
  getPrototypeNonEnumProps(obj) {
    return this._getPropertyNames(obj, false, true, this._notEnumerable);
  },
  getPrototypeProps(obj) {
    return this._getPropertyNames(
      obj,
      false,
      true,
      this._enumerableAndNotEnumerable,
    );
  },
  getOwnAndPrototypeEnumProps(obj) {
    return this._getPropertyNames(obj, true, true, this._enumerable);
    // Or could use unfiltered for...in
  },
  getOwnAndPrototypeNonEnumProps(obj) {
    return this._getPropertyNames(obj, true, true, this._notEnumerable);
  },
  getOwnAndPrototypeEnumAndNonEnumProps(obj) {
    return this._getPropertyNames(
      obj,
      true,
      true,
      this._enumerableAndNotEnumerable,
    );
  },
  // Private static property checker callbacks
  _enumerable(obj, prop) {
    return Object.prototype.propertyIsEnumerable.call(obj, prop);
  },
  _notEnumerable(obj, prop) {
    return !Object.prototype.propertyIsEnumerable.call(obj, prop);
  },
  _enumerableAndNotEnumerable(obj, prop) {
    return true;
  },
  // Inspired by http://stackoverflow.com/a/8024294/271577
  _getPropertyNames(obj, iterateSelf, iteratePrototype, shouldInclude) {
    const props = [];
    do {
      if (iterateSelf) {
        Object.getOwnPropertyNames(obj).forEach((prop) => {
          if (props.indexOf(prop) === -1 && shouldInclude(obj, prop)) {
            props.push(prop);
          }
        });
      }
      if (!iteratePrototype) {
        break;
      }
      iterateSelf = true;
      obj = Object.getPrototypeOf(obj);
    } while (obj);
    return props;
  },
};
```

> 代码注释译文　或者可以用..。 用"对象"过滤  hasOwn 或仅此而已：返回对象。 keys(obj); ｜ 或者只是使用：返回对象。  getOwnPropertyNames(obj); ; 高音音音译音。 ｜ 或者可以使用未过滤的..。 ..。 在..。 ｜ 私人静态属性检查器回调函数 ｜ 受 http://stackoverflow.com/a/8024294/271577 启发

## 参见

- [`in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in)
- [`for...in`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)
- [`Object.prototype.hasOwnProperty()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty)
- [`Object.prototype.propertyIsEnumerable()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/propertyIsEnumerable)
- [`Object.getOwnPropertyNames()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames)
- [`Object.getOwnPropertySymbols()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols)
- [`Object.keys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys)
- [`Object.getOwnPropertyDescriptors()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors)
- [`Object.hasOwn()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn)
- [`Reflect.ownKeys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys)
