# 表达日期与时间

Mozilla Contributors · [英文原文](../../../../original/mdn/guide/representing_dates_times/index.md) · [CC BY-SA 2.5](../../../../original/mdn/LICENSE.md) · [目录](../../../README.md) · [MDN 中文](../../../mdn/guide/representing_dates_times/index.md)

日期和时间在网络应用中无处不在。想要计算一下上次付款有多久吗？想给"下周二下午 1 点"或"我朋友的生日"设定一个提醒吗？要显示每个文件创建的时间吗？本指南解释 JavaScript 中处理日期和时间的细节，并给你一个温柔的介绍，介绍巨大的 `Temporal` API。

本指南介绍 API 方法和属性，并解释日期机制，特别是日历和时区。  如果你只对代码片段的常用案件感兴趣，请见我们的 [临时烹饪本](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Representing_dates_times/Cookbook)。

## 内幕

大多数日期时间都指明过去、现在或未来一个独特的时间时刻。考虑这些例子：

- [first commit to mdn/content](https://github.com/mdn/content/commit/13e249a7051d637deb3c8fd3a25c397c401edf13) 于 2020 年 9 月 15 日(交响乐团)11：43：01 EDT (交响乐团作者位于 US 东时区)。
- [巴士底河的陷落](https://en.wikipedia.org/wiki/Storming_of_the_Bastille) 号于 1789 年 7 月 14 日在巴黎发生**
- 你可能需要对你的应用程序进行一些维护，因此你会告诉你的用户，该应用程序将于 2026 年 11 月 13 日 05：00 UTC 至 07：00 UTC ** 时无法使用( 此文件编写时为"未来日期"; 你阅读时可能已经不再使用！)

立即有一个问题：我们很少知道什么事情的准确时间。Git 执行时间戳只存储秒，所以我们不知道事件发生时的纳米秒，甚至毫秒。同样，1789 年 7 月 14 日这样的历史性日期也很少有具体的时间(最终我们需要问一些非感性问题，如"巴士底狱是当第一个捍卫者走出时掉下来的还是最后一个？")。我们可以用一些合理的默认来解决这个问题。例如，我们可以将所有毫秒和纳米秒设定为 0，并假设巴士底座在 17：00 UTC 时坠落。

> [！NOTE ]
> 这些近似于你如何将一个国家的人口近似于百万，一个人的年龄近似于整个年数等——只要它们保持了你的用户关心的行为和意思(例如"按日期算"可以正确工作，或者"x 天前"显示正确的数字)，就不会有问题。

无论如何，这种默认使我们能够在历史上定义精确的**instant**，精确到纳米秒级(小时的测量量很少比这更精确)。我们可以把它作为单一数字：从一个商定的瞬间，称为“时代”中抵消。JavaScript——它跟许多其他软件一样遵循 Unix 的常规——使用时代**1970 年 1 月 1 日 00：00：00 UTC**。例如，我们可以使用 `Temporal.Instant` 对象的 `1600184581000000000` 纳秒(注：这相当于 18520 天，15 小时 43 分钟，1 秒)在纪元之后构建一个瞬间，然后在 US 东部时区显示该时间(参见 [国际化](../../../mdn/internationalization.md)，以了解更多关于日期-时间格式化的)：时间：

```js
const specialInstant = new Temporal.Instant(1600184581000000000n);

console.log(
  specialInstant.toLocaleString("en-US", { timeZone: "America/New_York" }),
);
// 9/15/2020, 11:43:01 AM
```

可见，`specialInstant` 现代表上述**2020 年 9 月 15 日 11：43：01 EDT**即时。

同样，我们可以构造一个瞬间，即 `5694908400000000000` 纳秒(注：这相当于 65913 天和 7 小时)_通过使用负数在时间点之前。 在巴黎时区展出时，恰巧是**1789 年 7 月 14 日**，在某个奇点的时间(见 [了解时区](#了解时区) 为什么比小时 9 分 21 秒)。

```js
const specialInstant = new Temporal.Instant(-5694908400000000000n);

console.log(
  specialInstant.toLocaleString("en-US", { timeZone: "Europe/Paris" }),
);
// 7/14/1789, 5:09:21 PM
```

`Temporal.Instant` 对象存储纳秒偏移，你可以用 `Temporal/Instant/epochNanoseconds` 来获取。也可以使用 `Temporal/Instant/epochMilliseconds` 来得到以毫秒(即毫秒除以百万，下为整数)为单位的相同抵消。将瞬间作为单一数字来表示对于计算机储存、计算差异和比较瞬间非常方便，都是直截了当的。Git，数据库，JavaScript 的 `Date` 对象，大多数软件都使用相似的方法。

内定物可以被添加/减除，比较，序列化，并显示(参见 [衍生新时代](#衍生新时代))，但重要的是，它们不会像"是什么时候是"或"是什么时候是"那样给你信息。 计算这些细微差别需要更多的元数据，我们接下来再研究。

## 区间日期

如果我们从零开始设计日期时间标记系统，我们可以代表"18520 天，15 小时，43 分钟，1 秒从时代开始" `18520 15:43:01`。但是这种格式对于人类来说并不方便，原因有二：我们不擅长像 `18520` 那样处理大量数字，而 `15:43:01` 的时间与特定地点(如纽约)的太阳在天空的位置不相称——我们习惯于 00：00 是午夜，中午是中午等。我们创建了两种系统来解决这些问题：_日历_和_时区_。

对于之后的演示，让我们将我们的两个即时例子转换成 `Temporal.ZonedDateTime`(ZDT)对象，其中 `Temporal/Instant/toZonedDateTimeISO` 方法，它需要一个时区名称。  现在你可以使用 `Temporal/ZonedDateTime/toLocaleString` 方法直接打印出一个方便用户的字符串，而不提供像我们以前对 `Instant` 所做的时区。

```js
const mdnCreationInst = new Temporal.Instant(1600184581000000000n);
const bastilleFallInst = new Temporal.Instant(-5694908400000000000n);

const mdnCreation = mdnCreationInst.toZonedDateTimeISO("America/New_York");
const bastilleFall = bastilleFallInst.toZonedDateTimeISO("Europe/Paris");

console.log(mdnCreation.toLocaleString("en-US")); // 9/15/2020, 11:43:01 AM EDT
console.log(bastilleFall.toLocaleString("en-US")); // 7/14/1789, 5:09:21 PM GMT+0:09:21
```

> [！NOTE ]
> `Instant` 没有时区，而 `ZonedDateTime` 则授权一个时区，因此在 `toZonedDateTimeISO()` 转换时必须提供。  然而，方法不采用日历名称，因为其名称 " ISO " 告诉我们，ISO 日历将被使用。

因为 ZDT 是围绕 `Instant` 对象的包装，用 `Instant` 可以做的一切，所以也可以用 ZDT：`Temporal/ZonedDateTime/epochMilliseconds`，`Temporal/ZonedDateTime/epochNanoseconds`，`Temporal/ZonedDateTime/compare`，`Temporal/ZonedDateTime/add`/`Temporal/ZonedDateTime/subtract`，`Temporal/ZonedDateTime/since`/`Temporal/ZonedDateTime/until`. 也可以使用 `Temporal/ZonedDateTime/toInstant` 从 `ZonedDateTime` 中获取 `Instant` 的回转。

> [！NOTE ]
> 由于 ZDT 对日历的认识，算术工作略有不同(例如，它可以在年月内给出答案，而 `Instant` 只能给出秒)。  我们现在暂时忽略这些分歧。

### 理解日历

为了打破大量的日子，我们发明了_日历单位_像周，月，年，有时是时代。一个_日历系统_回答的问题，比如特定月份的天数和特定年份的月份。你可能已经很好地了解了格雷戈里亚历法的运行方式(每年 12 个月;每月 28~31 天;大约每 4 年跳一年;跳一年在 2 月有额外一天;等等)，但是重要的是要记住这些假设中没有一个可能在其他历法中存在，所以你在解释月份和年份时必须谨慎。今天，格雷戈里亚历法无处不在，广泛用于跨文化交流。然而，不同的文化往往使用传统的日历，例如用于文化、宗教或政治目的。[`Temporal` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal#calendars) 详细介绍了不同的日历是如何工作的。

ISO 8601 年历法以格雷戈里亚历法为基础。  他们有相同的月数和年数规则，但 ISO 8601 没有使用时代，并且有周数规则。  `toZonedDateTimeISO()` 方法在本日历中生成 `ZonedDateTime` 对象;从 `Temporal/ZonedDateTime/calendarId` 中可以分辨：

```js
console.log(mdnCreation.calendarId); // "iso8601"
```

ISO 8601 中，`Temporal/ZonedDateTime/year`，`Temporal/ZonedDateTime/month`，`Temporal/ZonedDateTime/day` 属性的表示与他们的格列高利安表示完全相同，并给你你所期望的。

```js
console.log(mdnCreation.year, mdnCreation.month, mdnCreation.day);
// 2020 9 15
```

> [！NOTE ]
> 年数单调变化，因此例如 `1`(1CE)之前的一年是 `0`(1BCE)，然后是 `-1`(2BCE)，等等。

一年一个月不是数天的唯一办法。ISO 8601 额外提供一年一周的日数。  你为此使用 `Temporal/ZonedDateTime/yearOfWeek`，`Temporal/ZonedDateTime/weekOfYear`，和 `Temporal/ZonedDateTime/dayOfWeek`。例如，mdn/content 创建于 2020 年第 38 周的星期二。

```js
console.log(
  mdnCreation.yearOfWeek,
  mdnCreation.weekOfYear,
  mdnCreation.dayOfWeek,
);
// 2020 38 2
```

> [！NOTE ]
> 虽然 `yearOfWeek` 和 `year` 在此情况下是平等的，但可能并不总是如此。  如果一周跨一年，则有附加规则决定它属于下一年还是上一年，在这种情况下，一天在数月时可能属于上一年，但在数周时则属于下一年，反之亦然。

第三个模式是年日。你为此使用 `year` 和 `Temporal/ZonedDateTime/dayOfYear`。例如 mdn/content 创建于 2020 年的第 259 天。

```js
console.log(mdnCreation.year, mdnCreation.dayOfYear); // 2020 259
```

与其说单曲年数计数器，许多历代年数组合成时代。ISO 8601 没有使用这个，但格雷戈里亚历法使用。它有两个时代：CE 和 BCE，以 3 为序编号的年份 BCE，2 BCE，1 BCE，1 CE，2 CE，..。因此，年份数字总是正数。你使用 `Temporal/ZonedDateTime/era` 和 `Temporal/ZonedDateTime/eraYear` 来获取这些信息，你可以将这些信息作为一对，用于你使用 `year` 的每一个目的。

```js
const mdnCreationGreg = mdnCreation.withCalendar("gregory");
console.log(mdnCreationGreg.era, mdnCreationGreg.eraYear); // ce 2020
```

> 代码注释译文　2020 年时

许多语言/日历人没有按数字来识别月份，而是给他们取了"1 月"，"2 月"等名字。但有一个问题：一些日历使用跳跃_月_(增加了一个月)而不是跳跃_日_(增加了一天)。此外，本月可以在年中增加。以 `chinese` 日历为例。一般每个月都使用数字命名，所以第一个月字面上称为"月 1"(  )，等等。但当需要跳跃月时，它只是重复了某个月。例如，2020 年恰好是中国历法的跳跃年(与 `Temporal/ZonedDateTime/inLeapYear` 核对)。In this year，"month 4" is repeated as "leap month 4" (闰四月)，so the months in that year are named "month 3" (index 3)，"month 4" (index 4)，"leap month 4" (index 5)，"month 5" (index 6)，and so on。mdn/内容创建时间落在"月 7"，因此其指数为 8。但同名月在某些年份有 7 指数，在其他年份有 8 指数，对许多使用案例造成问题。因此，`Temporal/ZonedDateTime/monthCode` 属性允许你使用日历会议来识别月份——在不同的年份中，使用同一代码的两个月是相同的月份，即使它们在各自的年份中有不同的指数。你可以使用 `monthCode` 来达到你使用 `month` 的每一个目的。

```js
const mdnCreationChi = mdnCreation.withCalendar("chinese");
console.log(mdnCreationChi.inLeapYear); // true
console.log(mdnCreationChi.month); // 8
console.log(mdnCreationChi.monthCode); // "M07"
```

> [！NOTE ]
> 可见，这款 `monthCode` 并非是人读的(其格式在历法上都标准化)。  你应该使用 `Intl.DateTimeFormat` 来提供目标语言中可读的名称。此属性纯粹是为了计算目的。

属性 — `Temporal/ZonedDateTime/daysInMonth`，`Temporal/ZonedDateTime/daysInWeek`，`Temporal/ZonedDateTime/daysInYear`，`Temporal/ZonedDateTime/monthsInYear` 组合 – 帮助你获取此日历特定日期的计数规则。

### 了解时区

`15:43:01` 时间基于一个代表 UTC 午夜的时代，其日间时间大约跟随伦敦格林尼治平均太阳时间。每个经度都有不同的当地时间。太阳的表面运动并非统一，而是在 24 小时内在地球周围移动 360°，因此平均来说，在经度上相隔 1°的两时钟会有 4 分钟的差。由一个钟与本地太阳位置同步，假设统一运动的时间所保持的时段称为_本地平均时_。通常，整个地区在一些重要地点使用钟的当地时间(如果附近两个城镇有几分钟的钟，那么这将会非常不方便);这个地区被称为_时区_。该时区的时间与 UTC 的差称为_时区抵消_。

每个 ZDT 都与 `Temporal/ZonedDateTime/timeZoneId`(使用该时区城市名称)所识别的时区相关。  你可以使用 `Temporal/ZonedDateTime/offsetNanoseconds` 属性( 返回数字) 或 `Temporal/ZonedDateTime/offset` 属性( 返回一个字符串 ) 来获取它的偏移。

```js
console.log(bastilleFall.timeZoneId); // "Europe/Paris"
console.log(bastilleFall.offsetNanoseconds); // 561000000000
console.log(bastilleFall.offset); // "+00:09:21"
```

太阳到达巴黎的最高位置距离伦敦约**9 分钟**因此，一个钟保持巴黎平均时间将比一个钟保持格林尼治平均时间提前大约 9 分钟，这样它们就可以同步跟踪太阳的位置。这就是为什么我们"巴士底河的陷落"瞬间，即 UTC 中的 `17:00:00`，在时区数据库为巴黎使用的当地平均时间中变为 `17:09:21`——也就是提前 9 分 21 秒！

时区抵消不是常数;对于给定时区，它们可以多次改变，甚至在整个历史中交替改变。  这就是为什么两个代表不同瞬间的区域发展小组可能报告不同的抵消，尽管它们处于同一个时区。影响抵消的因素很多：

- 上面解释的 `+00:09:21` 抵消是巴黎平均时间，巴黎和法国大都会在更古老的年代(如巴士底河倒塌时)使用。  同样，纽约最初使用“`-04:56:02`”的折合金。
- 在 19 世纪末和 20 世纪初，随着国际旅行越来越普遍，这些不规则的抵消结果非常令人讨厌，特别是在阅读火车时刻表或调整手表时。各国越来越多地采用**标准化时区**，通常从格林尼治平均时间(GMT)抵消整个小时。例如，[1911 年法国大都会改用 GMT 型。](https://en.wikipedia.org/wiki/Time_in_France#history)。3 月 11 日午夜时分，时钟被设定为 9 分 21 秒，

 | UTC 时间 | 当地时间 | 偏移( E) | 
  | ------------------- | ------------------- | --------- |
 | 1911-03-10 23：41：18 | 1911-03-10 23：50：39 | +00：09：21 | 
 | 1911-03-10 23：41：19 | 1911-03-10 23：50：40 | +00：09：21 | 
 | 1911-03-10 23：50：38 | 1911-03-10 23：59：59 | +00：09：21 | 
 | 1911-03-10 23：50：39 | 1911-03-10 23：50：39 | +00：00：00 | 
 | 1911-03-10 23：50：40 | 1911-03-10 23：50：40 | +00：00：00 | 

同样，当 [US 的五时区系统在 1883 年标准化](https://en.wikipedia.org/wiki/History_of_time_in_the_United_States#Railway_time) 时，东部时区使用 `-05:00` 偏移，这是最接近 `-04:56:02` 的偏移。

这个标准化的时区有时被称为"自然"时区，因为它仍然多少反映了锚城的当地太阳位置。 (这个错误可能随着区域延伸而变得更大。 )

- 两个经常通信的区域不妨调整其时区抵消。例如，在 WWII 期间，德国占领的法国采用了柏林抵消 `+01:00`，这一抵消一直持续到今天。同样，萨摩亚太平洋岛国将其抵消额从 `-11:00` 改为 `+13:00`，实际上跳过了 2011 年 12 月 30 日的日历日，与澳大利亚在同一天停留。
- [日光节时](https://en.wikipedia.org/wiki/Daylight_saving_time) 作为时区冲抵的一部分入账，因此冲抵也可以每年交替进行。  例如，巴黎每年夏天将其抵消额从 `+01:00` 改为 `+02:00`。我们的 mdn/content 创建例子也落在了东部时区的 DST 时期，因此它报告抵消了 `-04:00` 而不是 `-05:00`：

  ```js
  console.log(mdnCreation.offsetNanoseconds); // -14400000000000
  console.log(mdnCreation.offset); // "-04:00"
  ```

> [！NOTE ]
> 记住"春前倒下"的记忆——春后钟跳过一小时，秋后回过头来。

时间区数据库** 需要瞬间和一个区域(由像 `Europe/Paris` 这样的城市所识别)，并告诉你在那个特定瞬间，该区钟使用什么抵消。  `Temporal.Now.timeZoneId()` 方法给出了你当前 JavaScript 环境的时区 ID( 通常遵循你的系统设置)：

```js
console.log(Temporal.Now.timeZoneId()); // e.g.: "Europe/Paris"
```

[`Temporal.ZonedDateTime` 参考](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime#time_zones_and_offsets) 还详细解释了 JavaScript 使用的 IANA 时区数据库，包括一些关于涉及时区过渡的角案的警告。我们强烈建议..。 你永远记住这些案子`ZonedDateTime` 对象提供方法和属性，包括 `Temporal/ZonedDateTime/hoursInDay`(并不总是 24！)，`Temporal/ZonedDateTime/startOfDay`(并不总是 00：00！)，以及 `Temporal/ZonedDateTime/getTimeZoneTransition` 帮助你处理这种不合规定之处。

一旦定义了时区，则使用 `hour`，`minute`，`second`，`millisecond`，`microsecond`，和 `nanosecond` 来检索本地时间。

```js
console.log(mdnCreation.hour, mdnCreation.minute, mdnCreation.second);
// 11 43 1
```

### 将三块拼凑在一起

现在我们有了从纪元(我们可以作为 `Temporal.Instant` 对象表示)的纳秒抵消，一个 `Temporal/ZonedDateTime/calendarId` 用来计算它的日期部分，一个 `Temporal/ZonedDateTime/timeZoneId` 用来计算它的时间部分(在某些情况下，它也可能将日期回放或放放出一天)。将这三个组合在一起，我们有一个 `Temporal.ZonedDateTime`(ZDT)对象。确实，你用 `Temporal/ZonedDateTime/ZonedDateTime` 构造函数来构造这样的对象。

```js
const mdnCreation = new Temporal.ZonedDateTime(
  1600184581000000000n,
  "America/New_York",
  "gregory", // Defaults to "iso8601"
);
```

> 代码注释译文　默认为“ iso8601 ”

### 从本地日期时间构建一个分区时间

你很少有时间戳以纳秒抵消时间段的形式出现。上面，我们自己做了数学得到的数字像 `-5694908400000000000n`，但你更可能直接构造 ZDT 从当地的时间。为此，使用 `Temporal.ZonedDateTime.from()`：

```js
const mdnCreation = Temporal.ZonedDateTime.from({
  timeZone: "America/New_York", // Required
  year: 2020, // Required
  month: 9, // Required
  day: 15, // Required
  hour: 11, // Defaults to 0
  minute: 43, // Defaults to 0
  second: 1, // Defaults to 0
  // The rest (millisecond, microsecond, nanosecond) default to 0
  // calendar defaults to "iso8601"
});

console.log(mdnCreation.epochNanoseconds); // 1600184581000000000n
```

> 代码注释译文　默认为 0 ｜ 其余(毫秒、微秒、纳秒)默认为 0 ｜ 日历默认为“ iso8601”

如果日历支持，也可以使用其他日历日期表示。例如，可以通过 `era` 和 `eraYear`，而不是 `year`，也可以通过 `monthCode`，而不是 `month`。

## 普通日期、日期和时间

区间日期虽然很强，但有时也太强。在许多情况下，你只关心约会时间，而不是确切的瞬间。例如：

- 你设置了一个提醒来庆祝新年 2026 年 12 月 31 日 23：59，无论你在哪里
- 你从 2026 年 12 月 22 日到 2026 年 12 月 27 日订了酒店，不论旅行目的地是哪个时区，也没有规定报到/离职时间
- 你每天设置一个警报，在**8：00**醒过来，不管你在哪里

欲代表这些受信息限制的情况，请使用：

- `Temporal.PlainDateTime`=`ZonedDateTime` 减 `timeZoneId`
- `Temporal.PlainDate` = `ZonedDateTime` 减 `timeZoneId` 和时间部分( `hour`，`minute` 等)
- `Temporal.PlainTime` = `ZonedDateTime` 减去 `timeZoneId` 和日期部分( `calendarId`，`year`，`month` 等)

如果已经有一个 `ZonedDateTime` 对象，可以使用 `Temporal/ZonedDateTime/toPlainDateTime`，`Temporal/ZonedDateTime/toPlainDate`，和 `Temporal/ZonedDateTime/toPlainTime` 方法转换成这三种形式：

```js
const mdnCreationDateTime = mdnCreation.toPlainDateTime();
const mdnCreationDate = mdnCreation.toPlainDate();
const mdnCreationTime = mdnCreation.toPlainTime();

console.log(mdnCreationDateTime.toLocaleString("en-US")); // "9/15/2020, 11:43:01 AM"
console.log(mdnCreationDate.toLocaleString("en-US")); // "9/15/2020"
console.log(mdnCreationTime.toLocaleString("en-US")); // "11:43:01 AM"
```

或者，可以使用方法 `Temporal.PlainDateTime.from()`，`Temporal.PlainDate.from()`，`Temporal.PlainTime.from()`，通过属性的每个组件：

```js
const mdnCreationDate = Temporal.PlainDate.from({
  year: 2020,
  month: 9,
  day: 15,
});
```

“为什么我需要一个接口来限制自己，”你可能会问，“我应该使用 `ZonedDateTime`，提醒自己不要使用我不需要的属性。” 有几个很好的理由，你应该依赖专用的接口。

首先，使用 `ZonedDateTime` 对 `PlainDateTime` 时的时间计算存在小的差别，即使它们的日期时间相同。考虑一个白天的节能过渡。US 中，2024 年 11 月 3 日的当天由于时钟被推后，被延长 1 小时。这意味着如果你有时间代表 00：00，2024 年 11 月 3 日，你问"现在 12 小时后几点？"，你会惊讶地感到，现在不是 12：00：

```js
const time1 = Temporal.ZonedDateTime.from({
  timeZone: "America/New_York",
  year: 2024,
  month: 11,
  day: 3,
});
const time2 = time1.add({ hours: 12 });
console.log(time2.toLocaleString("en-US")); // 11/3/2024, 11:00:00 AM EST
```

但如果你在_Plain_日期-时间上进行计算，你将得到不同的答案：

```js
const time1 = Temporal.ZonedDateTime.from({
  timeZone: "America/New_York",
  year: 2024,
  month: 11,
  day: 3,
});
const plainTime1 = time1.toPlainDateTime();
const plainTime2 = plainTime1.add({ hours: 12 });
const time2 = plainTime2.toZonedDateTime("America/New_York");
console.log(time2.toLocaleString("en-US")); // 11/3/2024, 12:00:00 PM EST
```

哪个答案是有意义的，取决于对你的使用情况更重要的是什么—— 由此产生的时间或持续时间。例如，如果你需要煮一个汤 12 小时，计时器应该从现在起就完全 12 小时就熄灭，不管墙钟上怎么说。另一方面，如果工作 12 小时，你可能应该坐一个小时后再签字！将这些使用案例分成不同的类，使得决定变得明确。

下一个问题是，未使用的日期/时间字段是任意的，可能与算术发生糟糕的相互作用。如果你用 ZDT 代表一整天的话减掉一秒钟或加一秒钟的结果是什么？这会造成时间间隔跨越两个日期，而且不清楚使用哪一个日期。例如，如果用午夜作为基本时间，那么减去一秒钟就会改变日期，但加上一秒钟不会——抽象的泄露。

```js
const fakeDate = Temporal.ZonedDateTime.from({
  timeZone: "America/New_York",
  year: 2020,
  month: 9,
  day: 15,
  // Time fields default to 0
});
console.log(fakeDate.subtract({ seconds: 1 }).day); // 14
console.log(fakeDate.add({ seconds: 1 }).day); // 15
```

> 代码注释译文　默认时间字段为 0

通过省略无关信息，避免不慎泄露抽象。

```js
const realDate = Temporal.PlainDate.from({
  year: 2020,
  month: 9,
  day: 15,
});
// Adding/subtracting durations less than a day is always ignored
console.log(realDate.subtract({ seconds: 1 }).day); // 15
console.log(realDate.add({ seconds: 1 }).day); // 15
```

> 代码注释译文　增加/抵消少于一天的长度总是被忽略

其余信息通过同样的接口暴露：

<table>
<thead>
<tr>
<td> </td> <th> <code> 分区时间 </code> </th> <th> <code> 平时时间 </code> </th> <th> <code> 平方位线 </code> </th> <th> <code> 平时 </code> </th>
</tr>
</thead>
<tbody>
<tr>
<th> 日历 </th> <td> `Temporal/ZonedDateTime/calendarId` </td> <td> `Temporal/PlainDateTime/calendarId` </td> <td> `Temporal/PlainDate/calendarId` </td> <td> N/A </td>
</tr>
<tr>
<th> 与年份有关 </th> <td> `Temporal/ZonedDateTime/era` <br> `Temporal/ZonedDateTime/eraYear` <br> `Temporal/ZonedDateTime/year` <br> `Temporal/ZonedDateTime/inLeapYear` <br> `Temporal/ZonedDateTime/monthsInYear` <br> `Temporal/ZonedDateTime/daysInYear` </td> <td> `Temporal/PlainDateTime/era` <br> `Temporal/PlainDateTime/eraYear` <br> `Temporal/PlainDateTime/year` <br> `Temporal/PlainDateTime/inLeapYear` <br> `Temporal/PlainDateTime/monthsInYear` <br> `Temporal/PlainDateTime/daysInYear` </td> <td> `Temporal/PlainDate/era` <br> `Temporal/PlainDate/eraYear` <br> `Temporal/PlainDate/year` <br> `Temporal/PlainDate/inLeapYear` <br> `Temporal/PlainDate/monthsInYear` <br> `Temporal/PlainDate/daysInYear` </td> <td> N/A </td>
</tr>
<tr>
<th> 与月有关 </th> <td> `Temporal/ZonedDateTime/month` <br> `Temporal/ZonedDateTime/monthCode` <br> `Temporal/ZonedDateTime/daysInMonth` </td> <td> `Temporal/PlainDateTime/month` <br> `Temporal/PlainDateTime/monthCode` <br> `Temporal/PlainDateTime/daysInMonth` </td> <td> `Temporal/PlainDate/month` <br> `Temporal/PlainDate/monthCode` <br> `Temporal/PlainDate/daysInMonth` </td> <td> N/A </td>
</tr>
<tr>
<th> 与周有关 </th> <td> `Temporal/ZonedDateTime/weekOfYear` <br> `Temporal/ZonedDateTime/yearOfWeek` <br> `Temporal/ZonedDateTime/daysInWeek` </td> <td> `Temporal/PlainDateTime/weekOfYear` <br> `Temporal/PlainDateTime/yearOfWeek` <br> `Temporal/PlainDateTime/daysInWeek` </td> <td> `Temporal/PlainDate/weekOfYear` <br> `Temporal/PlainDate/yearOfWeek` <br> `Temporal/PlainDate/daysInWeek` </td> <td> N/A </td>
</tr>
<tr>
<th> 与日有关 </th> <td> `Temporal/ZonedDateTime/day` <br> `Temporal/ZonedDateTime/dayOfWeek` <br> `Temporal/ZonedDateTime/dayOfYear` </td> <td> `Temporal/PlainDateTime/day` <br> `Temporal/PlainDateTime/dayOfWeek` <br> `Temporal/PlainDateTime/dayOfYear` </td> <td> `Temporal/PlainDate/day` <br> `Temporal/PlainDate/dayOfWeek` <br> `Temporal/PlainDate/dayOfYear` </td> <td> N/A </td>
</tr>
<tr>
<th> 时间组件 </th> <td> `Temporal/ZonedDateTime/hour` <br> `Temporal/ZonedDateTime/minute` <br> `Temporal/ZonedDateTime/second` <br> `Temporal/ZonedDateTime/millisecond` <br> `Temporal/ZonedDateTime/microsecond` <br> `Temporal/ZonedDateTime/nanosecond` </td> <td> `Temporal/PlainDateTime/hour` <br> `Temporal/PlainDateTime/minute` <br> `Temporal/PlainDateTime/second` <br> `Temporal/PlainDateTime/millisecond` <br> `Temporal/PlainDateTime/microsecond` <br> `Temporal/PlainDateTime/nanosecond` </td> <td> N/A </td> <td> `Temporal/PlainTime/hour` <br> `Temporal/PlainTime/minute` <br> `Temporal/PlainTime/second` <br> `Temporal/PlainTime/millisecond` <br> `Temporal/PlainTime/microsecond` <br> `Temporal/PlainTime/nanosecond` </td>
</tr>
</tbody>
</table>

你可能想要在你有额外需要的信息时将平时时间转换回本地时间。例如，新年庆祝活动提醒需要知道该向哪个瞬间开火。你可以通过拨打 `Temporal/PlainDateTime/toZonedDateTime` 并提供缺失的信息(`timeZoneId`，如果是 `PlainDate`，则可以使用一个 `PlainTime`)，将 `PlainDateTime` 和 `PlainDate` 对象转换回 `ZonedDateTime`。

```js
const newYear = Temporal.PlainDate.from({
  year: 2026,
  month: 12,
  day: 31,
});
const reminder = newYear.toZonedDateTime({
  plainTime: { hour: 23, minute: 59 },
  timeZone: Temporal.Now.timeZoneId(),
});
```

## 整年月数

更多信息，请访问 InfoFinland 上的日期。有时你甚至不在乎整个一年-月-日的三倍;你一年中可能只需要一个月，或者每年重复一次的日期。  `Temporal.PlainYearMonth` 和 `Temporal.PlainMonthDay` 对象提供了这种功能。

```js
// A special whole month
const prideMonth2026 = Temporal.PlainYearMonth.from({ year: 2026, month: 6 });
// A special calendar date for every year
const remembranceDay = Temporal.PlainMonthDay.from({ month: 11, day: 11 });
```

> 代码注释译文　一个月特别 ｜ 每年一个特殊的日历日期

年月和月日仍存储着内部的完整平日，这主要用于处理非 ISO 日历。 阅读两个类的参考文献，特别是 `Temporal.PlainYearMonth.from()` 和 `Temporal.PlainMonthDay.from()`，以了解参考日及其所作所为的详细情况。

也可以在年月/月日及日期之间转换回历和日历。

```js
const juneteenth2026 = prideMonth2026.toPlainDate({ day: 19 }); // 2026-06-19
const remembranceDay2026 = remembranceDay.toPlainDate({ year: 2026 }); // 2026-11-11
const mdnCreationMonth = mdnCreationDate.toPlainYearMonth(); // 2020-09
const bastilleDay = bastilleFall.toPlainDate().toPlainMonthDay(); // 07-14
```

## RFC 9557 格式

日期经常在不同系统之间传递，如存储在 [索引数据库](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) 等浏览器存储中，发送到你的后端等。  这需要一种通用的序列化格式。  所有 `Temporal` 对象都执行 [RFC 9557](https://datatracker.ietf.org/doc/html/rfc9557) 格式，基于 [ISO 8601 / RFC 3339](https://datatracker.ietf.org/doc/html/rfc3339)。  要将一个对象转换为 RFC 9557 字符串，请打电话到它的 `toString()` 方法。

```js
const bastilleFallStr = bastilleFall.toString();
console.log(bastilleFallStr); // 1789-07-14T17:09:21+00:09[Europe/Paris]
```

时间和日期是较大对象的最常见数据字段。  所有 `Temporal` 对象都包含一个 `toJSON()` 方法，因此在较大对象使用 `JSON.stringify()` 进行序列化时，它们会自动 JSON - 序列化为相同的格式。

```js
const mdnRepoHistory = JSON.stringify({ creation: mdnCreation });
console.log(mdnRepoHistory); // {"creation":"2020-09-15T11:43:01-04:00[America/New_York]"}
```

RFC 9557 字符串可以通过传回各自的对象 `from()` 方法来转换：

```js
const bastilleFall2 = Temporal.ZonedDateTime.from(bastilleFallStr); // Another ZDT object
```

> 代码注释译文　其它 ZDT 对象

当使用 `JSON.parse()` 时，你可以使用 `reviver` 来解析日期字段：

```js
const mdnRepoHistoryParsed = JSON.parse(mdnRepoHistory, (key, value) => {
  if (key === "creation") return Temporal.ZonedDateTime.from(value);
  return value;
});
// { creation: ZonedDateTime {...} }
```

每个类支持 RFC 9557 格式的不同子集(例如，平时日期不会输出偏移或时区 ID);每个类参考页有一个"RFC 9557 格式"部分，详细列出它使用的格式。

## 衍生新时代

目前我们用日期来创建即时或平时的日期(精确度不同)，存储在变量中，并展示给用户。`Temporal` API 也可以使用算术来得出新的即时或平时的日期。我们已经显示 `compare()`，`add()` / `subtract()`，`since()` / `until()` 等;让我们在每个 `Temporal` 对象上正确引入算术方法。

<table>
<thead>
<tr>
<td> </td> <th> <code> 即时 </code> </th> <th> <code> 分区时间 </code> </th> <th> <code> 平时时间 </code> </th> <th> <code> 平方位线 </code> </th> <th> <code> 平时 </code> </th> <th> <code> 平成一年(月) </code> </th> <th> <code> 平日( 星期一 ) </code> </th>
</tr>
</thead>
<tbody>
<tr>
<th> 算术 </th> <td> `Temporal/Instant/add` <br> `Temporal/Instant/subtract` <br> `Temporal/Instant/since` <br> `Temporal/Instant/until` </td> <td> `Temporal/ZonedDateTime/add` <br> `Temporal/ZonedDateTime/subtract` <br> `Temporal/ZonedDateTime/since` <br> `Temporal/ZonedDateTime/until` </td> <td> `Temporal/PlainDateTime/add` <br> `Temporal/PlainDateTime/subtract` <br> `Temporal/PlainDateTime/since` <br> `Temporal/PlainDateTime/until` </td> <td> `Temporal/PlainDate/add` <br> `Temporal/PlainDate/subtract` <br> `Temporal/PlainDate/since` <br> `Temporal/PlainDate/until` </td> <td> `Temporal/PlainTime/add` <br> `Temporal/PlainTime/subtract` <br> `Temporal/PlainTime/since` <br> `Temporal/PlainTime/until` </td> <td> `Temporal/PlainYearMonth/add` <br> `Temporal/PlainYearMonth/subtract` <br> `Temporal/PlainYearMonth/since` <br> `Temporal/PlainYearMonth/until` </td> <td> N/A </td>
</tr>
<tr>
<th>  四舍五入 </th> <td> `Temporal/Instant/round` </td> <td> `Temporal/ZonedDateTime/round` </td> <td> `Temporal/PlainDateTime/round` </td> <td> N/A </td> <td> `Temporal/PlainTime/round` </td> <td> N/A </td> <td> N/A </td>
</tr>
<tr>
<th> 比较 </th> <td> `Temporal/Instant/equals` <br> `Temporal/Instant/compare` </td> <td> `Temporal/ZonedDateTime/equals` <br> `Temporal/ZonedDateTime/compare` </td> <td> `Temporal/PlainDateTime/equals` <br> `Temporal/PlainDateTime/compare` </td> <td> `Temporal/PlainDate/equals` <br> `Temporal/PlainDate/compare` </td> <td> `Temporal/PlainTime/equals` <br> `Temporal/PlainTime/compare` </td> <td> `Temporal/PlainYearMonth/equals` <br> `Temporal/PlainYearMonth/compare` </td> <td> `Temporal/PlainMonthDay/equals` </td>
</tr>
</tbody>
</table>

增减涉及另一个对象 `Temporal.Duration`，表示二倍之间的差数。  它的接口相对直截了当：它存储 `Temporal/Duration/years`，`Temporal/Duration/months`，`Temporal/Duration/days` 等的编号，一直到 `Temporal/Duration/nanoseconds`. 既可正或为阴。 与其他时间或时间结合：

- <code> 持续时间 1。<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/add"> 加 </a>(期限 2)</code>，<code> 持续时间 1.  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Duration/subtract"> 减去 </a> (期限 2) </code>：计算新持续时间
- <code> 时间。  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add"> 加上 </a>(期限) </code>，<code> 时间。  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/subtract"> 减去 </a>( 期限) </code>：计算新时间( 我们显示 `ZonedDateTime` 例，但其他时间类类似 `PlainDateTime` 工作类似)
- <code> 时间 1.  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/since"> 自 </a>(时)</code>，<code> 时间 1.  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/until"> 直到 </a>(time2) </code>：计算新的持续时间(我们显示 `ZonedDateTime` 实例，但其他时间类类似 `PlainDateTime` 的工作类似)。

> [！NOTE ]
> 无法用 `PlainMonthDay` 对象进行算术，因为它们代表的是重复出现的日期，而不是一个独特的日期/时间。

例如，可以使用 `Temporal/ZonedDateTime/since` 和 `Temporal/ZonedDateTime/until` 计算两个区间的日期时间的差，这两个区间都给了你 `Temporal.Duration` 对象。 默认情况下，持续时间仅使用小时或小时较小的单位：

```js
const mdnCreation = Temporal.ZonedDateTime.from(
  "2020-09-15T11:43:01-04:00[America/New_York]",
);
const bastilleFall = Temporal.ZonedDateTime.from(
  "1789-07-14T17:00:00Z[Europe/Paris]",
);

const timeDiff = mdnCreation.since(bastilleFall);
console.log(
  `mdn/content was created ${timeDiff.toLocaleString("en-US")} after the fall of the Bastille!`,
);
// mdn/content was created 2,026,414 hr, 43 min, 1 sec after the fall of the Bastille!

const timeDiff2 = bastilleFall.until(mdnCreation);
console.log(Temporal.Duration.compare(timeDiff, timeDiff2)); // 0 (equal)
```

> 代码注释译文　mdn/content 是巴士底座倒塌后创建的 2，026，414 hr，43 分钟，1 秒！

要注意不同的 `Temporal` 类对它们可以处理的时间有不同的限制。例如，`Instant` 没有日历，因此它不能像月一样处理日历持续单位;它也没有时区，因此它不能处理日单位(因为在抵消过渡期间它们可能不会是 24 小时长)。`PlainYearMonth` 只准确到整个月;持续时间少于一个月的，四舍五入。

你可以使用静态 `compare()` 方法来比较两次，例如 `Temporal/ZonedDateTime/compare`。此方法返回一个与 `a.epochNanoseconds - b.epochNanoseconds` 相同的符号：

```js
if (Temporal.ZonedDateTime.compare(mdnCreation, bastilleFall) > 0) {
  console.log("mdn/content was created after the fall of the Bastille!");
} else {
  console.log(
    "What...? mdn/content is at least as old as the fall of the Bastille!",
  );
}
```

> [！NOTE ]
> `PlainMonthDay` 对象也不可订购。

或者，如果两个对象存储相同的基础数据(比测试它们代表同一个日期/时间更严格)，你也可以使用 `equals()` 方法来测试。  对于 `ZonedDateTime`，这需要它们的时区和日历相匹配;只比较它们的瞬间，使用 `Temporal.ZonedDateTime.compare(a, b) === 0`。

```js
if (mdnCreation.equals(bastilleFall)) {
  // This won't execute, because the ZDTs both represent different instants
  // and have different time zone IDs
  console.log(
    "mdn/content was created at the exact same instant as the fall of the Bastille!",
  );
}
```

> 代码注释译文　无法执行，因为 ZDT 两个代表不同的瞬间 ｜ 并具有不同的时区标识

最后，对于带有时间组件(`Instant`，`ZonedDateTime`，`PlainDateTime`，`PlainTime`)的对象，`round()` 方法允许你绕行时间单位：

```js
const mdnCreationHour = mdnCreation.round({ smallestUnit: "hours" });
console.log(
  `mdn/content was created at approximately ${mdnCreationHour.toLocaleString("en-US")}`,
);
// mdn/content was created at approximately 9/15/2020, 12:00:00 PM EDT
```

> 代码注释译文　mdn/内容创建于约 9/15/2020，中午 12：00 PM EDT

所有 `Temporal` 对象都是不可变，所以同一个对象总是有完全相同的基础数据。  如果你想要替换单个组件或更改日历或时区，每个类都会提供"与"方法来创建新的对象。

```js
const mdnCreationNoon = mdnCreation.with({ hour: 12, minute: 0, second: 0 });
const mdnCreationChi = mdnCreation.withCalendar("chinese");
const mdnCreationParis = mdnCreation.withTimeZone("Europe/Paris");
```

> [！NOTE ]
> 如果可以，则更喜欢使用 `add()`/`subtract()` 等算术方法，而不是手动设置组件。 此举避免了处理溢出，时区过渡等。

### 时空，现在对象

我们已经显示 `Temporal.Now.timeZoneId()`，它给你的时区 ID 在当前环境中。你也可以以多种形式获得当前时间：

 | 方法 | 类型 | 
| --------------------------------------------- | ------------------------------------ |
 | `Temporal.Now.instant()` | `Temporal.Instant` | 
 | `Temporal.Now.zonedDateTimeISO()` | `Temporal.ZonedDateTime` | 
 | `Temporal.Now.plainDateTimeISO()` | `Temporal.PlainDateTime` | 
 | `Temporal.Now.plainDateISO()` | `Temporal.PlainDate` | 
 | `Temporal.Now.plainTimeISO()` | `Temporal.PlainTime` | 

例如，无论系统处于哪个时区，你都可以在巴黎获得目前的时间：

```js
const parisNow = Temporal.Now.zonedDateTimeISO("Europe/Paris");
```

## 遗留对象

> [！NOTE ]
> `Date` 对象现在被认为是遗产，应当在新的代码中避免。  本节纯粹针对那些从事遗留守则工作的人。

要创建 `Date` 对象：

```js
const dateObjectName = new Date();
```

你可以通过类型中的参数：

- 无：创造今天的日期和时间。  例如，`today = new Date();`。
- 字符串代表一个日期，形式多样。 支持的确切形式因引擎不同而不同，但始终支持以下形式：`YYYY-MM-DDTHH:mm:ss.sssZ`。  例如，`xmas95 = new Date("1995-12-25")`。  如果省略时数、分数或秒数，则数值将设定为零。
- 一组整数，用于年份、月份和天。例如，`xmas95 = new Date(1995, 11, 25)`。
- 一组整数，表示年份，月份，日，小时，分，秒。  例如，`xmas95 = new Date(1995, 11, 25, 9, 30, 0);`。

`Date` 对象类似于 `Temporal.ZonedDateTime` 对象，存储一个毫秒的纪元抵消，与假设的 ISO 8601 日历相仿。  它代表 UTC 和当地时区相同的瞬间。  方法处理日期和时间属于这些大类：

- “ set” 方法，用于在 `Date` 对象中设定日期和时间值。
- "Get" 方法，用于从 `Date` 对象获取日期和时间值。
- "to" 方法，用于从 `Date` 对象返回字符串值。
- 剖析和 UTC 方法，用于剖析 `Date` 字符串。

例如，假设你定义了以下日期：

```js
const xmas95 = new Date("1995-12-25");
```

然后 `xmas95.getMonth()` 返回 11，`xmas95.getFullYear()` 返回 1995。

`getTime` 和 `setTime` 方法是比较日期的有用工具。  `getTime` 方法返回自纪元以来 `Date` 对象的毫秒数。

例如，以下代码显示本年度剩余天数：

```js
const today = new Date();
const endYear = new Date(today.getFullYear(), 11, 31, 23, 59, 59, 999);
const msPerDay = 24 * 60 * 60 * 1000; // Number of milliseconds per day
let daysLeft = (endYear.getTime() - today.getTime()) / msPerDay;
daysLeft = Math.round(daysLeft); // Returns days left in the year
```

> 代码注释译文　每日毫秒数 ｜ 年余返回日数

这个例子创建了一个名为 `today` 的 `Date` 对象，它包含了今天的日期。  然后它会创建一个 `Date` 对象，命名为 `endYear`，代表本年的末期。  然后，使用每天毫秒数计算 `today` 到 `endYear` 的天数，使用 `getTime` 并四舍五入到整日数。

`parse` 方法用于从日期字符串开始将值分配给现有的 `Date` 对象。例如，以下代码使用 `parse` 和 `setTime` 以指定日期值 `ipoDate` 对象：

```js
const ipoDate = new Date();
ipoDate.setTime(Date.parse("Aug 9, 1995"));
```

`Date` 有许多不可取的方面导致它被废弃。例如，`Date` 对象可变;构造函数和 `Date.parse()` 接受的字符串格式不能标准化;不接受其他固定时区等。`Temporal` 对象从地面上建起，代表处理日期的标准行业做法。使用 `Temporal`，如果你的环境不支持的话，安装一个多填充。

## 厨艺手册

你可以在 [临时烹饪本](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Representing_dates_times/Cookbook) 中找到代码片段处理常用案件。
