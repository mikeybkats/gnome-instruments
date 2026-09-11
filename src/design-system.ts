/**
 * Tag prefix and custom-element registry for Gnome Instruments components.
 * Plays the same role as `FluentDesignSystem` in Fluent UI Web Components:
 * every component derives its tag name from `prefix`, so the whole library
 * can be re-prefixed in one place.
 */
export const GnomeDesignSystem = Object.freeze({
  prefix: "gi",
  registry:
    typeof customElements === "undefined" ? undefined : customElements,
});
