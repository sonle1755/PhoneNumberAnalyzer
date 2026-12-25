import type { PatternGroupDetail } from "@/client";

// GROUPS
export interface GroupState {
  initial: Map<string, PatternGroupDetail>;
  current: Map<string, PatternGroupDetail>;
}

export type GroupAction =
  | {
    type: "ADD" | "UPDATE";
    payload: PatternGroupDetail;
  }
  | { type: "REMOVE" | "RESET" | "MARK_SAVED"; payload: { groupId: string } };
