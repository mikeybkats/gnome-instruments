import { GnomeDesignSystem } from "../design-system.js";
import type { ValuesOf } from "../utils/typings.js";

export const tagName = `${GnomeDesignSystem.prefix}-badge` as const;

export const BadgeAppearance = {
  accent: "accent",
  warm: "warm",
  neutral: "neutral",
} as const;

export type BadgeAppearance = ValuesOf<typeof BadgeAppearance>;
