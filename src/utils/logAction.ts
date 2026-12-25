import { appendFile } from "node:fs/promises";
import { createServerFn } from "@tanstack/solid-start";
import type { CurrentPageState } from "@/stores/currentPage";

const serverLogAction = createServerFn({ method: "POST" })
  .validator((data: TelemetryEvent) => data)
  .handler(async ({ data }) => {
    const fullData = {
      data,
      time: new Date().toISOString(),
    };
    await appendFile(process.env.LOG_FILE, `${JSON.stringify(fullData)}\n`);
  });
export default serverLogAction;

export type TelemetryEvent = {
  currentPage: CurrentPageState;
  id: string;
  value: unknown;
};
