import { For } from "solid-js";
import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

export default function Radio({ id, options, defaultOption }: InputProps) {
  return (
    <div class="flex flex-col gap-2">
      <For each={options}>
        {(option, index) => (
          <label class="label cursor-pointer justify-start gap-3">
            <input
              id={index() === 0 ? id : `${id}-${index()}`}
              type="radio"
              name={id}
              value={option}
              class="radio"
              checked={option === defaultOption}
              on:change={() => {
                serverLogAction({
                  data: {
                    currentPage,
                    id,
                    value: index(),
                  },
                });
              }}
            />
            <span>{option}</span>
          </label>
        )}
      </For>
    </div>
  );
}
