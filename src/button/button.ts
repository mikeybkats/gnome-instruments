import { attr, FASTElement } from "@microsoft/fast-element";
import type { ButtonAppearance, ButtonSize } from "./button.options.js";

/**
 * A call-to-action button. Renders an anchor when `href` is set so the
 * same element works for navigation and for in-page actions.
 *
 * @tag gi-button
 * @public
 */
export class Button extends FASTElement {
  /** Visual weight: `default`, `primary`, or `ghost`. */
  @attr
  public appearance: ButtonAppearance = "default";

  /** `medium` (default) or `large`. */
  @attr
  public size: ButtonSize = "medium";

  /** When set the button renders as a link. */
  @attr
  public href?: string;

  /** Anchor target, only used with `href`. */
  @attr
  public target?: string;

  @attr({ mode: "boolean" })
  public disabled = false;

  public get isLink(): boolean {
    return typeof this.href === "string" && this.href.length > 0;
  }
}
