import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";

describe("Border Utilities", () => {
  // https://github.com/Graupl/graupl/issues/349
  it("Should match the screenshot with the border color, style, width, and radius applied", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        box({
          class: "bordered",
          style: { width: "144px", height: "72px", background: "#dbeafe" },
        }),
        box({
          class:
            "bordered border-secondary-700 border-dashed border-3 border-radius-5",
          style: {
            width: "144px",
            height: "88px",
            marginTop: "8px",
            background: "#dbeafe",
          },
        }),
      ])
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
