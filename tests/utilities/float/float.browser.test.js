import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Float Utilities", () => {
  // https://github.com/Graupl/graupl/issues/355
  it("Should match the screenshot with boxes floated to opposite sides", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              display: "flow-root",
              width: "184px",
              padding: "8px",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "float-left", style: { height: "56px" } }),
            box({
              class: "float-inline-end",
              style: { background: "#1e40af" },
            }),
            h("div", "Text wraps around the boxes."),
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
