import { ClientOnly } from "@tanstack/solid-router";
import { Match, Switch } from "solid-js";
import type { Question } from "@/types/config";
import Figma from "./figma";
import Rating from "./rating";
import Select from "./select";
import Text from "./text";
import ThankYou from "./thankyou";

export default function Input(props: Question, id: string) {
  const modifiedProps = Object.create(props);
  modifiedProps.id = id;
  let className = "form-filled";
  if (props.type === "figma") {
    className = "h-[90vh]";
  } else if (props.type === "thankyou") {
    className = ""
  }

  return (
    <div class={className}>
      <label for={id} class="fieldset-legend">
        {props.text}
      </label>
      <Switch fallback={<p>{props.type}</p>}>
        <Match when={props.type === "text"}>{Text(modifiedProps)}</Match>
        <Match when={props.type === "figma"}>
          <ClientOnly>{Figma(modifiedProps)}</ClientOnly>
        </Match>
        <Match when={props.type === "select"}>{Select(modifiedProps)}</Match>
        <Match when={props.type === "rating"}>{Rating(modifiedProps)}</Match>
        <Match when={props.type === "thankyou"}>
          {ThankYou(modifiedProps)}
        </Match>
      </Switch>
    </div>
  );
}
