import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Height Utilities", () => {
  // https://github.com/Graupl/graupl/issues/358
  it("Should match the screenshot with height and height limits applied", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              height: "120px",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "h-half" }),
            box({
              class: "min-h-6",
              style: { height: "8px", background: "#1e40af" },
            }),
            box({
              class: "max-h-7",
              style: { height: "100px", background: "#14b8a6" },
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
