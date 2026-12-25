import type { RuleAction, RuleState } from "../types";

export function rulesReducer(state: RuleState, action: RuleAction): RuleState {
  const { initial, current } = state;
  const { type, payload } = action;
  switch (type) {
    case "ADD":
      initial.set(payload.id, payload);
    //falls through
    case "UPDATE":
      current.set(payload.id, payload);
      break;
    case "REMOVE":
      initial.delete(payload.ruleId);
      current.delete(payload.ruleId);
      break;
    case "RESET": {
      const initialValue = initial.get(payload.ruleId);
      if (initialValue) current.set(payload.ruleId, initialValue);
      else current.delete(payload.ruleId);
      break;
    }
    case "MARK_SAVED": {
      const newRule = current.get(payload.ruleId);
      if (!newRule) throw new Error("rule doesn't exist!");
      initial.set(payload.ruleId, newRule);
      break;
    }
    default:
      console.error("Rule Action not supported");
      return state;
  }

  return { ...state, current: new Map(current) };
}
