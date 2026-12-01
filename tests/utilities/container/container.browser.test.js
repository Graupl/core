import { describe, it, expect } from "vitest";
import { h } from "vue";
import { render } from "vitest-browser-vue";
import { commands } from "vitest/browser";
import { Example, box, screenshotOptions } from "../../visual-example.js";
import "./container-query.css";

describe("Container Utilities", () => {
  // https://github.com/Graupl/graupl/issues/352
  it("Should match the screenshot when the example uses its own width for a container query", async () => {
    const screen = await render(() =>
      h(Example, null, () => [
        h(
          "div",
          {
            class: "container-type-inline",
            style: { width: "160px", padding: "8px", background: "#dbeafe" },
          },
          [box({ class: "container-query-sample" })]
        ),
        h(
          "div",
          {
            class: "container-type-inline",
            style: { width: "96px", padding: "8px", background: "#bfdbfe" },
          },
          [box({ class: "container-query-sample" })]
        ),
      ])
    );

    await commands.movePointerAway();

    await expect(screen.getByTestId("example")).toMatchScreenshot(
      screenshotOptions
    );
  });
});
