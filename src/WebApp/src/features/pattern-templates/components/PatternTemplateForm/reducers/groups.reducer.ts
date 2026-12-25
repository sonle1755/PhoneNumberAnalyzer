import type { GroupAction, GroupState } from "../types";

export function groupsReducer(
  state: GroupState,
  action: GroupAction,
): GroupState {
  const { initial, current } = state;
  const { type, payload } = action;
  switch (type) {
    case "ADD":
      initial.set(payload.id, payload);
    // falls throught
    case "UPDATE": {
      current.set(payload.id, payload);
      break;
    }
    case "REMOVE": {
      initial.delete(payload.groupId);
      current.delete(payload.groupId);
      break;
    }
    case "RESET": {
      const initialValue = initial.get(payload.groupId);
      if (initialValue) current.set(payload.groupId, initialValue);
      else current.delete(payload.groupId);
      break;
    }
    case "MARK_SAVED": {
      const newGroup = current.get(payload.groupId);
      if (!newGroup) throw new Error("group doesn't exist!");
      initial.set(payload.groupId, newGroup);
      break;
    }
    default:
      console.error("Group Action not supported");
      return state;
  }
  return { ...state, current: new Map(current) };
}
