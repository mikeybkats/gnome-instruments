import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Hero as GiHero } from "./hero.js";
import "../button/define.js";
import "./define.js";

type Story = StoryObj<GiHero>;

const meta: Meta<GiHero> = {
  title: "Layout/Hero",
  parameters: { layout: "fullscreen" },
  render: renderComponent(html<GiHero>`
    <gi-hero eyebrow="${(x) => x.eyebrow}" heading="${(x) => x.heading}">
      <p>
        Small, focused tools for people who write, people who play, and
        people who review code.
      </p>
      <gi-button slot="actions" appearance="primary" size="large" href="#sitlu"
        >Explore Šitlu</gi-button
      >
      <gi-button slot="actions" size="large" href="#mighty"
        >Meet Mighty</gi-button
      >
      <gi-button slot="actions" size="large" href="#rosetta"
        >See Rosetta Code</gi-button
      >
    </gi-hero>
  `),
  args: {
    eyebrow: "Gnome Instruments LLC",
    heading: "Software with a light touch.",
  },
  argTypes: {
    eyebrow: { control: "text" },
    heading: { control: "text" },
  },
};

export default meta;

export const Default: Story = {};
