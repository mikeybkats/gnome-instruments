import { GnomeDesignSystem } from "../design-system.js";
import type { ValuesOf } from "../utils/typings.js";

export const tagName = `${GnomeDesignSystem.prefix}-section` as const;

export const SectionTone = {
  default: "default",
  tinted: "tinted",
} as const;

export type SectionTone = ValuesOf<typeof SectionTone>;
