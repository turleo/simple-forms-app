import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

export default function Text({ id }: InputProps) {
  const logChange = (
    e: Event & {
      target: HTMLTextAreaElement;
    },
  ) => {
    serverLogAction({
      data: {
        currentPage,
        id: id,
        value: e.target.value,
      },
    });
  };

  return (
    <textarea
      class="textarea h-24"
      placeholder="Напишите что-нибудь"
      id={id}
      on:change={logChange}
    ></textarea>
  );
}
