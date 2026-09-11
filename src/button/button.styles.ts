import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    display: inline-flex;
    font-family: var(--gi-font-ui);
    --_bg: var(--gi-bg-elevated);
    --_fg: var(--gi-fg);
    --_border: var(--gi-border);
    --_bg-hover: var(--gi-accent-soft);
    --_pad: 0.65rem 1.1rem;
    --_size: 0.95rem;
  }

  :host([appearance="primary"]) {
    --_bg: var(--gi-accent);
    --_fg: var(--gi-accent-fg);
    --_border: var(--gi-accent);
    --_bg-hover: var(--gi-accent-strong);
  }

  :host([appearance="ghost"]) {
    --_bg: transparent;
    --_border: transparent;
    --_bg-hover: var(--gi-accent-soft);
  }

  :host([size="large"]) {
    --_pad: 0.9rem 1.5rem;
    --_size: 1.05rem;
  }

  .control {
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: var(--_pad);
    font: inherit;
    font-size: var(--_size);
    font-weight: 600;
    line-height: 1.2;
    color: var(--_fg);
    background: var(--_bg);
    border: 1px solid var(--_border);
    border-radius: 999px;
    cursor: pointer;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color 120ms ease,
      border-color 120ms ease,
      transform 120ms ease;
  }

  .control:hover {
    background: var(--_bg-hover);
  }

  :host([appearance="primary"]) .control:hover {
    border-color: var(--_bg-hover);
  }

  .control:active {
    transform: translateY(1px);
  }

  .control:focus-visible {
    outline: var(--gi-focus-ring);
    outline-offset: var(--gi-focus-offset);
  }

  :host([disabled]) .control,
  .control[aria-disabled="true"] {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  ::slotted(svg) {
    width: 1em;
    height: 1em;
  }
`;
