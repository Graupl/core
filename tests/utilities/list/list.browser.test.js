import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("List Utilities", () => {
  // https://github.com/Graupl/graupl/issues/363
  it("Should match the screenshot with square markers inside the list", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "ul",
          {
            class: "list-style-square list-style-inside",
            style: {
              // Numbers outside the list make either missing utility visible.
              listStyle: "decimal outside",
              width: "144px",
              paddingLeft: "20px",
              margin: "0",
              background: "#dbeafe",
            },
          },
          [
            h("li", "A long list item that wraps to another line"),
            h("li", "Another item"),
          ]
        )
      )
    );

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
