import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, screenshotOptions } from "../../visual-example.js";

describe("Color Utilities", () => {
  // https://github.com/Graupl/graupl/issues/351
  it("Should match the screenshot with background and text colors applied", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "bg-primary-100 text-primary-700",
            style: {
              background: "#f0abfc",
              color: "#9d174d",
              padding: "12px",
              fontSize: "24px",
            },
          },
          "Primary colors"
        ),
        h(
          "div",
          {
            class: "bg-secondary-700 text-secondary-100",
            style: {
              background: "#f0abfc",
              color: "#9d174d",
              padding: "12px",
              fontSize: "24px",
            },
          },
          "Secondary colors"
        ),
      ])
    );

    await document.fonts.ready;

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
