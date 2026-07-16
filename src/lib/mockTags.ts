import type { OrderTag } from "@/types/order";
import { TAG_COLORS } from "@/lib/tagColors";

export const MOCK_TAGS: OrderTag[] = [
  { id: "subscription-pending", label: "Subscription Pending", color: TAG_COLORS[0] },
  { id: "nakul", label: "Nakul", color: TAG_COLORS[1] },
  { id: "follow-up", label: "Follow up case for Details", color: TAG_COLORS[2] },
  { id: "add-case", label: "Add Case", color: TAG_COLORS[3] },
  { id: "aadhaar-verified", label: "Aadhaar Verified", color: TAG_COLORS[4] },
  { id: "autopay-concern", label: "Autopay Concern", color: TAG_COLORS[5] },
  { id: "background-check", label: "Background Check for Case", color: TAG_COLORS[6] },
  { id: "call-back", label: "Call Back", color: TAG_COLORS[7] },
  { id: "case-added", label: "Case Added", color: TAG_COLORS[8] },
  { id: "gouri", label: "Gouri", color: TAG_COLORS[9] },
];
