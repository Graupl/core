import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Position Utilities", () => {
  // https://github.com/Graupl/graupl/issues/368
  it("Should match the screenshot with an absolutely positioned box inside a relative container", async () => {
    const screen = await render(() =>
      h(Example, { style: { position: "relative" } }, () =>
        h(
          "div",
          {
            class: "position-relative",
            style: { width: "156px", height: "96px", background: "#dbeafe" },
          },
          [
            box(),
            box({
              class: "position-absolute",
              style: { right: "10px", bottom: "10px", background: "#1e40af" },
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
