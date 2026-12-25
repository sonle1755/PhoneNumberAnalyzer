import type { NumberSegmentDetail } from "@/client";

export function getRangeLabel(range: NumberSegmentDetail) {
  if (range.length === 1) return `Chữ số tại vị trí thứ ${range.startAt}`;
  return `Các chữ số từ ${range.startAt} đến ${range.startAt + range.length - 1}`;
}
