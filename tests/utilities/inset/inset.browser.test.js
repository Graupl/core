import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Inset Utilities", () => {
  // https://github.com/Graupl/graupl/issues/360
  it("Should match the screenshot with boxes inset from different edges", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: {
              position: "relative",
              width: "156px",
              height: "118px",
              background: "#dbeafe",
            },
          },
          [
            box({
              class: "top-0 right-0",
              style: { position: "absolute", top: "12px", right: "12px" },
            }),
            box({
              class: "inset-inline-start-quarter inset-block-end-quarter",
              style: {
                position: "absolute",
                insetInlineStart: "0",
                insetBlockEnd: "0",
                background: "#1e40af",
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
