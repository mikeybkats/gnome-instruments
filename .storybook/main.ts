import type { StorybookConfig } from "@storybook/html-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.ts"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  core: {
    disableTelemetry: true,
  },
  viteFinal(config) {
    // Storybook is served from its own folder on GitHub Pages; never
    // inherit the site's BASE_PATH.
    return { ...config, base: "./" };
  },
};

export default config;
