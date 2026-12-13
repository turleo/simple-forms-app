import { createFileRoute, Link, notFound } from "@tanstack/solid-router";
import { createEffect, createMemo, For, Show } from "solid-js";
import Input from "@/components/inputs";
import type { QuestionPage } from "@/types/config";
import { currentPage, setCurrentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import { serverGetFormJson } from "@/utils/getFormJson";

export const Route = createFileRoute("/$formId/$userId/$pageId")({
  component: FormPage,
  loader: async (params) => {
    const requested = await serverGetFormJson({ data: params.params.formId });
    const form = requested?.data;
    if (!form) {
      throw notFound();
    }
    const totalPages = form.length;
    let pageId = parseInt(params.params.pageId, 10);
    if (Number.isNaN(pageId) || pageId < 0) {
      pageId = 0;
    }
    if (pageId >= totalPages) {
      pageId = totalPages - 1;
    }

    return { page: form[pageId], pageId, totalPages };
  },
});

function FormPage() {
  const form: () => { page: QuestionPage; pageId: number; totalPages: number } =
    Route.useLoaderData();
  const params = Route.useParams();

  const lastPage = createMemo(() => {
    return form().totalPages - 1 === form().pageId;
  });
  const formClassName = createMemo(() => {
    if (form().page.find((q) => q.type === "figma") !== undefined) {
      return "w-full h-full m-2 flex flex-col";
    }
    return "m-auto form-filled flex flex-col gap-2";
  });
  createEffect(() =>
    setCurrentPage({
      formId: params().formId,
      userId: params().userId,
      pageId: params().pageId,
    }),
  );

  createEffect(
    () => params().pageId,
    () => {
      console.log(currentPage);
      serverLogAction({
        data: {
          currentPage,
          id: -1,
          value: "LOADED",
        },
      });
    },
  );
  return (
    <main class="w-full flex h-dvh">
      <div class={formClassName()}>
        <For each={form().page}>
          {(question, index) => Input(question, `${index()}`)}
        </For>
        <Show when={!lastPage()}>
          <Link
            to="/$formId/$userId/$pageId"
            params={{
              ...params(),
              pageId: String(form().pageId + 1),
            }}
            class="btn m-auto"
          >
            Далее
          </Link>
        </Show>
      </div>
    </main>
  );
}
