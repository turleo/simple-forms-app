export type QuestionType = "figma" | "checkbox" | "select" | "text";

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

interface TextQuestion extends GenericQuestion {
  type: "text";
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
  | TextQuestion
  | RatingQuestion
  | ThankYouQuestion;

export type QuestionPage = Question[];
