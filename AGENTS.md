# Project instructions

Graupl Core is part of Graupl and Accessible Ecosystem.

Read the [contribution guidelines](.github/CONTRIBUTING.md), [AI contribution policy](.github/AI_CONTRIBUTIONS.md), and [accessibility policy](.github/ACCESSIBILITY.md). Use [Unslop](skills/unslop/SKILL.md) for documentation, comments, and explanations.

Follow [Accessible Ecosystem Core's project instructions](https://github.com/Accessible-Ecosystem/core/blob/1.x/AGENTS.md) where they apply.

Keep JavaScript source in `src/js/`. Keep Sass source in `src/scss/` and public entry points in `scss/`. Preserve the package exports and compiled file paths that consumers use. Run the checks in the contribution guidelines and verify the packed package when changing its build or exports.

## Component styles

- Before implementing a new or substantially changed component, identify comparable Graupl components. Review their `_defaults.scss`, `_variables.scss`, `_index.scss`, demo, documentation, and tests. Use them as references for selectors, custom properties, default values, layers, states, theme support, and responsive behavior. Explain component-specific departures from those patterns.
- Use the existing base and theme mixins where the component shares their styling. Override only component-specific properties using scoped custom properties. Follow the shared state selectors, state modifier mixins, and patterns for changing custom properties.
- When a styling problem originates in shared styles, check which other components are affected. Discuss shared fixes separately when they fall outside the scope of the component change.
- When the user corrects a component pattern, check the rest of the changed files for the same issue. Have the independent reviewer compare the implementation, documentation, demo, and tests against the reference components and check the reasons for any departures.

## Documentation and examples

- Match the in-code Sass reference structure and wording of comparable components, including selector lists, custom property and Sass variable tables, theme mapping sections, and markup examples.
- Use static markup in demos for CSS-only components.

## Browser tests

Every browser test must be a visual regression test. Use Playwright and include a `toMatchScreenshot()` assertion in each browser test to compare rendered output against a screenshot baseline. Generate baselines on Linux to match CI.

- Keep each browser test focused on a single visual scenario. Follow existing screenshot test names, fixtures, state setup, and shared browser commands. Add non-visual assertions only when necessary to verify component-owned behavior that a screenshot cannot establish.
