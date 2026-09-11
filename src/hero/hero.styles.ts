import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    position: relative;
    display: block;
    overflow: hidden;
    padding: clamp(4rem, 12vw, 8rem) 1.25rem clamp(3rem, 8vw, 6rem);
    font-family: var(--gi-font-ui);
    color: var(--gi-fg);
  }

  .inner {
    position: relative;
    z-index: 1;
    max-width: var(--gi-content-width);
    margin: 0 auto;
  }

  .eyebrow {
    margin: 0 0 1rem;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gi-accent);
  }

  .heading {
    max-width: 18ch;
    margin: 0;
    font-family: var(--gi-font-display);
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }

  .tagline {
    max-width: 52ch;
    margin-top: 1.5rem;
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    line-height: 1.55;
    color: var(--gi-fg-muted);
  }

  .tagline ::slotted(p) {
    margin: 0;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 2rem;
  }

  .glow {
    position: absolute;
    inset: auto -10% -40% auto;
    width: 60vw;
    max-width: 48rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      color-mix(in srgb, var(--gi-accent) 28%, transparent) 0%,
      color-mix(in srgb, var(--gi-warm) 14%, transparent) 40%,
      transparent 70%
    );
    pointer-events: none;
  }
`;
