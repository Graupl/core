import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Isolation Utilities", () => {
  // https://github.com/Graupl/graupl/issues/361
  it("Should match the screenshot when overlapping boxes form an isolated stacking context", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: { display: "flex", gap: "12px" },
          },
          ["", "isolation-isolate"].map((className) =>
            h(
              "div",
              {
                style: {
                  position: "relative",
                  width: "104px",
                  height: "84px",
                  background: "#dbeafe",
                },
              },
              [
                h("div", { class: className }, [
                  box({
                    style: {
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      width: "64px",
                      height: "48px",
                      zIndex: 2,
                    },
                  }),
                ]),
                box({
                  style: {
                    position: "absolute",
                    top: "30px",
                    left: "32px",
                    width: "64px",
                    height: "48px",
                    background: "#1e40af",
                    zIndex: 1,
                  },
                }),
              ]
            )
          )
        )
      )
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
