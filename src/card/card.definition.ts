import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./card.options.js";
import { styles } from "./card.styles.js";
import { template } from "./card.template.js";

export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
