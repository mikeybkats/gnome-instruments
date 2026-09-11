import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./hero.options.js";
import { styles } from "./hero.styles.js";
import { template } from "./hero.template.js";

export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
