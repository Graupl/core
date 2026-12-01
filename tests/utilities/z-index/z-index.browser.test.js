import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Z Index Utilities", () => {
  // https://github.com/Graupl/graupl/issues/375
  it("Should match the screenshot with overlapping boxes stacked by their z-index", async () => {
    const screen = await render(() =>
      h(Example, { style: { isolation: "isolate" } }, () =>
        h(
          "div",
          {
            style: {
              position: "relative",
              width: "120px",
              height: "96px",
              background: "#dbeafe",
            },
          },
          [
            box({
              class: "z-1",
              style: {
                position: "absolute",
                top: "12px",
                left: "12px",
                width: "64px",
                height: "52px",
              },
            }),
            box({
              class: "z-0",
              style: {
                zIndex: 3,
                position: "absolute",
                top: "24px",
                left: "28px",
                width: "64px",
                height: "52px",
                background: "#1e40af",
              },
            }),
            box({
              class: "z-n1",
              style: {
                position: "absolute",
                top: "36px",
                left: "44px",
                width: "64px",
                height: "52px",
                background: "#14b8a6",
              },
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
