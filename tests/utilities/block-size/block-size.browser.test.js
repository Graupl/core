import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Block Size Utilities", () => {
  // https://github.com/Graupl/graupl/issues/348
  it("Should match the screenshot with block sizes in vertical writing mode", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              width: "144px",
              height: "180px",
              writingMode: "vertical-rl",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "bs-half", style: { height: "44px" } }),
            box({
              class: "min-bs-6",
              style: { width: "8px", height: "44px", background: "#1e40af" },
            }),
            box({
              class: "max-bs-7",
              style: { width: "120px", height: "44px" },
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
