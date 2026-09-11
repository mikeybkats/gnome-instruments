import { attr, FASTElement } from "@microsoft/fast-element";

/**
 * Site footer with the company name, a contact email, and slotted
 * secondary links.
 *
 * @tag gi-footer
 * @public
 */
export class Footer extends FASTElement {
  @attr
  public company = "";

  /** Contact address, rendered as a `mailto:` link. */
  @attr
  public email = "";

  /** Copyright year. Defaults to the current year. */
  @attr
  public year: string = String(new Date().getFullYear());

  public get mailto(): string {
    return `mailto:${this.email}`;
  }
}
