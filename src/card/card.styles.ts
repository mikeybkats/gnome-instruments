import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    box-sizing: border-box;
    padding: 1.5rem;
    font-family: var(--gi-font-ui);
    color: var(--gi-fg);
    background: var(--gi-bg-elevated);
    border: 1px solid var(--gi-border);
    border-radius: var(--gi-radius-lg);
    box-shadow: var(--gi-shadow-sm);
  }

  :host([elevated]) {
    box-shadow: var(--gi-shadow-md);
  }

  ::slotted([slot="icon"]) {
    width: 2.25rem;
    height: 2.25rem;
    color: var(--gi-accent);
  }

  .heading {
    margin: 0;
    font-family: var(--gi-font-display);
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .body {
    color: var(--gi-fg-muted);
    line-height: 1.6;
  }

  .body ::slotted(p) {
    margin: 0 0 0.75rem;
  }

  .body ::slotted(p:last-child) {
    margin-bottom: 0;
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: auto;
  }

  .badges:not(:has(::slotted(*))) {
    display: none;
  }
`;
