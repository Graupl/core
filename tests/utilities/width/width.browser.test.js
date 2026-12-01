import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Width Utilities", () => {
  // https://github.com/Graupl/graupl/issues/374
  it("Should match the screenshot with width and width limits applied", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              display: "grid",
              gap: "8px",
              width: "144px",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "w-half" }),
            box({
              class: "min-w-6",
              style: { width: "8px", background: "#1e40af" },
            }),
            box({
              class: "max-w-7",
              style: { width: "120px", background: "#14b8a6" },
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
