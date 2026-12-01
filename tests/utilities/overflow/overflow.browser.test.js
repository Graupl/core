import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Overflow Utilities", () => {
  // https://github.com/Graupl/graupl/issues/366
  it("Should match the screenshot with overflow clipped on both axes and horizontally", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          { style: { display: "flex", gap: "24px", paddingBottom: "28px" } },
          [
            h(
              "div",
              {
                class: "overflow-hidden",
                style: {
                  width: "76px",
                  height: "48px",
                  border: "2px solid #1e40af",
                },
              },
              [box({ style: { width: "94px", height: "68px" } })]
            ),
            h(
              "div",
              {
                class: "overflow-x-clip",
                style: {
                  width: "76px",
                  height: "48px",
                  border: "2px solid #1e40af",
                },
              },
              [
                box({
                  style: {
                    width: "94px",
                    height: "68px",
                    background: "#14b8a6",
                  },
                }),
              ]
            ),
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
