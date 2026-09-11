import type { Preview } from "@storybook/html-vite";
import "../src/tokens.css";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: { disable: true },
    options: {
      storySort: {
        method: "alphabetical",
        order: ["Components", "Layout"],
      },
    },
  },
};

export default preview;
