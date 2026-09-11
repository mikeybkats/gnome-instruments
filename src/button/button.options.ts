import { GnomeDesignSystem } from "../design-system.js";
import type { ValuesOf } from "../utils/typings.js";

export const tagName = `${GnomeDesignSystem.prefix}-button` as const;

export const ButtonAppearance = {
  default: "default",
  primary: "primary",
  ghost: "ghost",
} as const;

export type ButtonAppearance = ValuesOf<typeof ButtonAppearance>;

export const ButtonSize = {
  medium: "medium",
  large: "large",
} as const;

export type ButtonSize = ValuesOf<typeof ButtonSize>;
