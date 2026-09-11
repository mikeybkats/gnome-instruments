import { type ElementViewTemplate, html } from "@microsoft/fast-element";
import type { Badge } from "./badge.js";

export const template: ElementViewTemplate<Badge> = html<Badge>`
  <template appearance="${(x) => x.appearance}"><slot></slot></template>
`;
