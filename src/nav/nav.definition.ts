import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./nav.options.js";
import { styles } from "./nav.styles.js";
import { template } from "./nav.template.js";

export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
