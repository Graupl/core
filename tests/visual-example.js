import { h } from "vue";
import "../dist/css/graupl.css";

export const screenshotOptions = {
  comparatorOptions: {
    threshold: 0,
    allowedMismatchedPixelRatio: 0,
  },
};

export const stripedImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="80"><path fill="#60a5fa" d="M0 0h48v80H0z"/><path fill="#14b8a6" d="M48 0h64v80H48z"/><path fill="#f59e0b" d="M112 0h48v80h-48z"/></svg>'
  );

export const Example = {
  props: {
    style: {
      type: Object,
      default: () => ({}),
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        "div",
        {
          "data-testid": "example",
          style: {
            display: "flow-root",
            width: "max-content",
            padding: "12px",
            background: "#f8fafc",
            color: "#172554",
            fontFamily: "Liberation Sans, sans-serif",
            ...props.style,
          },
        },
        slots.default()
      );
  },
};

/**
 * Renders a colored box so layout changes are visible in a screenshot.
 *
 * @param {object} attributes - The attributes to apply to the box.
 * @param {object} [attributes.style] - The styles to apply to the box.
 * @return {import("vue").VNode} The box to render.
 */
export function box({ style, ...attributes } = {}) {
  return h("div", {
    ...attributes,
    style: {
      width: "44px",
      height: "32px",
      background: "#60a5fa",
      ...style,
    },
  });
}
