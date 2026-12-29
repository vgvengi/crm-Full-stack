import type { IconType } from "react-icons/lib";
import { RiGeminiFill } from "react-icons/ri";

type ActionItem = {
  key: string;
  label: string;
  icon?: IconType;       // ✦ before the label
  external?: boolean;     // ↗ after the label
  danger?: boolean;       // red text (Delete)
  disabled?: boolean;     // not built yet → greyed out
};

export const actionLists: ActionItem[][] = [
  [
    { key: "unfollow", label: "Unfollow", disabled: true },
  ],
  [
    { key: "view-properties", label: "View all properties", disabled: true },
    { key: "property-history", label: "View property history", disabled: true },
  ],
  [
    { key: "association-history", label: "View association history", disabled: true },
    { key: "review-associations", label: "Review associations", disabled: true },
  ],
  [
    { key: "summarize", label: "Summarize", icon: RiGeminiFill, disabled: false },
  ],
  [
    { key: "search-google", label: "Search in Google", external: true },
    { key: "opt-out-email", label: "Opt out of email", disabled: true },
  ],
  [
    { key: "restore-activity", label: "Restore activity", external: true, disabled: true },
    { key: "merge", label: "Merge", disabled: true },
    { key: "clone", label: "Clone", disabled: true },
    { key: "delete", label: "Delete", danger: true, disabled: true },
  ],
];