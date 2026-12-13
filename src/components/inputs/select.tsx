import { For } from "solid-js";
import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

export default function Select({ id, options, defaultOption }: InputProps) {
  return (
    <select
      class="select"
      id={id}
      on:change={(e) => {
        serverLogAction({
          data: {
            currentPage,
            id: id,
            value: e.target.value,
          },
        });
      }}
    >
      <option disabled selected>
        Выберите
      </option>
      <For each={options}>
        {(option) => (
          <option selected={option === defaultOption}>{option}</option>
        )}
      </For>
    </select>
  );
}
