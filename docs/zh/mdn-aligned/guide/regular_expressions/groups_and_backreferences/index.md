# 组和反向引用

Mozilla Contributors · [英文原文](../../../../../original/mdn/guide/regular_expressions/groups_and_backreferences/index.md) · [CC BY-SA 2.5](../../../../../original/mdn/LICENSE.md) · [目录](../../../../README.md) · [MDN 中文](../../../../mdn/guide/regular_expressions/groups_and_backreferences/index.md)

组将多个模式整体分组，捕获组在使用正则表达式模式与字符串匹配时会提供额外的子匹配信息。  回溯引用指以前在同一正则表达式中捕获的组。

```js interactive-example
// Groups
const imageDescription = "This image has a resolution of 1440×900 pixels.";
const regexpSize = /(\d+)×(\d+)/;
const match = imageDescription.match(regexpSize);
console.log(`Width: ${match[1]} / Height: ${match[2]}.`);
// Expected output: "Width: 1440 / Height: 900."

// Backreferences
const findDuplicates = "foo foo bar";
const regex = /\b(\w+)\s+\1\b/g;
console.log(findDuplicates.match(regex));
// Expected output: Array ["foo foo"]
```

> 代码注释译文　预期产出："Width：1440/Height：900"。 ｜ 预期输出：数组 ["foo foo"] (中文(简体) )。

## 类型

<table class="standard-table">
  <thead>
    <tr>
<th scope="col"> 字符 </th> <th scope="col"> 含义 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
<td> <code> ( <em> x </em> ) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group"> <strong> 抓取组：</strong> </a> 匹配 <code> <em> x </em> </code> 并记住匹配。  例如，<code> /(foo)/</code> 匹配并记得"foo bar"中的"foo"。
        </p>
        <p>
常规表达式可能具有多个捕获组。结果，与捕获组的匹配通常以数组形式返回，其成员的顺序与捕获组的左括号相同。捕捉到的群落筑巢时，这一点变得很重要。匹配使用结果元素的索引访问( < code)
>[1]，…，[n]</code
>)或来自预定义的 <code> RegExp </code> 对象的属性(<code> 1，...，9 </code> )。
        </p>
        <p>
抓捕团伙有表演处罚。 不需要将对应的底弦召回的，则选择非扣号括号(见下文)。
        </p>
        <p>
< 代码
><a href="/en- US /docs/Web/(网络) JavaScript /参考/全球-对象/串/对等”
>String.prototype.match()</a
QQ/代码
> 如果 <code> /.../g </code> 旗被设定，则不会返回组。然而，你仍可使用 < code >。
><a href="/en- US /docs/Web/(网络) JavaScript /参考/全球-目标/结构/ matchAll "
>String.protortype. (原始内容存档于 2018-09-29)。 matchAll ()</a
QQ/代码
> 来得到所有匹配。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> (？&#x3C;Name>x) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group"> <strong> 命名捕获组：</strong> </a> 匹配"x"，并按 <code> Qx3 C 指定的名称在返回的匹配的 <code> 组 </code> 属性上存储;Name > </code>. 组名需要角括号(<code> ×××3C;</code> 和 <code> > </code>)。
        </p>
        <p>
例如，要从电话号码中提取美国区号，可以使用 <code>/\((?&#x3C;area>\d\d\d)\)/</code>。相应数字会出现在 <code>matches.groups.area</code> 中。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> (？：<em> x </em> ) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Non-capturing_group"> <strong> 非抓捕组：</strong> </a> 匹配"x"，但不记得匹配。 匹配的子字符串无法从由此产生的数组元素( <code> [1]，...，[n] </code>) 或从预定义的 <code> RegExp </code> 对象的属性 ( <code> 1，.，9 </code>) 中被召回。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> (？<em> 旗帜 </em>：<em> x </em> ) </code>，<code> (？<em> 旗帜 </em> - <em> 旗帜 </em>：<em> x </em> ) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Modifier"> <strong> 修改器：</strong> </a> 仅为附件图案启用或禁用指定的旗帜。  只有 <code> i </code>，<code> m </code>，<code> s </code> 旗可以使用在修改器中。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> \ <em> n </em> </code>
      </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Backreference"> <strong> 回历：</strong> </a> 哪里"n"是正整数。 匹配正则表达式中与 nth 捕获组匹配的同一子字符串(计算左括号)。  例如，<code>/apple(，)\sorange\1/</code> 匹配"苹果，橙子"中的"苹果，橙子，樱桃，桃子"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \k&#x3C;Name> </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_backreference"> <strong> 命名的回溯引用：</strong> </a> 背对匹配的最后一个子字符串 <strong> 命名的抓取组 </strong> 由 <code> &#x3C;Name> </code>。
        </p>
        <p>
For example，<code> /(？&#x3C;title>\w+)，yes \k&#x3C;title>/ </code> matches "Sir，yes Sir" in "Do you copy？Sir，yes Sir！"。
        </p>
        <div class="notecard note">
          <p>
<strong> 注：</strong> <code>\k </code> 字面上用在这里表示一个命名的捕获组的背面引用的起始。
          </p>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 示例

### 使用组

在这个例子中，我们用捕获组来记住它们，以结构化的形式匹配两个字。  `\w+` 匹配一个或多个词字符，括号 `()` 创建捕获组。  `g` 旗用于匹配所有事件。

```js
const personList = `First_Name: John, Last_Name: Doe
First_Name: Jane, Last_Name: Smith`;

const regexpNames = /First_Name: (\w+), Last_Name: (\w+)/g;
for (const match of personList.matchAll(regexpNames)) {
  console.log(`Hello ${match[1]} ${match[2]}`);
}
```

参见 [抓取组](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group) 参考文献中的更多例子。

### 使用命名的组

这个例子与上面一样，但我们使用命名的捕获组来记住匹配的词。  这样，我们就可以从它们的含义上访问对应的词。

```js
const personList = `First_Name: John, Last_Name: Doe
First_Name: Jane, Last_Name: Smith`;

const regexpNames =
  /First_Name: (?<firstName>\w+), Last_Name: (?<lastName>\w+)/g;
for (const match of personList.matchAll(regexpNames)) {
  console.log(`Hello ${match.groups.firstName} ${match.groups.lastName}`);
}
```

参见 [命名抓取组](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group) 参考文献中的更多例子。

### 使用组和背面引用

在这个例子中，我们首先将单引字符或双引字符与 `['"]` 匹配，记住它，将任意数量的字符与 `.*?`(`*?` 是 [非格氏修饰语](../quantifiers/index.md))匹配，直到我们再次将被记住的引字符与 `\1` 匹配。`\1` 是第一个捕获组的背参照，它与引用的类型相同。因此，结果将是两个字符串：`"'"` 和 `'"'`。

```js
const quote = `Single quote "'" and double quote '"'`;
const regexpQuotes = /(['"]).*?\1/g;
for (const match of quote.matchAll(regexpQuotes)) {
  console.log(match[0]);
}
```

参见 [背对引用](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Backreference) 参考文献中的更多例子。

### 使用组合和匹配指数

有了 `d` 旗，结果包括每个捕捉组的指数。  如果将每个匹配的组与原始文本联系起来——例如，提供编译器诊断，则这样做特别有用。

```js
const code = `function add(x, y) {
  return x + y;
}`;
const functionRegexp =
  /(function\s+)(?<name>[$_\p{ID_Start}][$\p{ID_Continue}]*)/du;
const match = functionRegexp.exec(code);
const lines = code.split("\n");
lines.splice(
  1,
  0,
  " ".repeat(match.indices[1][1] - match.indices[1][0]) +
    "^".repeat(match.indices.groups.name[1] - match.indices.groups.name[0]),
);
console.log(lines.join("\n"));
// function add(x, y) {
//          ^^^
//   return x + y;
// }
```

> 代码注释译文　函数添加( x，y) { ｜ 返回 x +y ;

## 另见

- [正则表达式](../index.md) 指南
- [字符类类型](../character_classes/index.md) 指南
- [断言](../assertions/index.md) 指南
- [量化符](../quantifiers/index.md) 指南
- [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [正则表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 参考
- [背对引用：`\1`，`\2`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Backreference)
- [抓取组：`(...)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group)
- [命名的回溯引用：`\k<name>`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_backreference)
- [命名的捕获组：`(?<name>...)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)
- [未抓捕组：`(?:...)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Non-capturing_group)
