import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Footer as GiFooter } from "./footer.js";
import "./define.js";

type Story = StoryObj<GiFooter>;

const meta: Meta<GiFooter> = {
  title: "Layout/Footer",
  parameters: { layout: "fullscreen" },
  render: renderComponent(html<GiFooter>`
    <gi-footer company="${(x) => x.company}" email="${(x) => x.email}">
      <a href="#sitlu">Šitlu</a>
      <a href="#mighty">Mighty</a>
      <a href="#rosetta">Rosetta Code</a>
      <a href="https://github.com/mikeybkats">GitHub</a>
    </gi-footer>
  `),
  args: {
    company: "Gnome Instruments LLC",
    email: "info@gnomeinstruments.com",
  },
  argTypes: {
    company: { control: "text" },
    email: { control: "text" },
  },
};

export default meta;

export const Default: Story = {};
