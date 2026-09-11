import type { ViewTemplate } from "@microsoft/fast-element";

/**
 * Bind a FAST `ViewTemplate` to a Storybook HTML story.
 * Same idea as `helpers.stories.ts` in Fluent UI Web Components.
 */
export function renderComponent<TArgs extends object>(
  template: ViewTemplate<TArgs>,
): (args: TArgs) => Element | DocumentFragment {
  return function (args: TArgs) {
    const fragment = new DocumentFragment();
    template.render(args, fragment);
    if (fragment.childElementCount === 1) {
      return fragment.firstElementChild!;
    }
    return fragment;
  };
}
