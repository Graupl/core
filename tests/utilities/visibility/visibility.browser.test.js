import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Visibility Utilities", () => {
  // https://github.com/Graupl/graupl/issues/372
  it("Should match the screenshot when the hidden box still takes up space", async () => {
    const screen = await render(() =>
      h(Example, null, () =>
        h(
          "div",
          {
            style: { display: "flex", gap: "8px", background: "#dbeafe" },
          },
          [
            box(),
            box({
              class: "visibility-hidden",
              style: { background: "#f43f5e" },
            }),
            box({
              class: "visibility-visible",
              style: { visibility: "hidden", background: "#1e40af" },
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
