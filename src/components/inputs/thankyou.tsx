import { For } from "solid-js";
import type { InputProps } from "./types";

export default function ThankYou({ description: descriptionLines }: InputProps) {
  return <div class="flex gap-2 flex-col"><For each={descriptionLines}>{(line) => <p>{line}</p>}</For></div>;
}
