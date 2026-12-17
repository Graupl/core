const config = {
  extends: [
    "stylelint-config-standard-scss",
    "stylelint-config-sass-guidelines",
    "stylelint-config-property-sort-order-smacss",
  ],
  plugins: ["stylelint-prettier"],
  ignoreFiles: ["vendor/**/*.scss"],
  overrides: [
    {
      files: ["src/scss/_init.scss", "src/scss/mixins/_layer.scss"],
      rules: {
        // Sass resolves these layer names when it compiles the stylesheet.
        "layer-name-pattern": null,
      },
    },
    {
      files: ["src/scss/_normalize.scss"],
      rules: {
        "declaration-property-value-keyword-no-deprecated": [
          true,
          { ignoreKeywords: ["button"] },
        ],
      },
    },
  ],
  rules: {
    "prettier/prettier": true,
    "scss/comment-no-empty": null,
    "selector-max-compound-selectors": 4,
    "max-nesting-depth": 8,
    "selector-no-qualifying-type": null,
    "@stylistic/scss/string-quotes": "double",
    "@stylistic/scss/function-parentheses-space-inside": "never-single-line",
    "@stylistic/scss/indentation": null,
    "@stylistic/scss/block-opening-brace-space-before": "never-single-line",
    "scss/at-mixin-pattern": "^[-_]?[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "scss/dollar-variable-pattern": "^[-_]?[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "custom-property-pattern": "^[a-z][a-z0-9]*(-{1,2}[a-z0-9]+)*$",
  },
};

export default config;
