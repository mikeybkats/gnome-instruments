import { attr, FASTElement } from "@microsoft/fast-element";

/**
 * A content card with an optional heading. Use the `badges` slot for
 * tags and the default slot for body copy.
 *
 * @tag gi-card
 * @public
 */
export class Card extends FASTElement {
  /** Card title. Omit for a plain surface. */
  @attr
  public heading = "";

  /** Lifts the card with a shadow and a stronger border. */
  @attr({ mode: "boolean" })
  public elevated = false;
}
