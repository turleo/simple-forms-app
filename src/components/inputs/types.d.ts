import type { Question } from "@/types/config";

export type InputProps = Question | { id: string };
export type Input = (props: InputProps) => JSX.Element;
