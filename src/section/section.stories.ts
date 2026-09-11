import { html } from "@microsoft/fast-element";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { renderComponent } from "../story-helpers.js";
import type { Section as GiSection } from "./section.js";
import { SectionTone } from "./section.options.js";
import "../card/define.js";
import "./define.js";

type Story = StoryObj<GiSection>;

const meta: Meta<GiSection> = {
  title: "Layout/Section",
  parameters: { layout: "fullscreen" },
  render: renderComponent(html<GiSection>`
    <gi-section
      eyebrow="${(x) => x.eyebrow}"
      heading="${(x) => x.heading}"
      tone="${(x) => x.tone}"
    >
      <p slot="lede">
        A short paragraph that frames the section before the cards below.
      </p>
      <div class="grid">
        <gi-card heading="One"><p>First card.</p></gi-card>
        <gi-card heading="Two"><p>Second card.</p></gi-card>
        <gi-card heading="Three"><p>Third card.</p></gi-card>
      </div>
    </gi-section>
  `),
  args: {
    eyebrow: "Products",
    heading: "What we make",
    tone: "default",
  },
  argTypes: {
    eyebrow: { control: "text" },
    heading: { control: "text" },
    tone: { control: "select", options: Object.values(SectionTone) },
  },
};

export default meta;

export const Default: Story = {};
export const Tinted: Story = { args: { tone: "tinted" } };
