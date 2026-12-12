# 正则表达式

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/regular_expressions/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/regular_expressions/index.md)

正则表达式是用于匹配字符串中字符组合的图案。在 JavaScript 中，正则表达式也是对象。这些图案与 `RegExp` 的 `RegExp/exec` 和 `RegExp/test` 方法，以及 `String` 的 `String/match`，`String/matchAll`，`String/replace`，`String/replaceAll`，`String/search`，和 `String/split` 方法一起使用。本章描述 JavaScript 正则表达式。它提供了对每个语法元素的简要概述。将每个语义的详细解释改为 [常规表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 参考。

## 创建正则表达式

你以两种方式构建正则表达式：

- 使用正则表达式字面量，由斜线之间固定的图案组成，如下所示：

  ```js
  const re = /ab+c/;
  ```

正则表达式字面量的语法在解析脚本时会检查。  如果正则表达式保持不变，则这种形式更简洁，且可静态分析。

- 或称 `RegExp` 对象的构造函数函数，如下：

  ```js
  const re = new RegExp("ab+c");
  ```

构造函数在调用时检查模式。  当部分模式依赖于外部数据源，如用户输入时使用构造函数函数，因此无法在源代码中明确写入。

## 写入正则表达式模式

一个正则表达式由简单的字符组成，如 `/abc/`，或者由简单的和特殊字符组合而成，如 `/ab*c/` 或 `/Chapter (\d+)\.\d*/`。

### 使用简单的图案

简单的图案由字符构建，你想要找到一个直接匹配的字符。例如，模式 `/abc/` 只在字符串中，在准确序列 `"abc"` 发生时(所有字符都在一起，并依此顺序)，才匹配字符组合。这种比赛将在字符串 `"Hi, do you know your abc's?"` 和 `"The latest airplane designs evolved from slabcraft."` 中成功。在这两种情况下，匹配都是与子弦 `"abc"`。字符串 `"Grab crab"` 中不存在匹配，因为虽然包含子字符串 `"ab c"`，但并不包含准确的子字符串 `"abc"`。

> [！NOTE ]
> 大多数时候，使用简单的 regex 模式的代码可以转换为使用字符串方法，比如 `String.prototype.includes()` 或 `String.prototype.startsWith()`.  这些方法直接取用字符串，所以不需要担心 [逃跑](#逃跑) 的特殊角色。

### 使用特殊字符

当寻找匹配需要的不仅仅是直接匹配，比如找到一个或多个 b's，或者找到白色的空间时，可以在图案中包含特殊字符。例如，为了匹配_a 单 `"a"`，然后是 0 或更多的 `"b"` s，然后是 `"c"`_，你会使用图案 `/ab*c/`：`"b"` 之后的 `*` 表示"上项发生 0 或以上"，在字符串 `"cbbabbbbcdebc"` 中，这个图案将匹配子串 `"abbbbc"`。

以下页提供了适合每个类别的不同特殊字符列表，以及描述和示例。

- [断言](assertions/index.md) 指南
- ：断言包括边框，表示输入，行，和词的开头和结尾，以及望头和望头断言，检查周围的文字。
- [字符类类型](character_classes/index.md) 指南
- ：区分不同类型的人物。  例如，区分字母和数字。
- [组合和回溯参考](groups_and_backreferences/index.md) 指南
- ：Groups 组合多个模式整体，在使用正则表达式模式与字符串匹配时，捕获组会提供额外的子匹配信息。  回溯引用指以前在同一正则表达式中捕获的组。
- [量化符](quantifiers/index.md) 指南
- ：表示要匹配的字符或表达式的数目。

下表汇总了每个指南涵盖的语法：语法语

<table class="standard-table">
  <caption>
正则表达式中的特殊字符。
  </caption>
  <thead>
    <tr>
<th scope="col"> 字符/构造 </th> <th scope="col"> 对应的 </th> 条
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<code> [xyz] (英语)。 </code>，<code> [^xyz] </code>，<code>。</code>，<code> \d </code>，<code> \D </code>，<code> \w </code>，<code> \W </code>，<code> \s </code>，<code> \S </code>，<code> \t </code>，<code> \r </code>，<code> \n </code>，<code> \v </code>，<code> \f </code>，<code> [\b] </code>，<code> \0 </code>，<code> \c <em> X </em> </code>，<code> \x <em> HH </em> </code>，<code> \u <em> HHHH </em> </code>，<code> \u <em> {H…H} </em> </code>，<code> <em> x </em> | <em> y </em> </code>
      </td>
      <td>
        <p>
<a href='/en-US/docs/Web/JavaScript/Guide/regular_expressions/Character_classes> 互联网文件馆的存檔，存档日期 2013-09-02。
> 切换器类 </a
>
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> ^ </code>，<code> $ </code>，<code> \b </code>，<code> \B </code>，<code> x(？=y) </code>，<code> x(？！y) </code>，<code> (？&#x3C;=y)x </code>，<code> (？&#x3C;！y)x </code>
      </td>
      <td>
        <p>
<a href='/en-US/docs/Web/JavaScript/Guide/Regular_expresentions/断言] (中文(简体) )。
> 断言 </a
>
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> ( <em> x </em> ) </code>，<code> (？&#x3C;Name>x) </code>，<code> (？：<em> x </em> ) </code>，<code> \ <em> n </em> </code>，<code> \k&#x3C;Name> </code>
      </td>
      <td>
        <p>
<a href='/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Groups_和_backReferences> 页面存档备份，存于互联网文件馆互联网文件馆的存檔，存档日期 2013-09-02。
> 组合和回溯引用 </a
>
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> * </code>，<code> <em> x </em> + </code>，<code> <em> x </em>？</code>，<code> <em> x </em> { <em> n </em> } </code>，<code> <em> x </em> { <em> n </em>，} </code>，<code> <em> x </em> { <em> n </em>，<em> m </em> } </code>
      </td>
      <td>
        <p>
<a href='/en-US/docs/Web/JavaScript/Guide/Regular_表达式/定量式'" 互联网文件馆的存檔，存档日期 2013-09-02。
单位：单位：千兆克
>
        </p>
      </td>
    </tr>
  </tbody>
</table>

> [！NOTE ]
> [还有一个更大的骗局](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet)(只汇总这些单项条款的部分内容)。

### 逃跑

如果你需要用字面上的任何特殊字符(例如实际上搜索一个 `"*"`)，你应该通过在前面放一个反斜杠来逃避它。  例如，要搜索 `"a"`，`"*"` 之后再搜索 `"b"`，你会使用 `/a\*b/`——反斜"逃逸"`"*"`，使其变成字面量而不是特别的。

> [！NOTE ]
> 在许多情况下，当尝试匹配特殊字符时，可以将其包在 [字符类类型](character_classes/index.md) 中，作为逃跑的替代，例如 `/a[*]b/`。

同样，如果你正在写入正则表达式字面量，并且需要在字符类之外匹配斜线("/")，则你需要逃脱(否则，它会终止图案)。例如，要搜索字符串"/例/"之后的一个或多个字母字母，你会使用 `/\/example\/[a-z]+/i`——每次斜线使字面量之前的背鞭。

为了配合字面量反弹，需要躲避反弹。  例如，为了匹配字符串"C：\\"，其中"C"可以是任意大写 ASCII 字母，你会使用 `/[A-Z]:\\/`——第一次反弹会逃脱后面的一首，所以表达式搜索一个单字面量反弹。

如果使用带有字符串字面量的 `RegExp` 构造函数，记住反斜是字符串字面量中的越狱，所以在正则表达式中使用，则需要在字符串字面量级别上越狱。  `/a\*b/` 和 `new RegExp("a\\*b")` 创建了相同的表达式，它们搜索"a"，然后是字面量"QQ"，然后是"b"。

`RegExp.escape()` 函数返回一个新的字符串，其中 regex 语法中的所有特殊字符都在此逃脱。 这使得你可以做 `new RegExp(RegExp.escape("a*b"))` 来创建一个符合字面量子字符串 `"a*b"` 的正则表达式。

## 使用 JavaScript 中的正则表达式

常规表达式与 `RegExp` 方法 `RegExp/test` 和 `RegExp/exec` 并用，与 `String` 方法 `String/match`，`String/matchAll`，`String/replace`，`String/replaceAll`，`String/search`，和 `String/split` 使用。

 | 方法 | 说明 | 
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
 | `RegExp/exec` | 执行字符串中匹配的搜索。它返回一个数组信息，或者在不匹配时返回 `null` 信息。 | 
 | `RegExp/test` | 字符串中的匹配测试。它返回 `true` 或 `false`。 | 
 | `String/match` | 返回包含所有匹配的数组，包括捕获组，如果找不到匹配，则返回 `null`。 | 
 | `String/matchAll` | 返回包含所有匹配的标注符，包括捕获组。 | 
 | `String/search` | 字符串中的匹配测试。它返回匹配的索引，或者如果搜索失败，返回 `-1`。 | 
 | `String/replace` | 执行字符串中匹配的搜索，并用替换的子字符串替换匹配的子字符串。 | 
 | `String/replaceAll` | 执行字符串中所有匹配的搜索，并以替换的子字符串替换匹配的子字符串。 | 
 | `String/split` | 使用正则表达式或固定的字符串将字符串分解为子串的数组。 | 

当你想知道字符串中是否找到一个图案时，请使用 `test()`。要找到它的位置，请使用 `search()`。对于匹配的文本，使用 `exec()` 或 `match()`。如果匹配成功，`exec()` 和 `match()` 返回一个数组，并可以更新 [`RegExp` 的遗留静态属性](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp#static_properties).  如果比赛失败，`exec()` 方法返回 `null`(它强制进行到 `false`)。

在下面的例子中，脚本使用 `exec()` 方法在字符串中找到匹配的。

```js
const myRe = /d(b+)d/g;
const myArray = myRe.exec("cdbbdbsbz");
```

如果你不需要访问正则表达式的属性，则创建 `myArray` 的另一种方式就是使用此脚本：

```js
const myArray = /d(b+)d/g.exec("cdbbdbsbz");
// similar to 'cdbbdbsbz'.match(/d(b+)d/g); however,
// 'cdbbdbsbz'.match(/d(b+)d/g) outputs [ "dbbd" ]
// while /d(b+)d/g.exec('cdbbdbsbz') outputs [ 'dbbd', 'bb', index: 1, input: 'cdbbdbsbz' ]
```

> 代码注释译文　类似于“ cdbbdbsbz”。 match(/d(b+)d/g); 但是， ｜ 时/d(b+)d/g.exec('cdbbdbsbz')输出 ['dbbd'，'bb'，索引：1，输入：'cdbbbsbz']

(关于不同行为的进一步信息，见 [使用带有 `exec()` 的全球搜索旗](#使用带有-exec--的全局搜索旗))。

如果你想要从字符串构造正则表达式，另一种选择是此脚本：

```js
const myRe = new RegExp("d(b+)d", "g");
const myArray = myRe.exec("cdbbdbsbz");
```

有了这些脚本，匹配成功并返回数组，更新下表显示的属性。

<table class="standard-table">
  <caption>
常规表达式执行的结果。
  </caption>
  <thead>
    <tr>
<th scope="col"> 对象 </th> <th scope="col"> 属性或索引 </th> <th scope="col"> 描述 </th> <th scope="col"> 在这个例子中 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
<td rowspan="4"> <code> myArray </code> </td> <td> </td> <td> 匹配的字符串和所有记忆的子弦。 </td> <td> <code> ['dbbd'，'bb'，索引：1，输入：'cdbbdbsbz']，。 </code> </td>
    </tr>
    <tr>
<td> <code> 指数 </code> </td> <td> 输入字符串中的对等的 0 基指数。 </td> <td> <code> 1 </code> </td>
    </tr>
    <tr>
<td> <code> 输入 </code> </td> <td> 原字符串。 </td> <td> <code> 克德布兹 </code> </td>
    </tr>
    <tr>
<td> <code> [0] </code> </td> <td> 最后匹配的字符。  </td> <td> <code>'dbbd' </code> </td> 车站列表
    </tr>
    <tr>
<td rowspan="2"> <code> myRe </code> </td> <td> <code> lastIndex </code> </td> <td> 开始下一个比赛的索引。  <code> exec() </code> 方法只有在正则表达式使用 <code> g </code> 或 <code> y </code> 旗时更新此属性，在 <a href="#advanced_searching_with_flags"> 高级搜索中描述为带有旗帜 </a>。
      </td>
<td> <code> 5 </code> </td>
    </tr>
    <tr>
<td> <code> 来源 </code> </td>
      <td>
图案的文字。  在正则表达式创建时更新，不执行。
      </td>
<td> <code> 'd(b+)d' </code> </td>
    </tr>
  </tbody>
</table>

如此示例的第二种形式所示，你可以使用正则表达式字面量，而不将其分配到变量。但如果你这样做，每一次事件都是一个新的正则表达式。因此，如果使用此表单而不指定给变量，则你无法随后访问该正则表达式的属性。例如，假设你有这个脚本：

```js
const myRe = /d(b+)d/g;
const myArray = myRe.exec("cdbbdbsbz");
console.log(`The value of lastIndex is ${myRe.lastIndex}`);

// "The value of lastIndex is 5"
```

但是，如果你有这个剧本：

```js
const myArray = /d(b+)d/g.exec("cdbbdbsbz");
console.log(`The value of lastIndex is ${/d(b+)d/g.lastIndex}`);

// "The value of lastIndex is 0"
```

两种语句中 `/d(b+)d/g` 的发生是不同的正则表达式对象，因此其 `lastIndex` 属性的值不同。  如果你需要稍后访问同一正则表达式的属性，你应当首先将其指定为变量。

### 高级搜索和旗号

正则表达式有可选的旗帜，允许像全局搜索和大小写不敏感搜索这样的功能。  每面旗帜都可以出现一次，按任何顺序排列。  `u` 旗和 `v` 旗相互排斥。

 | 旗帜 | 说明 | 对应的属性 | 
| ---- | --------------------------------------------------------------------------------------------- | ----------------------------------------------- |
 | `d` | 生成下弦匹配的索引。 | `RegExp/hasIndices` | 
 | `g` | 全球搜索。 | `RegExp/global` | 
 | `i` | 案无敏搜。 | `RegExp/ignoreCase` | 
 | `m` | 使 `^` 和 `$` 匹配每行的起始和结尾，而不是整个字符串的起始和结尾。 | `RegExp/multiline` | 
 | `s` | 允许 `.` 匹配新行字符。 | `RegExp/dotAll` | 
 | `u` | "Unicode";将一个图案作为 Unicode 代码点的序列。 | `RegExp/unicode` | 
 | `v` | 升级到具有更多 Unicode 特性的 `u` 模式。 | `RegExp/unicodeSets` | 
 | `y` | 执行“ sticky”搜索，该搜索从目标字符串的当前位置开始。 | `RegExp/sticky` | 

要包含带有正则表达式的旗帜，请使用此语法：

```js
const re = /pattern/flags;
```

或者

```js
const re = new RegExp("pattern", "flags");
```

注意：旗帜是正则表达式的组成部分。 以后不能添加或删除这些内容。

例如，`re = /\w+\s/g` 创建了正则表达式，该表达式会寻找一个或多个词字符，然后是白空字符，它会在整个字符串中寻找这个组合。

```js
const re = /\w+\s/g;
const str = "fee fi fo fum";
const myArray = str.match(re);
console.log(myArray);

// ["fee ", "fi ", "fo "]
```

你可以替换这行：

```js
const re = /\w+\s/g;
```

使用：

```js
const re = new RegExp("\\w+\\s", "g");
```

得到同样的结果。

`m` 旗用于指定多线输入字符串应作为多线处理。  如果使用 `m` 旗，则 `^` 和 `$` 在输入字符串范围内任意行的起始或结尾处匹配，而不是整个字符串的起始或结尾。

`i`，`m`，和 `s` 旗可以使用 [修改](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Modifier) 语法对一个正格克斯的特定部分启用或禁用。

#### 使用带有 exec () 的全局搜索旗

`RegExp.prototype.exec()` 方法带有 `g` 旗的每局匹配和位置迭代返回。

```js
const str = "fee fi fo fum";
const re = /\w+\s/g;

console.log(re.exec(str)); // ["fee ", index: 0, input: "fee fi fo fum"]
console.log(re.exec(str)); // ["fi ", index: 4, input: "fee fi fo fum"]
console.log(re.exec(str)); // ["fo ", index: 7, input: "fee fi fo fum"]
console.log(re.exec(str)); // null
```

相比之下，`String.prototype.match()` 方法一次返回所有匹配，但没有它们的位置。

```js
console.log(str.match(re)); // ["fee ", "fi ", "fo "]
```

#### 使用 Unicode 正则表达式

`u` 和 `v` 旗启用 Unicode-aware 模式，将输入作为 Unicode 代码点的序列。  在此模式下，你可以使用 [Unicode 属性逃逸代码](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape)。例如，以下正则表达式可能用于匹配任意的 Unicode"字"：

```js
/\p{L}+/u;
```

Unicode 正则表达式也有不同的执行行为。  [`RegExp.prototype.unicode`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode) 包含更多关于这个的解释。

## 示例

> [！NOTE ]
> 几个例子也见诸于：
>
> - `RegExp/exec`，`RegExp/test`，`String/match`，`String/matchAll`，`String/search`，`String/replace`，`String/split` 的参考页。
> - 指南文章：[字符类类型](character_classes/index.md)，[断言](assertions/index.md)，[组合和回溯引用](groups_and_backreferences/index.md)，[修饰符](quantifiers/index.md)

### 使用特殊字符验证输入

如下例子，用户预计将输入电话数字。当用户按下"检查"按钮时，脚本检查数字的有效性。如果数字是有效的(匹配正则表达式指定的字符序列)，脚本会显示一个消息，感谢用户，确认数字。如果数字无效，脚本会告知用户电话数字无效。

正则表达式寻找：

1. 数据行的起始点：`^`
2. 后为三个数字字符 `\d{3}` OR `|` 一个左括号 `\(`，后为三个数字 `\d{3}`，后为一个近括号 `\)`，在非抓取组 `(?:)` 中。
3. 之后是抓取组 `()` 中的一个小数点，向前斜线，或小数点
4. 之后是三位数字 `\d{3}`
5. 之后是(第一)俘获的 `\1` 组中记忆的比赛。
6. 4 位数字 `\d{4}`
7. 数据行的末尾依次为：`$`

#### HTML

```html
<p>
  Enter your phone number (with area code) and then click "Check".
  <br />
  The expected format is like ###-###-####.
</p>
<form id="form">
  <input id="phone" />
  <button type="submit">Check</button>
</form>
<p id="output"></p>
```

#### JavaScript

```js
const form = document.querySelector("#form");
const input = document.querySelector("#phone");
const output = document.querySelector("#output");

const re = /^(?:\d{3}|\(\d{3}\))([-/.])\d{3}\1\d{4}$/;

function testInfo(phoneInput) {
  const ok = re.exec(phoneInput.value);

  output.textContent = ok
    ? `Thanks, your phone number is ${ok[0]}`
    : `${phoneInput.value} isn't a phone number with area code!`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  testInfo(input);
});
```

#### 结果

## 工具

- [备忘 Exr](https://regexr.com/)
- ：一个学习，构建，& 测试正则表达式的在线工具。
- [Regex 测试器](https://regex101.com/)
- ：在线 regex 构建器/调试器
- [Regex 交互式辅导](https://regexlearn.com/)
- ：在线互动辅导，骗局表，操场。
- [Regex 视觉器](https://extendsclass.com/regex-tester.html)
- ：在线视觉 regex 测试器。
