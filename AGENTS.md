# Project instructions

## Scope of these instructions

These shared instructions cover Graupl Core, Graupl, Icons, Navigation Shelf, Themes, and any Graupl repository that adopts them. They apply to components, utilities, themes, packaging, demos, tests, and documentation. Follow the working repository's AGENTS.md for project-specific instructions.

Read and follow [Accessible Ecosystem Core's project instructions](https://github.com/Accessible-Ecosystem/core/blob/1.x/AGENTS.md) before working. Use the local Accessible Ecosystem Core checkout when available, otherwise use the linked file. Apply the shared instructions and the sections below that concern the work being done, regardless of which Graupl repository owns it.

When an instruction links to a file in another Graupl repository, use the corresponding file in its local checkout if available.

## Project ownership and checks

- Graupl Core, Icons, and Navigation Shelf own their component JavaScript and Sass source. Graupl proper owns the distribution forwarding entries, documentation, demo, and package smoke test. Keep changes in the project that owns the implementation.
- In the standalone source packages, keep JavaScript source in `src/js/`, Sass source in `src/scss/`, and public Sass entry points in `scss/`. Preserve the package exports and compiled file paths that consumers use. Verify the packed package when changing its build or exports.
- Follow `.github/CONTRIBUTING.md` for the supported Node version, lint, test, and build commands. `npm run lint` writes fixes. Run read-only checks first when inspecting existing code.

## Component styles

- Before implementing a new or substantially changed component, identify comparable Graupl components. Review their `_defaults.scss`, `_variables.scss`, `_index.scss`, demo, documentation, and tests. Use them as references for selectors, custom properties, default values, layers, states, theme support, and responsive behavior. Explain component-specific departures from those patterns.
- Use the existing base and theme mixins where the component shares their styling. Override only component-specific properties using scoped custom properties. Follow the shared state selectors, state modifier mixins, and patterns for changing custom properties.
- When a styling problem originates in shared styles, check which other components are affected. Discuss shared fixes separately when they fall outside the scope of the component change.
- Report framework defects in the project that owns the component.
- When customizing Graupl styles, prefer existing Graupl custom properties at the widest scope that gives the intended result. Check the target revision and computed cascade before narrowing the scope or adding a direct CSS override.
- Use Graupl's existing colour-mode mechanism. Verify contrast, focus indicators, responsive behavior, and reduced-motion behavior when changes affect them. Record the Graupl version or revision checked, how the affected styles and states were verified, and any limits on those checks.

## Independent verification

- Agents must challenge each other's work. Treat claims, assumptions, and reported checks as unverified until there is evidence. Give concrete findings and be prepared to revise them when the evidence changes.
- The independent review required by Accessible Ecosystem Core must cover the full set of changes made for the task. The reviewer must assume the changes do not comply until they verify compliance with all applicable AGENTS.md instructions from the diff, relevant source, and checks. Apply the same scrutiny to documentation claims and examples by checking them against the implementation.
- When the user corrects a component, documentation, or test pattern, check the rest of the changed files for the same issue. Have the independent reviewer compare the implementation, documentation, demo, and tests against the reference components and check the reasons for any departures.

## Documentation and examples

- For component docs based on the APG, use the shared wording "Tabs implement the spec found in the ARIA Authoring Practices Guide." Change the component name and link the guide name to the relevant pattern or example.
- Match the in-code Sass reference structure and wording of comparable components, including selector lists, custom property and Sass variable tables, theme mapping sections, and markup examples.
- Use the [button docs](https://github.com/Graupl/graupl/blob/1.x/docs/base/button.md) as the model for Graupl style pages. Start with a short overview, show the default styles in live examples, then list custom properties and Sass variables.
- Match the button page's introductory wording for the Custom Properties and Sass variables sections, changing the name to fit the page. Keep specific configuration notes separate from the standard introduction.
- For modules that generate theme variants, use the [Links page](https://github.com/Graupl/graupl/blob/1.x/docs/base/link.md#variants) as the wording model. Link to Compiling Graupl, name the module that owns `$themeable`, and check its Sass default. Explain how to set it to `true` to generate variants when they are off by default or to `false` to skip generating them when they are on by default. Verify which variants the module generates before naming them.
- Use headings readers are likely to look for, such as "Dark mode". Keep basic theme pages focused on common tasks and reserve detailed theme configuration for a separate guide.
- Use Graupl utility classes in examples where they express the intended behaviour.
- Write for someone using the docs. Use direct instructions when they help, such as "Use `<b>` or `<strong>` to display bold text." Let previews show visible differences. Mention Graupl where it adds context and cut repeated introductions and prose that just describes what the preview shows.
- Keep theme examples focused on the styles that apply to the elements. Group related styles when a single example makes them easier to see together. Keep the customization reference and link to the utility docs for examples of changing individual font sizes or weights.
- Use everyday cold-weather settings for default sample copy, such as snow removal, freezing rain, or a public skating rink. Keep the copy short and make the HTML and the behavior it demonstrates easy to understand.
- Use static markup in demos for CSS-only components.
- When Graupl's docs load theme copy from Graupl Themes, keep each optional `exampleCopy.js` beside its `theme.css`. Export a default object containing only the copy keys the theme overrides. When moving the theme overrides, update the docs loader in the same change. Graupl's docs own the default catalog, its keys, the example markup, and the loader. The theme catalog supplies sample content for the docs previews.
- Keep Sass variable and CSS custom property descriptions identical wherever they appear in the style docs and SCSS source comments. When editing either copy, check the other and update both in the same change.
- When components reuse a Sass variable or CSS custom property for the same purpose, use consistent descriptions across those components. Fix wording differences in both the docs and Sass comments, adapting the component name as needed. Describe differences in behavior where they exist.
- Use the [Button wording](https://github.com/Graupl/graupl/blob/1.x/docs/base/button.md#sass-variables) for `theme-mappings` and `theme-map`, changing only the component name. Use "A map of properties and color shades used to generate all button variants." for `theme-mappings` and "A map of all properties, colors, and color shades used to generate all button variants." for `theme-map`. Use the same descriptions in the docs and Sass comments.
- Align the vertical pipes in Markdown tables and SCSS comment tables, including the header and separator row. After editing a cell, check the alignment of the whole table.
- When a custom property's default is already documented, reference it as `var(--property)` in the docs and matching SCSS comments. Keep the fallback in the actual Sass.
- Use "No default" in the docs and matching SCSS comments when a custom property has no default value or fallback. Use `unset` only when it is the actual CSS value.
- Check documented selectors and default values against the compiled CSS. Verify documented CSS defaults when Sass can change the emitted value. For example, a null duration in a transition shorthand is omitted, and CSS uses its default duration of `0s`.
- Describe what fits in the available width. Use plain wording such as "if there isn't enough room" when explaining why a layout uses fewer columns.
- Connect related ideas in the prose. Explain what a class does and what it does by default together, then describe how it responds to changes in the layout. When describing markup, start with the outer element and explain how its parts fit together in the order readers encounter them. Keep related instructions together and keep wording that already reads clearly.
- Give the basic usage its own live example, separate from layout modifiers and advanced options. Group settings that affect each other in the same section and preview, such as column count and fixed width. Let readers select the full documented range, and give them enough items or an item count control to see how the layout changes.
- Explain Graupl-specific additions in the relevant feature section.
- Skip prompts such as "try this" or "in the example below" when the controls and surrounding text already make the purpose clear.
- Check text contrast in both light and dark mode for examples, legends, and highlighted areas. Compare each text colour with the background it renders on, including when highlights are active. Use at least 4.5:1 for normal text and give readers another way to match areas to labels, such as distinct line patterns.
- Link to the Responsive Classes guide for shared prefix information. Keep the layout's own responsive behaviour and class placement in its page. Describe what each responsive flag does in the component reference. Keep shared prerequisites in the Responsive Classes guide.

## Sass selectors

- Preserve Sass comment sections that list the classes or selectors generated by default. Update the list when the defaults change. Use "selectors" when the list includes pseudo-classes or other selectors alongside classes.
- Compare generated-class lists against the compiled default Sass for the file you are working on. Flag any missing default responsive variants to the maintainer, including screen-aware variants at `hd:`, `qhd:`, and `uhd:`. Include only variants that the default configuration generates.
- Flag classes that are listed as defaults but are only generated with opt-in configuration. Keep them out of the default list and ask the maintainer before adding a separate opt-in section.
- Make Graupl's Sass selectors configurable, including selectors that default to HTML tags. Declare selector defaults with `!default` and use the configured selectors wherever the styles are emitted.
- Flag fixed selectors to the maintainer when you find them. Document the default and explain how to override it once the source supports configuration. Describe selector prefixes separately from selector overrides.
- Flag unused Sass variables, selectors, and CSS custom properties to the maintainer. Identify each unused item and ask whether to wire it up or remove it before making either change.
- Describe styles by their target when the selector can be overridden. Use terms such as "root element" or "H1 elements" in property descriptions. Show the default selectors in examples and selector reference entries.

## Sass imports and maps

- Import Sass defaults first, followed by variables, functions and mixins, and finally style index files. Within each group, import Graupl Core files before plugin files.
- Quote Sass map keys in source code and examples, including numeric-looking keys such as `"100"`. Use a different key type only when the map specifically requires it.

## Sass custom properties

- Give each supported state its own Sass variable and CSS custom property, even when states share a fallback. By default, visited and focus fall back to the standard state, active falls back to hover, and hover and disabled define their own defaults. Preserve intentional interaction effects that need a different fallback, such as the button press scale.
- Apply component custom properties directly to the CSS declarations they control, including declarations on descendants. For example, use the alert's link color in the link's `color` declaration.
- Avoid assigning a shared custom property from a value that references it anywhere in its fallback chain. That creates a CSS variable cycle when both values resolve on the same element. Let descendants inherit the applied style when possible, as card typography does with `currentcolor`.

## Tests

- Before changing an existing test, identify it by file and test name, explain what you would change and why it is needed, and get the user's explicit approval for that test. Apply this rule to edits, moves, and removals, including wording and formatting changes. If a shared fixture, hook, or parameter table change alters multiple tests, identify each affected test or case and get explicit approval for each one. General approval to work on a suite does not replace per-test approval.
- Leave deprecated APIs out of new coverage. Get per-test approval before removing existing tests or test references dedicated to deprecated APIs.
- Unit tests use `.unit.test.js`. Browser tests use `.browser.test.js` and Playwright. Retain Graupl-specific integration coverage when shared behavior moves to Core.
- Follow the test structure and wording used in Accessible Ecosystem Core and Accessible Menu. Keep separate click tests for expanding and collapsing, with each test starting in the state it needs.
- In an accordion click test, check the relevant expanded or collapsed state. Only check that content survives the click if content preservation is part of the behavior under test.
- Treat the native `disabled` attribute on locked accordion headers as intentional. It prevents activation for users regardless of whether they use assistive technology.

## Browser tests

Every browser test must be a visual regression test. Use Playwright and include a `toMatchScreenshot()` assertion in each browser test to compare rendered output against a screenshot baseline. Generate baselines on Linux to match CI.

- Keep each browser test focused on a single visual scenario. Follow existing screenshot test names, fixtures, state setup, and shared browser commands. Add non-visual assertions only when necessary to verify component-owned behavior that a screenshot cannot establish.
- For every style change, including additions, removals, and edits, verify that the affected browser tests pass. Targeted runs are sufficient when the scope is clear. For example, an Alert-only style change requires only the Alert browser tests. Include tests for other components when they use the changed styles. Use the Linux CI run to verify against the checked-in screenshot baselines if the local environment cannot do so. Treat a missing result as unverified.
- When affected styles have no browser test suite, verify them in a browser and report the missing test coverage.
- Apply the same per-test approval rule to visual tests and their screenshot baselines. If a browser test fails, identify the failing test, explain the difference, and fix unintended regressions. If an intended change requires a new baseline, explain the expected visual change and get the user's explicit approval for each affected test before editing the test, replacing its baseline, or running a workflow that updates screenshot baselines, such as Core's [Update Visual Regression Screenshots workflow](https://github.com/Graupl/core/blob/1.x/.github/workflows/update-screenshots.yml).

## Graupl Core repository

Read the [contribution guidelines](.github/CONTRIBUTING.md), [AI contribution policy](.github/AI_CONTRIBUTIONS.md), and [accessibility policy](.github/ACCESSIBILITY.md). Use [Unslop](skills/unslop/SKILL.md) for documentation, comments, and explanations.

## Attribution

The shared Graupl instructions consolidate guidance from [Accessible Ecosystem Core](https://github.com/Accessible-Ecosystem/core/blob/1.x/AGENTS.md) and [Graupl](https://github.com/Graupl/graupl/blob/1.x/AGENTS.md).
