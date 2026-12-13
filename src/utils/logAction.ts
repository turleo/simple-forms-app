import { appendFile } from "node:fs/promises";
import { createServerFn } from "@tanstack/solid-start";
import { getRequestHeaders, getRequestIP } from "@tanstack/solid-start/server";
import type { CurrentPageState } from "@/stores/currentPage";

const serverLogAction = createServerFn({ method: "POST" })
  .validator((data: TelemetryEvent) => data)
  .handler(async ({ data }) => {
    if (!process.env.LOG_FILE) {
      console.error("no file name");
      return;
    }

    const ip = getRequestIP();
    const headers = getRequestHeaders();

    const fullData = {
      data,
      ip,
      headers,
      time: new Date().toISOString(),
    };
    await appendFile(process.env.LOG_FILE, `${JSON.stringify(fullData)}\n`);
  });
export default serverLogAction;

export type TelemetryEvent = {
  currentPage: CurrentPageState;
  id: number;
  value: unknown;
};
