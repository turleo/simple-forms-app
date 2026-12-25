import { createFileRoute, Link, notFound } from "@tanstack/solid-router";
import { createEffect, For, Show } from "solid-js";
import Input from "@/components/inputs";
import { currentPage, setCurrentPage } from "@/stores/currentPage";
import type { QuestionPage } from "@/types/config";
import { serverGetFormJson } from "@/utils/getFormJson";
import serverLogAction from "@/utils/logAction";

export const Route = createFileRoute("/$formId/$userId/$pageId")({
  component: FormPage,
  loader: async (params) => {
    const requested = await serverGetFormJson({ data: params.params.formId });
    const form = requested?.data as QuestionPage[] | undefined;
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

    return { pages: form, pageId, totalPages };
  },
});

function FormPage() {
  const form: () => {
    pages: QuestionPage[];
    pageId: number;
    totalPages: number;
  } = Route.useLoaderData();
  const params = Route.useParams();

  const formClassName = (page: QuestionPage) => {
    if (page.find((q) => q.type === "figma") !== undefined) {
      return "w-full h-full m-2 flex flex-col";
    }
    return "m-auto w-2xl flex flex-col gap-2";
  };
  createEffect(() => {
    const browserId = localStorage.getItem("uid") || crypto.randomUUID();
    setCurrentPage({
      formId: params().formId,
      userId: params().userId,
      userFingerprint: browserId,
    });
    localStorage.setItem("uid", browserId);
  });

  createEffect(
    () => params().pageId,
    () => {
      console.log(currentPage);
      serverLogAction({
        data: {
          currentPage,
          id: `${params().pageId}-page`,
          value: "LOADED",
        },
      });
    },
  );
  return (
    <main class="w-full flex h-dvh">
      <For each={form().pages}>
        {(page, pageIndex) => (
          <div
            class={formClassName(page)}
            style={{ display: pageIndex() === form().pageId ? "flex" : "none" }}
          >
            <For each={page}>
              {(question, questionIndex) =>
                Input(question, `${pageIndex()}-${questionIndex()}`)
              }
            </For>
            <Show when={pageIndex() < form().totalPages - 1}>
              <Link
                to="/$formId/$userId/$pageId"
                params={{
                  ...params(),
                  pageId: String(pageIndex() + 1),
                }}
                class="btn m-auto"
              >
                Далее
              </Link>
            </Show>
          </div>
        )}
      </For>
    </main>
  );
}
