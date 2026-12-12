# 字符类

Mozilla Contributors · [英文原文](../../../../../original/mdn/guide/regular_expressions/character_classes/index.md) · [CC BY-SA 2.5](../../../../../original/mdn/LICENSE.md) · [目录](../../../../README.md) · [MDN 中文](../../../../mdn/guide/regular_expressions/character_classes/index.md)

字符类区分了诸如区分字母和数字等字符的类型。

```js interactive-example
const chessStory = "He played the King in a8 and she moved her Queen in c2.";
const regexpCoordinates = /\w\d/g;
console.log(chessStory.match(regexpCoordinates));
// Expected output: Array [ 'a8', 'c2']

const moods = "happy 🙂, confused 😕, sad 😢";
const regexpEmoticons = /[\u{1F600}-\u{1F64F}]/gu;
console.log(moods.match(regexpEmoticons));
// Expected output: Array ['🙂', '😕', '😢']
```

> 代码注释译文　预期输出：数组 ['a8'，'c2'] ｜ 预期输出：阵列 ['  '，'  '，'  ']

## 类型

<table class="standard-table">
  <thead>
    <tr>
<th scope="col"> 字符 </th> <th scope="col"> 含义 </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
<code> [xyz] (英语)。 <br /> [a-c] </code>
      </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class"> <strong> 字符类：</strong> </a> 匹配任何一个被附件的字符。  你可以使用连字符指定字符范围，但如果连字符作为方括号内的第一个或最后一个字符出现，则将其作为字面量连字符，作为普通字符列入字符类中。
        </p>
        <p>
例如，<code>[abcd]</code> 与 <code>[a-d]</code> 相同。  他们与"brisket"中的"b"，和"chop"中的"c"相匹配。
        </p>
        <p>
例如，<code>[abcd-]</code> 和 <code>[-abcd]</code> 对应"brisket"中的"b"，"c"对应"chop"，"-"(hyphen)对应"非营利"中的"-"(hyphen)。
        </p>
        <p>
例如，<code>[\w-]</code> 与 <code>[A-Za-z0-9_-]</code> 相同。  他们都与"brisket"中的"b"，"c"中的"c"，"n"中的"非营利"相匹配。
        </p>
        <p>
当 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicodeSets"> <code> unicodeSets </code> </a>(<code> v </code>)旗启用时，字符类具有一些附加特征。 更多信息请参见 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class"> 字符类 </a> 参考。
        </p>
      </td>
    </tr>
    <tr>
      <td>
        <p>
<code> [^xyz] <br /> [^a-c] </code>
        </p>
      </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class"> <strong> 忽略字符类：</strong> </a> 匹配任何未置于方括号内的东西。你可以通过使用连字符指定字符范围，但如果连字符在 <code> ^ </code> 之后作为第一个字符出现，或者在方括号内最后一个字符出现，则它被作为字面量连字符作为正常字符列入字符类中。例如，<code> [^abc] </code> 与 <code> [^a-c] </code> 相同。他们最初在"bacon"中与"h"在"chop"中匹配。
        </p>
        <div class="notecard note">
          <p>
<strong> 注：</strong> 字符也可以表示<a href=>/en-US/docs/Web/JavaScript/Guide/Regular_expectionions/断言> "
> 输入开始 </a
>。
          </p>
        </div>
      </td>
    </tr>
    <tr>
<td> <code>。 </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Wildcard"> <strong> Wildcard：</strong> </a> 匹配任何单字符 <em>，除了 </em> 行名词词：<code>\n </code>，<code>\r </code>，<code>\u2028 </code> 或 <code>\u2029 </code>。例如，<code> /.y/ </code> 匹配"我"和"ay"，但"yes"中不匹配，"yes make my day"中，因为"y"中"y"之前没有角色。如果启用 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/dotAll"> <code> dotAll </code> </a>(s)旗，同样匹配线性终止符。在字符类内部，点会失去其特殊意义，并匹配一个字面量点。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \d </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 数字字符类逃出：</strong> </a> 匹配任意一个 ASCII 位数。 等值为 <code> [0-9] </code>.  例如，<code>/\d/</code> 或 <code>/[0-9]/</code> 匹配"B2 是套房号码"中的"2"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \D </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 非数字字符类逃出：</strong> </a> 匹配任何非 ASCII 数字字符。 等值为 <code> [^0-9] </code>.  例如，<code>/\D/</code> 或 <code>/[^0-9]/</code> 匹配"B2 是套房号码"中的"B"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \w </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 单词字符类逃逸：</strong> </a> 匹配任意一个 ASCII 字母，数字，或下划线。在 Unicode-aware 模式下，对大小写不敏感，这也包括了大小写叠加到其中一个字母的字符。等值为 <code> [A-Za-z0-9_] (中文(简体) )。 </code>。例如，<code>/\w/</code> 在"apple"中与"a"，"5"在"5.28 美元"，"3D"和"Émanuel"中与"m"相匹配。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \W </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 非字字符类逃逸：</strong> </a> 匹配 <code>\w </code> 不匹配的任何字符。 等效于 <code> [^A-Za-z0-9] </code> (中文(简体) )。  例如，<code>/\W/</code> 或 <code>/[^A-Za-z0-9_]/</code> 在"50%"中与"É"在"É"中匹配"%"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \s </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 白空字符类逃逸：</strong> </a> 匹配一个单一的白空字符，包括空间，标签，形成种子，线条种子，以及其他 Unicode 空间。 等值为 <code> [\f\n\r\t\v\u0020\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff] </code>。  例如，<code> /\s\w*/</code> 匹配"foo bar"中的"bar"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \S </code> </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape"> <strong> 非白空间字符类逃出：</strong> </a> 匹配一个除白空间以外的单一字符。 等值为 <code> [^\f\n\r\t\v\u0020\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff] </code>。  例如，<code>/\S\w*/</code> 在"foo bar"中匹配"foo"。
        </p>
      </td>
    </tr>
    <tr>
<td> <code>\t </code> </td> <td> 匹配一个水平标签。 </td>
    </tr>
    <tr>
<td> <code>\r </code> </td> <td> 匹配一个车厢返回。 </td>
    </tr>
    <tr>
<td> <code>\n </code> </td> <td> 匹配一条线条。 </td>
    </tr>
    <tr>
<td> <code>\v </code> </td> <td> 匹配垂直标签。 </td>
    </tr>
    <tr>
<td> <code>\f </code> </td> <td> 匹配一个表型喂食。 </td>
    </tr>
    <tr>
<td> <code> [\b] </code> </td>
      <td>
匹配后空格。如果你要找的字形断言( <code>\b </code>)，请参见 <a href="/en- US/docs/Web/JavaScript/Guide/Regular_expressions/断言"。
> 断言 </a
>。
      </td>
    </tr>
    <tr>
<td> <code>\0 </code> </td> <td> 匹配一个 NUL 字符。  不要跟随这个数字。</td>
    </tr>
    <tr>
      <td>
<code> \c <em> X </em> </code>
      </td>
      <td>
        <p>
使用 <a href=' https://en.wikipedia.org/wiki/Caret_notation" 匹配控制字符
> 注意标记 </a
>，其中"X"是 A–Z 或 a–z 的字母(对应代码点 <code> U+0001 </code> <em> – </em> <code> U+001A </code>)。  例如，<code>/\cM\cJ/</code> 匹配"\r\n"。
        </p>
      </td>
    </tr>
    <tr>
      <td>
<code>\x <em> hh </em> </code> 时，你可以使用该软件。
      </td>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape"> <strong> Hex 逃逸：</strong> </a> 将字符与代码 <code> <em> hh </em> </code>(两个十六进制数字)匹配。
      </td>
    </tr>
    <tr>
      <td>
<code> \u <em> HHHH </em> </code>
      </td>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape"> <strong> Unicode 逃逸：</strong> </a> 匹配一个值为 <code> <em> HHHH </em> </code> 的 UTF - 16 代码单元(四个十六进制位数)。
      </td>
    </tr>
    <tr>
      <td>
<code> \u{ <em> H…H </em> } </code>
      </td>
      <td>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape"> <strong> Unicode code point escape：</strong> </a> Matches the character with the Unicode value <code> U+ <em> H…H </em> </code> (one or more hexadecimal digits with a value no greater than <code> 0x10FFFF </code> )。 Only valid in <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode"> Unicode-aware mode </a>。
      </td>
    </tr>
    <tr>
      <td>
<code> \p{ <em> 单码 </em> } </code>，<code> \P{ <em> 单码 </em> } </code>
      </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape"> <strong> Unicode 字符类逃逸：</strong> </a> 匹配一个基于其 Unicode 字符属性的字符，例如它是否属于 emoji 或属于卡塔卡纳脚本。使用 <code> v </code> 旗，<code>\p </code> 也可以使用字符串的 Unicode 属性来匹配一个有限的字符序列。只在 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/unicode#unicode-aware_mode"> Unicode-aware 模式 </a> 中有效。
        </p>
      </td>
    </tr>
    <tr>
<td> <code> \ </code> </td>
      <td>
        <p>
表示以下字符应特别处理，或"逃脱"。 其行为有二法之一。
        </p>
        <ul>
          <li>
对于通常被字面处理的字符，表示下一个字符是特殊的，而不是从字面上解释。  例如，<code> /b/ </code> 匹配字符"b"。  通过在"b"前放置反斜线，即使用 <code> /\b/ </code>，字符就成为特殊，指匹配一个字边界。
          </li>
          <li>
对于通常被特别处理的字符，表示下一个字符不是特殊字符，应该从字面上解释。例如，"*"是一个特殊字符，表示上一个字符的 0 或以上发生应匹配;例如，<code>/a*/</code> 表示匹配 0 或以上"a"s。来匹配 <code> * </code> 以反弹为例，<code> /a\*/ </code> 匹配“ a* ”。
          </li>
        </ul>
        <div class="notecard note">
          <p>
<strong> 注：</strong> 要与这个字符字面相符，就用自己来逃避。 换句话说，要搜索 <code>\</code> 使用 <code>/\\/</code>。
          </p>
        </div>
      </td>
    </tr>
    <tr>
      <td>
<code> <em> x </em> | <em> y </em> </code>
      </td>
      <td>
        <p>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction"> <strong> 分离：</strong> </a> 匹配的词有"x"或"y"两种。  每个部件用管子隔开( <code> | </code> )，称为 <em> 备选案文 </em>。  例如，<code> 绿色/绿色 </code> 与"绿色苹果"中的"绿色"和"红色"的"红色"相匹配。
        </p>
        <div class="notecard note">
          <p>
<strong> 注：</strong> A 解析是指定"一组选择"的另一种方式，但它不是一个字符类。 分离不是原子——需要使用 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Groups_and_backreferences"> 组 </a> 才能使它成为更大的图案的一部分。 <code> [附件] </code> 功能上相当于 <code> (？：a|b|c) </code>。
          </p>
        </div>
      </td>
    </tr>
  </tbody>
</table>

## 示例

### 寻找一系列数字

在这个例子中，我们用 `\d{4}` 来匹配一个 4 位数的序列。  `\b` 表示一个 [字词边界](../assertions/index.md)(即不在一个数字序列中间开始或结束匹配)。

```js
const randomData = "015 354 8787 687351 3512 8735";
const regexpFourDigits = /\b\d{4}\b/g;

console.table(randomData.match(regexpFourDigits));
// ['8787', '3512', '8735']
```

参见 [字符类脱逃](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape) 参考文献中的更多例子。

### 寻找以 A 开头的拉丁字母单词

在这个例子中，我们与字母 A 开头的词相匹配。`\b` 表示一个 [字词边界](../assertions/index.md)(即不在一个字的中间开始匹配)。`[aA]` 表示字母"a"或"A"。`\w*` 匹配零或多个词字符(ASCII 字母，数字，或下划线)。`*` [修饰符](../quantifiers/index.md) 让图案自行匹配"a"或"A"。由于图案已经匹配到没有更多字字符之前，所以不需要一个结束的 `\b` 边界。

```js
const aliceExcerpt =
  "I'm sure I'm not Ada,' she said, 'for her hair goes in such long ringlets, and mine doesn't go in ringlets at all.";
const regexpWordStartingWithA = /\b[aA]\w*/g;

console.table(aliceExcerpt.match(regexpWordStartingWithA));
// ['Ada', 'and', 'at', 'all']
```

参见 [字符类脱逃](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape) 参考文献中的更多例子。

### 寻找一个 Unicode 字符的单词

而不是拉丁字母，我们可以使用一系列 Unicode 字符来识别一个词(因此能够处理俄语或阿拉伯语等其他语言的文本)。Unicode 的"基本多语种平面图"包含了世界各地使用的大多数字符，我们可以使用字符类和范围来匹配这些字符所写的字。

```js
const nonEnglishText = "Приключения Алисы в Стране чудес";
const regexpBMPWord = /([\u0000-\u0019\u0021-\uFFFF])+/gu;
// BMP goes through U+0000 to U+FFFF but space is U+0020

console.table(nonEnglishText.match(regexpBMPWord));
// ["Приключения", "Алисы", "в", "Стране", "чудес"]
```

> 代码注释译文　BMP 通过 U+00 到 U+FFFF，但空间为 U+0020

参见 [Unicode 字符类逃逸](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape) 参考文献中的更多例子。

### 计算元音个数

在这个例子中，我们用文字来计算元音(A，E，I，O，U，Y)的数量。  `g` 旗用于匹配文本中所有模式的出现。  `i` 旗用于使图案不敏感，因此它既匹配大写元音，又匹配小写元音。

```js
const aliceExcerpt =
  "There was a long silence after this, and Alice could only hear whispers now and then.";
const regexpVowels = /[aeiouy]/gi;

console.log("Number of vowels:", aliceExcerpt.match(regexpVowels).length);
// Number of vowels: 26
```

> 代码注释译文　元音数：26

## 参见

- [正则表达式](../index.md) 指南
- [断言](../assertions/index.md) 指南
- [量化符](../quantifiers/index.md) 指南
- [组合和回溯参考](../groups_and_backreferences/index.md) 指南
- [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
- [正则表达式](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions) 参考
- [章节类：`[...]`，`[^...]`] (/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class)。
- [字符类越狱：`\d`，`\D`，`\w`，`\W`，`\s`，`\S`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape)
- [字符逃逸：`\n`，`\u{...}`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_escape)
- [断开：`|`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Disjunction)
- [Unicode 字符类逃出：`\p{...}`，`\P{...}`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape)
- [通配符：`.`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Wildcard)
