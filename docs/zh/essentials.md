# Total TypeScript Essentials 中文导读

本页按 Matt Pocock 在线教材的 16 章编写中文导读。点击中文章名可读对应的本地中文译稿，点击英文标题可读在线版。上游将书稿标为编写中，章节内容可能有版本差异。[书稿说明](../original/book/README.md) · [许可](../original/book/LICENSE.md)

出版社开放了第 4 章英文样章，[本地 PDF](../original/courses/essentials-chapter-4-sample.pdf) 可以离线阅读，同时提供[逐页中文译稿](courses/sample/chapter-4.md)。配套代码和 Pro Essentials 练习在[离线资源清单](../original/README.md#total-typescript-练习包)。[在线教材目录](https://www.totaltypescript.com/books/total-typescript-essentials) · [作者 Learning Path](https://www.totaltypescript.com/typescript-learning-path)

| 章节 | 学习重点与建议的应用时机 |
| --- | --- |
| 1. [搭建环境](book/01-setup-typescript.md) · [Kickstart Your TypeScript Setup](https://www.totaltypescript.com/books/total-typescript-essentials/kickstart-your-typescript-setup) | 会找到项目使用的 Node、TypeScript、编辑器和包管理器，能运行仓库已有的检查命令。当前环境已配置，可随查。 |
| 2. [编辑器中的类型信息](book/02-ide-superpowers.md) · [IDE Superpowers](https://www.totaltypescript.com/books/total-typescript-essentials/ide-superpowers) | 用 hover 查看推断类型和函数签名，用跳转定义追踪值、类型及声明。读陌生模块时，先找到调用方和定义各自看到的类型。 |
| 3. [开发流程中的 TypeScript](book/03-typescript-in-the-development-pipeline.md) · [TypeScript In The Development Pipeline](https://www.totaltypescript.com/books/total-typescript-essentials/typescript-in-the-development-pipeline) | 分清静态检查、转换和运行。用本项目的 `pnpm typecheck`、`pnpm test` 验证各自回答的问题。 |
| 4. [基础类型与标注](book/04-essential-types-and-annotations.md) · [Essential Types and Annotations](https://www.totaltypescript.com/books/total-typescript-essentials/essential-types-and-annotations) | 练基本值、数组、对象、函数签名和推断。给日志处理函数写清调用契约，用 hover 检查局部变量是否已经得到预期类型。 |
| 5. [联合类型、字面量与收窄](book/05-unions-literals-and-narrowing.md) · [Unions, Literals, and Narrowing](https://www.totaltypescript.com/books/total-typescript-essentials/unions-literals-and-narrowing) | 用有限集合表达日志级别，观察分支条件怎样缩小可能的类型。先做章节练习中的小输入，再回到原始日志。 |
| 6. [对象类型](book/06-objects.md) · [Objects](https://www.totaltypescript.com/books/total-typescript-essentials/objects) | 读懂必填与可选属性、组合已有对象类型，并判断键集合是否已知。汇总统计时比较固定键的对象和任意键的映射。 |
| 7. [可变性](book/07-mutability.md) · [Mutability](https://www.totaltypescript.com/books/total-typescript-essentials/mutability) | 区分变量重新赋值、对象属性可写性和共享引用。比较 `readonly` 的静态约束与运行时对同一对象的修改。 |
| 8. [类](book/08-classes.md) · [Classes](https://www.totaltypescript.com/books/total-typescript-essentials/classes) | 熟悉 TypeScript 类对字段、构造器和可见性的表达方式。读到以类为 API 的库时，用 Java 经验作对照。 |
| 9. [TypeScript 专有语法](book/09-typescript-only-features.md) · [TypeScript-only Features](https://www.totaltypescript.com/books/total-typescript-essentials/typescript-only-features) | 阅读 `enum` 等语法时，查哪些构造需要生成 JavaScript。结合本仓库的 `erasableSyntaxOnly` 判断可直接运行的写法。 |
| 10. [推导类型](book/10-deriving-types.md) · [Deriving Types](https://www.totaltypescript.com/books/total-typescript-essentials/deriving-types) | 当合法值由常量表定义时，学习 `typeof`、`keyof` 与 indexed access types，减少手写两份定义带来的偏差。 |
| 11. [标注与断言](book/11-annotations-and-assertions.md) · [Annotations and Assertions](https://www.totaltypescript.com/books/total-typescript-essentials/annotations-and-assertions) | 比较类型标注、`as` 与 `satisfies` 对检查和推断的影响。用编译器结果和真实输入分别验证判断。 |
| 12. [容易误判的行为](book/12-the-weird-parts.md) · [The Weird Parts](https://www.totaltypescript.com/books/total-typescript-essentials/the-weird-parts) | 遇到看似相同的值为何得到不同的诊断时，缩小成一个可运行或可检查的反例，再查具体规则。 |
| 13. [模块、脚本与声明文件](book/13-modules-scripts-declaration-files.md) · [Modules, Scripts, and Declaration Files](https://www.totaltypescript.com/books/total-typescript-essentials/modules-scripts-and-declaration-files) | 拆分 CLI 与纯函数，区分运行时值、仅供类型检查的导出和描述第三方接口的 `.d.ts`。 |
| 14. [配置 TypeScript](book/14-configuring-typescript.md) · [Configuring TypeScript](https://www.totaltypescript.com/books/total-typescript-essentials/configuring-typescript) | 结合本仓库的 `strict`、`noUncheckedIndexedAccess`、`exactOptionalPropertyTypes`、`NodeNext` 解释同一段代码在何处报错。 |
| 15. [类型设计](book/15-designing-your-types.md) · [Designing Your Types](https://www.totaltypescript.com/books/total-typescript-essentials/designing-your-types-in-typescript) | 把不同结果及其携带的信息写进调用契约，用测试确认调用方处理了每个分支。 |
| 16. [工具函数](book/16-the-utils-folder.md) · [Utility Folder Development](https://www.totaltypescript.com/books/total-typescript-essentials/utility-folder-development-in-typescript) | 用泛型表达不同调用之间共同的输入输出关系。先找项目里两处确实相同的行为，再决定要不要抽取。 |
