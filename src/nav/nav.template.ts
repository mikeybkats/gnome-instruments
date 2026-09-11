import { type ElementViewTemplate, html } from "@microsoft/fast-element";
import type { Nav } from "./nav.js";

export const template: ElementViewTemplate<Nav> = html<Nav>`
  <template role="banner">
    <nav class="inner" aria-label="Primary">
      <a class="brand" part="brand" href="${(x) => x.brandHref}">
        <span class="mark" aria-hidden="true"></span>
        <span>${(x) => x.brand}</span>
      </a>
      <div class="links" part="links"><slot></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </nav>
  </template>
`;
