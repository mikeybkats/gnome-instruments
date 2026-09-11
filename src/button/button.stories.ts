import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Button as GiButton } from "./button.js";
import { ButtonAppearance, ButtonSize } from "./button.options.js";
import "./define.js";

type Story = StoryObj<GiButton>;

const meta: Meta<GiButton> = {
  title: "Components/Button",
  render: renderComponent(html<GiButton>`
    <gi-button
      appearance="${(x) => x.appearance}"
      size="${(x) => x.size}"
      href="${(x) => x.href}"
      ?disabled="${(x) => x.disabled}"
      >Get in touch</gi-button
    >
  `),
  args: {
    appearance: "default",
    size: "medium",
    disabled: false,
  },
  argTypes: {
    appearance: {
      control: "select",
      options: Object.values(ButtonAppearance),
    },
    size: { control: "select", options: Object.values(ButtonSize) },
    href: { control: "text" },
    disabled: { control: "boolean" },
  },
};

export default meta;

export const Default: Story = {};

export const Primary: Story = {
  args: { appearance: "primary" },
};

export const Ghost: Story = {
  args: { appearance: "ghost" },
};

export const Large: Story = {
  args: { appearance: "primary", size: "large" },
};

export const AsLink: Story = {
  args: { appearance: "primary", href: "mailto:info@gnomeinstruments.com" },
};

export const Disabled: Story = {
  args: { disabled: true },
};
