import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./badge.options.js";
import { styles } from "./badge.styles.js";
import { template } from "./badge.template.js";

export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
