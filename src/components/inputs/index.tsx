import { ClientOnly } from "@tanstack/solid-router";
import { Match, Switch } from "solid-js";
import type { Question } from "@/types/config";
import Checkbox from "./checkbox";
import Figma from "./figma";
import Image from "./image";
import Radio from "./radio";
import Rating from "./rating";
import Select from "./select";
import Text from "./text";
import ThankYou from "./thankyou";

export default function Input(props: Question, id: string) {
  const modifiedProps = Object.create(props);
  modifiedProps.id = id;
  let className = "w-full";
  if (props.type === "figma") {
    className = "h-[90vh]";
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
        <Match when={props.type === "checkbox"}>
          {Checkbox(modifiedProps)}
        </Match>
        <Match when={props.type === "select"}>{Select(modifiedProps)}</Match>
        <Match when={props.type === "radio"}>{Radio(modifiedProps)}</Match>
        <Match when={props.type === "image"}>{Image(modifiedProps)}</Match>
        <Match when={props.type === "rating"}>{Rating(modifiedProps)}</Match>
        <Match when={props.type === "thankyou"}>
          {ThankYou(modifiedProps)}
        </Match>
      </Switch>
    </div>
  );
}
