import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Nav as GiNav } from "./nav.js";
import "../button/define.js";
import "./define.js";

type Story = StoryObj<GiNav>;

const meta: Meta<GiNav> = {
  title: "Layout/Nav",
  parameters: { layout: "fullscreen" },
  render: renderComponent(html<GiNav>`
    <gi-nav brand="${(x) => x.brand}">
      <a href="#sitlu">Šitlu</a>
      <a href="#mighty">Mighty</a>
      <a href="#rosetta">Rosetta</a>
      <a href="#contact">Contact</a>
      <gi-button slot="actions" appearance="primary" href="#contact"
        >Contact us</gi-button
      >
    </gi-nav>
  `),
  args: { brand: "Gnome Instruments" },
  argTypes: { brand: { control: "text" } },
};

export default meta;

export const Default: Story = {};
