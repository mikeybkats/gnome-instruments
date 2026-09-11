import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Card } from "./card.js";

export const template: ElementViewTemplate<Card> = html<Card>`
  <template ?elevated="${(x) => x.elevated}">
    <slot name="icon"></slot>
    ${when(
      (x) => x.heading.trim().length > 0,
      html<Card>`<h3 class="heading" part="heading">${(x) => x.heading}</h3>`,
    )}
    <div class="body" part="body"><slot></slot></div>
    <div class="badges" part="badges"><slot name="badges"></slot></div>
  </template>
`;
