import { attr, FASTElement } from "@microsoft/fast-element";

/**
 * Full-width opening banner. `eyebrow` sits above the `heading`; the
 * default slot holds the tagline and the `actions` slot holds buttons.
 *
 * @tag gi-hero
 * @public
 */
export class Hero extends FASTElement {
  @attr
  public eyebrow = "";

  @attr
  public heading = "";
}
