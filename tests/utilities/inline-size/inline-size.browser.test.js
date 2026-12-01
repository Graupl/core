import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Inline Size Utilities", () => {
  // https://github.com/Graupl/graupl/issues/359
  it("Should match the screenshot with inline sizes in vertical writing mode", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              height: "144px",
              width: "160px",
              writingMode: "vertical-rl",
              background: "#dbeafe",
            },
          },
          [
            box({ class: "is-half" }),
            box({
              class: "min-is-6",
              style: { height: "8px", background: "#1e40af" },
            }),
            box({
              class: "max-is-7",
              style: { height: "120px", background: "#14b8a6" },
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
