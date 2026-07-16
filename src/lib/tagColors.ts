/**
 * Tag color palette — order matches the swatches in the "Support Tags"
 * modal (Choose Tag Color) and the tag list panel, left to right / top
 * to bottom. Every tag pill in the app should use one of these.
 */
export const TAG_COLORS = [
  "#6E93AC", // slate blue
  "#8FAD8B", // sage green
  "#C67A65", // terracotta
  "#A38B76", // taupe
  "#C6A431", // mustard gold
  "#9C8CB5", // lavender
  "#5D7C99", // steel blue
  "#C08993", // dusty rose
  "#A6A6A6", // neutral gray
  "#5FA394", // teal
  "#3F1730", // deep plum (also the app's primary/accent color)
] as const;

export type TagColor = (typeof TAG_COLORS)[number];
