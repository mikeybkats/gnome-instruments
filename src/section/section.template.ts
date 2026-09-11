import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Section } from "./section.js";

export const template: ElementViewTemplate<Section> = html<Section>`
  <template tone="${(x) => x.tone}">
    <section class="inner">
      <header class="header" part="header">
        ${when(
          (x) => x.eyebrow.trim().length > 0,
          html<Section>`<p class="eyebrow" part="eyebrow">${(x) => x.eyebrow}</p>`,
        )}
        ${when(
          (x) => x.heading.trim().length > 0,
          html<Section>`<h2 class="heading" part="heading">${(x) => x.heading}</h2>`,
        )}
        <div class="lede" part="lede"><slot name="lede"></slot></div>
      </header>
      <div class="content" part="content"><slot></slot></div>
    </section>
  </template>
`;
