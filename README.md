# Graupl Core

[![Latest release](https://img.shields.io/npm/v/@graupl/core?label=RELEASE&style=for-the-badge)](https://www.npmjs.com/package/@graupl/core)
[![License](https://img.shields.io/github/license/Graupl/core?style=for-the-badge)](LICENSE)
[![Tests](https://img.shields.io/github/actions/workflow/status/Graupl/core/test.yml?branch=1.x&label=Tests&style=for-the-badge)](https://github.com/Graupl/core/actions/workflows/test.yml)
[![GitHub CodeQL](https://img.shields.io/github/actions/workflow/status/Graupl/core/codeql-analysis.yml?branch=1.x&label=CodeQL&style=for-the-badge)](https://github.com/Graupl/core/actions/workflows/codeql-analysis.yml)

Graupl Core provides the styles, utilities, and JavaScript components for [Graupl](https://github.com/Graupl/graupl). It is part of [Accessible Ecosystem](https://github.com/Accessible-Ecosystem).

## Usage

Install the beta with `npm install @graupl/core@beta`. Import individual components, such as `@graupl/core/accordion`, or use the bundled browser script at `dist/js/graupl.js`.

To compile the styles, enable Sass's Node package importer and use `@use "pkg:@graupl/core";`. Compiled CSS is available at `dist/css/graupl.css`.

## Local demo

Run `npm ci` to install the development dependencies, then run
`npm run demo:dev` and open the URL Vite prints. The demo uses local Sass and
the browser bundle in `dist/js`. Run `npm run build:js` after changing JavaScript.

Use `npm run demo:build` to build the demo and `npm run demo:preview` to preview the build.

## Documentation

See the [Graupl documentation](https://graupl.dev/) for setup, examples, and reference guides.

## Community and contributions

Read the [contribution guidelines](.github/CONTRIBUTING.md) before submitting changes. Contributions follow Accessible Ecosystem's expectations for accessibility, readable code, contributor responsibility, and human review.

- [AI contribution policy](.github/AI_CONTRIBUTIONS.md)
- [Accessibility policy](.github/ACCESSIBILITY.md)
- [Code of conduct](.github/CODE_OF_CONDUCT.md)
- [Security policy](.github/SECURITY.md)
- [Commit guidelines](.github/COMMIT_CONVENTION.md)

## Sponsors

<p align="center">
  <a href="https://coldfrontlabs.ca">
    <img src="https://coldfrontlabs.ca/themes/custom/frosty/images/coldfrontlabs-flakkon-logo.png" alt="Coldfront Labs Inc." width="300px"/>
  </a>
</p>
