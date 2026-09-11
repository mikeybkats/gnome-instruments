import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Card as GiCard } from "./card.js";
import "../badge/define.js";
import "./define.js";

type Story = StoryObj<GiCard>;

const meta: Meta<GiCard> = {
  title: "Components/Card",
  render: renderComponent(html<GiCard>`
    <gi-card
      heading="${(x) => x.heading}"
      ?elevated="${(x) => x.elevated}"
      style="max-width: 22rem;"
    >
      <p>
        Compose, structure, and assemble Markdown with a command palette
        and extensions built for writers.
      </p>
      <gi-badge slot="badges">macOS</gi-badge>
      <gi-badge slot="badges">Windows</gi-badge>
      <gi-badge slot="badges">Linux</gi-badge>
    </gi-card>
  `),
  args: { heading: "Šitlu", elevated: false },
  argTypes: {
    heading: { control: "text" },
    elevated: { control: "boolean" },
  },
};

export default meta;

export const Default: Story = {};
export const Elevated: Story = { args: { elevated: true } };
export const NoHeading: Story = { args: { heading: "" } };
