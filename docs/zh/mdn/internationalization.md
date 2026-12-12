# 国际化

Mozilla Contributors · [英文原文](../../original/mdn/internationalization.md) · [CC BY-SA 2.5](../../original/mdn/LICENSE.md) · [目录](../README.md)

`Intl` 对象为 ECMAScript 国际化 API 的命名空间，它提供了广泛的对地方和文化敏感的数据和操作。

## 概览

`Intl` 对象驱动非常使用大小写。  它为每个使用大小写提供了单独的对象，需要符合特定语言的逻辑。  目前，它提供以下功能：

- [获取关于一个地方的信息](#语言信息) 使用 `Intl.Locale` 来表示。
- [数据格式化](#数据格式化) 使用 `Intl.DateTimeFormat`，`Intl.DurationFormat`，`Intl.ListFormat`，`Intl.NumberFormat`，`Intl.RelativeTimeFormat` 两种。
- [整理](#整理)(即比较字符串进行排序或搜索)使用 `Intl.Collator`。
- [选择复数形式](#多元规则) 使用 `Intl.PluralRules` 来表示。
- [分页文本](#分块) 变为单词，句子，或使用 `Intl.Segmenter` 的图解等单位。
- [获取显示的名称](#显示名称) 用于货币，语言，脚本，区域，以及使用 `Intl.DisplayNames` 的时区。

大多数 `Intl` APIs 都有一个类似的设计(`Intl.Locale` 是唯一的例外)。你首先要构建一个有理想的地址和选项的实例。由此定义了一套关于所期望的操作的规则(格式化，整理，分块化等)。然后，当你在实例上调用方法，如 `format()`，`compare()`，或 `segment()` 时，对象对通过的数据应用指定的规则。

```js
// 1. Construct a formatter object, specifying the locale and formatting options:
const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 2. Use the `format` method of the formatter object to format a number:
console.log(price.format(5.259)); // $5.26
```

构造函数的一般签名是：

```js-nolint
new Intl.SomeObject(locales, options)
```

- `locales`
- ：带有 `BCP 47 language tag` 或 `Intl.Locale` 实例的字符串，或这种地方标识符的数组。  `undefined` 被传递或没有支持指定语言标识符时，则使用运行时的默认语言。`locales` 实参的一般形式和解释，见 [`Intl` 主页上的参数描述](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl#locales_argument)。
- `options`
- ：一个包含属性的对象，可以自定义操作的特定方面，这是理解如何使用每个 `Intl` 对象的关键。

## 语言信息

`Intl` 的所有行为都基于地方特征。a_locale_是一组公约，在 `Intl` API 中以 `Intl.Locale` 对象表示。  所有接受语言标记的 `Intl` 构造函数也接受 `Intl.Locale` 对象。

每个地方主要由四个事物来定义：一个 `Intl/Locale/language`，一个 `Intl/Locale/script`，一个 `Intl/Locale/region`，有时还有一些 `Intl/Locale/variants`.  当按此顺序由 `-` 连接在一起时，它们就形成了 `BCP 47 language tag`。

- 该语言是当地语中最重要的部分，是强制性的。  当给定一个单一语言时，如 `en` 或 `fr`，就有算法推断其他信息(见 `Intl/Locale/maximize`)。
- 然而，你常常也想要具体说明该区域，因为不同区域使用同一语言的公约可能大不相同。例如，US 中的日期格式是 MM/DD/YYYY，而在 UK 中则是 DD/MM/YYYY，所以指定 `en-US` 或 `en-GB` 很重要。
- 也可以指定脚本。脚本是写作系统，或者用来翻译语言的字符。在实际操作中，脚本往往没有必要，因为某个地区使用的语言只用一个脚本写成。然而，也有例外，如塞尔维亚语，既可以拉丁文和西里尔文两种文字(`sr-Latn` 和 `sr-Cyrl`)书写，也可以用汉语书写，既可以简化文字也可以传统文字书写(`zh-Hans` 和 `zh-Hant`)。
- 变体很少被使用。 通常它们表示不同的整形;例如，德语有 `1901` 和 `1996` 的整形变体，它们被写成 `de-1901` 和 `de-1996`。

```js
// These two are equivalent when passed to other Intl APIs
const locale1 = new Intl.Locale("en-US");
const locale2 = new Intl.Locale("en-Latn-US");

console.log(locale1.language, locale1.script, locale1.region); // "en", undefined, "US"
console.log(locale2.language, locale2.script, locale2.region); // "en", "Latn", "US"
```

> 代码注释译文　这两件在传递给其他的 intl APIs 时是等效的

一种地方还包含该文化所使用的一套公约：

<table>
<thead> <tr> <th> 使用例 </th> <th> 属性 </th> <th> 描述 </th> <th> 扩展子格 </th> </tr> </thead>
<tbody>
<tr>
<td rowspan="2"> 日期/时间格式化 </td> <td> `Intl/Locale/calendar` </td> <td> 用于组合天数到年份，月份，周，并指定名称。  例如，<code> 的 gregory </code> 日期"2022-01-01"在 <code> 赫布勒 </code> 日历中变为"28 Tevet 5782"。  </td> <td> <code> ca </code> </td> 车次
</tr>
<tr>
<td> `Intl/Locale/hourCycle` </td> <td> 确定时间是否以 12 小时或 24 小时的形式显示，以及最小的时数是 0 还是 1.  </td> <td> <code> hc </code> </td> 车站列表
</tr>
<tr>
<td> 数字格式化，包括日期，时间，持续时间等。</td> <td> `Intl/Locale/numberingSystem` </td> <td> 将数字转换成一个特定地方的标记。常规的 <code> 0123456789 </code> 系统称为 <code> latn </code>(拉丁语)。通常每个脚本都有一个数字化的编号系统，只是逐个数字的翻译，但有些脚本有多个编号系统，有些则可能一般不会在那个脚本中写数字(例如，中文有自己的 <code> hanidec </code> 编号系统，但大多数文本使用标准的 <code> latn </code> 系统)，而其他的则可能要求特殊。转换算法(例如罗马数字——<code> 罗马 </code>)。</td> <td> <code> nu </code> </td> 车站列表车站列表
</tr>
<tr>
<td rowspan="3"> 整理 </td> <td> `Intl/Locale/collation` </td> <td> 定义了泛型整理算法。  例如，如果使用德国 <code> 电话 bk </code> 的整理，那么"ä"就被作为"ae"处理，并将在"ad"和"af"之间排序。 </td> <td> <code> 联合 </code> </td>
</tr>
<tr>
<td> `Intl/Locale/caseFirst` </td> <td> 决定是大写还是小写字母应先排序，还是忽略弹壳。 </td> <td> <code> 千夫长 </code> </td>
</tr>
<tr>
<td> `Intl/Locale/numeric` </td> <td> 决定数字是按数字排序还是按字符串排序。  例如，如果真，"10"将在"2"之后排序。  </td> <td> <code> kn </code> </td> 车站列表
</tr>
</tbody>
</table>

你可以在构建 `Intl.Locale` 或将语言标记传递给其他 `Intl` 构造函数时，明确指定这些属性。这样做有两种方法——将它们附加到语言标记中或指定为选项。

- 要将它们附加到语言标记中，你首先附加字符串 `-u`(意为"Unicode extenduration")，然后是上面给出的扩展子标签，然后是数值。
- 要将它们指定为选项，你只需在 `options` 对象中添加上面给出的属性名称及其值。

使用 `Intl.DateTimeFormat` 举例来说，以下两行都创建了一个格式化希伯来历中的日期的论坛：

```js
const df1 = new Intl.DateTimeFormat("en-US-u-ca-hebrew");
const df2 = new Intl.DateTimeFormat("en-US", { calendar: "hebrew" });
```

未识别的属性被忽略，因此可以使用与 `Intl.NumberFormat` 相同的上方语法，但不会做任何与仅仅通过 `en-US` 不同的事，因为数字格式化不会使用 `calendar` 属性。

获取这些地方公约的默认值是困难的。`new Intl.Locale("en-US").calendar` 返回 `undefined`，因为 `Locale` 对象只包含你传递到它的信息。默认日历理论上取决于你使用的 API 的日历，因此要获得 `Intl.DateTimeFormat` 使用的 `en-US` 默认日历，你可以使用它的 `Intl/DateTimeFormat/resolvedOptions` 方法。其它属性也一样。

```js
const locale = new Intl.Locale("en-US");
console.log(locale.calendar); // undefined; it's not provided
console.log(new Intl.DateTimeFormat(locale).resolvedOptions().calendar); // "gregory"
```

> 代码注释译文　未定义; 未提供

`Intl.Locale` 对象同时做两件事：它们代表解析的 BCP 47 语言标记(如上所示)，它们提供该语系的信息。其所有属性，和 `calendar` 一样，都是从输入中提取的，没有查询任何关于默认值的数据源。另一方面，它拥有一组方法，用于查询有关该地块的真人世界信息。例如，`Intl/Locale/getCalendars`，`Intl/Locale/getHourCycles`，`Intl/Locale/getNumberingSystems`，`Intl/Locale/getCollations` 方法对 `calendar`，`hourCycle`，`numberingSystem`，和 `collation` 属性进行补充，每个返回该属性的首选值的数组。

```js
const locale = new Intl.Locale("ar-EG");
console.log(locale.getCalendars()); // ['gregory', 'coptic', 'islamic', 'islamic-civil', 'islamic-tbla']
```

`Intl.Locale` 实例中还包含其他暴露有用信息的方法，如 `Intl/Locale/getTextInfo`，`Intl/Locale/getTimeZones`，和 `Intl/Locale/getWeekInfo`。

## 寻找出一个地方

共同关心国际化的一个问题是：我怎么知道使用什么地方？

最明显的答案是"用户喜欢什么"，浏览器通过 `Navigator/languages` 属性来暴露用户的语言偏好。这是语言标识器的数组，可以直接传递到前置物质构造函数上——稍后再谈这个。用户可以在他们的浏览器设置中配置此列表。你也可以通过空的数组或 `undefined`，两者都导致浏览器默认的语境被使用。

```js
const numberFormatter = new Intl.NumberFormat(navigator.languages);
console.log(numberFormatter.format(1234567.89));

const numberFormatter2 = new Intl.NumberFormat([]);
```

然而，这不一定总能提供最理想的结果。`Intl` 格式化的字符串代表你网站上显示的文本的一小部分;大多数本地化的内容是由你，即网站开发者提供的。以英语和法语为例，你的网站仅提供两种语言。如果一个日本用户访问你的网站，并期望使用英文的网站，当他们看到英文文本与日文的数字和日期互换时，他们就会感到困惑！

通常情况下，你不希望使用浏览器的默认语言。  相反，你想要使用与你网站其它部分提供的语言相同的语言。假设你的网站有一个语言切换器，可以存储用户的选择——你可以直接使用它。

```js
// Suppose this can be changed by some site-wide control
const userSettings = {
  locale: "en-US",
  colorMode: "dark",
};
const numberFormatter = new Intl.NumberFormat(userSettings.locale);
console.log(numberFormatter.format(1234567.89));
```

> 代码注释译文　如果这个可以被全站控制器改变

如果你的网站有一个后端，可以动态地根据用户的 `Accept-Language` 头选择语言，并据此发送不同的 HTML，你也可以使用 HTML 元素的 `HTMLElement.lang` 属性：`new Intl.NumberFormat(document.documentElement.lang)`。

如果你的网站只提供一种语言，你也可以在你的代码中硬码：`new Intl.NumberFormat("en-US")` 中输入语言。

如前所述，你也可以将一个数组的本地语，通过构造函数，代表一个倒置选择列表。第一个使用 `navigator.languages` 的例子就是这方面的一个例子：如果第一个用户配置的本地语不支持特定的操作，那么下一个本地语就尝试了，等等，直到我们找到一个运行时有数据的要求的本地语。你也可以手动做这个以香港华语使用者可能理解的语言为代表，故预告片选择它支持的最具体语言。

```js
const numberFormatter = new Intl.NumberFormat([
  "yue-Hant",
  "zh-Hant-HK",
  "zh-Hant",
  "zh",
]);
```

列出所有支持的本地语区没有 API，但处理本地语区列表有少数方法：

- `Intl.getCanonicalLocales()`：此函数取一个地方标识符列表，并返回一个可划线化的地方标识符列表。 这对于理解每个 `Intl` 构造函数的卡通化过程是有用的。
- 每个 `Intl` 对象上的 `supportedLocalesOf()` 静态方法(类似 `Intl.DateTimeFormat.supportedLocalesOf()`)：这个方法取了构造函数(`locales` 和 `options`)的同名实参，并返回一个与给定数据匹配的给定的语域标记子集。这对于了解运行时支持哪个语言用于特定操作，例如显示只包含被支持语言的语言切换器很有用。

## 了解回报值

对所有对象的第二个共同关切是"方法返回什么？"，这是一个超出结构或返回值的类型的难题，因为没有规范的规格说明什么是应该返回的_准确_。大部分时间，方法的结果是一致的。然而，产出可能因执行而异，即使在同一个地方内也是如此——产出变化是按设计，并且是按规格允许的。可能也不是你所期望的可能不是例如，`format()` 返回的字符串可能使用不拆解的空格，或者被双向控制字符包围。你不应该将任何 `Intl` 方法的结果与硬编码常数进行比较;它们只应该显示给用户。

当然，这个答案似乎不尽人意，因为大多数开发者确实希望控制输出的外观——至少你不希望你的用户被非感官输出所混淆。  如果你真的想要进行测试，无论是自动测试还是手动测试，则需要一些指南：

- 测试用户可能使用的所有本地地址。如果你有一套固定的辅助语言(例如通过语言切换器)，则这样做会更容易。如果你正在使用用户喜欢的，你可以选择一些普通的用户，但请注意用户所看到的可能有所不同。通常可以通过测试运行器的配置来嘲笑用户偏好，也可以嘲笑 `Intl` 构造函数。
- 测试多台 JavaScript 引擎。`Intl` API 由 JavaScript 引擎直接执行，因此例如，你应该期望 Node.js 和 Chrome(两者都使用 V8)的输出相同，而 Firefox(使用 SpiderMonkey)的输出可能不同。虽然所有引擎都有可能使用 CLDR 数据，但他们通常会以不同的方式进行处理。一些浏览器构建设置(例如用于减少安装大小)也可能影响支持哪些本地和选项。
- 别假设输出这意味着你不应该用手来写输出，例如 `expect(result).toBe("foo")`.  相反，使用快照测试或复制测试运行输出的字符串值。

## 数据格式化

`Intl` 的一个主要用途是输出代表结构化数据的特定地方文本。  这类似于翻译软件，但与其让你翻译任意的文本，不如用日期，数字，列表等数据，并按照特定地方的规则格式化。

`Intl.DateTimeFormat`，`Intl.DurationFormat`，`Intl.ListFormat`，`Intl.NumberFormat`，和 `Intl.RelativeTimeFormat` 对象每种格式的数据。  每个实例提供两个方法：

- `format()`：取一块数据，然后使用由语言和选项决定的格式规则返回一个字符串。
- `formatToParts()`：取出相同的数据并返回相同的字符串，但细分为部分，每个部分是一个带有 `type` 和 `value` 的对象。 这对于更先进的使用案例是有用的，例如将格式化的案文与其他文本相互连接。

例如，这里是 `Intl.NumberFormat` 对象的典型使用：

```js
// 1. Construct a formatter object, specifying the locale and formatting options:
const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 2. Use the `format` method of the formatter object to format a number:
console.log(price.format(5.259)); // $5.26

// Or, use the `formatToParts` method to get the formatted number
// broken down into parts:
console.table(price.formatToParts(5.259));
// |   | type       | value |
// | 0 | "currency" | "$"   |
// | 1 | "integer"  | "5"   |
// | 2 | "decimal"  | "."   |
// | 3 | "fraction" | "26"  |
```

> 代码注释译文　或者，使用 `formatToParts` 方法来获取格式化的编号 ｜ 细分为以下部分：

你并不总是要构建一个格式字符串的预设对象。对于临时使用，也可以直接在数据上调用 `toLocaleString()` 方法，通过语言和选项作为实参。`toLocaleString()` 方法由 `Temporal/PlainDate/toLocaleString`，`Temporal/Duration/toLocaleString`，`Number.prototype.toLocaleString()` 等实施。读取你格式化的数据文档，以查看它是否支持 `toLocaleString()`，以及它对应的什么格式选项。

```js
console.log(
  (5.259).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  }),
); // $5.26
```

注意 `toLocaleString()` 可能比使用一个 formatter 对象效率低，因为每次 `toLocaleString` 被调用，它都必须在本地化字符串的大型数据库中进行搜索。当方法多次被调用同为实参的调用时，最好创建一个前端对象并使用它的 `format()` 方法，因为前端对象记得传到它的实参，可能决定缓存数据库的一块，因此未来的 `format` 呼叫可以在更受限制的上下文中搜索本地化的字符串。

### 日期和时间格式

`Intl.DateTimeFormat` 格式的日期和时间，以及日期和时间的范围。  `DateTimeFormat` 对象以下列形式之一获得日期/时间输入：`Date`，`Temporal.PlainDateTime`，`Temporal.PlainTime`，`Temporal.PlainDate`，`Temporal.PlainYearMonth`，或 `Temporal.PlainMonthDay`。

> [！NOTE ]
> 你不能直接通过 `Temporal.ZonedDateTime` 对象，因为时区已经在对象中固定了。  你应该先使用 `Temporal/ZonedDateTime/toLocaleString` 或将其转换为 `Temporal.PlainDateTime` 对象。

本地化日期和时间格式化的常用案例如下：

- 在另一个日历系统中输出相同的日期和时间，例如伊斯兰历，希伯来历，或中国历法。
- 输出相同的实时时间( 即时) 但输入另一个时区。
- 选择性地输出日期和时间的某些组成部分，如只输出年份和月份，以及具体表示(如"周四"或"  ")。
- 根据当地特有的公约输出日期，如美国 MM / DD / YYYY，英国 DD / MM / YYYY，日本 YYYY / MM / DD。
- 根据特定地方的公约输出时间，例如 12 小时或 24 小时的钟表。

要决定格式化的字符串的外观，你首先选择日历( 影响年、 月、 周、 日计算) 和时区( 影响准确时间，可能也影响日期)。使用上述 `calendar` 选项(或 locale 标识符中的 `-ca-` 扩展键) 和 `timeZone` 选项进行此操作。

- `Date` 对象代表用户时区和 ISO 8601 日历中一个独特的瞬间(如 `Date.prototype.getHours()` 和 `Date.prototype.getMonth()` 等方法所报道)。  它们通过保存即时而转换成给定的 `calendar` 和 `timeZone`，因此日期和时间组件可能会改变。
- 各种 `Temporal` 对象已经有一个内置的日历，所以 `calendar` 选项必须与对象的日历一致——除非日期的日历是 `"iso8601"`，在这种情况下它会被转换为请求的 `calendar`。  这些对象没有时区，因此它们直接显示在给定的 `timeZone` 中，而不转换。

在这里，我们演示 `calendar` 和 `timeZone` 组合的组合如何导致同一瞬间的不同表达。

```js
// Assume that the local time zone is UTC
const targetDate = new Date(2022, 0, 1); // 2022-01-01 midnight in the local time zone
const results = [];

for (const calendar of ["gregory", "hebrew"]) {
  for (const timeZone of ["America/New_York", "Asia/Tokyo"]) {
    const df = new Intl.DateTimeFormat("en-US", {
      calendar,
      timeZone,
      // More on these later
      dateStyle: "full",
      timeStyle: "full",
    });
    results.push({ calendar, timeZone, output: df.format(targetDate) });
  }
}

console.table(results);
```

> 代码注释译文　假设本地时区为 UTC ｜ 以后再多讲这些

输出是这样的：

 | 日历 | timeZone | 产出 | 
| --------- | ------------------ | --------------------------------------------------------------- |
 | 格莱格瑞 | 美国/ 新约克 | 2021 年 12 月 31 日星期五，7：00 PM 东部标准时间 | 
 | 格莱格瑞 | "亚洲/东京" | '星期六，2022 年 1 月 1 日，9：00 AM 日本标准时间' | 
 | 赫伯尔 | 美国/ 新约克 | 星期五，27 特维特 5782 00：00 PM 东部标准时间 | 
 | 赫伯尔 | "亚洲/东京" | 星期六，28 号，Tevet 5782，9：00 AM 日本标准时间 | 

日期/时间由以下部分组成：`weekday`，`era`，`year`，`month`，`day`，`dayPeriod`，`hour`，`minute`，`second`，`fractionalSecondDigits`，和 `timeZoneName`.  你接下来的决定是，在产出中包含哪些组成部分，以及它们应采取什么形式。你有两种选择：

- 你可以手动配置每个组件，使用与组件名称相同的选项。只有你指定的组件才会包含在输出中，并带有指定的窗体。
- 你可以使用 `dateStyle` 和 `timeStyle` 的快捷键，这些快捷键是预定义的组件集。  它们扩展为一组取决于当地环境的组件选项。

你应该选一个方法，因为它们是相互排斥的。同时使用两个方法都会导致错误。

其背后，在请求组合组件后，`DateTimeFormat` 对象会寻找一个匹配请求组件的"模板"，因此只需要逐个填充值即可。并非每个组件组合都有预先定义的模板。`DateTimeFormat` 有一个 `formatMatcher` 选项，通过使组件比要求的长或短，或者省略或添加组件，决定如何谈判。它的技术很强，所以你应该读 [`Intl.DateTimeFormat()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#date-time_component_options) 的参考文献，以便更好地了解它是如何处理这个的。

在此，我们示范了几种格式化组件的共同方法：

```js
const df1 = new Intl.DateTimeFormat("en-US", {
  // Include all components (usually)
  dateStyle: "full",
  timeStyle: "full",
});

const df2 = new Intl.DateTimeFormat("en-US", {
  // Display the calendar date
  era: "short",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const df3 = new Intl.DateTimeFormat("en-US", {
  // Display a time like on a digital clock
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "shortOffset",
});

const targetDate = new Date(2022, 0, 1, 12, 34, 56); // 2022-01-01 12:34:56 in the local time zone
console.log(df1.format(targetDate));
// Saturday, January 1, 2022 at 12:34:56 PM Coordinated Universal Time
// January 1, 2022 AD
// 12:34:56 PM GMT
```

> 代码注释译文　包含所有组件( 通常) ｜ 显示日历日期 ｜ 显示像数字时钟的时间 ｜ 2022 年 1 月 1 日星期六，12：34：56 PM 协调世界时 ｜ 1 月 1 日，2022 AD 开机。

还有其他定制选项。例如，你可以使用 `hourCycle` 选项以 12 小时或 24 小时显示时间，并将午夜/中午显示为 12：00 或 0：00.  你也可以使用 `numberingSystem` 选项在另一个编号系统中显示任意数字。

除了 `format()`，还有第二个重要的方法，`Intl/DateTimeFormat/formatRange`，它格式化了一系列的日期或时间。  它需要两个同类型的约会时间，格式每个，用范围分隔符(如 en-dash)加入它们，并去除常见部分。

```js
const springBreak = {
  start: new Date(2023, 2, 10),
  end: new Date(2023, 2, 26),
};

const df = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
console.log(df.formatRange(springBreak.start, springBreak.end));
// March 10 – 26, 2023
```

> 代码注释译文　2023 年 3 月 10 日 - 26 日 (中文(简体) )。

### 数字格式

数字格式化是用 `Intl.NumberFormat` 对象完成的。  `NumberFormat` 对象接受以数字，字符串，或 `BigInt` 值的形式输入。  通过一个字符串或 `BigInt` 而不是一个数字，可以格式化那些太大或太小的号码，不能精确地作为 JavaScript 数字表示。

本地化数字格式化的常用案例如下：

- 在另一个编号系统(标注)中输出数字，如中文，阿拉伯文，或罗马文。
- 用特定地方的常规输出数字，如十进制符号("在英语中，但"，"，在许多欧洲文化中)，或数字组(在英语中为 3 位数，但在其他文化中可能为 4 或 2 位，并可能使用"，"，"，"或")。
- 输出数字时加指数标记，如"370 万"或"2 千"。
- 输出数字为货币，应用特定货币符号和四舍五入规则。  例如，美国货币价值低于一美分或日本货币价值低于一日元可能没有意义展示。
- 输出数字为百分比，应用特定本地化转换和格式化规则。
- 输出数字时带有"米"或"升"等单位，并带有翻译单位名称。

要决定格式化的字符串的外观，你首先选择编号系统(这影响了数字所用的字符)。[语言信息](#语言信息) 中已经讨论了编号系统的目的。你需要决定的另一个选项是 `style`，该选项设置了数字代表的上下文，并可能影响到其他选项的默认值。它是 `"decimal"`，`"percent"`，`"currency"`，或 `"unit"` 的其中之一。如果你想要格式化货币，则还需要提供 `currency` 选项。如果你想要格式化单位，则还需要提供 `unit` 选项。

```js
const results = [];
for (const options of [
  { style: "decimal" }, // Format the number as a dimensionless decimal
  { style: "percent" }, // Format the number as a percentage; it is multiplied by 100
  { style: "currency", currency: "USD" }, // Format the number as a US dollar amount
  { style: "unit", unit: "meter" }, // Format the number as a length in meters
]) {
  const nf = new Intl.NumberFormat("en-US", options);
  results.push({ style: options.style, output: nf.format(1234567.89) });
}
console.table(results);
```

> 代码注释译文　将数字格式化为无尺寸小数 ｜ 以百分比格式;乘以 100 ｜ 将数字格式化为 US 美元金额 ｜ 将数字格式化为长度，单位为米

产出看起来像：

 | 样式 | 产出 | 
| ---------- | ---------------- |
 | 进数 | '1，234，567.89' | 
 | 百分比(%) | '123，456，789%' | 
 | 货币 | '$1，234，567.89' | 
 | 单位 | '1，234，567.89 m' | 

下一组选项都指定了数字部分应该是什么样子的。首先，你可能想要以更可读的方式代表极其巨大的值。你可以将 `notation` 选项设置为 `"scientific"` 或 `"engineering"`，两者均使用 `1.23e+6` 标记。不同的是后者对启蒙者使用 3 倍数，使 [马提萨](https://en.wikipedia.org/wiki/Scientific_notation)(`e` 符号前的部分)保持在 1 到 1000 之间，而前者可以对启蒙者使用任意整数，使 mantissa 保持在 1 到 10 之间。也可以设置 `notation` 到 `"compact"`，以使用更人性化的可读标记。

```js
const results = [];
for (const options of [
  { notation: "scientific" },
  { notation: "engineering" },
  { notation: "compact", compactDisplay: "short" }, // "short" is default
  { notation: "compact", compactDisplay: "long" },
]) {
  const nf = new Intl.NumberFormat("en-US", options);
  results.push({
    notation: options.compactDisplay
      ? `${options.notation}-${options.compactDisplay}`
      : options.notation,
    output: nf.format(12000),
  });
}
console.table(results);
```

产出看起来像：

 | 标记 | 产出 | 
| --------------- | ------------- |
 | 科学 | '1.2E4' | 
 | 工程学 | '12E3' | 
 | 紧凑的短篇小说 | '12K' | 
 | 契约长 | 一万二千块 | 

然后，你可能想要将数字(如果你指定 `notation`，然后只是 mantissa 部分)四舍五入，所以你不会显示一个太长的数字。  这些是数字选项，其中包括：

- `minimumIntegerDigits`
- `minimumFractionDigits`
- `maximumFractionDigits`
- `minimumSignificantDigits`
- `maximumSignificantDigits`
- `roundingPriority`
- `roundingIncrement`
- `roundingMode`

这些选择方案的确切互动相当复杂，不值得在这里讨论。你应该读取 [数字选项](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#digit_options) 参考文献，以便了解更多细节。尽管如此，一般的想法是直截了当的：我们首先找到我们想要保持的小数位数，然后我们把小数位数的超小数位数进行圆整，或者向下或向上，这取决于最后一位数字的值。

```js
const results = [];
for (const options of [
  { minimumFractionDigits: 4, maximumFractionDigits: 4 },
  { minimumSignificantDigits: 4, maximumSignificantDigits: 4 },
  { minimumFractionDigits: 0, maximumFractionDigits: 0, roundingMode: "floor" },
  {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    roundingMode: "floor",
    roundingIncrement: 10,
  },
]) {
  const nf = new Intl.NumberFormat("en-US", options);
  results.push({
    options,
    output: nf.format(1234.56789),
  });
}
console.table(results);
```

输出是这样的：

 | 选项 | 产出 | 
| ------------------------------------------------------------------------------------------------------ | ------------ |
 | `{ minimumFractionDigits: 4, maximumFractionDigits: 4 }` | '1，234.5679' | 
 | `{ minimumSignificantDigits: 4, maximumSignificantDigits: 4 }` | '1，235' | 
 | `{ minimumFractionDigits: 0, maximumFractionDigits: 0, roundingMode: "floor" }` | '1，234' | 
 | `{ minimumFractionDigits: 0, maximumFractionDigits: 0, roundingMode: "floor", roundingIncrement: 10 }` | '1，230' | 

还有其他定制选项。例如，可以使用 `useGrouping` 和 `signDisplay` 选项来自定义是否和如何显示组分隔符(如"，"1，234，567.89"中的"，")和符号。然而，注意组分隔符，小数点，和符号所用的字符是特定本地化的，所以不能直接自定义。

除了 `format()` 之外，还有第二个重要的方法，`Intl/NumberFormat/formatRange`，它格式化了一系列数字。  它需要两个数字表示符，格式每个，用范围分隔符(如 en-dash)将它们结合，并有可能使共性部分脱落。

```js
const heightRange = {
  min: 1.63,
  max: 1.95,
};

const nf = new Intl.NumberFormat("en-US", { style: "unit", unit: "meter" });
console.log(nf.formatRange(heightRange.min, heightRange.max));
// 1.63–1.95 m
```

### 列表格式化

你可能已经写了代码：

```js example-bad
const fruits = ["apple", "banana", "cherry"];
console.log(`I like ${fruits.join(", ")}.`);
// I like apple, banana, cherry.
```

> 代码注释译文　我喜欢苹果，香蕉，樱桃

此代码没有国际化。在一些语言中，列表分隔符不是一个逗号。在 _大多数_语言(包括英语)中，你需要先连接最后一个项目。但即使只是手动添加一个"和"，并不能让所有英语的演讲者都正确，因为有 [牛津逗号](https://en.wikipedia.org/wiki/Serial_comma) 在英语中的辩论："苹果，香蕉，和樱桃"对"苹果，香蕉和樱桃"。

`Intl.ListFormat` 对象解决了这个问题。  它需要字符串的数组，并以特定地方的方式加入它们，这样结果就代表了一个连(和)，断(或)，或一个单位列表。

```js
const fruits = ["apple", "banana", "cherry"];
const lf = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" });
console.log(`I like ${lf.format(fruits)}.`);
// I like apple, banana, and cherry.

const lf = new Intl.ListFormat("en-US", { style: "long", type: "disjunction" });
console.log(`I can give you ${lf.format(fruits)}.`);
// I can give you apple, banana, or cherry.
```

> 代码注释译文　我喜欢苹果，香蕉，樱桃 ｜ 我可以给你苹果，香蕉，或者樱桃。

请检查 `Intl/ListFormat/ListFormat` 是否有更多实例和选项。

### 相对时间格式化

`Intl.RelativeTimeFormat` 格式为时差。  `RelativeTimeFormat` 对象的相对时间为两个实参形式：一个数字(带有任何标志)和一个时间单位，如 `"day"`，`"hour"`，或 `"minute"`。

它同时做一些事情：

- 它将时间单位本地化和复数化，如"1 天"对"2 天"，如数字格式化。
- 它选择了过去和未来时代的合适短语，如"在 1 天"对"1 天前"。
- 它可能为一些时间单位选择一个特殊的短语，例如"1 天前"对"yestaday"。

```js
const rtf = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });
console.log(rtf.format(1, "day")); // tomorrow
console.log(rtf.format(2, "day")); // in 2 days
console.log(rtf.format(-1, "hour")); // 1 hour ago
```

> 代码注释译文　两天内

请检查 `Intl/RelativeTimeFormat/RelativeTimeFormat` 是否有更多实例和选项。

### 持续时间格式化

`Intl.DurationFormat` 提供持续时间格式化，如"3 小时 4 分 5 秒"。它不是一个带有自身格式的基本类型操作：它使用 `Intl.NumberFormat` 和 `Intl.ListFormat` 内部格式化每个持续时间组件，然后用列表分隔符加入它们。`DurationFormat` 对象以 `Temporal.Duration` 对象的形式，或以同为属性的平原对象的形式，进行持续。

除了定制编号系统，期限格式化选项决定是否显示每个组件，以及它们应该多长时间。

```js
console.log(
  new Intl.DurationFormat("en-US", {
    style: "long",
  }).format({ hours: 3, minutes: 4, seconds: 5 }),
);
// 3 hours, 4 minutes, and 5 seconds
```

请检查 `Intl/DurationFormat/DurationFormat` 是否有更多实例和选项。

## 整理

`Intl.Collator` 对象对于比较和排序字符串是有用的。  它需要两个字符串，并返回一个表示其相对顺序的编号，与 `Array.prototype.sort` 方法的 `compareFn` 实参相同。

你不应该使用 `===` 或 `>` 这样的 JavaScript 运算符来比较用户- 格式字符串的原因有很多：

- 不相关正体变体：例如，英语中的"naïve"和"naive"只是同词的替代拼写，应该作为同等的处理。
- 忽略大小写：通常，在比较字符串时，你想要忽略大小写。例如，"苹果"和"苹果"应该被同等对待。
- Unicode 代码点顺序没有意义：比较操作者如 `>` 以 Unicode 代码点顺序比较，与字典中的字符顺序不同。  例如，"ï"在代码点顺序中是"z"之后，但你希望它被放在字典中的"i"旁边。
- Unicode 正常化：同一字符在 Unicode 中可能存在多个表示。  例如，"ñ"可以被作为单字符表示，也可以被作为"n"，之后加上组合的 tide. (见 `String.prototype.normalize()`.)这些应该被作为等价对待。
- 数字比较：字符串中的数字应该与数字比较，而不是字符串。  比如说，你希望"Test-10"在"Test-2"之后出现。

整理工作有两个不同的使用案例：** 分类** 和** 搜索**。排序是指你有字符串列表，并且你想要按照一定的规则命令它们。搜索是当你有字符串的列表，并且你想要找到匹配查询的字符串。在搜索时，你只应当注意比较结果是否为零(相等)，而不是结果的标志。

有很多不同的排序方法，即使在同一个地方内部。  例如，德语有两种不同的排序顺序，即_手机本_和_词典_。 电话簿类型强调声音——好像"ä"，"ö"等在排序前被扩展为"ae"，"oe"等。

```js
const names = ["Hochberg", "Hönigswald", "Holzman"];

const germanPhonebook = new Intl.Collator("de-DE-u-co-phonebk");

// as if sorting ["Hochberg", "Hoenigswald", "Holzman"]:
console.log(names.sort(germanPhonebook.compare));
// ['Hochberg', 'Hönigswald', 'Holzman']
```

> 代码注释译文　似乎排序 ["霍赫伯格"，"霍涅格斯瓦尔德"，"霍尔兹曼"]：

一些德语单词与额外的 umlauts 相交，所以在词典中，命令忽略 umlauts 是明智的(除非命令不同的单词_只用 umlauts：_schon_ before_schön_)。

```js
const germanDictionary = new Intl.Collator("de-DE-u-co-dict");

// as if sorting ["Hochberg", "Honigswald", "Holzman"]:
console.log(names.sort(germanDictionary.compare).join(", "));
// "Hochberg, Holzman, Hönigswald"
```

> 代码注释译文　排序 ["霍奇伯格"，"霍尼格斯瓦尔德"，"霍尔兹曼" ]：

## 多元规则

`Intl.PluralRules` 对象对选择一个单词的正确复数形式有用。  它不会自动为你实现单词的复数化(例如，你不能将单词"apple"传递给"apple"，期望"apples"返回)，但它告诉你根据一个数字使用哪种复数形式。  你可能已经这样做了：

```js
function formatMessage(n) {
  return `You have ${n} ${n === 1 ? "apple" : "apples"}.`;
}
```

但这一点很难在各种语言中通用，特别是那些具有多种形式语言。 可见 `Intl.PluralRules`，是复数规则的一般介绍。  在这里，我们只是展示一些常用案例。

```js
const prCard = new Intl.PluralRules("en-US");
const prOrd = new Intl.PluralRules("en-US", { type: "ordinal" });

const englishOrdinalSuffixes = {
  one: "st",
  two: "nd",
  few: "rd",
  other: "th",
};

const catPlural = {
  one: "cat",
  other: "cats",
};

function formatMessage(n1, n2) {
  return `The ${n1}${englishOrdinalSuffixes[prOrd.select(n1)]} U.S. president had ${n2} ${catPlural[prCard.select(n2)]}.`;
}

console.log(formatMessage(42, 1)); // The 42nd U.S. president had 1 cat.
console.log(formatMessage(45, 0)); // The 45th U.S. president had 0 cats.
```

> 代码注释译文　美国总统 42 号有一只猫 ｜ 第 45 届美国总统有 0 只猫。

## 分块

`Intl.Segmenter` 对象对于将一个字符串分割成扇区是有用的。  没有 `Intl`，你已经可以用 [UTF - 16 个代码单位和 Unicode 代码点](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters) 拆分一个字符串：

```js
const str = "🇺🇸🇨🇳🇷🇺🇬🇧🇫🇷";
console.log(str.split(""));
// Array(20) ['\uD83C', '\uDDFA', '\uD83C', ...]
console.log([...str]);
// Array(10) ['🇺', '🇸', '🇨', '🇳', '🇷', '🇺', '🇬', '🇧', '🇫', '🇷']
```

但如你所见，Unicode 代码点与人类用户所认为的离散字符并不相同。这经常发生在 emojis 身上，其中单个 emoji 可以被多个代码点代表。当用户与文本交互时，一个图案是他们可以操纵的最小文本单位，例如删除或选择。`Segmenter` 对象可以实现图解层分解，用于计算字符，测量文本宽度等。它需要一个字符串，并返回一个可移动的 [段数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/segment/Segments) 对象，每个元素都有一个 `segment` 属性代表段的文字。

```js
const segmenter = new Intl.Segmenter("en-US", { granularity: "grapheme" });
console.log([...segmenter.segment("🇺🇸🇨🇳🇷🇺🇬🇧🇫🇷")].map((s) => s.segment));
// ['🇺🇸', '🇨🇳', '🇷🇺', '🇬🇧', '🇫🇷']
```

分解器还可以进行更高层次的分解，包括词级和句级的分解。  这些使用案例必然是语言特有的。例如，以下是文字计算执行非常差的情况：

```js example-bad
const wordCount = (str) => str.split(/\s+/).length;
console.log(wordCount("Hello, world!")); // 2
```

这一点有几个问题：并非所有语言都使用空格来分隔词，并非所有空格都是以词分隔的，并非所有词都是以空格分隔的。要解决这个问题，请使用 `Segmenter` 与 `granularity: "word"`。结果是输入字符串，分为词段和非词段。如果在计算单词，你应该通过检查每个段的 `isWordLike` 属性来过滤非单词。

```js
const segmenter = new Intl.Segmenter("en-US", { granularity: "word" });
const str = "It can even split non-space-separated words";
console.table([...segmenter.segment(str)]);
// ┌─────────────┬───────┬────────────┐
// │ segment     │ index │ isWordLike │
// ├─────────────┼───────┼────────────┤
// │ 'It'        │ 0     │ true       │
// │ ' '         │ 2     │ false      │
// │ 'can'       │ 3     │ true       │
// │ ' '         │ 6     │ false      │
// │ 'even'      │ 7     │ true       │
// │ ' '         │ 11    │ false      │
// │ 'split'     │ 12    │ true       │
// │ ' '         │ 17    │ false      │
// │ 'non'       │ 18    │ true       │
// │ '-'         │ 21    │ false      │
// │ 'space'     │ 22    │ true       │
// │ '-'         │ 27    │ false      │
// │ 'separated' │ 28    │ true       │
// │ ' '         │ 37    │ false      │
// │ 'words'     │ 38    │ true       │
// └─────────────┴───────┴────────────┘

console.log(
  [...segmenter.segment(str)].filter((s) => s.isWordLike).map((s) => s.segment),
);
// ['It', 'can', 'even', 'split', 'non', 'space', 'separated', 'words']
```

文字分割也为基于字符的语言服务。  例如，在汉语中，几个字符可以代表一个单词，但是它们之间没有空间。 分页器执行与浏览器内置的单词分页相同的行为，通过双击一个单词而触发。

```js
const segmenter = new Intl.Segmenter("zh-Hans", { granularity: "word" });
console.log([...segmenter.segment("我是这篇文档的作者")].map((s) => s.segment));
// ['我是', '这', '篇', '文', '档', '的', '作者']
```

句子分割也同样复杂。例如，英语中有许多标点符号可以标注句尾("，"！"，"？"等)。

```js
const segmenter = new Intl.Segmenter("en-US", { granularity: "sentence" });
console.log(
  [...segmenter.segment("I ate a sandwich. Then I went to bed.")].map(
    (s) => s.segment,
  ),
);
// ['I ate a sandwich. ', 'Then I went to bed.']
```

注意，分区器不删除任何字符。它只是将字符串分成几个段，每个段都是句子。然后，如果需要，可以去掉标点符号。另外，目前执行的分解器并不支持句子分解压制(在"先生"或"Approx"等时期后防止句子中断)，但目前仍有支持这项工作的工作。

## 显示名称

在引入这么多选项和行为后，你可能会想知道如何向用户展示。  `Intl` 与两个有用的 APIs 一起用于构建用户接口：`Intl.supportedValuesOf()` 和 `Intl.DisplayNames`。

`Intl.supportedValuesOf()` 函数返回给定选项所支持的值的数组。例如，你可以使用它来弹出一个被支持日历的下拉列表，用户可以从中选择显示日期。

```js
const supportedCal = Intl.supportedValuesOf("calendar");
console.log(supportedCal);
// ['buddhist', 'chinese', 'coptic', 'dangi', ...]
```

但是，这些识别资料往往不方便用户使用。例如，你可能想要以用户的语言显示日历，或者不将其缩写为日历。`Intl.DisplayNames` 对象对此有用。类似前题，但并非基于模板。相反，它是从语言不可知识别特征到本地化名称的直接绘图。它支持格式化语言，区域，脚本(一个 BCP 47 语言标记的三个子域)，货币，日历，以及日期-时间字段。

尝试下面的演示：

```html live-sample___display_names
<select id="lang"></select>
<select id="calendar"></select>
<output id="output"></output>
```

```css hidden live-sample___display_names
output {
  display: block;
  margin: 1em;
  font-size: x-large;
}

rt {
  font-weight: bold;
}

ruby {
  border-bottom: 1px dotted;
  ruby-position: under;
  ruby-align: center;
}
```

```js live-sample___display_names
const langSelect = document.getElementById("lang");
const calSelect = document.getElementById("calendar");
const fieldset = document.querySelector("fieldset");
const output = document.getElementById("output");

// A few examples
const langs = [
  "en-US",
  "zh-Hans-CN",
  "ja-JP",
  "ar-EG",
  "ru-RU",
  "es-ES",
  "fr-FR",
  "de-DE",
  "hi-IN",
  "pt-BR",
  "bn-BD",
  "he-IL",
];
const calendars = Intl.supportedValuesOf("calendar");

for (const lang of langs) {
  const option = document.createElement("option");
  option.value = lang;
  option.textContent = new Intl.DisplayNames(lang, { type: "language" }).of(
    lang,
  );
  langSelect.appendChild(option);
}

function renderCalSelect() {
  const lang = langSelect.value;
  calSelect.innerHTML = "";
  const dn = new Intl.DisplayNames(lang, { type: "calendar" });
  const preferredCalendars = new Intl.Locale(lang).getCalendars?.() ?? [
    "gregory",
  ];
  for (const cal of [
    ...preferredCalendars,
    ...calendars.filter((c) => !preferredCalendars.includes(c)),
  ]) {
    const option = document.createElement("option");
    option.value = cal;
    option.textContent = dn.of(cal);
    calSelect.appendChild(option);
  }
}

function renderFieldInputs() {
  const lang = langSelect.value;
  fieldset.querySelectorAll("label").forEach((label) => label.remove());
  const dn = new Intl.DisplayNames(lang, { type: "dateTimeField" });
  for (const field of fields) {
    const label = document.createElement("label");
    label.textContent = dn.of(field);
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = field;
    label.appendChild(input);
    fieldset.appendChild(label);
  }
}

function renderTime() {
  const lang = langSelect.value;
  const cal = calSelect.value;
  const df = new Intl.DateTimeFormat(lang, {
    calendar: cal,
    dateStyle: "full",
    timeStyle: "full",
  });
  const now = new Date();
  const dn = new Intl.DisplayNames(lang, { type: "dateTimeField" });
  output.innerHTML = "";
  for (const component of df.formatToParts(now)) {
    const text = document.createElement("span");
    text.textContent = component.value;
    if (
      ![
        "era",
        "year",
        "quarter",
        "month",
        "weekOfYear",
        "weekday",
        "day",
        "dayPeriod",
        "hour",
        "minute",
        "second",
        "timeZoneName",
      ].includes(component.type)
    ) {
      output.appendChild(text);
      continue;
    }
    const title = dn.of(component.type);
    const field = document.createElement("ruby");
    field.appendChild(text);
    const rt = document.createElement("rt");
    rt.textContent = title;
    field.appendChild(rt);
    output.appendChild(field);
  }
}

renderCalSelect();
renderTime();
langSelect.addEventListener("change", renderCalSelect);
langSelect.addEventListener("change", renderTime);
calSelect.addEventListener("change", renderTime);
setInterval(renderTime, 500);
```

> 代码注释译文　几个例子
