import { createClientOnlyFn } from "@tanstack/solid-start";
import { onCleanup, onMount } from "solid-js";
import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

function FigmaClient({ beginNodeId, protoId, id }: InputProps) {
  const handler = (event: MessageEvent<unknown>) => {
    if (event.origin !== "https://www.figma.com") {
      return;
    }
    serverLogAction({
      data: {
        currentPage,
        id: id,
        value: event.data,
      },
    });
    console.log(event);
  };
  onMount(() => window.addEventListener("message", handler));
  onCleanup(() => window.removeEventListener("message", handler));

  return (
    <iframe
      title="Прототип в figma"
      class="w-full h-full"
      src={`https://embed.figma.com/proto/${protoId}?node-id=${beginNodeId}&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=${beginNodeId}&embed-host=localhost&client-id=${import.meta.env.PUBLIC_FIGMA_CLIENT_ID}`}
    ></iframe>
  );
}

export default createClientOnlyFn(FigmaClient);
