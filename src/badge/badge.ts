import { attr, FASTElement } from "@microsoft/fast-element";
import type { BadgeAppearance } from "./badge.options.js";

/**
 * A small pill label, used for platform tags and release status.
 *
 * @tag gi-badge
 * @public
 */
export class Badge extends FASTElement {
  /** `accent` (default), `warm`, or `neutral`. */
  @attr
  public appearance: BadgeAppearance = "accent";
}
