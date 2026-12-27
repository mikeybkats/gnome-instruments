import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    display: inline-flex;
    align-items: center;
    padding: 0.2rem 0.6rem;
    font-family: var(--gi-font-ui);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    line-height: 1.4;
    border-radius: 999px;
    background: var(--gi-accent-soft);
    color: var(--gi-accent-strong);
  }

  :host([appearance="warm"]) {
    background: var(--gi-warm-soft);
    color: var(--gi-warm-fg);
  }

  :host([appearance="neutral"]) {
    background: transparent;
    color: var(--gi-fg-muted);
    border: 1px solid var(--gi-border);
  }
`;
