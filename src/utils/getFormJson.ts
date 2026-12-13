import { createServerFn } from "@tanstack/solid-start";
import { join } from "node:path";
import type { QuestionPage } from "@/types/config";

export const serverGetFormJson = createServerFn({ method: "POST" })
  .validator((data: string) => data)
  .handler(async ({ data: name }) => {
    if (!process.env.FORMS_LOCATION) {
      console.error("no forms location");
      return;
    }
    const safeName = encodeURIComponent(name);
    const path = join(process.env.FORMS_LOCATION, `${safeName}.json`);
    try {
      const contents = Bun.file(path);
      return { data: JSON.parse(await contents.text()) as QuestionPage };
    } catch {
      return { data: undefined };
    }
  });
