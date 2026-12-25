export type FormViewType = "GENERAL" | "GROUP" | "RULE";
export type FormType = "CREATE" | "EDIT";
export type ActionType = "ADD" | "UPDATE" | "MOVE" | "REMOVE" | "RESET";
export type EditorTarget =
  | { view: "general" }
  | { view: "rule"; contentId: string }
  | { view: "group"; contentId: string };
