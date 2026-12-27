import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Nav } from "./nav.js";

const moonIcon = html`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.2 14.8A8.2 8.2 0 1 1 9.2 3.8 6.6 6.6 0 0 0 20.2 14.8z" />
  </svg>
`;

const sunIcon = html`
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v1.5M12 19.5V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.5M19.5 12H21M4.9 19.1 6 18M18 6l1.1-1.1" />
  </svg>
`;

export const template: ElementViewTemplate<Nav> = html<Nav>`
  <template role="banner">
    <nav class="inner" aria-label="Primary">
      <a class="brand" part="brand" href="${(x) => x.brandHref}">
        <img
          class="mark"
          src="/gnome-icon.png"
          alt=""
          width="36"
          height="36"
        />
        <span>${(x) => x.brand}</span>
      </a>
      <div class="links" part="links"><slot></slot></div>
      <div class="actions" part="actions">
        <button
          class="theme-toggle"
          type="button"
          aria-label="${(x) => x.themeToggleLabel}"
          title="${(x) => x.themeToggleLabel}"
          @click="${(x) => x.toggleTheme()}"
        >
          ${when((x) => x.theme === "dark", sunIcon)}
          ${when((x) => x.theme !== "dark", moonIcon)}
        </button>
        <slot name="actions"></slot>
      </div>
    </nav>
  </template>
`;
