import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    display: block;
    padding: 3rem 1.25rem;
    font-family: var(--gi-font-ui);
    color: var(--gi-fg-muted);
    border-top: 1px solid var(--gi-border);
  }

  .inner {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1.5rem 2rem;
    max-width: var(--gi-content-width);
    margin: 0 auto;
    align-items: start;
  }

  .company {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0;
    font-family: var(--gi-font-display);
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--gi-fg);
  }

  .mark {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    image-rendering: pixelated;
  }

  .email {
    display: inline-block;
    margin-top: 0.35rem;
    color: var(--gi-accent);
    font-weight: 500;
    text-decoration: none;
  }

  .email:hover {
    text-decoration: underline;
  }

  .email:focus-visible {
    outline: var(--gi-focus-ring);
    outline-offset: var(--gi-focus-offset);
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  ::slotted(a) {
    color: var(--gi-fg-muted);
    text-decoration: none;
  }

  ::slotted(a:hover) {
    color: var(--gi-fg);
  }

  .legal {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 0.85rem;
  }

  @media (max-width: 640px) {
    .inner {
      grid-template-columns: 1fr;
    }
  }
`;
