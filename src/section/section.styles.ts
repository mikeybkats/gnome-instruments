import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    position: relative;
    display: block;
    padding: var(--gi-section-gap) 1.25rem;
    font-family: var(--gi-font-ui);
    color: var(--gi-fg);
    scroll-margin-top: 4rem;
  }

  :host([tone="tinted"]) {
    background: color-mix(in srgb, var(--gi-accent-soft) 70%, var(--gi-bg));
  }

  .inner {
    max-width: var(--gi-content-width);
    margin: 0 auto;
  }

  .header {
    max-width: 60ch;
    margin-bottom: 2.5rem;
  }

  .eyebrow {
    margin: 0 0 0.75rem;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gi-accent);
  }

  .heading {
    margin: 0;
    font-family: var(--gi-font-display);
    font-size: clamp(1.9rem, 4vw, 2.75rem);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.015em;
  }

  .lede {
    margin-top: 1rem;
    font-size: 1.1rem;
    line-height: 1.6;
    color: var(--gi-fg-muted);
  }

  .lede ::slotted(p) {
    margin: 0;
  }

  .content {
    display: grid;
    gap: 1.25rem;
  }

  .content ::slotted(.grid) {
    display: grid;
    gap: 1.25rem;
    grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  }
`;
