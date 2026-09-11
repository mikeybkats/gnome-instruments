import { attr, FASTElement } from "@microsoft/fast-element";
import type { SectionTone } from "./section.options.js";

/**
 * A page section with an eyebrow, heading, and lede above slotted
 * content. Give it an `id` so nav links can jump to it.
 *
 * @tag gi-section
 * @public
 */
export class Section extends FASTElement {
  @attr
  public eyebrow = "";

  @attr
  public heading = "";

  /** `default` or `tinted` background. */
  @attr
  public tone: SectionTone = "default";
}
