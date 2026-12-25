import { PatternGroupMatchMode } from "@/client";

export const GENERAL_INFO_TREE_VIEW_ITEM = {
  id: "general",
  type: "GENERAL",
  label: "Thông tin chung",
};

export const MATCHING_OPERATOR_LABEL = {
  [PatternGroupMatchMode.ALL]: "và",
  [PatternGroupMatchMode.ANY]: "hoặc",
} satisfies Record<PatternGroupMatchMode, string>;
