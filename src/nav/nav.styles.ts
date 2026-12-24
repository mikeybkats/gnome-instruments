import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    position: sticky;
    top: 0;
    z-index: 10;
    display: block;
    font-family: var(--gi-font-ui);
    color: var(--gi-fg);
    background: color-mix(in srgb, var(--gi-bg) 85%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--gi-border);
  }

  .inner {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    max-width: var(--gi-content-width);
    margin: 0 auto;
    padding: 0.75rem 1.25rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: var(--gi-font-display);
    font-size: 1.15rem;
    font-weight: 600;
    color: inherit;
    text-decoration: none;
    white-space: nowrap;
  }

  .mark {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 40% 60% 55% 45% / 55% 45% 55% 45%;
    background: linear-gradient(135deg, var(--gi-accent), var(--gi-warm));
  }

  .links {
    display: flex;
    gap: 0.25rem;
    margin-left: auto;
  }

  ::slotted(a) {
    padding: 0.45rem 0.75rem;
    color: var(--gi-fg-muted);
    font-size: 0.95rem;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    border-radius: var(--gi-radius-sm);
  }

  ::slotted(a:hover) {
    color: var(--gi-fg);
    background: var(--gi-accent-soft);
  }

  ::slotted(a:focus-visible) {
    outline: var(--gi-focus-ring);
    outline-offset: var(--gi-focus-offset);
  }

  .actions {
    display: flex;
    gap: 0.5rem;
  }

  @media (max-width: 900px) {
    .inner {
      gap: 0.75rem;
    }

    ::slotted(a) {
      padding-inline: 0.55rem;
    }
  }

  @media (max-width: 760px) {
    .links {
      display: none;
    }

    .actions {
      margin-left: auto;
    }
  }
`;
