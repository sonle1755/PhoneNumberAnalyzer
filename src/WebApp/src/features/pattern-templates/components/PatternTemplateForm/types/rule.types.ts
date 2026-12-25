import type { PatternRuleDetail } from "@/client";

export interface RuleState {
  initial: Map<string, PatternRuleDetail>;
  current: Map<string, PatternRuleDetail>;
}

export type RuleAction =
  | { type: "ADD" | "UPDATE"; payload: PatternRuleDetail }
  | { type: "REMOVE" | "RESET" | "MARK_SAVED"; payload: { ruleId: string } };
