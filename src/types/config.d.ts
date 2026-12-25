export type QuestionType =
  | "figma"
  | "checkbox"
  | "select"
  | "radio"
  | "text"
  | "rating"
  | "thankyou"
  | "image";

interface GenericQuestion {
  type: QuestionType;
  text: string;
}

interface FigmaQuestion extends GenericQuestion {
  type: "figma";
  beginNodeId: string;
  protoId: string;
}

interface SelectQuestion<T extends string[]> extends GenericQuestion {
  type: "select";
  options: T;
  defaultOption?: T[number];
}

interface RadioQuestion<T extends string[]> extends GenericQuestion {
  type: "radio";
  options: T;
  defaultOption?: T[number];
}

interface CheckboxQuestion<T extends string[]> extends GenericQuestion {
  type: "checkbox";
  options: T;
  defaultOptions?: T[number][];
}

interface TextQuestion extends GenericQuestion {
  type: "text";
}

interface ImageQuestion extends GenericQuestion {
  type: "image";
  url: string;
}

interface RatingQuestion extends GenericQuestion {
  type: "rating";
}

interface ThankYouQuestion extends GenericQuestion {
  type: "thankyou";
  description: string[];
}

export type Question =
  | FigmaQuestion
  | SelectQuestion
  | RadioQuestion
  | CheckboxQuestion
  | TextQuestion
  | ImageQuestion
  | RatingQuestion
  | ThankYouQuestion;

export type QuestionPage = Question[];
