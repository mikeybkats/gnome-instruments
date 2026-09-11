import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Button } from "./button.js";

const content = html<Button>`
  <slot name="start"></slot>
  <span class="label"><slot></slot></span>
  <slot name="end"></slot>
`;

export const template: ElementViewTemplate<Button> = html<Button>`
  <template
    appearance="${(x) => x.appearance}"
    size="${(x) => x.size}"
    ?disabled="${(x) => x.disabled}"
  >
    ${when(
      (x) => x.isLink,
      html<Button>`
        <a
          class="control"
          part="control"
          href="${(x) => x.href}"
          target="${(x) => x.target}"
          rel="${(x) => (x.target === "_blank" ? "noopener noreferrer" : undefined)}"
          aria-disabled="${(x) => (x.disabled ? "true" : undefined)}"
          >${content}</a
        >
      `,
    )}
    ${when(
      (x) => !x.isLink,
      html<Button>`
        <button
          class="control"
          part="control"
          type="button"
          ?disabled="${(x) => x.disabled}"
        >${content}</button>
      `,
    )}
  </template>
`;
