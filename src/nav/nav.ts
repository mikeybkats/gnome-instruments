import { attr, FASTElement } from "@microsoft/fast-element";

/**
 * Sticky top navigation. `brand` renders on the left, slotted links in
 * the middle, and the `actions` slot on the right.
 *
 * @tag gi-nav
 * @public
 */
export class Nav extends FASTElement {
  @attr
  public brand = "";

  /** Where the brand links to. Defaults to the top of the page. */
  @attr({ attribute: "brand-href" })
  public brandHref = "#top";
}
