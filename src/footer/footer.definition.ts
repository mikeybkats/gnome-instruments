import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./footer.options.js";
import { styles } from "./footer.styles.js";
import { template } from "./footer.template.js";

export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
