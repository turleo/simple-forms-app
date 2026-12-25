import type { Question } from "@/types/config";

type ImageProps = Extract<Question, { type: "image" }>;

export default function Image({ text, url }: ImageProps) {
  return <img src={url} alt={text} class="max-w-full rounded" />;
}
