# 断言

Mozilla Contributors · [英文原文](../../../../../original/mdn/guide/regular_expressions/assertions/index.md) · [CC BY-SA 2.5](../../../../../original/mdn/LICENSE.md) · [目录](../../../../README.md) · [MDN 中文](../../../../mdn/guide/regular_expressions/assertions/index.md)

断言包括边框，表示输入，行，和词的开头和结尾，以及望头和望面后面的断言，检查周围的文本。

```js interactive-example
const text = "A quick fox";

const regexpLastWord = /\w+$/;
console.log(text.match(regexpLastWord));
// Expected output: Array ["fox"]

const regexpWords = /\b\w+\b/g;
console.log(text.match(regexpWords));
// Expected output: Array ["A", "quick", "fox"]

const regexpFoxQuality = /\w+(?= fox)/;
console.log(text.match(regexpFoxQuality));
// Expected output: Array ["quick"]
```

> 代码注释译文　预期输出：数组 ["狐狸"] ｜ 预期输出：数组 ["A"，"快"，"狐狸"] ｜ 预期产出：数组 ["快速"]

## 类型

### 边界类断言

<table class="standard-table">
  <thead>
    <tr>
<th scope="col"> 字符 </th> <th scope="col"> 含义 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
<td> <code> ^ </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion"> <strong> 输入边界起始断言：</strong> </a> 匹配输入起始。  如果启用 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline"> <code> 多线 </code> </a> (m) 旗，在换行字符后也立即匹配。  例如，<code>/^A/</code> 与"an A"中的"A"不匹配，但确实与"An A"中的首个"A"匹配。
        </p>
        <div class="notecard note">
          <p>
<strong> 注：</strong> 此字符在<a href=>/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes]开头出现时，其含义不同。
>字符类 </a
>。
          </p>
        </div>
      </td>
    </tr>
    <tr>
<td> <code> $ </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion"> <strong> 输入边界端断言：</strong> </a> 匹配输入的端。  如果启用 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/multiline"> <code> 多线 </code> </a> (m) 旗，在断线字符之前也立即匹配。  例如，<code> /t$/</code> 与"食堂"中的"t"不匹配，但确实与"食堂"中的"t"匹配。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \A </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion"> <strong> 缓冲边界起始断言：</strong> </a> 匹配整个字符串的起始，无论 <code> m </code> 旗的存在如何。 只在 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode"> Unicode-aware 模式 </a> 中有效。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \z </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion"> <strong> 缓冲边界端断言：</strong> </a> 匹配整个字符串的端，无论 <code> m </code> 旗是否存在。 只在 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode"> Unicode-aware 模式 </a> 中有效。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \Z </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Buffer_boundary_assertion"> <strong> 缓冲边界端断言带有可选的新线：</strong> </a> 匹配整个字符串的终点，但允许可选的后继新线字符序列(要么是 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#line_terminators"> 线终止 </a>，要么是 <code>\r\n </code> 序列)。 只在 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode"> Unicode-aware 模式 </a> 中有效。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \b </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion"> <strong> 字边界断言：</strong> </a> 匹配一个字边界。 此处是某个字字符没有跟随或前面的另一个字字符的位置，例如字母和空格之间，或者输入的第一个字母。
        </p>
<p> 实例：</p>
        <ul>
<li> <code> /\bm/</code> 匹配"月"中的"m"。 </li>
          <li>
<code>/oo\b/</code> 与"月"中的"oo"不匹配，因为"oo"后面是"n"，是单词字符。
          </li>
          <li>
<code>/oon\b/</code> 与"月"中的"oon"相匹配，因为"oon"是字符串的结尾，因此没有后面的字字符。
          </li>
          <li>
<code> /\w\b\w/</code> 永远不会匹配任何东西，因为一个单词字符永远不能同时被非单词字符和单词字符所遵循。
          </li>
        </ul>
        <p>
匹配后空格字符( <code> [\b] </code> )，请参见 <a href=]/en- US /docs/Web/ JavaScript / Guide/Regular_expressions/Charater_classes] (中文(简体) )。
> 切换器类 </a
>。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \B </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion"> <strong> 非字形的断言：</strong> </a> 匹配一个非字形的边界。这是一种上字符和下字符为同类型的姿势：要么两者必须是单词，要么两者必须是非单词，例如两个字母之间，或者两个空格之间。字符串的起始和结尾被认为是非词。与匹配的单词边界相同，匹配的非单词边界也不包含在匹配中。例如，<code>/\Bon/</code> 在"中午"中匹配"on"，<code>/ye\B/</code> 在"可能昨天"中匹配"ye"。
        </p>
      </td>
    </tr>
  </tbody>
</table>

### 其他断言

> [！NOTE ]
> `?` 字符也可以作为限定符。

<table class="standard-table">
  <thead>
    <tr>
<th scope="col"> 字符 </th> <th scope="col"> 含义 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
<td> <code> x(？=y) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion"> <strong> Lookahead 断言：</strong> </a> 匹配"x"，只有"x"后面加上"y"。  例如，<code>/Jack(？=Sprat)/</code> 只匹配"Jack"，只有后面是"Sprat"。  <br /> < 代码
>/Jack(？=Sprat_#Frost)/ </代码
> 匹配“Jack”时，必须先使用“Sprat”或“Frost”。然而，无论是"Sprat"还是"Frost"，都不属于比赛结果的一部分。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> x(？！y) </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion"> <strong> 负视头断言：</strong> </a> 匹配"x"，只有"x"没有后面的"y"。  例如，<code> /\d+ (？！！\.) / </code> 匹配一个数字序列，而不是小数点。< code >
>/\d+(？！\？)/.exec("3.141") </code(英语：
> 匹配"141"，但不匹配"3"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> (？&#x3C;=y)x </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion"> <strong> 外观后方断言：</strong> </a> 匹配"x"，只有"x"前方为"y"。例如，<code> /(？) ××3C;= Jack) 斯普拉特/ 斯普雷特/ 斯普雷特斯普雷特斯普雷特/ 斯普雷特斯· 斯雷特斯· 斯· 斯雷特· 斯· 斯雷特· 斯雷特· 斯·  </code> 匹配“ Sprat”，前提是它前面有“ Jack ”。<code> /(？&#x3C;=Jack|Tom)Sprat/ </code> matches "Sprat" only if it is preceded by "Jack" or "Tom"。然而，无论是"Jack"还是"Tom"都不属于比赛结果的一部分。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> (？&#x3C;！y)x </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion"> <strong> 负视身后断言：</strong> </a> 匹配"x"，只有在"x"没有前加"y"时才进行。例如，<code> /(？&#x3C;！-)\d+/ </code> 匹配数字序列，不前加减号。<code> /(？&#x3C;！-)\d+/.exec("3") </code> 匹配"3"，将"3"匹配。<code> /(？&#x3C;！-)\d+/.exec("-3") </code> match is not found because the only digit is preceded by the minus sign。
        </p>
      </td>
    </tr>
  </tbody>
</table>

## 示例

### 一般边界类型概述示例

```js
// Using Regex boundaries to fix buggy string.
let buggyMultiline = `tey, ihe light-greon apple
tangs on ihe greon traa`;

// 1) Use ^ to fix the matching at the beginning of the string, and right after newline.
buggyMultiline = buggyMultiline.replace(/^t/gim, "h");
console.log(1, buggyMultiline); // fix 'tey' => 'hey' and 'tangs' => 'hangs' but do not touch 'traa'.

// 2) Use $ to fix matching at the end of the text.
buggyMultiline = buggyMultiline.replace(/aa$/gim, "ee.");
console.log(2, buggyMultiline); // fix 'traa' => 'tree.'.

// 3) Use \b to match "i" at the start of a word.
buggyMultiline = buggyMultiline.replace(/\bi/gim, "t");
console.log(3, buggyMultiline); // fix 'ihe' => 'the' but do not touch 'light'.

// 4) Use \B to match "o" inside a word.
const fixedMultiline = buggyMultiline.replace(/\Bo/gim, "e");
console.log(4, fixedMultiline); // fix 'greon' => 'green' but do not touch 'on'.
```

> 代码注释译文　使用 Regex 边界来修正 buggy 字符串。 ｜ 将“ tey” 和“ tangs” 固定为“ hangs ”，但不要触摸“ traa ”。 ｜ 修补“traa”“树” ｜ 修补“ihe” QQ“ the”，但不要碰“ light”。 ｜ 固定“ greon ” QQ“ 绿色”，但不要触摸“ 上 ”。

### 使用控制字符 ^ 匹配输入的开头

输入开头使用 `^` 进行匹配。在这个例子中，我们可以得到以 `/^A/` regex 开头的"A"的水果。  在选择合适的水果时，我们可以使用 [`filter`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) 方法与 [箭头](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) 函数。

```js
const fruits = ["Apple", "Watermelon", "Orange", "Avocado", "Strawberry"];

// Select fruits that start with 'A'. Here '^' matches the beginning of input.

const fruitsStartsWithA = fruits.filter((fruit) => /^A/.test(fruit));
console.log(fruitsStartsWithA); // [ 'Apple', 'Avocado' ]
```

> 代码注释译文　选择以 A 开头的水果。这里的“ ^ ” 匹配输入的起始。

在第二个例子中，`^` 既用于输入开头的匹配，也用于创建 [已否定字符类](../character_classes/index.md)。

```js
const fruits = ["Apple", "Watermelon", "Orange", "Avocado", "Strawberry"];

// Select fruits that do not start with 'A' using /^[^A]/.
// In this example, '^' has two meanings:
// 1) Matching the beginning of input
// 2) A negated or complemented character class: [^A]
// That is, it matches anything that is not enclosed in the square brackets.

const fruitsStartsWithNotA = fruits.filter((fruit) => /^[^A]/.test(fruit));

console.log(fruitsStartsWithNotA); // [ 'Watermelon', 'Orange', 'Strawberry' ]
```

> 代码注释译文　选择不以 A 开头的水果。 ｜ 在这个例子中，“^”有两个含义： ｜ 也就是说，它与方括号内没有包含的任何内容相吻合。

参见 [输入边界断言](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion) 参考文献中的更多例子。

### 匹配单词边界

在这个例子中，我们匹配包含一个词的果实名称，结尾是"en"或"ed"。

```js
const fruitsWithDescription = ["Red apple", "Orange orange", "Green Avocado"];

// Select descriptions that contain a word ending in 'en' or 'ed'
const enEdSelection = fruitsWithDescription.filter((description) =>
  /(?:en|ed)\b/.test(description),
);

console.log(enEdSelection); // [ 'Red apple', 'Green Avocado' ]
```

> 代码注释译文　选择包含“ en” 或“ ed” 中结尾的单词的描述

参见 [字词边界断言](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion) 参考文献中的更多例子。

### 先行断言

在这个例子中，我们只有在"测试"之后再用"测试"来对应"第一"一词，但我们在匹配结果中并没有包括"测试"。

```js
const regex = /First(?= test)/g;

console.log("First test".match(regex)); // [ 'First' ]
console.log("First peach".match(regex)); // null
console.log("This is a First test in a year.".match(regex)); // [ 'First' ]
console.log("This is a First peach in a month.".match(regex)); // null
```

参见 [头部断言](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion) 参考文献中的更多例子。

### 基本的先行否定断言

例如，`/\d+(?!\.)/` 匹配一个数字序列，而不是小数点之后的顺序。  `"3.141"` 中它与 `"141"` 匹配。  `"12.34"` 中它与 `"1"` 匹配，因为下一个字符是 `"2"`。

```js
console.log(/\d+(?!\.)/g.exec("3.141")); // [ '141', index: 2, input: '3.141' ]
```

参见 [头部断言](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion) 参考文献中的更多例子。

### 在断言和字符类中“?!”组合用法的不同含义

`?!` 组合在断言中有着不同的含义，如 `/x(?!y)/`，[字符类类型](../character_classes/index.md) 则如 `[^?!]`。

```js
const orangeNotLemon =
  "Do you want to have an orange? Yes, I do not want to have a lemon!";

// Different meaning of '?!' combination usage in Assertions /x(?!y)/ and Ranges /[^?!]/
const selectNotLemonRegex = /[^?!]+have(?! a lemon)[^?!]+[?!]/gi;
console.log(orangeNotLemon.match(selectNotLemonRegex)); // [ 'Do you want to have an orange?' ]

const selectNotOrangeRegex = /[^?!]+have(?! an orange)[^?!]+[?!]/gi;
console.log(orangeNotLemon.match(selectNotOrangeRegex)); // [ ' Yes, I do not want to have a lemon!' ]
```

> 代码注释译文　'？' 的不同含义，在断言 / x(？.y)/ 和 Ranges /[^？！]/中的组合使用

### 后行断言

在这个例子中，我们只当"橙"一词的前身是"ripe"时，就用"apple"代替"orange"。

```js
const oranges = ["ripe orange A", "green orange B", "ripe orange C"];

const newFruits = oranges.map((fruit) =>
  fruit.replace(/(?<=ripe )orange/, "apple"),
);
console.log(newFruits); // ['ripe apple A', 'green orange B', 'ripe apple C']
```

参见 [外观断言](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion) 参考文献中的更多例子。

## 参见

- [正则表达式](../index.md) 指南
- [字符类类型](../character_classes/index.md) 指南
- [量化符](../quantifiers/index.md) 指南
- [组合和回溯参考](../groups_and_backreferences/index.md) 指南
- [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [正则表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 参考
- [输入边界断言：`^`，`$`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)
- [望头断言：`(?=...)`，`(?!...)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookahead_assertion)
- [寻找后方断言：`(?<=...)`，`(?<!...)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)
- [字边界断言：`\b`，`\B`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion)
