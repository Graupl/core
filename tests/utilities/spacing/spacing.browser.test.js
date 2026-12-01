import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Spacing Utilities", () => {
  // https://github.com/Graupl/graupl/issues/370
  it("Should match the screenshot with gaps, margins, and padding applied", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            class: "g-4 p-6",
            style: { display: "flex", background: "#dbeafe" },
          },
          [
            box(),
            box({ class: "my-5", style: { background: "#1e40af" } }),
            box({ style: { background: "#14b8a6" } }),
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
