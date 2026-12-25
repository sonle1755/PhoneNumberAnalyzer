import { PatternGroupMatchMode, type PatternGroupDetail } from "@/client";

interface CreateEmptyGroupOpts {
  name?: string;
  parentId?: string | null;
}
export function createEmptyGroup({
  name = "",
  parentId = null,
}: CreateEmptyGroupOpts = {}): PatternGroupDetail {
  return {
    id: crypto.randomUUID(),
    name: name,
    matchMode: PatternGroupMatchMode.ALL,
    parentId: parentId,
  };
}
