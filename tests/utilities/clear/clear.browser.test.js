import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Clear Utilities", () => {
  // https://github.com/Graupl/graupl/issues/350
  it("Should match the screenshot with a box below the floats on both sides", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: { width: "184px", background: "#dbeafe" },
          },
          [
            box({ style: { float: "left", height: "76px" } }),
            box({
              style: { float: "right", height: "54px", background: "#1e40af" },
            }),
            box({
              class: "clear-both",
              style: { width: "96px", background: "#14b8a6" },
            }),
          ]
        )
      )
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
