import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Badge as GiBadge } from "./badge.js";
import { BadgeAppearance } from "./badge.options.js";
import "./define.js";

type Story = StoryObj<GiBadge>;

const meta: Meta<GiBadge> = {
  title: "Components/Badge",
  render: renderComponent(html<GiBadge>`
    <gi-badge appearance="${(x) => x.appearance}">macOS</gi-badge>
  `),
  args: { appearance: "accent" },
  argTypes: {
    appearance: {
      control: "select",
      options: Object.values(BadgeAppearance),
    },
  },
};

export default meta;

export const Accent: Story = {};
export const Warm: Story = { args: { appearance: "warm" } };
export const Neutral: Story = { args: { appearance: "neutral" } };

export const Row: Story = {
  render: renderComponent(html`
    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
      <gi-badge>macOS</gi-badge>
      <gi-badge>Windows</gi-badge>
      <gi-badge>Linux</gi-badge>
      <gi-badge appearance="warm">In development</gi-badge>
      <gi-badge appearance="neutral">C++</gi-badge>
    </div>
  `),
};
