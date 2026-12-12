export type Classification = "info" | "warn" | "error" | "invalid";
type Classifier = (line: string) => Classification;

// 第 1 关。把等号右边的 undefined 换成你的函数，测试会自动启用。
export const classify: Classifier | undefined = undefined;
