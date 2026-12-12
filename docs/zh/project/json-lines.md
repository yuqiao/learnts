# JSON Lines 文件格式

[英文原文](../../original/project/json-lines.md) · [JSON Lines](https://jsonlines.org/) · [中文目录](../README.md)

JSON Lines 文本格式也叫换行符分隔的 JSON。它适合存储可以逐条处理的结构化数据，能配合 Unix 风格的文本处理工具和 shell 管道使用。除了保存日志，还可以用它在协作进程之间灵活地传递消息。

这种格式有三个要求。

## 1. 使用 UTF-8 编码

JSON 允许只用 ASCII 转义序列表示 Unicode 字符串，但在文本编辑器中不容易阅读。需要使用纯 ASCII 文件时，作者可以选择转义字符。

如果把其他编码的数据当成 UTF-8 解码，通常无法得到有效的 UTF-8 文本，因此 JSON Lines 文件[误读字符而出现乱码](https://en.wikipedia.org/wiki/Mojibake)的概率较低。

和 JSON 标准一样，文件中[不得包含字节顺序标记（U+FEFF）](https://datatracker.ietf.org/doc/html/rfc8259#section-8.1)。

## 2. 每一行都是一个合法的 JSON 值

最常见的值是对象或数组。任何合法的 JSON 值都可以单独占一行，例如 `null` 合法，空行则不合法。

JSON 值的定义见 [json.org](https://json.org/)。

## 3. 用 `'\n'` 结束一行

解析 JSON 值时会自动忽略两侧的空白字符，因此也支持 `'\r\n'`。

强烈建议在文件最后一个 JSON 值之后也加上换行符，这一点是可选的。每个 JSON 值后都加上换行符，能让文件的生成与拼接更方便。如果文件最后一个 JSON 值后面有换行符，该换行符必须是文件的最后一个字节。

## 惯例

JSON Lines 文件可以使用 `.jsonl` 扩展名。

为了节省空间，建议使用 `gzip` 或 `bzip2` 等流式压缩工具，对应的文件扩展名是 `.jsonl.gz` 或 `.jsonl.bz2`。

MIME 类型可以用 `application/jsonl`，但尚未标准化。欢迎参与编写 RFC，详见[相关讨论](https://github.com/wardi/jsonlines/issues/19)。

文本编辑器把文本文件的首行称作第 1 行。同样，JSON Lines 文件中的首个值也应称作第 1 个值。
