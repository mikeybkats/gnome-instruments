# Gnome Instruments

Marketing site for Gnome Instruments LLC: **Šitlu**, a desktop Markdown writing
workspace; the **Mighty** family of music apps built on Mighty Music Core; and
**Rosetta Code**, a guided tour for reviewing git diffs in VS Code and Cursor.

Single page, static, no framework. Built with
[FAST Element](https://fast.design) web components and [Vite](https://vite.dev),
with [Storybook](https://storybook.js.org) for component development.

Live: http://gnomeinstruments.com/
Storybook: http://gnomeinstruments.com/storybook/

Brand colors come from the gnome mark: cream `#f7f3ee`, blush `#fce3f0`,
gold `#f2b33d`, magenta `#e8459c`, and plum `#4a0f34`. The site defaults
to the light theme; a switch in the header toggles dark mode.

## Develop

```sh
npm install
npm run dev          # site at http://localhost:5173
npm run storybook    # components at http://localhost:6006
```

```sh
npm run typecheck
npm run build        # site → dist/
npm run build:all    # site + Storybook → dist/ and dist/storybook/
```

## Component library layout

Components follow the file layout used by
[Fluent UI Web Components](https://github.com/microsoft/fluentui/tree/master/packages/web-components):
one folder per component, with the class, template, styles, options,
definition, and registration each in their own file.

```
src/
  design-system.ts          # tag prefix (`gi`) and registry, like FluentDesignSystem
  tokens.css                # design tokens; every component reads from these
  story-helpers.ts          # renderComponent(): bind a FAST template to a story
  button/
    button.ts               # class: attributes and behaviour
    button.template.ts      # html`` template
    button.styles.ts        # css`` styles
    button.options.ts       # tag name + appearance/size enums
    button.definition.ts    # PartialFASTElementDefinition
    define.ts               # side-effect registration
    index.ts                # public exports
    button.stories.ts       # Storybook
```

| Tag          | Purpose                                              |
| ------------ | ---------------------------------------------------- |
| `gi-nav`     | Sticky header with brand, links, and actions slot    |
| `gi-hero`    | Opening banner with eyebrow, heading, tagline, CTAs  |
| `gi-section` | Page section with eyebrow, heading, lede, and content|
| `gi-card`    | Content card with optional icon, heading, and badges |
| `gi-badge`   | Pill label (`accent`, `warm`, `neutral`)             |
| `gi-button`  | CTA button; renders an anchor when `href` is set     |
| `gi-footer`  | Company, contact email, and secondary links          |

To add a component, copy a folder, rename the files, and add a `define.js`
import to `src/main.ts` and an export to `src/index.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which type-checks,
builds the site with `BASE_PATH=/` for the custom domain, builds Storybook into
`dist/storybook`, and publishes `dist/` to GitHub Pages. The repository's
Pages source must be set to **GitHub Actions**.

## Contact

info@gnomeinstruments.com
