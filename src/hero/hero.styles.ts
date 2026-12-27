import { css } from "@microsoft/fast-element";

export const styles = css`
  :host {
    position: relative;
    display: block;
    overflow: visible;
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

  .glow-layer {
    position: absolute;
    inset: 0 0 -18rem;
    z-index: 0;
    overflow: visible;
    pointer-events: none;
  }

  .glow {
    position: absolute;
    right: 0;
    bottom: 0;
    width: min(46rem, 78vw);
    transform: translateX(12.5%);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      color-mix(in srgb, var(--gi-magenta) 32%, transparent) 0%,
      color-mix(in srgb, var(--gi-gold) 18%, transparent) 42%,
      transparent 70%
    );
  }
`;
