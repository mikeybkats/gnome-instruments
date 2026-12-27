import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Hero } from "./hero.js";

export const template: ElementViewTemplate<Hero> = html<Hero>`
  <template>
    <div class="glow-layer" aria-hidden="true">
      <div class="glow"></div>
    </div>
    <div class="inner">
      ${when(
        (x) => x.eyebrow.trim().length > 0,
        html<Hero>`<p class="eyebrow" part="eyebrow">${(x) => x.eyebrow}</p>`,
      )}
      <h1 class="heading" part="heading">${(x) => x.heading}</h1>
      <div class="tagline" part="tagline"><slot></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </div>
  </template>
`;
