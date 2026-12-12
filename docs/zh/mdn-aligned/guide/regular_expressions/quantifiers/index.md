# 量词

Mozilla Contributors · [英文原文](../../../../../original/mdn/guide/regular_expressions/quantifiers/index.md) · [CC BY-SA 2.5](../../../../../original/mdn/LICENSE.md) · [目录](../../../../README.md) · [MDN 中文](../../../../mdn/guide/regular_expressions/quantifiers/index.md)

量化符表示要匹配的字符或表达式的数量。

```js interactive-example
const ghostSpeak = "booh boooooooh";
const regexpSpooky = /bo{3,}h/;
console.log(ghostSpeak.match(regexpSpooky));
// Expected output: Array ["boooooooh"]

const modifiedQuote = "[He] ha[s] to go read this novel [Alice in Wonderland].";
const regexpModifications = /\[.*?\]/g;
console.log(modifiedQuote.match(regexpModifications));
// Expected output: Array ["[He]", "[s]", "[Alice in Wonderland]"]

const regexpTooGreedy = /\[.*\]/g;
console.log(modifiedQuote.match(regexpTooGreedy));
// Expected output: Array ["[He] ha[s] to go read this novel [Alice in Wonderland]"]
```

> 代码注释译文　期望输出：数组 ["boooooh"] ("booooh")。 ｜ 预期产出：数组 ["[他]"，"[s]"，"[仙境中的爱丽丝]]]]]。 ｜ 预期产出：数组 ["[他] 读这篇小说[仙境中的爱丽丝]]]。

## 类型

> [！NOTE ]
> 在以下中，_itect_不仅指单数字符，还包括 [字符类类型](../character_classes/index.md) 和 [组合和回溯引用](../groups_and_backreferences/index.md)。

<table class="standard-table">
  <thead>
    <tr>
<th scope="col"> 字符 </th> <th scope="col"> 含义 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<code> <em> x </em> * </code>
      </td>
      <td>
        <p>
匹配上项"x" 0 或多次。  例如，<code>/bo*/</code> 在"鬼嘘"中与"boo"相匹配，在"鸟叫"中与"b"相匹配，但在"山羊叫"中则无一物。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> + </code>
      </td>
      <td>
        <p>
匹配上项"x" 1 或多次。 等值为 <code>{1} </code>。例如，<code> /a+/ </code> 匹配"candy"中的"a"，所有"a"在"caaaaaaandy"中。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em>？</code>
      </td>
      <td>
        <p>
匹配上项"x"0 或 1 次。  例如，<code>/e？le？/</code> 与"天使"中的"el"和"角"中的"le"相匹配。
        </p>
        <p>
如果在任何限定词 <code> * </code>，<code> + </code>，<code> 之后立即使用？</code>，或 <code> Q</code>，使得修饰者不配格(匹配最小次数)，而不是默认，后者贪婪(匹配最大次数)。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> { <em> n </em> } </code>
      </td>
      <td>
        <p>
在"n"为非负整数的情况下，与前项"x"的"n"完全匹配。  例如，<code>/a{2}/</code> 与"candy"中的"a"不匹配，但它与"caandy"中所有"a"的对应，前两个"a"与"caandy"中的"a"相匹配。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> { <em> n </em>，} </code>
      </td>
      <td>
        <p>
在"n"为非负整数的情况下，匹配上项"x"至少"n"的发生。  例如，<code>/a{2，}/</code> 与"candy"中的"a"不匹配，但与"caandy"和"caaaaaaandy"中所有 a's 的匹配。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> { <em> n </em>，<em> m </em> } </code>
      </td>
      <td>
        <p>
在"n"和"m"为非负数整数和 <code> m → × n </code> 的处，匹配上项"x"至少"n"，最多"m"的发生。例如，<code> /a{1，3}/ </code> 匹配的无在"cndy"，"candy"中的"a"，两个"a"在"caandy"，前三个"a"在"caaaaaaandy"。注意在匹配"caaaaaaandy"时，该匹配是"aaa"，尽管原弦中含有更多的"a"字。
        </p>
      </td>
    </tr>
    <tr>
      <td>
        <p>
<code> <em> x </em> *？</code> <br /> <code> <em> x </em> +？</code> <br /> < 代码
> <em> x </em> 吗？</ 代码
> <br /> <code> <em> x </em> {n}？</code> <br /> <code> <em> x </em> {n,}  </代码
> <br /> <code> <em> x </em> {n,m}？</code>
        </p>
      </td>
      <td>
        <p>
默认的修饰词如 <code> * </code> 和 <code> + </code> 是"格蕾迪"，意味着它们尽量比对。<code> 号？</code> 字符在修饰者之后使修饰者"非格蕾蒂"：意思是一旦找到最小的匹配数，它就会停止。例如，给一个字符串，比如“一些 x3 C;foo> → x3 C;bar> 新的 x3 C;/bar> x3 C;/foo> 的事情”：
        </p>
        <ul>
          <li>
<code> /&#x3C;.*>/ </code> will match "&#x3C;foo> &#x3C;bar> new &#x3C;/bar> &#x3C;/foo>"
          </li>
<li> <code> /&#x3C;.*？>/ </code> will match "&#x3C;foo>" </li>
        </ul>
        <div class="notecard note">
          <p>
<strong> 注：</strong> 添加 <code>？<code> {n} </code> 之后的 </code> 在战术上是有效的，但实际上没有用。  <code> {n} </code> 总是匹配准确的 n 倍，<code> x {n}？</code> 行为与 <code> x {n} </code> 相同。
          </p>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 示例

### 重复模式

在这个例子中，我们将一个或多个字字符与 `\w+` 匹配，然后将一个或多个字符"a"与 `a+` 匹配，最后以一个字边界与 `\b` 的结尾。

```js
const wordEndingWithAs = /\w+a+\b/;
const delicateMessage = "This is Spartaaaaaaa";

console.table(delicateMessage.match(wordEndingWithAs)); // [ "Spartaaaaaaa" ]
```

### 统计单词

在这个例子中，我们匹配一个单字母的单词，2 到 6 个字母之间的单词，以及 13 个或更多字母的单词。

```js
const singleLetterWord = /\b\w\b/g;
const notSoLongWord = /\b\w{2,6}\b/g;
const longWord = /\b\w{13,}\b/g;

const sentence = "Why do I have to learn multiplication table?";

console.table(sentence.match(singleLetterWord)); // ["I"]
console.table(sentence.match(notSoLongWord)); // [ "Why", "do", "have", "to", "learn", "table" ]
console.table(sentence.match(longWord)); // ["multiplication"]
```

### 可选字符

在这个例子中，我们把词尾的词与"我们"或"或"相匹配。

```js
const britishText = "He asked his neighbour a favour.";
const americanText = "He asked his neighbor a favor.";

const regexpEnding = /\b\w*ou?r\b/g;
// \b  Start at a word boundary
// \w* match zero or more word characters,
// o   followed by an "o",
// u?  optionally followed by a "u"
// r   followed by an "r"
// \b  at the end of the word

console.table(britishText.match(regexpEnding));
// ["neighbour", "favour"]

console.table(americanText.match(regexpEnding));
// ["neighbor", "favor"]
```

> 代码注释译文　之后是"O"，"O" ｜ 随便用一个"u" ｜ 后面是"r"("R")，然后是"r"("R")

### 贪婪匹配与非贪婪匹配

在这个例子中，我们将一个或多个单词字符或空格与 `[\w ]+` 和 `[\w ]+?` 匹配。 初一贪欲无染。 注意第二个车站在满足最低要求后如何停靠。

```js
const text = "I must be getting somewhere near the center of the earth.";
const greedyRegexp = /[\w ]+/;

console.log(text.match(greedyRegexp)[0]);
// "I must be getting somewhere near the center of the earth"
// almost all of the text matches (leaves out the dot character)

const nonGreedyRegexp = /[\w ]+?/; // Notice the question mark
console.log(text.match(nonGreedyRegexp)[0]);
// "I"
// The match is the smallest one possible
```

> 代码注释译文　几乎所有文本匹配( 将点字符删除) ｜ 注意问号 ｜ 比赛是最小的

## 参见

- [正则表达式](../index.md) 指南
- [字符类类型](../character_classes/index.md) 指南
- [断言](../assertions/index.md) 指南
- [组合和回溯参考](../groups_and_backreferences/index.md) 指南
- [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [正则表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 参考
- [量化符：`*`，`+`，`?`，`{n}`，`{n,}`，`{n,m}`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)
