import { type ElementViewTemplate, html, when } from "@microsoft/fast-element";
import type { Footer } from "./footer.js";

export const template: ElementViewTemplate<Footer> = html<Footer>`
  <template role="contentinfo">
    <div class="inner">
      <div class="column">
        <p class="company" part="company">
          <img
            class="mark"
            src="/gnome-icon.png"
            alt=""
            width="32"
            height="32"
          />
          ${(x) => x.company}
        </p>
        ${when(
          (x) => x.email.trim().length > 0,
          html<Footer>`
            <a class="email" part="email" href="${(x) => x.mailto}"
              >${(x) => x.email}</a
            >
          `,
        )}
      </div>
      <div class="links" part="links"><slot></slot></div>
      <p class="legal" part="legal">
        © ${(x) => x.year} ${(x) => x.company}. All rights reserved.
      </p>
    </div>
  </template>
`;
