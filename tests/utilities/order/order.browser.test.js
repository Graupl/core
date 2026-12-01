import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Order Utilities", () => {
  // https://github.com/Graupl/graupl/issues/365
  it("Should match the screenshot with flex items placed first and last", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: { display: "flex", gap: "8px" },
          },
          [
            box({ class: "order-last", style: { background: "#1e40af" } }),
            box(),
            box({ class: "order-first", style: { background: "#14b8a6" } }),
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
