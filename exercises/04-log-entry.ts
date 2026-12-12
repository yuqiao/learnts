export type LogEntry = {
  level: "info" | "warn" | "error";
  message: string;
  durationMs?: number;
};
