import { h } from "vue";
import "../../../dist/css/graupl.css";

/**
 * Render an available or unavailable direction link.
 *
 * @param {string} label - The visible link text.
 * @param {number} destination - The page number when the link is available.
 * @param {boolean} available - Whether the direction has a destination.
 * @param {string} [rel] - The relationship to the current page.
 * @return {import("vue").VNode} The list item containing the link.
 */
function directionLink(label, destination, available, rel) {
  const attributes = available
    ? { href: `?page=${destination}`, rel }
    : { role: "link", "aria-disabled": "true" };

  return h("li", { class: "pagination-item" }, [
    h("a", { class: "pagination-link", ...attributes }, label),
  ]);
}

export default {
  props: {
    page: {
      type: Number,
      default: 1,
    },
    lastPage: {
      type: Number,
      default: 3,
    },
    items: {
      type: Array,
      default: () => [1, 2, 3],
    },
    width: {
      type: String,
      default: "32rem",
    },
    scheme: {
      type: String,
      default: "light-mode",
    },
    state: {
      type: String,
      default: "",
    },
  },
  setup(props) {
    return () =>
      h(
        "div",
        {
          class: props.scheme,
          "data-testid": "pagination-preview",
          style: {
            boxSizing: "content-box",
            width: props.width,
            padding: "1rem",
            background: "var(--graupl-theme-active--primary--100)",
            fontFamily: "Liberation Sans, sans-serif",
          },
        },
        [
          h("nav", { "aria-label": "Search results pages" }, [
            h("ul", { class: "pagination" }, [
              directionLink("First", 1, props.page > 1),
              directionLink("Previous", props.page - 1, props.page > 1, "prev"),
              ...props.items.map((page) =>
                typeof page === "string"
                  ? h(
                      "li",
                      { class: ["pagination-item", "pagination-ellipsis"] },
                      [
                        h("span", { "aria-hidden": "true" }, "…"),
                        h("span", { class: "pagination-ellipsis-label" }, page),
                      ]
                    )
                  : h("li", { class: "pagination-item" }, [
                      h(
                        "a",
                        {
                          class: [
                            "pagination-link",
                            page === props.page + 1 ? props.state : "",
                          ],
                          href: `?page=${page}`,
                          "aria-label": `Page ${page}`,
                          "aria-current":
                            page === props.page ? "page" : undefined,
                        },
                        String(page)
                      ),
                    ])
              ),
              directionLink(
                "Next",
                props.page + 1,
                props.page < props.lastPage,
                "next"
              ),
              directionLink(
                "Last",
                props.lastPage,
                props.page < props.lastPage
              ),
            ]),
          ]),
        ]
      );
  },
};
