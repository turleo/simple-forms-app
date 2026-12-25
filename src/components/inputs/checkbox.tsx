import { For } from "solid-js";
import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

export default function Checkbox({ id, options, defaultOptions }: InputProps) {
  const selectedOptions = new Set(defaultOptions ?? []);

  return (
    <div class="flex flex-col gap-2">
      <For each={options}>
        {(option, index) => (
          <label class="label cursor-pointer justify-start gap-3">
            <input
              id={index() === 0 ? id : `${id}-${index()}`}
              type="checkbox"
              name={id}
              value={option}
              class="checkbox before:duration-100"
              checked={selectedOptions.has(index())}
              on:change={(event) => {
                if (event.currentTarget.checked) {
                  selectedOptions.add(index());
                } else {
                  selectedOptions.delete(index());
                }

                serverLogAction({
                  data: {
                    currentPage,
                    id,
                    value: [...selectedOptions],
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
