import {
  FengShuiFiveElement,
  type FengShuiElementStatsResponse,
} from "@/client";

import metalIcon from "@/assets/metal-element.svg";
import woodIcon from "@/assets/wood-element.svg";
import waterIcon from "@/assets/water-element.svg";
import fireIcon from "@/assets/fire-element.svg";
import earthIcon from "@/assets/earth-element.svg";

export const FEUNG_SHUI_ELEMENT_STYLES = {
  [FengShuiFiveElement.METAL]: {
    key: "metalCount",
    label: "Kim",
    color: "#8A93A0",
    bg: "#ECEDEF",
    fg: "#3F4650",
    iconPath: metalIcon,
  },
  [FengShuiFiveElement.WOOD]: {
    key: "woodCount",
    label: "Mộc",
    color: "#3E9B4F",
    bg: "#E3F1E4",
    fg: "#1F5A2B",
    iconPath: woodIcon,
  },
  [FengShuiFiveElement.WATER]: {
    key: "waterCount",
    label: "Thủy",
    color: "#2F7BC8",
    bg: "#E0ECF8",
    fg: "#1B4F8A",
    iconPath: waterIcon,
  },
  [FengShuiFiveElement.FIRE]: {
    key: "fireCount",
    label: "Hỏa",
    color: "#E0562F",
    bg: "#FBE5DE",
    fg: "#9A2A12",
    iconPath: fireIcon,
  },
  [FengShuiFiveElement.EARTH]: {
    key: "earthCount",
    label: "Thổ",
    color: "#B88A1E",
    bg: "#F3EAD2",
    fg: "#6B4E0F",
    iconPath: earthIcon,
  },
} satisfies Record<
  FengShuiFiveElement,
  {
    key: keyof FengShuiElementStatsResponse;
    label: string;
    color: string;
    bg: string;
    fg: string;
    iconPath: string;
  }
>;

export const SAMPLE_INPUT =
  "0938 666 888\n0977 123 123\n0912 345 678\n0905 123 321\n0789 868 686\n0834 556 679\n0919 553 938\n0907 112 233\n0988 231 478\n09123";
