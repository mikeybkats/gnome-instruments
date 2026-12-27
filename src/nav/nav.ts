import { attr, FASTElement, observable } from "@microsoft/fast-element";
import {
  getTheme,
  subscribeTheme,
  toggleTheme,
  type Theme,
} from "../theme.js";

/**
 * Sticky top navigation. `brand` renders on the left, slotted links in
 * the middle, and the `actions` slot on the right. A theme switch sits
 * beside the actions.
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

  @observable
  public theme: Theme = "light";

  private unsubscribeTheme?: () => void;

  public connectedCallback(): void {
    super.connectedCallback();
    this.theme = getTheme();
    this.unsubscribeTheme = subscribeTheme(() => {
      this.theme = getTheme();
    });
  }

  public disconnectedCallback(): void {
    this.unsubscribeTheme?.();
    super.disconnectedCallback();
  }

  public get themeToggleLabel(): string {
    return this.theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }

  public toggleTheme(): void {
    toggleTheme();
  }
}
