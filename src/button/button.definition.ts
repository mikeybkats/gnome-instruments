import type { PartialFASTElementDefinition } from "@microsoft/fast-element";
import { GnomeDesignSystem } from "../design-system.js";
import { tagName } from "./button.options.js";
import { styles } from "./button.styles.js";
import { template } from "./button.template.js";

/**
 * Definition for `<gi-button>`.
 *
 * @public
 */
export const definition: PartialFASTElementDefinition = {
  name: tagName,
  ...(GnomeDesignSystem.registry
    ? { registry: GnomeDesignSystem.registry }
    : {}),
  styles,
  template,
};
