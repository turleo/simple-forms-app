import { currentPage } from "@/stores/currentPage";
import serverLogAction from "@/utils/logAction";
import type { InputProps } from "./types";

export default function Rating({ id }: InputProps) {
  const setValue = (val: number) => {
    serverLogAction({
      data: {
        currentPage,
        id: id,
        value: val,
      },
    });
  };
  return (
    <div class="rating" id={id}>
      <input
        type="radio"
        name={`rating-${id}`}
        class="mask mask-star"
        aria-label="1 star"
        on:change={() => setValue(1)}
      />
      <input
        type="radio"
        name={`rating-${id}`}
        class="mask mask-star"
        aria-label="2 star"
        on:change={() => setValue(2)}
      />
      <input
        type="radio"
        name={`rating-${id}`}
        class="mask mask-star"
        aria-label="3 star"
        on:change={() => setValue(3)}
      />
      <input
        type="radio"
        name={`rating-${id}`}
        class="mask mask-star"
        aria-label="4 star"
        on:change={() => setValue(4)}
      />
      <input
        type="radio"
        name={`rating-${id}`}
        class="mask mask-star"
        aria-label="5 star"
        on:change={() => setValue(5)}
      />
    </div>
  );
}
