import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("Gradient Utilities", () => {
  // https://github.com/Graupl/graupl/issues/356
  it("Should match the screenshot with linear and radial gradients", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h("div", {
          class:
            "gradient-linear gradient-direction-to-bottom from-primary-700 to-primary-100",
          style: { width: "156px", height: "64px" },
        }),
        h("div", {
          class: "gradient-radial from-secondary-300 to-secondary-900",
          style: { width: "156px", height: "64px" },
        }),
      ])
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
